import Link from 'next/link';
import { Compass, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <p className="bw-eyebrow justify-center">404 · Trail Not Found</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950">
        This Bird Has Flown South
      </h1>
      <p className="text-forest-800/80 text-base">
        The species profile or page you were looking for could not be found. Return home
        or browse our curated directory of global and Sri Lankan birds.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link href="/" className="bw-btn-primary">
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <Link href="/birds" className="bw-btn-secondary">
          <Compass className="w-4 h-4" />
          Explore Birds
        </Link>
      </div>
    </div>
  );
}
