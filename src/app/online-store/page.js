'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import PageHeader from '@/components/PageHeader';
import ProductDetailModal from '@/components/ProductDetailModal';
import HomeCta from '@/components/HomeCta';
import { SearchField, ChipGroup, ProductCard, ProductGrid, EmptyState } from '@/components/Catalog';
import { SHOP_CHANNELS } from '@/components/site/shopLinks';
import { SAMCOMED_CATEGORIES, SAMCOMED_PRODUCTS } from '@/data/samcomed';
import SamcomedProductCard from '@/components/samcomed/SamcomedProductCard';

// Samcomed products that can be ordered online (have a marketplace link)
const SAMCOMED_ONLINE = SAMCOMED_PRODUCTS.filter((p) => p.variants.some((v) => v.amazon || v.noon || v.trendyol));
const CONSUMABLES = 'Medical consumables';
const samcomedCategory = (id) => (SAMCOMED_CATEGORIES.find((c) => c.id === id) || {}).name;

const CATEGORIES = ['All', 'Dermatology', 'Nutraceuticals', 'Orthopedic', 'Gastroenterology', 'Cosmetics', 'Medical consumables'];

export default function OnlineStorePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProduct, setActiveModalProduct] = useState(null);

  const filtered = contentData.products
    .filter((p) => p.isStore)
    .filter((p) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = [p.name, p.composition, p.tagline, p.category]
        .some((field) => field && field.toLowerCase().includes(searchLower));
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

  // Samcomed (group company) products sit in the same grid as Zyventa products
  const filteredSamcomed = SAMCOMED_ONLINE.filter((p) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = [p.name, p.tagline, p.details, samcomedCategory(p.category), 'samcomed', CONSUMABLES]
      .some((f) => f && f.toLowerCase().includes(q));
    const matchesCategory = selectedCategory === 'All' || selectedCategory === CONSUMABLES;
    return matchesSearch && matchesCategory;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  return (
    <div>
      <PageHeader eyebrow="Shop" title={<>Our products, <em>online</em>.</>}>
        Buy selected Zyventa and Samcomed products online from our stores on Amazon, noon and Trendyol.
      </PageHeader>

      <section className="bg-brand-sand py-14 sm:py-20" aria-labelledby="where-to-buy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Our online stores</p>
          <h2 id="where-to-buy" className="display mt-4 text-3xl sm:text-4xl">Shop the way you prefer.</h2>
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SHOP_CHANNELS.map((c) => (
              <li key={c.key}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full flex-col rounded-3xl p-7 transition-all hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgb(var(--c-navy)/0.45)] ${c.key === 'own' ? 'bg-brand-navy text-white on-dark' : 'bg-white border border-brand-border'}`}
                >
                  <span className="flex h-12 items-center">
                    {c.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.logo} alt={c.name} className="h-8 w-auto" />
                    ) : (
                      <span className={`font-display text-2xl ${c.key === 'own' ? 'text-white' : 'text-[#F27A1A]'}`}>{c.key === 'own' ? <>Zyventa <em>store</em></> : c.name}</span>
                    )}
                  </span>
                  <p className={`mt-4 flex-1 text-sm leading-relaxed ${c.key === 'own' ? 'text-brand-onDarkMuted' : 'text-ink-60'}`}>{c.blurb}</p>
                  <span className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${c.key === 'own' ? 'text-[rgb(var(--c-logo-orange))]' : 'text-brand-navy'}`}>
                    {c.note ? c.note : `Shop on ${c.short}`} <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Products available online</p>
          <div className="mt-4 mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="display text-3xl sm:text-4xl">Order a product directly.</h2>
            <div className="w-full lg:w-80">
              <SearchField compact value={searchTerm} onChange={setSearchTerm} placeholder="Search store products" />
            </div>
          </div>
          <ChipGroup options={CATEGORIES} value={selectedCategory} onChange={setSelectedCategory} />

          <div className="mt-12 mb-5 flex flex-wrap items-center justify-between gap-4 text-sm text-ink-60">
            <span>
              <span className="font-display text-2xl text-brand-navy mr-1.5">{filtered.length + filteredSamcomed.length}</span>
              products
            </span>
          </div>

          {filtered.length + filteredSamcomed.length > 0 ? (
            <ProductGrid>
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onOpen={setActiveModalProduct} actionLabel="View and order" marketplaceIcons />
              ))}
              {filteredSamcomed.map((p) => (
                <SamcomedProductCard key={p.id} product={p} categoryName={`${samcomedCategory(p.category)} · Samcomed`} imageAspect="aspect-[4/3]" />
              ))}
            </ProductGrid>
          ) : (
            <EmptyState onReset={resetFilters} />
          )}
        </div>
      </section>


      {activeModalProduct && (
        <ProductDetailModal product={activeModalProduct} onClose={() => setActiveModalProduct(null)} showMarketplaces />
      )}
    </div>
  );
}
