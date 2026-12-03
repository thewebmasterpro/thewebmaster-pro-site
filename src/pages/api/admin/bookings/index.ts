import type { APIRoute } from 'astro';
import { isAuthenticated } from '../../../../lib/auth';
import { listBookings } from '../../../../lib/db';
import { json } from '../../../../lib/http';

export const prerender = false;

export const GET: APIRoute = ({ cookies }) => {
  if (!isAuthenticated(cookies)) return json({ error: 'unauthorized' }, 401);
  return json({ bookings: listBookings() });
};
