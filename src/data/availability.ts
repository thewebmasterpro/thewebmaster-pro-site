// Disponibilités pour la prise de rendez-vous (heure de Bruxelles).
// Jours : 0 = dimanche, 1 = lundi … 6 = samedi. Plages au format "HH:MM".
export const availability = {
  timeZone: 'Europe/Brussels',
  slotMinutes: 30, // durée d'un rendez-vous
  minNoticeHours: 12, // délai minimum avant un rendez-vous
  daysAhead: 21, // nombre de jours proposés
  weekly: {
    1: [['07:00', '09:00'], ['16:00', '22:00']],
    2: [['07:00', '09:00'], ['16:00', '22:00']],
    3: [['07:00', '09:00'], ['16:00', '22:00']],
    4: [['07:00', '09:00'], ['16:00', '22:00']],
    5: [['07:00', '09:00'], ['16:00', '22:00']],
    6: [['08:00', '22:00']],
    0: [['08:00', '22:00']],
  } as Record<number, [string, string][]>,
  // Jours fermés (congés, jours fériés…), format "AAAA-MM-JJ"
  closedDates: [] as string[],
};

export const meetingTypes = [
  'Appel découverte (30 min, gratuit)',
  'Formation DIT : premier échange',
  'Projet de site web ou e-commerce',
  'SEO / SEA / réseaux sociaux',
  'IA en entreprise (first mile)',
  'Mise en ligne & adoption (last mile)',
];
