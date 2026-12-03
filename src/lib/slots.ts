// Calcul des créneaux disponibles, toujours dans le fuseau du webmaster,
// quel que soit le fuseau du visiteur.

export interface Availability {
  timeZone: string;
  slotMinutes: number;
  minNoticeHours: number;
  daysAhead: number;
  weekly: Record<number, [string, string][]>;
  closedDates: string[];
}

export interface Day {
  key: string; // AAAA-MM-JJ dans le fuseau du webmaster
  date: Date; // midi UTC de ce jour, pour l'affichage
  weekday: number;
  slots: Date[]; // instants de début (UTC)
}

function partsIn(tz: string, d: Date) {
  const f = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const p: Record<string, number> = {};
  for (const { type, value } of f.formatToParts(d)) if (type !== 'literal') p[type] = Number(value);
  return p as { year: number; month: number; day: number; hour: number; minute: number; second: number };
}

/** Décalage (ms) du fuseau par rapport à UTC à l'instant donné. */
function offsetMs(tz: string, d: Date) {
  const p = partsIn(tz, d);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(d.getTime() / 1000) * 1000;
}

/** Convertit une heure « murale » du fuseau en instant UTC (gère l'heure d'été). */
export function wallTimeToDate(tz: string, y: number, m: number, d: number, h: number, min: number) {
  const guess = Date.UTC(y, m - 1, d, h, min);
  let t = guess - offsetMs(tz, new Date(guess));
  t = guess - offsetMs(tz, new Date(t));
  return new Date(t);
}

const pad = (n: number) => String(n).padStart(2, '0');

export function computeDays(a: Availability, now = new Date()): Day[] {
  const today = partsIn(a.timeZone, now);
  const earliest = now.getTime() + a.minNoticeHours * 3600_000;
  const days: Day[] = [];
  for (let i = 0; i < a.daysAhead; i++) {
    const noonUtc = new Date(Date.UTC(today.year, today.month - 1, today.day + i, 12));
    const y = noonUtc.getUTCFullYear(), m = noonUtc.getUTCMonth() + 1, d = noonUtc.getUTCDate();
    const key = `${y}-${pad(m)}-${pad(d)}`;
    const weekday = noonUtc.getUTCDay();
    const slots: Date[] = [];
    if (!a.closedDates.includes(key)) {
      for (const [start, end] of a.weekly[weekday] ?? []) {
        const [sh, sm] = start.split(':').map(Number);
        const [eh, em] = end.split(':').map(Number);
        for (let t = sh * 60 + sm; t + a.slotMinutes <= eh * 60 + em; t += a.slotMinutes) {
          const s = wallTimeToDate(a.timeZone, y, m, d, Math.floor(t / 60), t % 60);
          if (s.getTime() >= earliest) slots.push(s);
        }
      }
    }
    days.push({ key, date: noonUtc, weekday, slots });
  }
  return days;
}

/** Vérifie qu'un instant correspond exactement au début d'un créneau ouvert. */
export function isOpenSlot(a: Availability, start: Date) {
  const p = partsIn(a.timeZone, start);
  if (p.second !== 0 || start.getUTCMilliseconds() !== 0) return false;
  const key = `${p.year}-${pad(p.month)}-${pad(p.day)}`;
  if (a.closedDates.includes(key)) return false;
  const weekday = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
  const t = p.hour * 60 + p.minute;
  if (t % a.slotMinutes !== 0) return false;
  return (a.weekly[weekday] ?? []).some(([s, e]) => {
    const [sh, sm] = s.split(':').map(Number);
    const [eh, em] = e.split(':').map(Number);
    return t >= sh * 60 + sm && t + a.slotMinutes <= eh * 60 + em;
  });
}
