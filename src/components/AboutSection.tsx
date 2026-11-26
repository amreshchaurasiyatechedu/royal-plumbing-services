import { motion } from 'motion/react';
import { Check, Phone } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  BUSINESS_INFO,
  WHY_CHOOSE_US,
} from '../data/businessData';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* About Us Split Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              About Royal Plumbing Services
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl [text-wrap:balance]"
            >
              Dependable plumbing craftsmanship for Ambernath homes and businesses.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Based at Veer Savarkar Chowk in Mahalaxmi Nagar, Royal Plumbing Services
              handles everything from urgent midnight leak repairs to full bathroom and
              kitchen pipe installations across Ambernath and neighboring towns.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you manage a housing society, run a commercial facility, or need a
              reliable technician for a residential fixture replacement, we diagnose the
              root cause properly, quote transparently before starting, and finish cleanly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Speak With a Plumber</span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-blue-700 transition-colors hover:text-[#0B192C] whitespace-nowrap shrink-0"
              >
                Request an On-Site Visit →
              </a>
            </div>
          </motion.div>

          {/* Core Commitments Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="font-display text-lg font-bold text-[#0B192C]">
              Our Service Standards
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Every job is backed by clear communication and tested pipework.
            </p>
            <ul className="mt-6 divide-y divide-slate-200">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                  <span className="text-base font-medium text-slate-800">{item}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Why Choose Us Grid */}
        <div className="mt-20 border-t border-slate-200 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold tracking-wide text-blue-700">
                Why Choose Us
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B192C] sm:text-3xl">
                Built on trust, transparent rates, and round-the-clock readiness.
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Serving residential apartments, independent homes, shops, and industrial
              units in and around Ambernath 421501.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-300"
              >
                <p className="font-display text-sm font-bold tabular-nums text-blue-700">
                  {item.number}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0B192C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
