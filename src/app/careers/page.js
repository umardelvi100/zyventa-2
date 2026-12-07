import { ArrowRight } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Careers - Zyventa',
  description: 'Send your CV to Zyventa and join the team behind our own brands of healthcare products.',
};

export default function CareersPage() {
  // NOTE: no dedicated recruitment address exists in the project; the company
  // contact address is used. Confirm or replace it here if HR has its own.
  const email = contentData.site.email;
  const subject = encodeURIComponent('Career Application — Zyventa');
  const mailto = `mailto:${email}?subject=${subject}`;

  return (
    <div>
      <PageHeader eyebrow="Careers" title={<>Join the team <em>behind</em> Zyventa.</>}>
        We are always glad to hear from capable people. Share your CV and we will be in touch when there is a fit.
      </PageHeader>

      <section className="bg-brand-paper py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-brand-navy text-white px-6 sm:px-12 lg:px-16 py-10 sm:py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <p className="font-display text-2xl sm:text-3xl !text-white">Our team is what makes us who we are.</p>
              <p className="mt-4 text-brand-onDarkMuted">
                Send your CV to{' '}
                <a href={mailto} className="font-semibold text-white underline underline-offset-4 decoration-[rgb(var(--c-logo-orange))] hover:text-[rgb(var(--c-logo-orange))]">{email}</a>
              </p>
            </div>
            <a href={mailto} className="btn btn-accent shrink-0">
              Send your CV <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
