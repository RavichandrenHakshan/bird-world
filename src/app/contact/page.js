import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { getSiteContent } from '@/lib/database';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Contact Us — Bird World Field Desk',
  description:
    'Get in touch with the Bird World editorial and Sri Lankan ornithology team for species submissions, photography partnerships, or conservation collaborations.',
};

export default async function ContactPage() {
  const content = await getSiteContent();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl space-y-3">
        <span className="bw-eyebrow">Field Desk &amp; Contributions</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950">
          Contact Bird World
        </h1>
        <p className="text-forest-800/80 text-base sm:text-lg leading-relaxed">
          Have a verified bird photograph from Sri Lanka or abroad, a taxonomic correction,
          or a conservation story to share? Our editorial desk would love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-forest-900 text-cream-100 rounded-3xl p-7 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-white">
              Editorial &amp; Research Office
            </h2>
            <ul className="space-y-4 text-sm text-forest-100">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-ochre-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-white">Headquarters</span>
                  <span>
                    {content?.contact_address || '42 Wijerama Mawatha, Colombo 07, Sri Lanka'}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-ochre-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-white">Email</span>
                  <span>{content?.contact_email || 'hello@birdworld.org'}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-ochre-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-white">Telephone</span>
                  <span>{content?.contact_phone || '+94 11 268 4410'}</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-sage-50 border border-forest-900/10 rounded-3xl p-6 space-y-2">
            <h3 className="font-serif text-lg font-bold text-forest-950">
              Wildlife Photograph Submissions
            </h3>
            <p className="text-xs sm:text-sm text-forest-800/80 leading-relaxed">
              We welcome ethically captured photographs of wild birds with location, date,
              and species identification. Please avoid disturbing active nests when
              photographing breeding species.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
