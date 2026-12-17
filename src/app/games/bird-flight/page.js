import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import '@/styles/game.css';
import GameCanvas from '@/components/game/GameCanvas';

export const metadata = {
  title: 'Bird Flight Challenge — Choose Your Real Bird Species',
  description:
    'Select from 8 real bird species—including Kingfisher, Peacock, Parrot, Hummingbird, Eagle, Owl, Sri Lankan Junglefowl, and Ceylon Blue Magpie—with authentic wildlife calls and custom flight animations.',
};

export default function BirdFlightGamePage() {
  return (
    <div className="bf-page py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Bar with Back to Home */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-forest-900/15 text-sm font-semibold text-forest-900 hover:bg-forest-900 hover:text-white transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/sri-lanka"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest-700 hover:text-forest-950"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Sri Lankan Birds</span>
          </Link>
        </div>

        {/* Full Interactive Bird Selection & Gameplay Experience */}
        <GameCanvas />
      </div>
    </div>
  );
}
