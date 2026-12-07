import { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, ArrowUpRight } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import imageSizes from '@/data/imageSizes.json';
import imageFit from '@/data/imageFit.json';
import { Reveal } from '@/components/Motion';
import MarketplaceLinks from '@/components/MarketplaceLinks';

const { productBadges } = contentData;

// Soft tint + strong accent per therapy area. Pack shots have white
// backgrounds, so they sit on these tints with mix-blend-multiply.
export const THERAPY_STYLES = {
  'Cardiovascular': { tint: '#FBE6E4', accent: '#B42318', short: 'CV' },
  'CNS': { tint: '#ECE6F6', accent: '#5B3A8E', short: 'CNS' },
  'Orthopedic': { tint: '#FCEBDA', accent: '#B4561A', short: 'Ortho' },
  'Metabolic & Diabetes': { tint: '#E2F2EC', accent: '#1F7A5C', short: 'Metabolic' },
  'Dermatology': { tint: '#FBE8F0', accent: '#A23B67', short: 'Derma' },
  'Gastroenterology': { tint: '#E3EEF7', accent: '#1D5F8A', short: 'Gastro' },
  'Nutraceuticals': { tint: '#EEF3DF', accent: '#55702A', short: 'Nutra' },
  'Cosmetics': { tint: '#FBEAE6', accent: '#B0473A', short: 'Cosmetics' },
};
const DEFAULT_STYLE = { tint: '#EEF1F4', accent: '#334155', short: '' };

export const therapyStyle = (category) => THERAPY_STYLES[category] || DEFAULT_STYLE;

const verifiedPacks = new Set(contentData.packShotVerified || []);
export const hasPackShot = (product) => verifiedPacks.has(product.id);

// Real pixel size of every product photo (generated from the files in
// public/assets/images). Lets each image box take its photo's exact shape, so
// photos show whole with no bars, borders or cropping, and the page doesn't
// jump while they load.
const FALLBACK_SIZE = [3, 2];
export const imageSize = (src) => imageSizes[src] || FALLBACK_SIZE;
export const imageRatio = (src) => {
  const [w, h] = imageSize(src);
  return w / h;
};

// Per-photo tuning for the uniform catalogue-card frame (src/data/imageFit.json).
// Photos are shot with the pack at different distances, so a few need a little zoom
// (scale) and/or a nudge (x, y in % of the frame) to look the same size and centred.
export const imageFitFor = (src) => {
  const f = imageFit[src] || {};
  return { scale: f.scale ?? 1, x: f.x ?? 0, y: f.y ?? 0 };
};

// Real pack shot when we have one; otherwise a designed pack graphic so a
// product never shows another company's logo or another product's box.
// `fill` renders the photo edge to edge at its own proportions: no frame, tint or padding.
// `frame` fills a parent of fixed size (the uniform catalogue-card image area): the whole
// photo, centred, never stretched or cropped, with optional per-photo scale/offset.
export function ProductVisual({ product, size = 'card', imgClassName = '', fill = false, frame = false }) {
  const style = therapyStyle(product.category);
  if (hasPackShot(product) && frame) {
    const { scale, x, y } = imageFitFor(product.image);
    const [w, h] = imageSize(product.image);
    return (
      <img
        src={product.image}
        alt={product.name}
        width={w}
        height={h}
        className={`absolute inset-0 h-full w-full object-contain object-center ${imgClassName}`}
        style={scale !== 1 || x || y ? { transform: `translate(${x}%, ${y}%) scale(${scale})` } : undefined}
        loading="lazy"
      />
    );
  }
  if (hasPackShot(product) && fill) {
    const [w, h] = imageSize(product.image);
    return (
      <img
        src={product.image}
        alt={product.name}
        width={w}
        height={h}
        className={`block w-full h-auto ${imgClassName}`}
        loading="lazy"
      />
    );
  }
  if (hasPackShot(product)) {
    return (
      <img
        src={product.image}
        alt=""
        className={`max-h-full max-w-full object-contain ${imgClassName}`}
        loading="lazy"
      />
    );
  }
  if (size === 'thumb') {
    return (
      <span className="w-full h-full rounded-md flex items-center justify-center font-display text-sm font-bold text-white" style={{ background: style.accent }}>
        {product.name.slice(0, 2)}
      </span>
    );
  }
  const form = (product.packSize || '').split(' ').slice(1).join(' ') || (product.isRx ? 'Prescription' : 'OTC');
  return (
    <span className={`relative flex w-[72%] max-w-[15rem] aspect-[16/10] rounded-lg bg-white shadow-[0_18px_30px_-14px_rgba(0,0,0,0.35)] overflow-hidden ${imgClassName}`}>
      <span className="w-3 shrink-0" style={{ background: style.accent }} />
      <span className="flex-1 flex flex-col justify-between p-3 sm:p-4 text-left">
        <span className="text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: style.accent }}>{product.category}</span>
        <span>
          <span className="block font-display text-xl sm:text-2xl leading-none text-ink">{product.name}</span>
          {product.availableStrengths && (
            <span className="block mt-1 text-xs text-ink-60 line-clamp-1">{product.availableStrengths}</span>
          )}
        </span>
        <span className="text-[9px] text-ink-60 line-clamp-1">{form}</span>
      </span>
    </span>
  );
}

// Achievement badges from the company portfolio (first-to-market, first generic).
export function productHighlights(id) {
  const out = [];
  if (productBadges.firstToMarket.includes(id)) out.push('First to market');
  if (productBadges.firstGeneric.includes(id)) out.push('First generic in UAE');
  return out;
}

// Shared building blocks for the product range and online store pages.

export function SearchField({ value, onChange, placeholder, compact = false }) {
  if (compact) {
    return (
      <label className="relative block w-full">
        <span className="sr-only">{placeholder}</span>
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-60" aria-hidden="true" />
        <input
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="field !rounded-full !pl-10 !py-2.5"
        />
      </label>
    );
  }
  return (
    <label className="relative block w-full">
      <span className="sr-only">{placeholder}</span>
      <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-navy" aria-hidden="true" />
      <input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-0 border-b border-brand-navy/30 pl-8 pr-2 py-3 font-display text-lg sm:text-2xl text-brand-navy placeholder:text-slate-400 focus:outline-none focus:border-brand-green"
      />
    </label>
  );
}

export function ChipGroup({ label, options, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {label && <span className="field-label !mb-0 mr-2">{label}</span>}
      {options.map((opt) => {
        const key = typeof opt === 'string' ? opt : opt.value;
        const text = typeof opt === 'string' ? opt : opt.label;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            className={`chip ${value === key ? 'chip-active' : ''}`}
            aria-pressed={value === key}
          >
            {text}
          </button>
        );
      })}
    </div>
  );
}

// Therapy-area tiles that double as the main category filter.
export function TherapyTiles({ categories, products, value, onChange, showExtraSegments = false }) {
  return (
    <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {categories.map((cat) => {
        const style = therapyStyle(cat);
        const active = value === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(active ? 'All' : cat)}
            aria-pressed={active}
            className={`group relative text-left rounded-xl p-6 pb-7 overflow-hidden transition-all duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green ${
              active ? 'ring-2 ring-offset-2 ring-offset-brand-paper' : ''
            }`}
            style={{ background: style.tint, '--tw-ring-color': style.accent }}
          >
            <p className="pr-10 font-display text-2xl sm:text-[1.7rem] leading-tight" style={{ color: style.accent }}>{cat}</p>
            <ArrowUpRight
              className="absolute top-5 right-5 w-6 h-6 opacity-60 group-hover:opacity-100 transition-opacity"
              style={{ color: style.accent }}
              aria-hidden="true"
            />
          </button>
        );
      })}
      {showExtraSegments && (
        <Link
          href="/brands/samcomed"
          className="group relative text-left rounded-xl p-6 pb-7 overflow-hidden transition-all duration-300 hover:-translate-y-1 bg-white border border-brand-border"
        >
          <p className="pr-10 font-display text-2xl sm:text-[1.7rem] leading-tight text-brand-navy">Medical Consumables</p>
          <ArrowUpRight className="absolute top-5 right-5 w-6 h-6 opacity-60 group-hover:opacity-100 transition-opacity text-brand-navy" aria-hidden="true" />
        </Link>
      )}
      {showExtraSegments &&
        (contentData.comingSoonSegments || []).map((seg) => (
          <div key={seg} className="relative rounded-xl p-6 pb-7 border-2 border-dashed border-[#E06A00]/40 bg-[#FFF6EE]">
            <p className="pr-10 font-display text-2xl sm:text-[1.7rem] leading-tight text-brand-navy/60">{seg}</p>
            <p className="mt-2 text-sm font-bold text-[#C25A00]">Coming soon</p>
          </div>
        ))}
    </Reveal>
  );
}

// Small round marketplace icons: one per marketplace that sells this product, each opening
// its listing directly (the first pack size with a link, when there are several).
const MARKETPLACE_ICONS = [
  { key: 'amazon', name: 'Amazon', icon: '/assets/logos/marketplaces/amazon-circle.svg' },
  { key: 'noon', name: 'noon', icon: '/assets/logos/marketplaces/noon-circle.svg' },
  { key: 'trendyol', name: 'Trendyol', icon: '/assets/logos/marketplaces/trendyol-circle.svg' },
];
export function MarketplaceIcons({ product, className = '' }) {
  const listings = product.marketplaces || [];
  const items = MARKETPLACE_ICONS
    .map((m) => ({ ...m, href: (listings.find((l) => l[m.key]) || {})[m.key] }))
    .filter((m) => m.href);
  if (items.length === 0) return null;
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-60">Buy online</span>
      {items.map((m) => (
        <a
          key={m.key}
          href={m.href}
          target="_blank"
          rel="noopener noreferrer"
          title={`Buy ${product.name} on ${m.name}`}
          aria-label={`Buy ${product.name} on ${m.name} (opens in a new tab)`}
          className="block w-9 h-9 rounded-full shadow-[0_2px_6px_rgb(0_0_0/0.15)] transition-transform hover:-translate-y-0.5 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--c-logo-orange))]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.icon} alt="" width={36} height={36} className="w-9 h-9 rounded-full" />
        </a>
      ))}
    </div>
  );
}

// "30 tablets (3 × 10 blister packs)" -> "30 tablets", for the small pack-size chip on a card.
const shortPack = (pack) => pack.split(' · ')[0].replace(/\s*\(.*\)\s*$/, '').trim();

// What a card shows under the product name: every strength (each one switches the card
// photo when we have a pack shot for it), or the pack sizes, or the single pack size.
function productOptions(product) {
  const strengths = (product.availableStrengths || '').split(',').map((x) => x.trim()).filter(Boolean);
  if (strengths.length) return { label: strengths.length > 1 ? 'Available strengths' : 'Strength', items: strengths, pick: strengths.length > 1 };
  const packs = (product.marketplaces || []).map((l) => l.label).filter(Boolean);
  if (packs.length > 1) return { label: 'Pack sizes', items: packs, pick: false };
  if (product.packSize) return { label: 'Pack size', items: [shortPack(product.packSize)], pick: false };
  return null;
}

export function ProductCard({ product, onOpen, actionLabel, showMarketplaces = false, marketplaceIcons = false }) {
  const highlights = productHighlights(product.id);
  const style = therapyStyle(product.category);
  const options = productOptions(product);
  const [picked, setPicked] = useState(0);
  const variants = product.images || [];
  const variantIndex = options?.pick ? variants.findIndex((v) => v.label === options.items[picked]) : -1;
  const shown = variantIndex >= 0 ? { ...product, image: variants[variantIndex].src } : product;
  // Open the quick view on the strength the visitor picked on the card.
  const open = () => onOpen(variantIndex > 0 ? { ...product, initialVariant: variantIndex } : product);
  return (
    <article className="group flex h-full flex-col rounded-2xl bg-white border border-brand-border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_48px_-24px_rgb(var(--c-navy)/0.35)]">
      <button
        type="button"
        onClick={open}
        className="relative block w-full aspect-[4/3] shrink-0 overflow-hidden bg-brand-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green"
        aria-label={`View ${product.name}`}
      >
        <ProductVisual frame product={shown} />
        {highlights.length > 0 && (
          <span className="absolute top-3 left-3 flex flex-col items-start gap-1">
            {highlights.map((h) => (
              <span key={h} className="tag bg-brand-green text-brand-darkBlue">{h}</span>
            ))}
          </span>
        )}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-navy opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          Quick view <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </button>
      <div className="flex-1 flex flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: style.accent }}>
            {product.category}
          </span>
          {product.prescription && (
            <span className={`tag ${product.isRx ? 'tag-rx' : 'tag-otc'}`}>{product.isRx ? 'Rx' : 'OTC'}</span>
          )}
        </div>
        <h3 className="mt-3 font-display text-2xl text-brand-navy line-clamp-2">{product.name}</h3>
        {product.tagline && <p className="mt-1 text-sm text-ink-60 line-clamp-2 min-h-[2.5rem]">{product.tagline}</p>}
        {product.composition && (
          <p className="mt-4 pt-4 border-t border-brand-border text-xs text-ink-80 line-clamp-2 min-h-[3.25rem]">
            <span className="font-bold text-brand-blue">Active · </span>
            {product.composition}
          </p>
        )}
        {options && (
          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-60">{options.label}</p>
            {options.pick ? (
              <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`${product.name} ${options.label.toLowerCase()}`}>
                {options.items.map((x, k) => (
                  <button
                    key={x}
                    type="button"
                    role="radio"
                    aria-checked={k === picked}
                    onClick={() => setPicked(k)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${k === picked ? 'bg-[rgb(var(--c-logo-navy))] border-[rgb(var(--c-logo-navy))] text-white' : 'border-brand-border text-brand-navy hover:border-[rgb(var(--c-logo-navy))]'}`}
                  >
                    {x}
                  </button>
                ))}
              </div>
            ) : (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {options.items.map((x) => (
                  <li key={x} className="px-3 py-1.5 rounded-full text-xs font-semibold bg-brand-sand text-brand-navy">{x}</li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div className="mt-auto pt-6">
          {showMarketplaces && <MarketplaceLinks product={product} className="mb-6" />}
          {marketplaceIcons && !showMarketplaces && <MarketplaceIcons product={product} className="mb-5" />}
          <button type="button" onClick={open} className="link-accent text-sm">
            {actionLabel} <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

// Even grid: every card has the same image frame and stretches to the row height,
// so titles, details and buttons line up across each row.
export function ProductGrid({ children }) {
  return (
    <Reveal
      stagger
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
    >
      {children}
    </Reveal>
  );
}

export function EmptyState({ onReset, comingSoon = '' }) {
  return (
    <div className="rounded-2xl border border-dashed border-brand-border py-20 px-6 text-center">
      <p className="font-display text-2xl text-brand-navy">
        {comingSoon ? `Our ${comingSoon} products are coming soon.` : 'No products match your search.'}
      </p>
      {comingSoon && (contentData.comingSoon?.[comingSoon] || []).length > 0 && (
        <ul className="mt-8 mx-auto max-w-2xl grid sm:grid-cols-2 gap-4 text-left">
          {contentData.comingSoon[comingSoon].map((x) => (
            <li key={x.name} className="rounded-2xl bg-white border border-brand-border px-5 py-4">
              <span className="tag tag-neutral">Coming soon</span>
              <p className="mt-2 font-display text-xl text-brand-navy">{x.name}</p>
              <p className="mt-1 text-sm text-ink-60">{x.detail}</p>
            </li>
          ))}
        </ul>
      )}
      {comingSoon && <p className="mt-6 text-ink-60">For details, contact us at {contentData.site.email}.</p>}
      <button type="button" onClick={onReset} className="link-accent mt-5 text-sm">
        Clear filters
      </button>
    </div>
  );
}
