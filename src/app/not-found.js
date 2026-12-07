import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = { title: 'Page not found - Zyventa' };

export default function NotFound() {
  return (
    <section className="bg-brand-navy text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <p className="eyebrow">Page not found</p>
        <h1 className="display !text-white mt-5 text-4xl sm:text-6xl">We couldn&apos;t find that <em>page</em>.</h1>
        <p className="mt-6 max-w-xl text-lg text-white">The page may have moved. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link href="/" className="btn btn-accent">Go to the home page <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          <Link href="/our-range-products" className="inline-flex items-center gap-2 font-bold text-white border-b-2 border-[rgb(var(--c-logo-orange))] pb-0.5">Our products <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          <Link href="/contact-us" className="inline-flex items-center gap-2 font-bold text-white border-b-2 border-[rgb(var(--c-logo-orange))] pb-0.5">Contact us <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
