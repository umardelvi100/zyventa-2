import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Our Partners - Zyventa',
  description: 'Zyventa works with +29 pharmaceutical companies, manufacturers and healthcare groups across 9 countries.',
};

const partners = contentData.partners;
// Regions such as 'Europe' are not counted as countries.
const countries = [...new Set(partners.map((p) => p.country).filter((c) => c && c !== 'Europe'))];

// Same grid as before, in this country order; any other country follows, A-Z.
const ORDER = ['Europe', 'UK', 'Lithuania', 'Bulgaria', 'Germany', 'Bahrain', 'Saudi Arabia', 'Oman', 'UAE', 'India', 'Bangladesh'];
const rank = (c) => (ORDER.includes(c) ? ORDER.indexOf(c) : ORDER.length);
const byCountry = [...partners].sort((a, b) => rank(a.country) - rank(b.country) || (rank(a.country) === ORDER.length ? a.country.localeCompare(b.country) : 0));

export default function PartnersPage() {
  return (
    <div>
      <PageHeader eyebrow="Partnerships · Our partners" title={<>Our principal <em>partners</em>.</>}>
        We work with +29 trusted pharmaceutical companies, manufacturers and healthcare groups across +{countries.length} countries.
      </PageHeader>

      <section className="bg-brand-paper py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {byCountry.map((p) => (
              <li key={p.name} className="group flex flex-col rounded-2xl border border-brand-border bg-white overflow-hidden transition-shadow hover:shadow-[0_24px_40px_-28px_rgb(var(--c-navy)/0.45)]">
                <span className="flex h-32 sm:h-36 items-center justify-center px-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={p.name} className="max-h-16 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                </span>
                <span className="flex-1 border-t border-brand-border bg-brand-sand/60 px-4 py-3">
                  <span className="block text-sm font-semibold text-brand-navy leading-tight">{p.name}</span>
                  {p.tagline && <span className="block mt-0.5 text-xs italic text-ink-80">{p.tagline}</span>}
                  {p.country && <span className="block mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-60">{p.country}</span>}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-14 rounded-3xl bg-brand-sand p-8 sm:p-10 grid md:grid-cols-12 gap-6 items-center">
            <p className="md:col-span-8 font-display text-2xl sm:text-3xl text-brand-navy">Would you like to work with Zyventa?</p>
            <div className="md:col-span-4 md:text-right">
              <Link href="/about-us/partnering" className="btn btn-accent">Partner with us <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
