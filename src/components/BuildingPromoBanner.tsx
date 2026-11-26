import { ArrowRight, Building2, Phone, Wrench } from 'lucide-react';
import { BUSINESS_DIVISIONS, BUSINESS_INFO } from '../data/businessData';

export function BuildingPromoBanner() {
  return (
    <section
      aria-label="Service Categories and Building Contract Promotion"
      className="border-b border-slate-200 bg-slate-50 py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two Major Business Categories */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {BUSINESS_DIVISIONS.map((division, idx) => (
            <div
              key={division.code}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-wide text-blue-700">
                    {division.code}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0B192C]">
                    {idx === 0 ? (
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-[#0B192C] sm:text-2xl">
                  {division.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {division.description}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <a
                  href={division.href}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-[#0B192C] whitespace-nowrap shrink-0"
                >
                  <span>{division.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Strong Homepage Promotional Banner */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-[#0B192C] p-7 text-white sm:p-9 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-blue-300">
                For Builders, Contractors, Architects &amp; Property Owners
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
                Building a New Property? We Handle Complete Plumbing Contracts!
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                From water supply pipelines to drainage systems, Royal Plumbing Services
                provides complete building plumbing solutions at competitive prices.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              <a
                href="#building-quote"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Get Building Contract Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
