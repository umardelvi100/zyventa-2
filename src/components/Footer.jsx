import Link from 'next/link';
import { Mail, MapPin, Phone, Linkedin, Facebook, Instagram } from 'lucide-react';
import contentData from '@/data/zyventaContent.json';

export default function Footer() {
  return (
    <footer className="bg-brand-darkBlue text-white overflow-hidden">
      
      {/* Upper Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Brand Info & Address (Col 1 - 4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block" aria-label="Zyventa Home">
              <img
                src="/assets/logos/zyventa-biocare-logo-header-white.png"
                alt="Zyventa Biocare - Creating Healthy Tomorrow"
                width={1248}
                height={210}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              A pharmaceutical company headquartered in Dubai, bringing trusted healthcare products to patients.
            </p>

            {/* Address & Contact */}
            <div className="space-y-3 pt-2 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
                <span>{contentData.site.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-green flex-shrink-0" />
                <a
                  href={`tel:${contentData.site.phoneHref}`}
                  className="hover:text-brand-green transition-colors"
                >
                  {contentData.site.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-green flex-shrink-0" />
                <a
                  href={`mailto:${contentData.site.email}`}
                  className="hover:text-brand-green transition-colors"
                >
                  {contentData.site.email}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.linkedin.com/company/zyventa/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-green hover:text-brand-navy flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61581849745999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-green hover:text-brand-navy flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/zyventatrading/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-green hover:text-brand-navy flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Columns (Col 2 - 8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10">
            
            {/* Column: Company */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-5">
                Company
              </h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link href="/about-us" className="hover:text-brand-green transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/what-we-do" className="hover:text-brand-green transition-colors">
                    What We Do
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/our-foundation" className="hover:text-brand-green transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-brand-green transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="hover:text-brand-green transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column: Distribution & Products */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-5">
                Products & Partners
              </h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link href="/our-range-products" className="hover:text-brand-green transition-colors">
                    Our Range
                  </Link>
                </li>
                <li>
                  <Link href="/online-store" className="hover:text-brand-green transition-colors">
                    Shop Online
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/locations" className="hover:text-brand-green transition-colors">
                    Our Facilities
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/partners" className="hover:text-brand-green transition-colors">
                    Our Partners
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/partnering" className="hover:text-brand-green transition-colors">
                    Partner With Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column: Updates */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-5">
                Updates
              </h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link href="/blogs" className="hover:text-brand-green transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>

      {/* Bottom Legal / Copyright Row */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Zyventa Biocare. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/contact-us" className="hover:text-white transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
