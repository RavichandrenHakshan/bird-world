import Link from 'next/link';
import { ArrowRight, BookOpen, Feather, Globe, ShieldCheck } from 'lucide-react';
import { getBirds, getSiteContent } from '@/lib/database';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About Us — Bird World Mission & Ornithological Standards',
  description:
    'Learn about Bird World, our dedication to accurate ornithological science, wildlife photography ethics, and celebrating the remarkable birds of Sri Lanka.',
};

export default async function AboutPage() {
  const [content, birds] = await Promise.all([getSiteContent(), getBirds()]);
  const endemicCount = birds.filter((b) => b.is_endemic_sri_lanka).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="bw-eyebrow">
            <Feather className="w-3.5 h-3.5" />
            Our Story &amp; Ethos
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950 leading-tight">
            Where Ornithological Rigor Meets Wildlife Artistry
          </h1>
          <p className="text-base sm:text-lg text-forest-800/85 leading-relaxed">
            {content?.about_mission ||
              'Bird World unites verified ornithological knowledge with authentic wildlife photography to inspire wonder, scientific literacy, and active habitat conservation across the globe—with deep roots celebrating the extraordinary avifauna of Sri Lanka.'}
          </p>
          <p className="text-sm sm:text-base text-forest-800/80 leading-relaxed">
            From Sinharaja’s lowland rainforests and Horton Plains’ cloud streams to
            Icelandic sea cliffs and Neotropical canopies, birds connect every continent
            on Earth. We present every species with verified taxonomy, IUCN status, local
            Sinhala and Tamil heritage names where relevant, and respectful field
            photography.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/birds" className="bw-btn-primary">
              <span>Explore the Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="bw-btn-secondary">
              <span>Contact Our Editorial Desk</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-editorial">
            <img
              src="/images/birds/resplendent-quetzal.jpg"
              alt="Resplendent Quetzal in cloud forest"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-3xl overflow-hidden aspect-[4/5] mt-8 shadow-editorial">
            <img
              src="/images/birds/white-throated-kingfisher.jpg"
              alt="White-throated Kingfisher in Sri Lanka"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-forest-900/10 rounded-3xl p-7 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-forest-950">
            Verified Science
          </h2>
          <p className="text-sm text-forest-800/80 leading-relaxed">
            Every profile is cross-checked against modern avian taxonomy, IUCN Red List
            assessments, and established ornithological field handbooks—never invented
            statistics.
          </p>
        </div>

        <div className="bg-white border border-forest-900/10 rounded-3xl p-7 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
            <Globe className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-forest-950">
            Sri Lanka Heritage Focus
          </h2>
          <p className="text-sm text-forest-800/80 leading-relaxed">
            Featuring {endemicCount} dedicated Sri Lankan endemic profiles alongside
            migrants and island residents, complete with Sinhala and Tamil local names.
          </p>
        </div>

        <div className="bg-white border border-forest-900/10 rounded-3xl p-7 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-forest-950">
            Ethical Photography
          </h2>
          <p className="text-sm text-forest-800/80 leading-relaxed">
            We champion ethical wildlife observation that places bird welfare above any
            photograph, showcasing authentic species imagery sourced under Creative Commons
            and public-domain licenses.
          </p>
        </div>
      </section>
    </div>
  );
}
