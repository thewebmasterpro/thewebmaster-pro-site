import type { APIRoute } from 'astro';
import { takenSlots } from '../../lib/db';
import { json } from '../../lib/http';
import { availability } from '../../data/availability';

export const prerender = false;

// Créneaux déjà pris sur la période affichée (sans aucune donnée personnelle).
export const GET: APIRoute = () => {
  const from = new Date();
  const to = new Date(from.getTime() + (availability.daysAhead + 1) * 86_400_000);
  return json({ taken: takenSlots(from, to) });
};
