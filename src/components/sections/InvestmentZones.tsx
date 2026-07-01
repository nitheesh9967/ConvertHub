'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassPanel from '@/components/ui/GlassPanel';
import { investmentZones } from '@/data/zones';
import { type InvestmentZone } from '@/types/property';

type SortKey = 'appreciation' | 'price';

function formatPricePerSqYd(price: number): string {
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)}L`;
  }
  return `₹${(price / 1000).toFixed(0)}K`;
}

const statusBadge: Record<'established' | 'emerging' | 'upcoming', { label: string; className: string }> = {
  established: {
    label: 'Established',
    className: 'bg-[rgba(31,77,61,0.35)] text-[#9CCCB8]',
  },
  emerging: {
    label: 'Emerging',
    className: 'bg-[rgba(200,169,107,0.2)] text-[#DFC899]',
  },
  upcoming: {
    label: 'Upcoming',
    className: 'bg-[rgba(140,100,180,0.2)] text-[#C8A8E0]',
  },
};

export default function InvestmentZones() {
  const [sortBy, setSortBy] = useState<SortKey>('appreciation');
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const sorted = [...investmentZones].sort((a, b) => {
    if (sortBy === 'appreciation') return b.appreciation5Year - a.appreciation5Year;
    return a.avgPricePerSqYd - b.avgPricePerSqYd;
  });

  return (
    <section className="relative bg-[#0B0B0B] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="INVESTMENT CORRIDORS"
          title="Explore Hyderabad's Growth Zones"
          subtitle="Each zone presents a unique investment profile — from established hotspots to high-growth emerging corridors"
        />

        {/* Sort controls */}
        <div className="mb-10 flex items-center justify-center gap-3">
          <span className="text-[11px] uppercase tracking-[0.1em] text-[#8A8580]">
            Sort by
          </span>
          <button
            type="button"
            onClick={() => setSortBy('appreciation')}
            className={`rounded-lg px-4 py-2 text-[11px] uppercase tracking-[0.08em] transition-all duration-300 ${
              sortBy === 'appreciation'
                ? 'bg-[rgba(200,169,107,0.15)] text-[#C8A96B]'
                : 'bg-[rgba(255,255,255,0.03)] text-[#8A8580] hover:text-[#D8D2C8]'
            }`}
          >
            Appreciation
          </button>
          <button
            type="button"
            onClick={() => setSortBy('price')}
            className={`rounded-lg px-4 py-2 text-[11px] uppercase tracking-[0.08em] transition-all duration-300 ${
              sortBy === 'price'
                ? 'bg-[rgba(200,169,107,0.15)] text-[#C8A96B]'
                : 'bg-[rgba(255,255,255,0.03)] text-[#8A8580] hover:text-[#D8D2C8]'
            }`}
          >
            Price
          </button>
        </div>

        {/* Zone cards */}
        <div ref={ref} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((zone, i) => {
            const statusType = zone.appreciation5Year > 150 ? 'emerging' : 'established';
            const badge = statusBadge[statusType as 'established' | 'emerging' | 'upcoming'];
            return (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link href={`/properties?zone=${zone.slug}`}>
                  <GlassPanel
                    intensity="subtle"
                    className="group h-full cursor-pointer p-6 transition-all duration-500 hover:border-[rgba(200,169,107,0.2)] hover:bg-[rgba(255,255,255,0.04)]"
                  >
                    {/* Header */}
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h3 className="font-[family-name:var(--font-playfair)] text-lg font-normal text-[#F6F2EB]">
                          {zone.name}
                        </h3>
                        <p className="mt-1 text-[12px] text-[#8A8580]">
                          {zone.description}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    {/* Metrics */}
                    <div className="mb-4 flex items-end gap-6 border-t border-[rgba(255,255,255,0.05)] pt-4">
                      <div>
                        <p className="font-[family-name:var(--font-playfair)] text-xl font-light text-[#C8A96B]">
                          {formatPricePerSqYd(zone.avgPricePerSqYd)}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#8A8580]">avg / sq.yd</p>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-playfair)] text-xl font-light text-[#9CCCB8]">
                          {zone.appreciation5Year}%
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#8A8580]">5-yr growth</p>
                      </div>
                    </div>

                    {/* Infrastructure tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {zone.infrastructure.slice(0, 3).map((infra) => (
                        <span
                          key={infra}
                          className="rounded bg-[rgba(255,255,255,0.04)] px-2 py-0.5 text-[10px] text-[#8A8580]"
                        >
                          {infra}
                        </span>
                      ))}
                    </div>
                  </GlassPanel>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
