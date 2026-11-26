import { motion } from 'motion/react';
import {
  ArrowRight,
  Bath,
  Droplets,
  Gauge,
  MessageCircle,
  Pipette,
  Siren,
  Waves,
  Wrench,
} from 'lucide-react';
import {
  SERVICES,
  ServiceItem,
  getWhatsAppUrl,
} from '../data/businessData';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'h-5 w-5';
  switch (name) {
    case 'bath':
      return <Bath className={iconClass} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'pipette':
      return <Pipette className={iconClass} aria-hidden="true" />;
    case 'faucet':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'waves':
      return <Waves className={iconClass} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={iconClass} aria-hidden="true" />;
    case 'siren':
      return <Siren className={iconClass} aria-hidden="true" />;
    case 'wrench':
    default:
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleBookClick = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-y border-slate-200 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Category A · Individual Plumbing Services
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl [text-wrap:balance]"
            >
              Complete plumbing repair, fitting, and maintenance solutions.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Select any individual service below to request a quote or contact our team
            directly on WhatsApp. Planning a new construction project?{' '}
            <a
              href="#building-contracts"
              className="font-semibold text-blue-700 underline underline-offset-4 hover:text-[#0B192C]"
            >
              View Building Contracts →
            </a>
          </p>
        </div>

        {/* 8 Services Grid with Photo-Featured Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const isEmergency = service.id === 'emergency-plumbing-services';
            const spanClass =
              index === 1 || index === 2 ? 'lg:col-span-1' : '';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.35,
                  delay: (index % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border ${
                  isEmergency
                    ? 'border-[#0B192C] bg-[#0B192C] text-white lg:col-span-2'
                    : 'border-slate-200 bg-white text-slate-900'
                } ${spanClass}`}
              >
                {service.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        isEmergency
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-200 bg-slate-50 text-blue-700'
                      }`}
                    >
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        isEmergency ? 'text-blue-200' : 'text-slate-500'
                      }`}
                    >
                      {service.scope}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display text-xl font-bold tracking-tight ${
                      isEmergency ? 'text-white' : 'text-[#0B192C]'
                    }`}
                  >
                    <span
                      className={`mr-2 font-display tabular-nums ${
                        isEmergency ? 'text-blue-300' : 'text-blue-700'
                      }`}
                    >
                      {service.number}.
                    </span>
                    {service.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isEmergency ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>

                  <div
                    className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
                      isEmergency ? 'border-white/15' : 'border-slate-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleBookClick(service.title)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isEmergency
                          ? 'text-white hover:text-blue-200 focus-visible:outline-white'
                          : 'text-blue-700 hover:text-[#0B192C] focus-visible:outline-blue-700'
                      }`}
                    >
                      <span>Book Service</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={getWhatsAppUrl(
                        `Hello Royal Plumbing Services, I need help with ${service.title} in Ambernath.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isEmergency
                          ? 'text-blue-200 hover:text-white'
                          : 'text-slate-500 hover:text-blue-700'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
