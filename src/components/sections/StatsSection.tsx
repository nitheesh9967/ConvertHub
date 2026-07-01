'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const stats = [
  { value: 200, prefix: '₹', suffix: ' Cr+', label: 'in Transactions' },
  { value: 25, prefix: '', suffix: '%', label: 'Avg. Appreciation' },
  { value: 500, prefix: '', suffix: '+', label: 'Premium Plots' },
  { value: 11, prefix: '', suffix: '', label: 'Investment Zones' },
];

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="relative bg-[#0B0B0B] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="THE OPPORTUNITY"
          title="Why Smart Investors Choose Hyderabad"
          subtitle="India's fastest growing metro with unmatched infrastructure development and consistent land appreciation"
        />

        {/* Stats row */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[#151515] px-6 py-12 sm:px-10 lg:py-14"
        >
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center ${
                  i < stats.length - 1
                    ? 'lg:border-r lg:border-[rgba(200,169,107,0.15)]'
                    : ''
                }`}
              >
                <AnimatedCounter
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="font-[family-name:var(--font-playfair)] text-4xl font-light text-[#C8A96B] sm:text-5xl"
                />
                <span className="mt-3 font-[family-name:var(--font-inter)] text-[12px] font-light tracking-wide text-[#8A8580]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
