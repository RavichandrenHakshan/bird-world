import './globals.css';
import '@/styles/components.css';
import '@/styles/home.css';
import '@/styles/birds.css';
import PublicShell from '@/components/PublicShell';
import { SITE_CONFIG } from '@/config/site';

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'Bird World — Discover the Beautiful World of Birds & Sri Lankan Avifauna',
    template: '%s | Bird World',
  },
  description: SITE_CONFIG.description,
  keywords: [
    'birds of the world',
    'Sri Lankan birds',
    'Sri Lanka endemic birds',
    'ornithology field guide',
    'wildlife photography',
    'Sinharaja birds',
    'bird habitats',
    'bird conservation',
  ],
  icons: {
    icon: '/icons/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: 'Bird World — Discover the Beautiful World of Birds',
    description: SITE_CONFIG.description,
    images: [
      {
        url: '/images/gallery/hero-kingfisher.jpg',
        width: 1200,
        height: 630,
        alt: 'Bird World wildlife photography showcase',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bird World — Modern Bird Discovery Platform',
    description: SITE_CONFIG.description,
    images: ['/images/gallery/hero-kingfisher.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-cream-100 text-forest-950 antialiased">
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
