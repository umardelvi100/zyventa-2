'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowDown, X } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import ProductDetailModal from '@/components/ProductDetailModal';
import HomeCta from '@/components/HomeCta';
import OfflineAvailability from '@/components/site/OfflineAvailability';
import HeroSlideshow from '@/components/HeroSlideshow';
import {
  SearchField, ChipGroup, ProductCard, ProductGrid, EmptyState,
  TherapyTiles, therapyStyle, hasPackShot,
} from '@/components/Catalog';

const RX_OPTIONS = [
  { value: 'All', label: 'All' },
  { value: 'Rx', label: 'Prescription' },
  { value: 'OTC', label: 'OTC' },
];

export default function OurRangeProductsPage() {
  return (
    <Suspense fallback={null}>
      <RangePage />
    </Suspense>
  );
}

function RangePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [rxFilter, setRxFilter] = useState('All');
  const [activeProductModal, setActiveProductModal] = useState(null);
  const catalogueRef = useRef(null);

  // Menu links like /our-range-products?category=Cardiovascular open with that therapy area selected.
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  useEffect(() => {
    const valid = (contentData.categories || []).includes(categoryParam);
    setSelectedCategory(valid ? categoryParam : 'All');
    if (valid) setTimeout(() => catalogueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  }, [categoryParam]);

  const { products } = contentData;
  const therapyAreas = (contentData.categories || []).filter((c) => c !== 'All');
  const byId = (ids) => ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  // Hero slideshow: every product with a real pack shot, first-to-market launches first.
  const firstToMarket = contentData.productBadges.firstToMarket;
  const slideshowProducts = [
    ...byId(firstToMarket),
    ...products.filter((p) => !firstToMarket.includes(p.id)),
  ].filter(hasPackShot);

  const filteredProducts = products.filter((p) => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = [p.name, p.composition, p.tagline, p.description, p.availableStrengths, p.category]
      .some((field) => field && field.toLowerCase().includes(searchLower));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesRx = rxFilter === 'All' ? true : rxFilter === 'Rx' ? p.isRx : !p.isRx;
    return matchesSearch && matchesCategory && matchesRx;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setRxFilter('All');
  };
  const hasFilters = searchTerm || selectedCategory !== 'All' || rxFilter !== 'All';

  const pickArea = (cat) => {
    setSelectedCategory(cat);
    catalogueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };


  return (
    <div>
      {/* Hero */}
      <section className="relative bg-brand-darkBlue text-brand-paper pt-20 overflow-hidden isolate">
        {/* Depth: soft amber and plum glows over the navy, plus a faint grid */}
        <div
          className="absolute inset-0 -z-10"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(90deg, rgb(var(--c-navy)) 0%, rgb(var(--c-navy)) 18%, rgb(30 66 172) 55%, rgb(62 114 208) 100%)',
          }}
        />
        <div
          className="absolute inset-0 -z-10 opacity-[0.06]"
          aria-hidden="true"
          style={{
            backgroundImage: 'linear-gradient(rgb(255 255 255) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(70% 90% at 70% 40%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(70% 90% at 70% 40%, black, transparent)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow !text-brand-green">Product catalog</p>
            <h1 className="display !text-brand-paper mt-6 text-4xl sm:text-5xl lg:text-[4rem]">
              Our <em>range</em> of products.
            </h1>
            <p className="mt-6 max-w-md text-lg text-brand-onDarkMuted leading-relaxed">
              Branded pharmaceuticals, generics, nutraceuticals and OTC products for pharmacies, clinics and hospitals.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button type="button" onClick={() => pickArea('All')} className="btn btn-accent">
                Browse catalog <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-7 reveal" style={{ animationDelay: '.15s' }}>
            <HeroSlideshow products={slideshowProducts} onOpen={setActiveProductModal} />
          </div>
        </div>
      </section>

      {/* Segments */}
      <section className="bg-brand-paper py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <p className="eyebrow">Our segments</p>
          </div>
          <div className="mt-10">
            <TherapyTiles categories={therapyAreas} products={products} value={selectedCategory} onChange={pickArea} showExtraSegments />
          </div>
        </div>
      </section>

      {/* First-to-market spotlight */}
      <section className="bg-brand-darkBlue py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <p className="eyebrow !text-brand-green">Spotlight</p>
            <h2 className="display !text-brand-paper mt-4 text-3xl sm:text-4xl">First to market in the UAE, Oman and <em>KSA</em>.</h2>
          </div>
          <div className="mt-8">
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
              {contentData.firstToMarket.regionFirsts.map((p, i) => (
                <li key={p.name} className="grid grid-cols-[1.75rem_1fr] items-baseline py-2.5 border-b border-white/15">
                  <span className="font-display text-xs text-brand-green">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-base text-brand-paper">{p.name}</span>
                    <span className="block text-xs text-brand-onDarkMuted mt-0.5">{p.use}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-5 border-t-2 border-brand-green pt-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">First generic entrant in the UAE</p>
              <p className="mt-1 font-display text-xl text-brand-paper">{new Intl.ListFormat('en', { type: 'conjunction' }).format(contentData.firstToMarket.firstGenerics)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section ref={catalogueRef} id="catalogue" className="bg-brand-paper scroll-mt-20">
        {/* Sticky toolbar */}
        <div className="sticky top-16 z-30 bg-brand-paper/95 backdrop-blur border-b border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center gap-4">
            <div className="md:w-80">
              <SearchField compact value={searchTerm} onChange={setSearchTerm} placeholder="Search name, ingredient or use" />
            </div>
            <ChipGroup options={RX_OPTIONS} value={rxFilter} onChange={setRxFilter} />
            <div className="md:ml-auto flex items-center gap-3 text-sm text-ink-60">
              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-white"
                  style={{ background: therapyStyle(selectedCategory).accent }}
                >
                  {selectedCategory} <X className="w-3.5 h-3.5" aria-label="Clear segment" />
                </button>
              )}
              <span>
                <span className="font-display text-xl text-brand-navy mr-1">{filteredProducts.length}</span>
                products
              </span>
              {hasFilters && (
                <button type="button" onClick={resetFilters} className="link-accent text-xs">Clear all</button>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {filteredProducts.length > 0 ? (
            <ProductGrid>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={setActiveProductModal}
                  actionLabel="View product"
                  marketplaceIcons
                />
              ))}
            </ProductGrid>
          ) : (
            <EmptyState
              onReset={resetFilters}
              comingSoon={selectedCategory !== 'All' && !products.some((p) => p.category === selectedCategory) ? selectedCategory : ''}
            />
          )}
        </div>
      </section>

      <OfflineAvailability compact />
      <HomeCta />

      {activeProductModal && (
        <ProductDetailModal product={activeProductModal} onClose={() => setActiveProductModal(null)} />
      )}
    </div>
  );
}
