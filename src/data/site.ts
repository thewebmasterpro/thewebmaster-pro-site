// Données globales du site : modifiez ici les coordonnées et les liens.
export const site = {
  name: 'The Webmaster',
  url: 'https://thewebmaster.pro',
  tagline: 'Comme aux échecs, chaque coup compte.',
  description:
    "Webmaster à Bruxelles : création de sites web et e-commerce, SEO, SEA et community management. Spécialiste WordPress et sur-mesure grâce au vibe coding. Formations « Do It Together » et accompagnement first & last miles.",
  phone: '+32 491 34 81 43',
  phoneHref: 'tel:+32491348143',
  // Laissez vide pour masquer l'e-mail sur le site.
  email: '',
  // Lien de prise de rendez-vous (Calendly, Cal.com…). Vide = renvoi vers la section contact.
  bookingUrl: '',
  location: 'Bruxelles, Belgique',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/thewebmaster' },
    { label: 'Instagram', href: 'https://www.instagram.com/thewebmaster.pro' },
    { label: 'Facebook', href: 'https://www.facebook.com/thewebmaster.pro' },
  ],
};

export const nav = [
  { label: 'Services', href: '/#services' },
  { label: 'First & Last Miles', href: '/#miles' },
  { label: 'Formations DIT', href: '/#dit' },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'FAQ', href: '/#faq' },
];

export const bookingHref = site.bookingUrl || '/#contact';
