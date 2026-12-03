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
  // Lien de prise de rendez-vous externe (Cal.com, Calendly…). Vide = module intégré /rendez-vous/.
  bookingUrl: '',
  // Envoi des demandes de rendez-vous. Avec un endpoint (Web3Forms, Formspree…), la demande part
  // directement depuis le site. Sans endpoint, le module ouvre un e-mail pré-rempli vers `email`.
  bookingForm: {
    endpoint: '', // ex. 'https://api.web3forms.com/submit' ou 'https://formspree.io/f/xxxxxx'
    accessKey: '', // clé publique Web3Forms (laisser vide pour Formspree)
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

export const bookingHref = site.bookingUrl || '/rendez-vous/';
