import { Clock, IndianRupee, ShieldCheck } from 'lucide-react';

const TRUST_INDICATORS = [
  {
    title: 'Verified Professional Plumbers',
    description:
      'Trained field technicians equipped for residential repairs, installations, and building contracts.',
    icon: ShieldCheck,
  },
  {
    title: '24/7 Emergency Support',
    description:
      'Day-and-night dispatch across Ambernath for burst pipes, active leaks, and urgent blockages.',
    icon: Clock,
  },
  {
    title: 'Transparent Pricing',
    description:
      'Clear upfront estimates explained before any work begins, with zero hidden charges.',
    icon: IndianRupee,
  },
];

export function TrustIndicatorsBanner() {
  return (
    <section
      aria-label="Trust Indicators"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {TRUST_INDICATORS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 py-6 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#0B192C]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
