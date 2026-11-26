import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { IMPACT_METRICS, ImpactMetric } from '../data/businessData';

function AnimatedMetricCard({
  metric,
  index,
}: {
  metric: ImpactMetric;
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const motionVal = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion ? metric.value : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(metric.value);
      return;
    }

    if (!isInView) return;

    const controls = animate(motionVal, metric.value, {
      duration: 1.25,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, metric.value, motionVal, prefersReducedMotion]);

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.35,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex flex-col justify-between bg-[#071324] p-6 sm:p-7"
    >
      <div>
        <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-white sm:text-5xl">
          {displayValue}
          <span className="text-blue-400">{metric.suffix}</span>
        </p>
        <h3 className="mt-3 font-display text-base font-bold text-white">
          {metric.label}
        </h3>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {metric.context}
      </p>
    </motion.div>
  );
}

export function ImpactSection() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-[#0B192C] py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-300">
              Our Impact
            </p>
            <h2
              id="impact-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]"
            >
              Projects completed across homes, societies, and commercial buildings.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            Consistent workmanship across single-fixture repairs and full multi-storey
            plumbing contracts in Ambernath and neighboring towns.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, idx) => (
            <AnimatedMetricCard key={metric.id} metric={metric} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
