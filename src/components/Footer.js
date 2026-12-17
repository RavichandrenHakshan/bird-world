import Link from 'next/link';
import { Feather, Gamepad2, Mail, MapPin, Shield } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-cream-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/logo/bird-world-logo.svg"
                alt="Bird World logo"
                width={42}
                height={42}
                className="rounded-xl ring-1 ring-white/15"
              />
              <div>
                <span className="block font-serif text-xl font-bold text-white">
                  Bird World
                </span>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-forest-300">
                  Wildlife &amp; Ornithology
                </span>
              </div>
            </Link>
            <p className="text-sm text-forest-200/85 leading-relaxed">
              An editorial wildlife photography and ornithology discovery platform
              celebrating avian biodiversity worldwide—with dedicated conservation
              profiles for the remarkable birds of Sri Lanka.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-forest-100 hover:bg-forest-600 transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              Discover
            </h3>
            <ul className="space-y-2.5 text-sm text-forest-200/85">
              <li>
                <Link href="/birds" className="hover:text-white transition-colors">
                  Explore All Birds
                </Link>
              </li>
              <li>
                <Link href="/sri-lanka" className="hover:text-white transition-colors">
                  Sri Lankan Birds &amp; Endemics
                </Link>
              </li>
              <li>
                <Link href="/families" className="hover:text-white transition-colors">
                  Bird Families &amp; Taxonomy
                </Link>
              </li>
              <li>
                <Link href="/habitats" className="hover:text-white transition-colors">
                  Global &amp; Island Habitats
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Wildlife Photography Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Interactive */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-forest-200/85">
              <li>
                <Link
                  href="/games/bird-flight"
                  className="inline-flex items-center gap-1.5 text-ochre-400 hover:text-amber-300 font-medium transition-colors"
                >
                  <Gamepad2 className="w-4 h-4" />
                  Play Bird Flight Challenge
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Bird World
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Contributions
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-forest-300" />
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              Field Desk
            </h3>
            <ul className="space-y-3 text-sm text-forest-200/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-forest-300 shrink-0 mt-0.5" />
                <span>42 Wijerama Mawatha, Colombo 07, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-forest-300 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-2">
                <Feather className="w-4 h-4 text-ochre-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-forest-300">
                  Wildlife photography sourced from properly licensed Creative Commons
                  &amp; Wikimedia Commons naturalists.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-forest-300">
          <p>© {year} Bird World. Dedicated to Global &amp; Sri Lankan Avian Conservation.</p>
          <div className="flex items-center gap-5">
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <Link href="/birds" className="hover:text-white transition-colors">
              Species Directory
            </Link>
            <Link href="/games/bird-flight" className="hover:text-white transition-colors">
              Bird Flight Game
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
