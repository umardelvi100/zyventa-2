import { MapPin, Warehouse, FlaskConical } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import PageHeader from '@/components/PageHeader';
import SectionNav from '@/components/site/SectionNav';
import { ABOUT_LINKS } from '@/components/site/aboutLinks';

export const metadata = {
  title: 'Our Facilities & Scientific Office - Zyventa',
  description: 'Zyventa\'s MOH-approved drug stores in Dubai and Sharjah, our scientific office and our head office in Al Mamzar, Dubai.',
};

export default function LocationsPage() {
  const { warehouses, scientificOffice, site } = contentData;
  return (
    <div>
      <PageHeader eyebrow="About · Our facilities" title={<>Our facilities &amp; scientific <em>office</em>.</>} />

      <section className="bg-brand-paper pt-20 sm:pt-28 pb-10 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Our warehouses</p>
          <h2 className="display mt-4 text-3xl sm:text-4xl">Licensed drug stores in Dubai and Sharjah.</h2>
          <ul className="mt-10 grid md:grid-cols-2 gap-6">
            {warehouses.map((w) => (
              <li key={w.name} className="rounded-3xl bg-white border border-brand-border p-8">
                <Warehouse className="w-7 h-7 text-brand-green" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl text-brand-navy">{w.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-ink-60"><MapPin className="w-4 h-4" aria-hidden="true" /> {w.location}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-paper pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-brand-navy text-white p-8 sm:p-12">
            <FlaskConical className="w-7 h-7 text-brand-green" aria-hidden="true" />
            <p className="eyebrow !text-brand-green mt-6">{scientificOffice.heading}</p>
            <h3 className="mt-4 font-display text-3xl sm:text-4xl">{scientificOffice.name}</h3>
            {scientificOffice.location && <p className="mt-3 flex items-center gap-2 text-white/80"><MapPin className="w-4 h-4" aria-hidden="true" /> {scientificOffice.location}</p>}
          </div>
          <div className="rounded-3xl bg-brand-sand p-8 sm:p-12">
            <MapPin className="w-7 h-7 text-brand-green" aria-hidden="true" />
            <p className="eyebrow mt-6">Head office &amp; corporate office</p>
            <p className="mt-4 font-display text-2xl text-brand-navy leading-snug">{site.address}</p>
          </div>
        </div>
      </section>

      <SectionNav title="More about us" links={ABOUT_LINKS} current="/about-us/locations" />
    </div>
  );
}
