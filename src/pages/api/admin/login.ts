import type { APIRoute } from 'astro';
import { checkPassword, createSession, loginAllowed, recordFailure, resetFailures } from '../../../lib/auth';
import { json } from '../../../lib/http';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, clientAddress, url }) => {
  const ip = clientAddress || 'unknown';
  if (!loginAllowed(ip)) return json({ error: 'too_many_attempts' }, 429);
  const { password } = (await request.json().catch(() => ({}))) as { password?: string };
  if (!password || !checkPassword(password)) {
    recordFailure(ip);
    return json({ error: 'invalid_password' }, 401);
  }
  resetFailures(ip);
  createSession(cookies, url.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https');
  return json({ ok: true });
};
