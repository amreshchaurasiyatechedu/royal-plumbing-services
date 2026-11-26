import { useState } from 'react';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS } from '../data/businessData';

interface ServiceAreasSectionProps {
  onSelectLocation: (locationName: string) => void;
}

export function ServiceAreasSection({ onSelectLocation }: ServiceAreasSectionProps) {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const matchingAreas = trimmed
    ? SERVICE_AREAS.filter(
        (area) =>
          area.name.toLowerCase().includes(trimmed) ||
          area.zone.toLowerCase().includes(trimmed)
      )
    : SERVICE_AREAS;

  const handleAreaEnquiry = (locationName: string) => {
    onSelectLocation(locationName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Service Areas
            </p>
            <h2
              id="areas-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl [text-wrap:balance]"
            >
              Serving Ambernath and surrounding neighborhoods 24/7.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Dispatched from {BUSINESS_INFO.shortAddress}, our plumbers cover both
              Ambernath East and Ambernath West as well as nearby towns across the
              Thane district corridor.
            </p>

            {/* Interactive Locality Filter */}
            <div className="mt-6">
              <label
                htmlFor="locality-search"
                className="block text-xs font-semibold text-slate-700"
              >
                Check your locality
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="locality-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type area name (e.g., Shivaji Nagar, Badlapur)"
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {matchingAreas.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {matchingAreas.map((area) => (
                  <button
                    key={area.name}
                    type="button"
                    onClick={() => handleAreaEnquiry(area.name)}
                    className="group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-colors duration-150 hover:border-blue-400 hover:bg-blue-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <div className="flex items-start gap-3">
                      <MapPin
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          area.isPrimary ? 'text-blue-700' : 'text-slate-400 group-hover:text-blue-700'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#0B192C]">
                          {area.name}
                        </p>
                        <p className="text-xs text-slate-500">{area.zone}</p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-blue-700"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="font-display text-base font-bold text-[#0B192C]">
                  Need a plumber in &ldquo;{query.trim()}&rdquo;?
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  We frequently handle nearby calls outside our standard list. Submit your
                  location or call us directly to confirm technician availability.
                </p>
                <button
                  type="button"
                  onClick={() => handleAreaEnquiry(query.trim())}
                  className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  <span>Request Service in {query.trim()}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
