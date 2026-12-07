import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionNav from '@/components/site/SectionNav';
import { ABOUT_LINKS } from '@/components/site/aboutLinks';

export const metadata = {
  title: 'What We Do - Zyventa',
  description: 'From molecule selection to the customer: how Zyventa\'s regulatory, manufacturing, medical, sales, distribution and e-commerce teams bring each product to patients.',
};


export default function WhatWeDoPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About · What we do"
        titleClassName="text-2xl sm:text-3xl lg:text-[2.3rem] !leading-[1.2] max-w-4xl"
        title={
          <>
            From molecule selection to the moment our product reaches the customer, we ensure every step meets{' '}
            <em>international quality standards</em>.
          </>
        }
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="display mt-4 text-3xl sm:text-[2.4rem]">From opportunity identification to commercial excellence across <em>MENA</em>.</h2>
            <ul className="mt-6 space-y-4 text-base text-ink-80 leading-relaxed">
              {[
                ['Identify opportunities', 'Assess unmet healthcare needs, evaluate market potential, and select high-caliber global partners.'],
                ['Source innovation', 'Collaborate with world-class, accredited manufacturers to bring differentiated healthcare solutions to market.'],
                ['Develop & register brands', 'Build and register proprietary brands through certified manufacturing partners, ensuring full regulatory compliance.'],
                ['Build brands', 'Drive product success through strong medical, marketing, and commercial execution.'],
                ['Expand market access', 'Leverage an established regional distribution network and growing e-commerce presence to maximize reach and availability.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-brand-green" />
                  <span><strong className="font-semibold text-brand-navy">{t}:</strong> {d}</span>
                </li>
              ))}
            </ul>
            <Link href="/our-range-products" className="btn btn-accent mt-8">View our products <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <SectionNav title="More about us" links={ABOUT_LINKS} current="/about-us/what-we-do" />
    </div>
  );
}
