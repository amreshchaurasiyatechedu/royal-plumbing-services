import { motion } from 'motion/react';
import { ArrowDownRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_MEDIA, getWhatsAppUrl } from '../data/businessData';
import { ImageWithFallback } from './ImageWithFallback';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#071324] text-white"
    >
      {/* Background Photography with Measured Contrast Scrim */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          fallbackTitle={BUSINESS_INFO.name}
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071324]/95 via-[#0B192C]/85 to-[#0B192C]/45"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Quiet unboxed regional & positioning trust marker */}
          <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium tracking-wide text-blue-200">
            <span>{BUSINESS_INFO.positioningTagline}</span>
            <span aria-hidden="true" className="text-blue-400">
              ·
            </span>
            <span>Open 24 Hours</span>
          </p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]"
          >
            Reliable Plumbing. Quality Work. Every Time.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Your trusted plumbing partner in Ambernath. From emergency repairs to complete
            plumbing installations and full building plumbing contracts, we deliver reliable
            solutions at fair prices.
          </p>

          {/* Action Group: Clear Primary CTA hierarchy */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now · {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-blue-200 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Full-width factual trust strip below the hero */}
      <div className="relative border-t border-white/15 bg-[#06101F]/90">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="py-4 sm:pr-6">
            <p className="text-xs font-medium text-blue-300">Location</p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Mahalaxmi Nagar, Ambernath 421501
            </p>
          </div>
          <div className="py-4 sm:px-6">
            <p className="text-xs font-medium text-blue-300">Working Hours</p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              {BUSINESS_INFO.workingHours} · 7 Days
            </p>
          </div>
          <div className="py-4 sm:pr-6 lg:px-6">
            <p className="text-xs font-medium text-blue-300">Direct Helpline</p>
            <p className="mt-0.5 font-semibold tabular-nums text-white text-sm">
              {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
          <div className="py-4 sm:pl-6">
            <p className="text-xs font-medium text-blue-300">Project Scope</p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Homes, Buildings &amp; Commercial Contracts
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
