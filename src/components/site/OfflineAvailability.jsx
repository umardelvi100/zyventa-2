import { Building2, Pill, Stethoscope, ShoppingCart } from 'lucide-react';

const PLACES = [
  { Icon: Building2, t: 'Hospitals' },
  { Icon: Pill, t: 'Pharmacies' },
  { Icon: Stethoscope, t: 'Medical centers' },
  { Icon: ShoppingCart, t: 'E\u2011commerce' },
];

// Where products are available: in person and online.
export default function OfflineAvailability({ compact = false }) {
  return (
    <section className={`bg-brand-paper ${compact ? 'py-14' : 'py-16 sm:py-24'}`} aria-labelledby="offline-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-brand-navy text-white px-6 sm:px-12 lg:px-16 py-12 sm:py-16 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow">Where to find our products</p>
          <h2 id="offline-heading" className="display !text-white mt-4 text-3xl sm:text-4xl">Every product, at <em>trusted</em> places of care.</h2>
        </div>
        <ul className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PLACES.map(({ Icon, t }) => (
            <li key={t} className="rounded-3xl bg-white/5 border border-white/15 p-5">
              <Icon className="w-7 h-7 text-[rgb(var(--c-logo-orange))]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg leading-snug">{t}</h3>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}
