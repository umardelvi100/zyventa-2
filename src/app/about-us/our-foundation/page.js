import contentData from '@/data/zyventaContent.json';
import PageHeader from '@/components/PageHeader';
import SectionNav from '@/components/site/SectionNav';
import MilestoneSwitcher from '@/components/site/MilestoneSwitcher';
import { ABOUT_LINKS } from '@/components/site/aboutLinks';

export const metadata = {
  title: 'Our Story - Zyventa',
  description: 'Founded in Dubai in 2022, Zyventa has grown from 6 products to 29 products in 46 SKUs across nine segments, registered across the UAE and growing in the GCC.',
};

const MILESTONES = [
  { year: '2022', image: '/assets/images/story-dubai-bridge.webp', products: 6, title: 'Founded in UAE', text: 'A humble beginning bridging global healthcare companies with key stakeholders to address critical healthcare needs.' },
  { year: '2023', image: '/assets/images/zyventa-team.webp', products: 11, title: 'Set the objectives & strong foundation', points: ['Regulatory', 'Medical', 'Sales', 'Distribution', 'Market access'] },
  { year: '2024', image: '/assets/images/hero-lab.webp', products: 14, title: 'Portfolio selection & development', text: 'Identifying opportunities and expanding a carefully curated portfolio.', points: ['Diabetology', 'CNS', 'Orthopedics', 'Specialty'] },
  { year: '2025', image: '/assets/images/hero-pharmacist.webp', products: 20, title: 'Market penetration & brand building', points: ['Market expansion', 'Brand visibility', 'Strategic partnerships', 'Customer trust', 'Growth acceleration'] },
  { year: '2026', image: '/assets/images/milestone-2026.webp', products: 29, title: 'GCC regional expansion', text: 'Expanding our footprint across the GCC.', points: ['UAE portfolio registration', 'Oman market entry', 'Bahrain expansion', 'Qatar expansion in process', 'Saudi Arabia registration'] },
  { year: '2030', image: '/assets/images/milestone-2030.webp', goal: true, title: 'Strengthening across MENA', text: 'Driving the next phase of regional growth and expansion.', points: ['Stronger market presence', 'GCC & MENA expansion', 'Portfolio diversification', 'Digital growth', 'New strategic partnerships'] },
]

// Light backgrounds so the story and milestones read as separate topics.
const STORY_BG = {
  backgroundColor: '#FFFBF6',
  backgroundImage:
    'radial-gradient(900px 500px at 90% 0%, rgba(252,116,0,0.10), transparent 70%), radial-gradient(700px 500px at 0% 100%, rgba(3,17,124,0.05), transparent 70%)',
};
const HONEYCOMB = "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2256%22%20height%3D%2297%22%20viewBox%3D%220%200%2056%2097%22%3E%3Cpath%20d%3D%22M28%200%20L56%2016%20L56%2048%20L28%2064%20L0%2048%20L0%2016Z%20M28%2064%20L28%2097%22%20fill%3D%22none%22%20stroke%3D%22%2303117C%22%20stroke-opacity%3D%220.06%22%20stroke-width%3D%221.2%22/%3E%3C/svg%3E\")";
const MILESTONES_BG = {
  backgroundColor: '#F4F7FD',
  backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 100%), ${HONEYCOMB}`,
};


export default function OurFoundationPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About · Our story"
        title={<>How Zyventa <em>began</em>.</>}
        image="/assets/images/story-dubai-bridge.webp"
        imageAlt="A lit bridge over the Dubai Water Canal at dusk, with the Dubai skyline behind"
        imageCaption={
          <>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[rgb(255_168_92)]">Dubai, UAE · Since 2022</p>
            <p className="mt-1.5 font-display text-lg sm:text-xl leading-snug">
              Bridging global healthcare and the people of <em className="!text-[rgb(255_168_92)]">MENA</em>.
            </p>
          </>
        }
      />

      <section className="py-20 sm:py-28" style={STORY_BG}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 text-lg text-ink-80 leading-relaxed">
            <p className="eyebrow">Our story</p>
            <p>
              Zyventa was founded in Dubai, UAE, in 2022 by visionary leaders with deep regional expertise and a proven record of managing large-scale operations. Driven by a commitment to better patient outcomes, we deliver high-quality, innovative healthcare products that improve patient compliance, address unmet medical needs across the region, and support more effective, accessible treatment.
            </p>
            <p>
              We continue to work diligently to serve as a strategic bridge between innovative pharmaceutical companies and the leading distributors in the Middle East and North Africa (MENA), and we have achieved great success to date. As an end-to-end partner, we support our principals across the full product lifecycle, from regulatory registration and market access to commercialization and sustainable growth. Through innovation, integrity, and excellence, we have become a trusted partner for global pharmaceutical and biotechnology companies building a strong presence in MENA.
            </p>
            <p>
              Today our diverse portfolio spans pharmaceuticals, medical devices, prescription nutraceuticals, OTC consumer healthcare products, and high-quality cosmetics. Quality, compliance, and patient safety are central to our operations. We ensure that every product meets stringent international quality standards, is manufactured by certified partners, and is registered and approved by the relevant regulatory authorities in each market, ensuring full local and international compliance.
            </p>
          </div>
        </div>
      </section>

      <section className="pt-20 sm:pt-28 pb-20 sm:pb-28" style={MILESTONES_BG}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Our journey</p>
          <h2 className="display mt-4 text-3xl sm:text-5xl">Milestones along the <em>way</em>.</h2>
          <p className="mt-4 text-lg text-ink-80">Year on year, more products, more partners and more markets, with 2030 as our next target.</p>
          <MilestoneSwitcher milestones={MILESTONES} />
        </div>
      </section>


      <section className="bg-brand-navy text-white py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="eyebrow !text-brand-green">Our people</p>
          <p className="display !text-white mt-6 text-6xl">20<em>+</em></p>
          <p className="mt-2 text-sm text-brand-onDarkMuted">years of industry experience</p>
          <blockquote className="mt-8 font-display text-2xl sm:text-3xl leading-snug">
            &ldquo;Our team is what makes us who we are: professional, highly skilled and dedicated people, each bringing their own expertise.&rdquo;
          </blockquote>
        </div>
      </section>

      <SectionNav title="More about us" links={ABOUT_LINKS} current="/about-us/our-foundation" />
    </div>
  );
}
