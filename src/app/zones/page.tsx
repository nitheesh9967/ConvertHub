'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassPanel from '@/components/ui/GlassPanel';
import { investmentZones } from '@/data/zones';

export default function ZonesPage() {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="INVESTMENT CORRIDORS"
          title="Hyderabad Growth Zones"
          subtitle="Explore the most promising investment destinations in India's fastest growing metropolitan region."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {investmentZones.map((zone, i) => (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link href={`/properties?zone=${zone.slug}`} className="group block h-full">
                <GlassPanel intensity="panel" className="flex h-full flex-col overflow-hidden transition-all duration-500 hover:border-[var(--gold)]/30 hover:bg-[rgba(255,255,255,0.06)]">
                  
                  {/* Image Header */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={zone.image}
                      alt={zone.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--obsidian)] via-[var(--obsidian)]/20 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <h3 className="font-[family-name:var(--font-playfair)] text-2xl tracking-wide text-[var(--ivory)]">{zone.name}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-6 text-[13px] font-light leading-relaxed text-[var(--warm-gray)] line-clamp-3">
                      {zone.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="font-[family-name:var(--font-space)] text-[9px] uppercase tracking-widest text-[var(--warm-gray)]/60">5Y Appreciation</p>
                        <p className="mt-1 font-medium text-[var(--emerald-light)]">+{zone.appreciation5Year}%</p>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-space)] text-[9px] uppercase tracking-widest text-[var(--warm-gray)]/60">Avg Price</p>
                        <p className="mt-1 font-medium text-[var(--ivory)]">₹{zone.avgPricePerSqYd.toLocaleString('en-IN')}/sqyd</p>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-space)] text-[9px] uppercase tracking-widest text-[var(--warm-gray)]/60">ORR Distance</p>
                        <p className="mt-1 font-medium text-[var(--ivory)]">{zone.orrDistance}</p>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-space)] text-[9px] uppercase tracking-widest text-[var(--warm-gray)]/60">Airport</p>
                        <p className="mt-1 font-medium text-[var(--ivory)]">{zone.airportDistance}</p>
                      </div>
                    </div>

                    <div className="mt-auto space-y-4 border-t border-[rgba(255,255,255,0.05)] pt-5">
                      <div>
                        <p className="mb-2 font-[family-name:var(--font-space)] text-[9px] uppercase tracking-widest text-[var(--gold)]">Key Infrastructure</p>
                        <div className="flex flex-wrap gap-2">
                          {zone.infrastructure.slice(0, 3).map(item => (
                            <span key={item} className="rounded-sm bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[11px] font-light text-[var(--warm-gray)]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-2 font-[family-name:var(--font-space)] text-[9px] uppercase tracking-widest text-[var(--gold)]">IT Parks Nearby</p>
                        <div className="flex flex-wrap gap-2">
                          {zone.itParksNearby.slice(0, 2).map(item => (
                            <span key={item} className="rounded-sm bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[11px] font-light text-[var(--warm-gray)]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </GlassPanel>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
