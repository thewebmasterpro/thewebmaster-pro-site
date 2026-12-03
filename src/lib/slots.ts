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

/** Fichier iCalendar pour ajouter le rendez-vous à son agenda. */
export function buildIcs(opts: { start: Date; minutes: number; title: string; description: string; organizer?: string }) {
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const end = new Date(opts.start.getTime() + opts.minutes * 60_000);
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (c) => '\\' + c);
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//thewebmaster.pro//rendez-vous//FR',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${fmt(opts.start)}-${Math.random().toString(36).slice(2)}@thewebmaster.pro`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(opts.start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(opts.title)}`,
    `DESCRIPTION:${esc(opts.description)}`,
    ...(opts.organizer ? [`ORGANIZER:mailto:${opts.organizer}`] : []),
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
