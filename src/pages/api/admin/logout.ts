import type { APIRoute } from 'astro';
import { clearSession } from '../../../lib/auth';
import { json } from '../../../lib/http';

export const prerender = false;

export const POST: APIRoute = ({ cookies }) => {
  clearSession(cookies);
  return json({ ok: true });
};
