import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import PageHeader from '@/components/PageHeader';
import SectionNav from '@/components/site/SectionNav';
import { PARTNER_LINKS } from '@/components/site/aboutLinks';

export const metadata = {
  title: 'Partner With Us - Zyventa',
  description: 'Partner with Zyventa for joint product development, distribution agreements and new market entry support across the GCC and MENA.',
};

const WHY_PARTNER = [
  'Established GCC & MENA presence with deep local market insight',
  'In-house regulatory, market access, and logistics capabilities',
  'Strong relationships with health authorities, KOLs, and prescribers',
  'Dedicated sales, marketing, digital, and e-commerce platforms',
  'Agile execution backed by experienced leadership',
  'Proven expertise in taking products from registration to successful launch',
];

export default function PartneringPage() {
  return (
    <div>
      <PageHeader eyebrow="Partnerships · Partner with us" title={<>Partnering with <em>Zyventa</em>.</>} />

      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Ways to work together</p>
          <ul className="mt-10 grid md:grid-cols-3 gap-6">
            {contentData.partnerModels.map((m, i) => (
              <li key={m.id} className="rounded-3xl bg-brand-sand p-8">
                <span className="font-display text-brand-green">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl text-brand-navy">{m.title}</h3>
                <p className="mt-2 text-ink-60">{m.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-navy text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow !text-brand-green">Why partner with us</p>
          <p className="mt-5 max-w-3xl text-lg text-brand-onDarkMuted leading-relaxed">
            Combining regional expertise, regulatory excellence, and commercial agility, we help healthcare innovators accelerate growth across the GCC and MENA markets through a seamless path from registration to commercialization.
          </p>
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {WHY_PARTNER.map((w) => (
              <li key={w} className="flex gap-3 border-t border-white/25 pt-5 text-white">
                <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[rgb(255_168_92)]" />
                <span className="leading-relaxed">{w}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl font-display text-xl sm:text-2xl leading-snug">
            A trusted partner for accelerating market access, maximizing commercial potential, and delivering sustainable growth across the region.
          </p>
          <Link href="/contact-us" className="btn btn-accent mt-12">Start a conversation <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <SectionNav title="Partnerships" links={PARTNER_LINKS} current="/about-us/partnering" />
    </div>
  );
}
