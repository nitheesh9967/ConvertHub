'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassPanel from '@/components/ui/GlassPanel';

const advantages = [
  {
    title: 'IT Capital of India',
    description:
      'Home to 1500+ IT companies — Microsoft, Google, Amazon, Meta campuses driving demand for premium land across western Hyderabad.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#C8A96B" strokeWidth="1.2">
        <rect x="4" y="6" width="24" height="20" rx="2" />
        <rect x="8" y="10" width="7" height="5" rx="1" />
        <rect x="17" y="10" width="7" height="5" rx="1" />
        <rect x="8" y="17" width="7" height="5" rx="1" />
        <rect x="17" y="17" width="7" height="5" rx="1" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="12" y1="2" x2="20" y2="2" />
      </svg>
    ),
  },
  {
    title: 'Infrastructure Boom',
    description:
      'Metro Phase 2 expansion, Regional Ring Road, Pharma City, Aerospace Park — ₹50,000 Cr worth of projects reshaping the landscape.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#C8A96B" strokeWidth="1.2">
        <path d="M4 28h24" />
        <path d="M6 28V14l10-10 10 10v14" />
        <path d="M6 14h20" />
        <path d="M10 14v14" />
        <path d="M16 14v14" />
        <path d="M22 14v14" />
        <path d="M6 20h20" />
      </svg>
    ),
  },
  {
    title: 'Smart Governance',
    description:
      'TS-bPASS for instant building approvals, HMDA regulated layouts, transparent pricing — investor-friendly policies accelerating growth.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#C8A96B" strokeWidth="1.2">
        <path d="M16 3L4 9v6c0 8.5 5.1 16.4 12 19 6.9-2.6 12-10.5 12-19V9L16 3z" />
        <polyline points="11,16 14.5,19.5 21,13" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section className="relative bg-[#0B0B0B] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="HYDERABAD ADVANTAGE"
          title="India's Fastest Growing Metro"
          subtitle="Three pillars driving unprecedented growth in land values across Hyderabad's investment corridors"
        />

        <div ref={ref} className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {advantages.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlassPanel
                intensity="subtle"
                className="group h-full p-8 transition-all duration-500 hover:border-[rgba(200,169,107,0.2)] hover:bg-[rgba(255,255,255,0.04)]"
              >
                {/* Icon */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[rgba(200,169,107,0.08)] transition-colors duration-500 group-hover:bg-[rgba(200,169,107,0.14)]">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="mb-3 font-[family-name:var(--font-playfair)] text-xl font-normal text-[#F6F2EB]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[13px] font-light leading-relaxed text-[#8A8580]">
                  {item.description}
                </p>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
