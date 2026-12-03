// Disponibilités pour la prise de rendez-vous (heure de Bruxelles).
// Jours : 0 = dimanche, 1 = lundi … 6 = samedi. Plages au format "HH:MM".
// Ce fichier sert à la fois à l'affichage des créneaux et à la vérification côté serveur
// (functions/api/bookings.ts) : une seule source de vérité.
export const availability = {
  timeZone: 'Europe/Brussels',
  slotMinutes: 30,
  minNoticeHours: 12,
  daysAhead: 21,
  weekly: {
    1: [['07:00', '09:00'], ['16:00', '22:00']],
    2: [['07:00', '09:00'], ['16:00', '22:00']],
    3: [['07:00', '09:00'], ['16:00', '22:00']],
    4: [['07:00', '09:00'], ['16:00', '22:00']],
    5: [['07:00', '09:00'], ['16:00', '22:00']],
    6: [['08:00', '22:00']],
    0: [['08:00', '22:00']],
  } as Record<number, [string, string][]>,
  // Jours fermés (congés…), format "AAAA-MM-JJ"
  closedDates: [] as string[],
};
