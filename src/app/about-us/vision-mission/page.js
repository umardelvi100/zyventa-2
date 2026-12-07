import contentData from '@/data/zyventaContent.json';
import { Eye, Target } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionNav from '@/components/site/SectionNav';
import { ABOUT_LINKS } from '@/components/site/aboutLinks';

export const metadata = {
  title: 'Vision & Mission - Zyventa',
  description: 'Zyventa\'s vision and mission: meeting unmet medical needs for patients across the Middle East and North Africa, and being the preferred partner for healthcare companies.',
};

export default function VisionMissionPage() {
  const items = [
    { Icon: Eye, label: 'Our vision', text: contentData.site.vision },
    { Icon: Target, label: 'Our mission', text: contentData.site.mission },
  ];
  return (
    <div>
      <PageHeader eyebrow="About · Vision & mission" title={<>What we are working <em>towards</em>.</>} />
      <section className="bg-[#f7f6f4] bg-[url('/assets/images/vision-mission-bg.webp')] bg-cover bg-center py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {items.map(({ Icon, label, text }) => (
            <div key={label} className="rounded-3xl bg-white/80 backdrop-blur-sm border border-brand-border shadow-[0_24px_48px_-32px_rgb(3_17_124/0.35)] p-8 sm:p-12">
              <span className="grid place-items-center w-14 h-14 rounded-full bg-brand-sand"><Icon className="w-6 h-6 text-brand-navy" aria-hidden="true" /></span>
              <p className="eyebrow mt-8">{label}</p>
              <p className="mt-5 font-sans text-[1.1rem] sm:text-[1.35rem] text-[#1d2752] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <SectionNav title="More about us" links={ABOUT_LINKS} current="/about-us/vision-mission" />
    </div>
  );
}
