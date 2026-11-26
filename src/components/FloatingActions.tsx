import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/businessData';

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {/* Compact mobile click-to-call button */}
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phoneDisplay}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B192C] shadow-lg transition-transform duration-150 hover:scale-105 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <Phone className="h-5 w-5 text-blue-700" aria-hidden="true" />
      </a>

      {/* Floating WhatsApp button on every viewport */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Royal Plumbing Services on WhatsApp"
        className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-150 hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </a>
    </div>
  );
}
