import { ExternalLink, MapPin, MessageSquarePlus, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B192C] text-white">
          <div className="grid grid-cols-1 gap-8 p-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Verified Google Business Profile</span>
              </div>

              <h2
                id="reviews-heading"
                className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]"
              >
                Read genuine customer reviews directly on Google Maps.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                To ensure complete transparency, we do not publish unverified quotes or
                edited testimonials on this site. All verified customer ratings and
                feedback for Royal Plumbing Services are hosted publicly on our official
                Google Business Profile.
              </p>

              <p className="mt-4 flex items-center gap-2 text-xs text-blue-200">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
              <a
                href={BUSINESS_INFO.googleMapsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 sm:w-auto lg:w-72 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.googleMapsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:w-auto lg:w-72 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>Leave a Review on Google</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
