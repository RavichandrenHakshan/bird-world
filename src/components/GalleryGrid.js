'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  X,
} from 'lucide-react';

export default function GalleryGrid({ images = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(images.map((img) => img.category || 'Wildlife')));
    return ['All', ...unique];
  }, [images]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return images;
    return images.filter((img) => img.category === selectedCategory);
  }, [images, selectedCategory]);

  const activePhoto = activeIndex !== null ? filtered[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered.length]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setSelectedCategory(cat);
              setActiveIndex(null);
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
              selectedCategory === cat
                ? 'bg-forest-900 text-white border-forest-900 shadow-sm'
                : 'bg-white text-forest-800 border-forest-900/15 hover:bg-forest-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Responsive Photography Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="bw-gallery-tile group text-left w-full focus:outline-none"
          >
            <img src={item.image_url} alt={item.alt_text} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent flex flex-col justify-end p-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-ochre-400">
                {item.category}
              </span>
              <h2 className="font-serif text-xl font-bold text-white mt-0.5">
                {item.title}
              </h2>
              <p className="text-xs text-cream-200/85 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-ochre-400 shrink-0" />
                <span>{item.location}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-forest-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-forest-900 border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length)
                  }
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i + 1) % filtered.length)}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="bg-black flex items-center justify-center max-h-[68vh]">
              <img
                src={activePhoto.image_url}
                alt={activePhoto.alt_text}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="p-6 text-cream-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-ochre-400">
                  {activePhoto.category} · {activePhoto.location}
                </p>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {activePhoto.title}
                </h3>
                {activePhoto.caption && (
                  <p className="text-sm text-forest-200 max-w-2xl">
                    {activePhoto.caption}
                  </p>
                )}
                <p className="text-xs text-forest-300 pt-1 flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  <span>
                    {activePhoto.photographer} · {activePhoto.license}
                  </span>
                </p>
              </div>

              {activePhoto.bird_slug && (
                <Link
                  href={`/bird/${activePhoto.bird_slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream-100 text-forest-950 font-semibold text-sm hover:bg-white transition-colors shrink-0 self-start sm:self-center"
                >
                  <span>View Species Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
