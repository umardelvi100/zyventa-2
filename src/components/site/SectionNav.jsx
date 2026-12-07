import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// "More in this section" links at the bottom of a sub-page: titles only, no details.
export default function SectionNav({ title, links, current }) {
  const others = links.filter((l) => l.href !== current);
  return (
    <section className="bg-brand-sand py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <p className="eyebrow">{title}</p>
        <ul className="flex flex-wrap gap-2.5">
          {others.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group inline-flex items-center gap-2 rounded-full bg-white border border-brand-border px-4 py-2 text-sm font-semibold text-brand-navy hover:border-brand-green transition-colors">
                {l.label}
                <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
