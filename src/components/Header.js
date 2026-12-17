'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gamepad2, Menu, Search, X } from 'lucide-react';
import { MAIN_NAV_LINKS } from '@/config/site';

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bw-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="Bird World Home"
          >
            <img
              src="/logo/bird-world-logo.svg"
              alt="Bird World crest logo"
              width={42}
              height={42}
              className="rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-serif text-xl font-bold text-forest-900 tracking-tight">
                Bird World
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-600">
                Global &amp; Sri Lanka
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {MAIN_NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              if (item.highlight) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-ochre-500 text-white shadow-sm'
                        : 'bg-forest-100 text-forest-900 hover:bg-forest-900 hover:text-white'
                    }`}
                  >
                    <Gamepad2 className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`bw-nav-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/birds"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-900 text-white text-sm font-semibold hover:bg-forest-700 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Search Birds</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-forest-900/15 bg-white text-forest-900 hover:bg-forest-50 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-forest-900/10 bg-cream-50/98 backdrop-blur-md">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 sm:grid-cols-3 gap-2"
          >
            {MAIN_NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    item.highlight
                      ? 'bg-forest-900 text-white'
                      : isActive
                      ? 'bg-forest-100 text-forest-900'
                      : 'text-forest-800 hover:bg-forest-50'
                  }`}
                >
                  {item.highlight && <Gamepad2 className="w-4 h-4" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
