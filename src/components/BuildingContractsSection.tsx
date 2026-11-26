import { motion } from 'motion/react';
import { ArrowRight, Building2, Check, Layers, Phone } from 'lucide-react';
import {
  BUILDING_CONTRACT_MEDIA,
  BUILDING_CONTRACT_SELLING_POINTS,
  BUILDING_CONTRACT_SERVICES,
  BUILDING_PROJECT_TYPES,
  BUSINESS_INFO,
  BuildingProjectType,
} from '../data/businessData';
import { ImageWithFallback } from './ImageWithFallback';

interface BuildingContractsSectionProps {
  onSelectProjectType: (project: BuildingProjectType) => void;
}

export function BuildingContractsSection({
  onSelectProjectType,
}: BuildingContractsSectionProps) {
  const handleProjectClick = (project: BuildingProjectType) => {
    onSelectProjectType(project);
    const quoteEl = document.getElementById('building-quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="building-contracts"
      aria-labelledby="building-contracts-heading"
      className="bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Feature Visual Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-blue-700">
                Category B · Complete Plumbing Contracting
              </p>
              <h2
                id="building-contracts-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl [text-wrap:balance]"
              >
                Complete Building Plumbing Solutions – From Foundation to Finish
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Planning a new building or construction project? Royal Plumbing Services
                provides complete plumbing contracting solutions with quality workmanship,
                reliable execution, and competitive pricing.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#building-quote"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#0B192C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>Request Building Plumbing Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Discuss Project Scope</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-6"
          >
            <div className="aspect-[16/10] w-full lg:h-full">
              <ImageWithFallback
                src={BUILDING_CONTRACT_MEDIA.image}
                alt={BUILDING_CONTRACT_MEDIA.alt}
                fallbackTitle="Complete Building Plumbing Contracts"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 12 Complete Building Contract Services */}
        <div className="mt-14 rounded-xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0B192C]">
                End-to-End Building Plumbing Scope
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Full pipeline installation, multi-floor risers, sanitary systems, and
                drainage execution under a single contract.
              </p>
            </div>
            <span className="text-xs font-semibold tabular-nums text-blue-700">
              12 Core Contracting Capabilities
            </span>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BUILDING_CONTRACT_SERVICES.map((serviceName) => (
              <li
                key={serviceName}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{serviceName}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Building Projects We Handle */}
        <div className="mt-20 border-t border-slate-200 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold tracking-wide text-blue-700">
                Building Projects We Handle
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
                Built for new developments, multi-storey wings, and redevelopments.
              </h3>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Select a project category below to pre-fill your quotation request.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BUILDING_PROJECT_TYPES.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-bold tabular-nums text-blue-700">
                      {project.number}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0B192C]">
                      {project.defaultMode === 'Renovation' ? (
                        <Layers className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-[#0B192C]">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => handleProjectClick(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-[#0B192C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Request Quote for This Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. Why Choose Royal Plumbing Services for Building Contracts? */}
        <div className="mt-20 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Why Choose Royal Plumbing Services for Building Contracts?
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              Best Work. Best Quality. Best Price.
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We believe in delivering quality plumbing work at the right price. From
              individual homes to complete building plumbing contracts, we focus on
              reliable solutions and customer satisfaction.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUILDING_CONTRACT_SELLING_POINTS.map((point) => (
              <div
                key={point.number}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="font-display text-xs font-bold tabular-nums text-blue-700">
                  {point.number}
                </p>
                <h4 className="mt-2.5 font-display text-base font-bold text-[#0B192C]">
                  {point.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
