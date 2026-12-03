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
  email: 'contact@thewebmaster.pro',
  // Prise de rendez-vous via Cal.com (ou une instance Cal.diy auto-hébergée).
  cal: {
    // Lien de l'événement, sans le domaine : « utilisateur/type-d-evenement ». Vide = page sans agenda.
    link: '',
    // Cal.com hébergé : https://app.cal.com. Cal.diy auto-hébergé : l'URL de votre instance.
    origin: 'https://app.cal.com',
  },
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
  { label: 'Rendez-vous', href: '/rendez-vous/' },
];

export const bookingHref = '/rendez-vous/';
