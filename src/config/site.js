export const SITE_CONFIG = {
  name: 'Bird World',
  tagline: 'A Modern Global & Sri Lankan Ornithology Platform',
  description:
    'Discover fascinating bird species from around the world, with dedicated field guides, wildlife photography, and conservation profiles celebrating the extraordinary birds of Sri Lanka.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'hello@birdworld.org',
  location: 'Colombo, Sri Lanka & Global Field Network',
  socials: [
    { name: 'Instagram', href: 'https://instagram.com' },
    { name: 'YouTube', href: 'https://youtube.com' },
    { name: 'X / Twitter', href: 'https://x.com' },
    { name: 'GitHub', href: 'https://github.com' },
  ],
};

export const MAIN_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Explore Birds', href: '/birds' },
  { label: 'Sri Lankan Birds', href: '/sri-lanka' },
  { label: 'Families', href: '/families' },
  { label: 'Habitats', href: '/habitats' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Play Game', href: '/games/bird-flight', highlight: true },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const CONSERVATION_STATUSES = [
  {
    label: 'Least Concern',
    code: 'LC',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  },
  {
    label: 'Near Threatened',
    code: 'NT',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  {
    label: 'Vulnerable',
    code: 'VU',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-200',
  },
  {
    label: 'Endangered',
    code: 'EN',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
  },
  {
    label: 'Critically Endangered',
    code: 'CR',
    badgeClass: 'bg-red-100 text-red-950 border-red-300',
  },
];
