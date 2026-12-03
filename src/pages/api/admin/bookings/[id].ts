import type { APIRoute } from 'astro';
import { isAuthenticated } from '../../../../lib/auth';
import { setStatus, type BookingStatus } from '../../../../lib/db';
import { json } from '../../../../lib/http';

export const prerender = false;

const allowed: BookingStatus[] = ['pending', 'confirmed', 'refused'];

export const POST: APIRoute = async ({ cookies, params, request }) => {
  if (!isAuthenticated(cookies)) return json({ error: 'unauthorized' }, 401);
  const id = Number(params.id);
  const { status } = (await request.json().catch(() => ({}))) as { status?: BookingStatus };
  if (!Number.isInteger(id) || !status || !allowed.includes(status)) return json({ error: 'invalid_request' }, 400);
  try {
    if (!setStatus(id, status)) return json({ error: 'not_found' }, 404);
  } catch (e) {
    // Remettre en attente un créneau déjà repris par quelqu'un d'autre
    if (String(e).includes('UNIQUE')) return json({ error: 'slot_taken' }, 409);
    throw e;
  }
  return json({ ok: true });
};
