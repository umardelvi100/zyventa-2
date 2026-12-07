'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import { SHOP_CHANNELS } from '@/components/site/shopLinks';
import { ABOUT_LINKS, PARTNER_LINKS } from '@/components/site/aboutLinks';

// Each dropdown opens a list of separate pages. Products lists every therapy area, then "View all products".
const CATEGORIES = (contentData.categories || []).filter((c) => c !== 'All');
const MENUS = {
  about: {
    label: 'About us',
    base: '/about-us',
    exclude: '/about-us/partner',
    links: ABOUT_LINKS.map(({ href, label }) => ({ href, label })),
  },
  partnerships: {
    label: 'Partnerships',
    base: '/about-us/partner',
    links: PARTNER_LINKS.map(({ href, label }) => ({ href, label })),
  },
  products: {
    label: 'Products',
    base: '/our-range-products',
    links: [
      ...CATEGORIES.map((c) => ({ href: `/our-range-products?category=${encodeURIComponent(c)}`, label: c })),
      { href: '/brands/samcomed', label: 'Medical consumables' },
      { href: '/our-range-products', label: 'View all products', strong: true },
    ],
  },
  shop: {
    label: 'Shop',
    base: '/online-store',
    links: [
      ...SHOP_CHANNELS.map((c) => ({ href: c.href, label: c.short, note: c.note, external: true })),
      { href: '/online-store', label: 'View online products', strong: true },
    ],
  },
};

// A menu link: internal pages use Link, marketplaces open in a new tab.
function MenuLink({ l, className }) {
  const body = (
    <>
      <span>{l.label}{l.sub && <span className="ml-1.5 text-[0.7em] font-medium opacity-70">{l.sub}</span>}{l.note && <span className="ml-2 tag tag-neutral align-middle">{l.note}</span>}</span>
      {l.strong && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
      {l.external && <ArrowUpRight className="w-4 h-4 text-ink-60" aria-hidden="true" />}
    </>
  );
  if (l.external) {
    return (
      <a href={l.href} target="_blank" rel="noopener noreferrer" className={className} aria-label={`${l.label} (opens in a new tab)`}>
        {body}
      </a>
    );
  }
  return <Link href={l.href} className={className}>{body}</Link>;
}

// Primary items are uppercase; secondary items (Careers, Blog) are quieter, as on amgen.com.
const NAV_LINKS = [
  { href: '/', label: 'Home', exact: true },
  { menu: 'about' },
  { menu: 'partnerships' },
  { menu: 'products' },
  { menu: 'shop' },
  { href: '/careers', label: 'Careers', secondary: true },
  { href: '/blogs', label: 'Blog', secondary: true },
];

// Split a list into columns of at most `size` links.
const columns = (links, size = 4) => {
  const out = [];
  for (let i = 0; i < links.length; i += size) out.push(links.slice(i, i + size));
  return out;
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  // A menu opened by hovering stays open on the click that usually follows; a second click closes it.
  const openedByHover = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape closes any open menu (keyboard users)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Close menus on page change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const isActive = (href, exact) => (exact ? pathname === href : pathname.startsWith(href));

  // Amgen-style top bar: Poppins, uppercase primary items; the open item becomes a dark tab
  // that joins a full-width dark panel below the header.
  const navItemClass = (active, open, secondary) =>
    `font-nav relative h-full flex items-center gap-1 whitespace-nowrap px-2 xl:px-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[rgb(var(--c-logo-orange))] ${
      secondary ? 'text-[0.8125rem] xl:text-[0.875rem] font-medium normal-case' : 'text-[0.8125rem] xl:text-[0.875rem] font-medium uppercase tracking-[0.02em]'
    } ${
      open ? 'bg-[rgb(var(--c-menu))] text-white' : secondary ? 'text-ink-60 hover:text-[rgb(var(--c-logo-navy))]' : 'text-[rgb(var(--c-logo-navy))] hover:bg-[rgb(var(--c-logo-navy)/0.06)]'
    } ${
      active && !open ? 'after:absolute after:left-3 after:right-3 xl:after:left-4 xl:after:right-4 after:bottom-0 after:h-[3px] after:bg-[rgb(var(--c-logo-orange))]' : ''
    }`;

  return (
    <header
      id="siteHeader"
      onMouseLeave={() => setOpenMenu(null)}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 site-header-scrolled ${isScrolled ? 'shadow-[0_8px_24px_-16px_rgb(var(--c-navy)/0.35)]' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-[height] duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
          <Link
            href="/"
            className="flex items-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
            aria-label="Zyventa home"
          >
            <img
              src="/assets/logos/zyventa-biocare-logo-header.png"
              alt="Zyventa Biocare - Creating Healthy Tomorrow"
              width={1248}
              height={210}
              className={`w-auto object-contain transition-[height] duration-300 ${isScrolled ? 'h-9 sm:h-10 lg:h-11' : 'h-9 sm:h-11 lg:h-12'}`}
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex self-stretch items-stretch" aria-label="Main">
            {NAV_LINKS.map((link) => {
              if (!link.menu) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setOpenMenu(null)}
                    className={navItemClass(isActive(link.href, link.exact), false, link.secondary)}
                  >
                    {link.label}
                  </Link>
                );
              }
              const menu = MENUS[link.menu];
              const open = openMenu === link.menu;
              return (
                <button
                  key={link.menu}
                  type="button"
                  onMouseEnter={() => { if (openMenu !== link.menu) openedByHover.current = true; setOpenMenu(link.menu); }}
                  onClick={() => {
                    setOpenMenu((cur) => (cur === link.menu && !openedByHover.current ? null : link.menu));
                    openedByHover.current = false;
                  }}
                  aria-expanded={open}
                  aria-controls={`menu-${link.menu}`}
                  className={navItemClass(pathname.startsWith(menu.base) && !(menu.exclude && pathname.startsWith(menu.exclude)), open, false)}
                >
                  {menu.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex">
            <Link href="/contact-us" className="btn btn-accent !py-2.5 whitespace-nowrap">
              Contact us <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded text-brand-navy hover:bg-brand-sand transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop dropdown: full-width dark panel, links in columns split by thin rules */}
      {openMenu && MENUS[openMenu] && (
        <div id={`menu-${openMenu}`} className="hidden lg:block absolute left-0 right-0 top-full bg-[rgb(var(--c-menu)/0.98)] text-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] animate-fade-up">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
            <div className="flex">
              {columns(MENUS[openMenu].links.filter((l) => !l.strong)).map((col, ci) => (
                <ul key={ci} className={`min-w-[15rem] space-y-1 ${ci > 0 ? 'ml-10 pl-10 border-l border-white/20' : ''}`}>
                  {col.map((l) => (
                    <li key={l.href}>
                      <MenuLink
                        l={l}
                        className="font-nav group flex items-center gap-2 py-1.5 text-[0.95rem] font-semibold text-white hover:text-[rgb(var(--c-logo-orange))] transition-colors [&_.tag]:bg-white/15 [&_.tag]:text-white [&_svg]:text-white/60"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
            {MENUS[openMenu].links.filter((l) => l.strong).map((l) => (
              <div key={l.href} className="mt-7 pt-5 border-t border-white/15">
                <MenuLink l={l} className="font-nav inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.04em] text-[rgb(var(--c-logo-orange))] hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-paper border-b border-brand-border px-6 pt-2 pb-8 animate-fade-up">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              if (!link.menu) {
                const active = isActive(link.href, link.exact);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-display font-bold text-2xl py-3 border-b border-brand-border transition-colors hover:text-brand-blue ${active ? 'text-brand-blue' : 'text-brand-navy'}`}
                  >
                    {link.label}
                  </Link>
                );
              }
              const menu = MENUS[link.menu];
              const open = openMenu === link.menu;
              return (
                <div key={link.menu} className="border-b border-brand-border">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(open ? null : link.menu)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between font-display font-bold text-2xl py-3 text-brand-navy"
                  >
                    {menu.label}
                    <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && (
                    <ul className="pb-3">
                      {menu.links.map((l) => (
                        <li key={l.href}>
                          <MenuLink l={l} className={`flex items-center justify-between py-2 pl-1 ${l.strong ? 'font-bold text-brand-blue' : 'text-ink-80'}`} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
          <Link href="/contact-us" className="btn btn-accent w-full justify-center mt-6">
            Contact us <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <p className="text-xs text-ink-60 text-center mt-4">Al Mamzar, Dubai, UAE · {contentData.site.email}</p>
        </div>
      )}
    </header>
  );
}
