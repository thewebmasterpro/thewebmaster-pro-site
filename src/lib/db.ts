import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export type BookingStatus = 'pending' | 'confirmed' | 'refused';

export interface Booking {
  id: number;
  start_at: string; // ISO UTC
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  status: BookingStatus;
  created_at: string;
  decided_at: string | null;
}

let db: DatabaseSync | undefined;

export function getDb() {
  if (db) return db;
  const path = resolve(process.env.DATABASE_PATH || './data/bookings.db');
  mkdirSync(dirname(path), { recursive: true });
  db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      start_at TEXT NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'refused')),
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
      decided_at TEXT
    );
    -- Un créneau en attente ou confirmé ne peut pas être demandé deux fois.
    CREATE UNIQUE INDEX IF NOT EXISTS bookings_active_slot ON bookings (start_at) WHERE status IN ('pending', 'confirmed');
    CREATE INDEX IF NOT EXISTS bookings_start ON bookings (start_at);
  `);
  return db;
}

/** Créneaux bloqués (en attente ou confirmés) entre deux dates, sans données personnelles. */
export function takenSlots(from: Date, to: Date): string[] {
  const rows = getDb()
    .prepare(`SELECT start_at FROM bookings WHERE status IN ('pending','confirmed') AND start_at >= ? AND start_at < ?`)
    .all(from.toISOString(), to.toISOString()) as { start_at: string }[];
  return rows.map((r) => r.start_at);
}

export function pendingCountForEmail(email: string) {
  const row = getDb()
    .prepare(`SELECT COUNT(*) AS n FROM bookings WHERE email = ? AND status = 'pending' AND start_at > ?`)
    .get(email, new Date().toISOString()) as { n: number };
  return Number(row.n);
}

export function insertBooking(b: Pick<Booking, 'start_at' | 'first_name' | 'last_name' | 'phone' | 'email'>) {
  const res = getDb()
    .prepare(`INSERT INTO bookings (start_at, first_name, last_name, phone, email) VALUES (?, ?, ?, ?, ?)`)
    .run(b.start_at, b.first_name, b.last_name, b.phone, b.email);
  return Number(res.lastInsertRowid);
}

export function listBookings(): Booking[] {
  return getDb()
    .prepare(
      `SELECT * FROM bookings
       ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'confirmed' THEN 1 ELSE 2 END, start_at ASC`,
    )
    .all() as unknown as Booking[];
}

export function setStatus(id: number, status: BookingStatus) {
  const res = getDb()
    .prepare(`UPDATE bookings SET status = ?, decided_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?`)
    .run(status, id);
  return Number(res.changes) > 0;
}
