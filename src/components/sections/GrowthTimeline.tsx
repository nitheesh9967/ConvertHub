'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const milestones = [
  {
    year: '2019',
    event: 'Amazon announces largest campus globally in Hyderabad — 9.5 acres in Financial District',
  },
  {
    year: '2020',
    event: 'Hyderabad tops India in office space absorption despite pandemic, IT sector grows 12%',
  },
  {
    year: '2021',
    event: 'Regional Ring Road Phase 1 completed, connecting 11 radial roads across the city',
  },
  {
    year: '2022',
    event: 'Apple opens operations in Hyderabad, land prices in western corridor surge 30%',
  },
  {
    year: '2023',
    event: 'Metro Phase 2 construction begins, connecting Financial District to Old City',
  },
  {
    year: '2024',
    event: 'Pharma City land acquisition completed — 19,000 acres, Asia\'s largest pharma cluster',
  },
  {
    year: '2025',
    event: 'Pharma City Phase 1 opens, Aerospace Park operational — land values double in Shamshabad',
  },
];

export default function GrowthTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative bg-[#0B0B0B] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          label="GROWTH TRAJECTORY"
          title="Hyderabad's Rise as an Investment Hub"
          subtitle="A city that has consistently delivered exceptional returns for land investors"
        />

        {/* Timeline */}
        <div ref={ref} className="relative">
          {/* Gold connecting line */}
          <div className="absolute left-[23px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-[#C8A96B]/60 via-[#C8A96B]/30 to-transparent sm:left-1/2 sm:-translate-x-px" />

          {milestones.map((milestone, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative mb-10 flex items-start gap-6 last:mb-0 sm:gap-0 ${
                  isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-[19px] top-1.5 z-10 h-[9px] w-[9px] rounded-full border border-[#C8A96B] bg-[#0B0B0B] sm:left-1/2 sm:-translate-x-1/2">
                  <div className="absolute inset-[2px] rounded-full bg-[#C8A96B]" />
                </div>

                {/* Content */}
                <div
                  className={`ml-12 sm:ml-0 sm:w-1/2 ${
                    isLeft ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:text-left'
                  }`}
                >
                  <span className="font-[family-name:var(--font-playfair)] text-2xl font-light text-[#C8A96B]">
                    {milestone.year}
                  </span>
                  <p className="mt-2 text-[13px] font-light leading-relaxed text-[#D8D2C8]">
                    {milestone.event}
                  </p>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
