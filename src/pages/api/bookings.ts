import type { APIRoute } from 'astro';
import { insertBooking, pendingCountForEmail } from '../../lib/db';
import { json } from '../../lib/http';
import { isOpenSlot } from '../../lib/slots';
import { availability } from '../../data/availability';

export const prerender = false;

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid_body' }, 400);
  }
  if (body.website) return json({ ok: true }); // pot de miel anti-robots

  const firstName = clean(body.firstName, 100);
  const lastName = clean(body.lastName, 100);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 200).toLowerCase();
  const start = new Date(clean(body.start, 40));

  if (!firstName || !lastName) return json({ error: 'name_required' }, 400);
  if (!/^[+0-9 ().\/-]{6,30}$/.test(phone)) return json({ error: 'invalid_phone' }, 400);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'invalid_email' }, 400);
  if (Number.isNaN(start.getTime())) return json({ error: 'invalid_slot' }, 400);

  const now = Date.now();
  const tooSoon = start.getTime() < now + availability.minNoticeHours * 3_600_000;
  const tooLate = start.getTime() > now + (availability.daysAhead + 1) * 86_400_000;
  if (tooSoon || tooLate || !isOpenSlot(availability, start)) return json({ error: 'slot_closed' }, 400);
  if (pendingCountForEmail(email) >= 3) return json({ error: 'too_many_requests' }, 429);

  try {
    const id = insertBooking({ start_at: start.toISOString(), first_name: firstName, last_name: lastName, phone, email });
    return json({ ok: true, id }, 201);
  } catch (e) {
    if (String(e).includes('UNIQUE')) return json({ error: 'slot_taken' }, 409);
    console.error(e);
    return json({ error: 'server_error' }, 500);
  }
};
