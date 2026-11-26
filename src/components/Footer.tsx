import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, getWhatsAppUrl } from '../data/businessData';

const QUICK_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Individual Services', href: '#services' },
  { label: 'Building Contracts', href: '#building-contracts' },
  { label: 'Building Quote', href: '#building-quote' },
  { label: 'Work Gallery', href: '#gallery' },
  { label: 'Service Areas', href: '#areas' },
  { label: 'Google Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact & Map', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#071324] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Business Identity */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              {BUSINESS_INFO.positioningTagline} Serving homes, apartments, commercial
              complexes, and new building construction in Ambernath and nearby areas.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Plumbing Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="#building-contracts"
                  className="font-semibold text-blue-300 transition-colors hover:text-white"
                >
                  Complete Building Plumbing Contracts
                </a>
              </li>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Address & Map */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Location &amp; Hours</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p>
                <span className="font-semibold text-white">Hours:</span>{' '}
                {BUSINESS_INFO.workingHours}
              </p>
              <p className="pt-1">
                <a
                  href={BUSINESS_INFO.googleMapsProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-300 transition-colors hover:text-white"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Ambernath, Maharashtra 421501 · Homes, Buildings &amp; Commercial Plumbing
          </p>
        </div>
      </div>
    </footer>
  );
}
