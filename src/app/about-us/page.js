import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_LINKS, PARTNER_LINKS } from '@/components/site/aboutLinks';

export const metadata = {
  title: 'About Us - Zyventa',
  description: 'Founded in Dubai in 2022, Zyventa is a pharmaceutical company bridging global healthcare companies and the markets of the Middle East and North Africa, with its own brands of healthcare products.',
};


// About hub: links to each About page and to the Partnerships pages.
export default function AboutUsPage() {
  return (
    <div>
      <h1 className="sr-only">About Zyventa</h1>

      {[
        { title: 'About us', links: ABOUT_LINKS },
        { title: 'Partnerships', links: PARTNER_LINKS },
      ].map((group, gi) => (
        <section key={group.title} className={`bg-brand-paper ${gi === 0 ? 'pt-36 sm:pt-44 pb-10' : 'pb-16 sm:pb-24'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="eyebrow">{group.title}</p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-6">
              {group.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group grid grid-cols-5 h-full rounded-3xl bg-white border border-brand-border overflow-hidden hover:border-brand-green transition-colors">
                    <div className="col-span-2 relative min-h-[180px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="col-span-3 p-6 sm:p-8 flex flex-col">
                      <h2 className="font-display text-2xl text-brand-navy">{l.label}</h2>
                      <p className="mt-2 text-ink-60 flex-1">{l.blurb}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy">Read more <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
