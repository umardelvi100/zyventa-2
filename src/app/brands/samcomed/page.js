import Link from 'next/link';
import { ArrowRight, Hand, Wind, Layers, ShieldCheck } from 'lucide-react';
import { SAMCOMED_CATEGORIES, SAMCOMED_PRODUCTS } from '@/data/samcomed';
import SamcomedProductCard from '@/components/samcomed/SamcomedProductCard';

export const metadata = {
  title: 'Samcomed - A Zyventa group company',
  description: 'Samcomed, a Zyventa group company, supplies sterile surgical sponges, surgical gloves and oxygen and nebulizer masks to hospitals, clinics and pharmacies.',
};

const ICONS = { Hand, Wind, Layers };
const CATEGORIES = SAMCOMED_CATEGORIES.map((c) => ({ ...c, Icon: ICONS[c.icon] }));
const count = (id) => SAMCOMED_PRODUCTS.filter((p) => p.category === id).length;

export default function SamcomedPage() {
  return (
    <div>
      {/* Brand header: Samcomed's own logo, inside the Zyventa layout */}
      <section className="bg-brand-navy text-white pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Zyventa group · Our brands</p>
            <h1 className="sr-only">Medical consumables by Samcomed</h1>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#range" className="btn btn-accent">View the range <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logos/samcomed-logo.png" alt="Samcomed Trading LLC" className="w-full h-auto" />
              <p className="mt-6 pt-5 border-t border-brand-border text-sm text-ink-60 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-green" aria-hidden="true" /> A Zyventa group company
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-brand-paper py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Categories</p>
          <h2 className="display mt-4 text-3xl sm:text-4xl">What Samcomed <em>supplies</em>.</h2>
          <ul className="mt-10 grid sm:grid-cols-3 gap-5">
            {CATEGORIES.map(({ id, name, Icon, blurb }) => (
              <li key={id}>
                <a href={`#${id}`} className="group flex h-full flex-col rounded-3xl bg-[rgb(var(--c-tag-rx-bg))] p-7 hover:-translate-y-1 transition-transform">
                  <span className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[rgb(var(--c-logo-navy))]"><Icon className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" /></span>
                  <span className="mt-6 font-display text-2xl text-brand-navy">{name}</span>
                  <span className="mt-1 text-sm text-ink-60">{blurb}</span>
                  <span className="mt-3 text-sm font-semibold text-brand-navy">{count(id)} {count(id) === 1 ? 'product' : 'products'}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Range */}
      <section id="range" className="bg-white py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">The range</p>
              <h2 className="display mt-4 text-3xl sm:text-4xl">Samcomed <em>products</em>.</h2>
            </div>
          </div>
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAMCOMED_PRODUCTS.map((p, k) => {
              const c = CATEGORIES.find((x) => x.id === p.category);
              const first = SAMCOMED_PRODUCTS.findIndex((x) => x.category === p.category) === k;
              return (
                <li key={p.id} id={first ? c.id : undefined} className="scroll-mt-28">
                  <SamcomedProductCard product={p} categoryName={c.name} />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-brand-sand py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-2xl text-brand-navy">Looking for Zyventa products?</p>
          <Link href="/our-range-products" className="btn btn-accent">Zyventa products <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
