import { Camera } from 'lucide-react';
import GalleryGrid from '@/components/GalleryGrid';
import { getGalleryImages } from '@/lib/database';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Bird Photography Gallery — Wildlife Archive',
  description:
    'Browse high-resolution, properly licensed wildlife photography featuring endemic birds of Sri Lanka, coastal raptors, water birds, and global forest icons.',
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="max-w-3xl space-y-3">
        <span className="bw-eyebrow">
          <Camera className="w-3.5 h-3.5" />
          Curated Wildlife Archive
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950">
          Bird Photography Gallery
        </h1>
        <p className="text-forest-800/80 text-base sm:text-lg leading-relaxed">
          Click any photograph to inspect it in full-screen lightbox view with location
          details, species attribution, and Creative Commons licensing notes.
        </p>
      </div>

      <GalleryGrid images={images} />
    </div>
  );
}
