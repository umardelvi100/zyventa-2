import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import HeroFull from '@/components/site/HeroFull';
import { Reveal } from '@/components/Motion';


// Home: Zyventa as a brand-owning pharmaceutical company.
// Look: Merck teal and Allergan warmth, with the logo orange as a quiet highlight.
const d = contentData;
const AREAS = d.categories.filter((c) => c !== 'All');

const HERO_SLIDES = [
  { src: '/assets/images/hero-pharmacist.webp', alt: 'A pharmacist helping a customer', caption: 'Trusted pharmacies' },
  { src: '/assets/images/hero-lab.webp', alt: 'A scientist checking product quality in a laboratory', caption: 'Quality you can trust' },
  { src: '/assets/images/hero-warehouse.webp', alt: 'A team member checking medicine cartons in a pharmaceutical warehouse', caption: 'Reaching every market' },
  { src: '/assets/images/hero-doctor.webp', alt: 'A doctor talking with a patient in a Dubai clinic', caption: 'Care you can count on' },
];

const INTRO_ROWS = [
  {
    tone: 'white',
    eyebrow: 'Our story',
    text: 'Founded in Dubai in 2022 by leaders with deep regional expertise, Zyventa connects innovative pharmaceutical companies with the markets of the Middle East and North Africa, supporting every product from registration to the patient.',
    href: '/about-us/our-foundation',
    cta: 'Read our story',
    image: '/assets/images/zyventa-team.webp',
    alt: 'The Zyventa team in a Dubai office',
  },
  {
    tone: 'tint',
    eyebrow: 'Our vision',
    text: 'To be a renowned pharmaceutical company that improves patient outcomes across the region, with high-quality, innovative healthcare solutions that address unmet medical needs and make treatment more effective and accessible.',
    href: '/about-us/vision-mission',
    cta: 'Vision & mission',
    image: '/assets/images/milestone-2030.webp',
    alt: 'Two professionals looking out over a city skyline at sunrise',
  },
  {
    tone: 'warm',
    eyebrow: 'Our partners',
    title: <>Trusted by partners around the <em>world</em>.</>,
    href: '/about-us/partners',
    cta: 'Meet our partners',
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: a slow photo slideshow. Each photo is shown whole (16:9, never cropped): on wide
          screens it sits on the right at full banner height and fades into white behind the text;
          on smaller screens it shows in full above the text. */}
      <section className="relative bg-white pt-20">
        <HeroFull slides={HERO_SLIDES}>
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h1 style={{ textShadow: '0 2px 18px rgba(4,12,70,0.45)' }} className="hero-rise display !text-white text-[2.6rem] leading-[1.05] sm:text-6xl xl:text-[4.4rem]">
                Creating <em className="!text-[rgb(255_154_60)]" style={{ textShadow: '0 0 22px rgba(255,150,60,0.45), 0 2px 18px rgba(4,12,70,0.35)' }}>healthy</em> tomorrow.
              </h1>
            </div>
          </div>
        </HeroFull>
        <a href="#intro" aria-label="Scroll down" className="scroll-cue hidden sm:flex absolute left-10 xl:left-[max(2.5rem,calc((100vw-80rem)/2+2rem))] bottom-10 z-10 flex-col items-center gap-2 text-white">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Scroll</span>
          <span className="scroll-cue-mouse" aria-hidden="true"><span className="scroll-cue-dot" /></span>
        </a>
        <div aria-hidden="true" className="h-[5px]" style={{ background: 'linear-gradient(90deg, #0A2496 0%, #2A54C4 55%, rgb(var(--c-logo-orange)) 100%)' }} />
      </section>

      {/* Who we are: story, vision and partners, each a short gist linking to its page.
          Each band has its own tone so the page moves white, soft blue, warm peach, then cream. */}
      {INTRO_ROWS.map((r, i) => {
        return (
          <section
            key={r.eyebrow}
            id={i === 0 ? 'intro' : undefined}
            className={`py-16 sm:py-24 scroll-mt-20 ${r.tone === 'white' ? 'bg-white' : ''}`}
            style={
              r.tone === 'tint'
                ? { backgroundColor: '#EAF0FF', backgroundImage: 'radial-gradient(700px 380px at 100% 0%, rgba(42,84,196,0.14), transparent 70%), radial-gradient(500px 300px at 0% 100%, rgba(252,116,0,0.08), transparent 70%)' }
                : r.tone === 'warm'
                ? { backgroundColor: '#FDF0E1', backgroundImage: 'radial-gradient(700px 380px at 95% 0%, rgba(252,116,0,0.14), transparent 70%), radial-gradient(500px 300px at 0% 100%, rgba(224,106,0,0.08), transparent 70%)' }
                : undefined
            }
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <Reveal className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <p className="eyebrow">{r.eyebrow}</p>
                  {r.title && <h2 className="display mt-4 text-3xl sm:text-[2.6rem] !leading-[1.15]">{r.title}</h2>}
                  {r.text && <p className="mt-5 text-lg text-ink-80 leading-relaxed">{r.text}</p>}
                  <Link href={r.href} className="btn btn-accent mt-8">{r.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
                </Reveal>
                <Reveal className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`}>
                  {r.image ? (
                    <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-[0_30px_60px_-36px_rgb(3_17_124/0.45)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.image} alt={r.alt} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                    </div>
                  ) : (
                    <Link href={r.href} className="block rounded-[2rem] bg-white/95 p-6 sm:p-8 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]" aria-label="See all our partners">
                      <ul className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {d.partners.filter((x) => x.logo).slice(0, 12).map((x) => (
                          <li key={x.name} className="h-16 sm:h-20 rounded-xl bg-white border border-brand-navy/10 p-3 overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={x.logo} alt={x.name} className="w-full h-full object-contain" loading="lazy" />
                          </li>
                        ))}
                      </ul>
                    </Link>
                  )}
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* 4. Segments (names only; products live on the products pages), plus Samcomed consumables and coming-soon segments */}
      <section
        className="py-20 sm:py-28"
        style={{
          backgroundColor: '#FFFBF6',
          backgroundImage:
            'radial-gradient(900px 500px at 90% 0%, rgba(252,116,0,0.10), transparent 70%), radial-gradient(700px 400px at 0% 40%, rgba(3,17,124,0.04), transparent 70%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Our segments</p>
              <h2 className="display mt-4 text-3xl sm:text-5xl">Products for everyday <em>health</em> and <em>beauty</em>.</h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/our-range-products" className="link-accent">View all products <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
            </div>
          </Reveal>
          <Reveal as="ul" stagger className="mt-10 grid lg:grid-cols-2 lg:gap-x-12 border-t lg:border-t-0 border-brand-navy/20">
            {[
              ...AREAS.map((a) => ({ label: a, href: `/our-range-products?category=${encodeURIComponent(a)}` })),
              { label: 'Medical Consumables', href: '/brands/samcomed' },
              ...(d.comingSoonSegments || []).map((a) => ({ label: a, soon: true })),
            ].map(({ label: a, note, href, soon }, i) => (
              <li key={a} className={`border-b border-brand-navy/20 ${i < 2 ? 'lg:border-t' : ''}`}>
                {soon ? (
                  <div className="grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_auto] items-center gap-4 py-4 sm:py-[1.1rem]">
                    <span className="font-display text-base text-brand-green">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-xl sm:text-2xl text-brand-navy/55">{a}</span>
                    <span className="rounded-full border border-dashed border-[#E06A00]/60 bg-[#FFF6EE] px-3 py-1 text-xs font-bold text-[#C25A00]">Coming soon</span>
                  </div>
                ) : (
                <Link
                  href={href}
                  className="group grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_auto] items-center gap-4 py-4 sm:py-[1.1rem] transition-colors hover:bg-white/60 sm:hover:px-3"
                >
                  <span className="font-display text-base text-brand-green">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-xl sm:text-2xl text-brand-navy">
                    {a}
                    {note && <span className="block sm:inline mt-1 sm:mt-0 sm:ml-3 align-middle font-sans text-xs sm:text-sm font-semibold tracking-normal text-ink-60">{note}</span>}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-brand-navy/25 flex items-center justify-center text-brand-navy transition-colors group-hover:bg-brand-green group-hover:border-brand-green group-hover:text-white">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </Link>
                )}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7. Closing, with a quiet partnering line */}
      <section className="bg-[#FFFBF6] pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="rounded-[2rem] bg-brand-navy text-white px-6 sm:px-12 lg:px-16 py-8 sm:py-10 grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <h2 className="display !text-white text-2xl sm:text-[2.1rem]">Healthcare you can <em>trust</em>, close to home.</h2>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-4 lg:justify-end">
            <Link href="/our-range-products" className="btn btn-accent">Our products <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
        </Reveal>
        </div>
      </section>
    </>
  );
}
