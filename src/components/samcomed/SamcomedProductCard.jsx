'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MARKETPLACES } from '@/components/MarketplaceLinks';

// A Samcomed product with its sizes. Choosing a size shows that pack's photo and,
// where each size has its own listing, links the Amazon button to it.
export default function SamcomedProductCard({ product, categoryName, imageAspect = 'aspect-square', logoButtons = false }) {
  const [i, setI] = useState(0);
  const v = product.variants[i];
  const multi = product.variants.length > 1;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-brand-border overflow-hidden bg-white transition-shadow hover:shadow-[0_28px_48px_-24px_rgb(var(--c-navy)/0.35)]">
      <div className={`relative ${imageAspect} bg-white`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={v.image} alt={`${product.name}${multi ? `, ${v.label}` : ''}`} className="absolute inset-0 w-full h-full object-contain" loading="lazy" />
      </div>
      <div className="flex-1 flex flex-col p-6 border-t border-brand-border">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-60">{categoryName}</p>
        <h3 className="mt-2 font-display text-2xl text-brand-navy">{product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[rgb(var(--c-orange-text))]">{product.tagline}</p>
        <p className="mt-3 text-sm text-ink-80 leading-relaxed">{product.details}</p>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-60">{product.sizeLabel}</p>
          {multi ? (
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={`${product.name} ${product.sizeLabel.toLowerCase()}`}>
              {product.variants.map((x, k) => (
                <button
                  key={x.label}
                  type="button"
                  role="radio"
                  aria-checked={k === i}
                  onClick={() => setI(k)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-colors ${k === i ? 'bg-[rgb(var(--c-logo-navy))] border-[rgb(var(--c-logo-navy))] text-white' : 'border-brand-border text-brand-navy hover:border-[rgb(var(--c-logo-navy))]'}`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          ) : (
            <ul className="mt-2 flex flex-wrap gap-2">
              {(product.sizes || []).map((s) => (
                <li key={s} className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-sand text-brand-navy">{s}</li>
              ))}
            </ul>
          )}
        </div>

        {logoButtons && (v.amazon || v.noon || v.trendyol) ? (
          // Same Amazon / noon logo buttons as the Zyventa product cards
          <div className="mt-auto pt-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-60">Buy online</p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
              {MARKETPLACES.filter((m) => v[m.key]).map((m) => (
                <a
                  key={m.key}
                  href={v[m.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Buy on ${m.name}`}
                  aria-label={`Buy ${product.name}${multi ? ` ${v.label}` : ''} on ${m.name} (opens in a new tab)`}
                  className="group/mk inline-flex items-center gap-2 h-11 pl-3.5 pr-3 rounded-lg border border-transparent bg-transparent transition-all hover:border-brand-navy hover:bg-white hover:shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.logo} alt="" width={m.width} height={m.height} className="h-6 w-auto" />
                  <ArrowUpRight className="w-4 h-4 text-ink-60 transition-transform group-hover/mk:translate-x-0.5 group-hover/mk:-translate-y-0.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ) : (
        <div className="mt-auto pt-6 flex items-center gap-2.5">
          {v.amazon || v.noon || v.trendyol ? (
            <>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-60">Buy online</span>
              {[
                { key: 'amazon', name: 'Amazon', href: v.amazon, icon: '/assets/logos/marketplaces/amazon-circle.svg' },
                { key: 'noon', name: 'noon', href: v.noon, icon: '/assets/logos/marketplaces/noon-circle.svg' },
                { key: 'trendyol', name: 'Trendyol', href: v.trendyol, icon: '/assets/logos/marketplaces/trendyol-circle.svg' },
              ].filter((m) => m.href).map((m) => (
                <a
                  key={m.key}
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Buy ${product.name} on ${m.name}`}
                  aria-label={`Buy ${product.name}${multi ? ` ${v.label}` : ''} on ${m.name} (opens in a new tab)`}
                  className="block w-9 h-9 rounded-full shadow-[0_2px_6px_rgb(0_0_0/0.15)] hover:scale-105 transition-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.icon} alt="" className="w-9 h-9 rounded-full" />
                </a>
              ))}
            </>
          ) : (
            <span className="text-sm text-ink-60">Available through hospitals, clinics and pharmacies</span>
          )}
        </div>
        )}
      </div>
    </article>
  );
}
