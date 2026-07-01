'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassPanel from '@/components/ui/GlassPanel';

interface TestimonialItem {
  id: string;
  name: string;
  zone: string;
  year: string;
  returnPct: number;
  quote: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rajesh K.',
    zone: 'Kokapet',
    year: '2021',
    returnPct: 68,
    quote:
      'Invested in 2021 at ₹55K/sq.yd — today it\'s ₹95K. TerraVista\'s team guided me through every step. The HMDA approvals were transparent and the ROI speaks for itself.',
  },
  {
    id: 't2',
    name: 'Priya M.',
    zone: 'Adibatla',
    year: '2020',
    returnPct: 145,
    quote:
      'What started as a ₹30L investment is now worth over ₹70L. The Aerospace Park development was the catalyst. TerraVista identified this corridor before anyone else.',
  },
  {
    id: 't3',
    name: 'Vikram S.',
    zone: 'Financial District',
    year: '2022',
    returnPct: 42,
    quote:
      'The 3D tour feature let me explore my plot from Bangalore itself. Exceptional documentation, RERA verified, and the appreciation has been consistent quarter over quarter.',
  },
  {
    id: 't4',
    name: 'Deepika N.',
    zone: 'Shamshabad',
    year: '2019',
    returnPct: 180,
    quote:
      'Near the airport corridor — bought when it was ₹18K/sq.yd. Today it crosses ₹50K. TerraVista\'s market analysis was spot-on. Building my farmhouse there now.',
  },
  {
    id: 't5',
    name: 'Arjun T.',
    zone: 'Tellapur',
    year: '2021',
    returnPct: 75,
    quote:
      'IT corridor proximity and the Regional Ring Road access made Tellapur an obvious choice. TerraVista made the buying process feel premium — like it should be for this investment class.',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAutoScroll();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startAutoScroll]);

  const goTo = (index: number) => {
    setCurrent(index);
    startAutoScroll();
  };

  const t = testimonials[current];

  return (
    <section className="relative bg-[#0B0B0B] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          label="CLIENT STORIES"
          title="Trusted by Hyderabad's Smart Investors"
          subtitle="Real returns, real stories — from investors who chose TerraVista"
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <GlassPanel intensity="panel" className="relative overflow-hidden p-8 sm:p-12">
            {/* Large quote mark */}
            <div className="absolute -top-2 left-6 font-[family-name:var(--font-playfair)] text-[120px] font-light leading-none text-[#C8A96B]/10 select-none sm:left-10">
              &ldquo;
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                {/* Quote */}
                <p className="mb-8 font-[family-name:var(--font-inter)] text-[15px] font-light leading-relaxed text-[#D8D2C8] sm:text-[17px]">
                  {t.quote}
                </p>

                {/* Author info */}
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-[family-name:var(--font-playfair)] text-lg font-normal text-[#F6F2EB]">
                    {t.name}
                  </span>
                  <span className="h-4 w-px bg-[rgba(255,255,255,0.15)]" />
                  <span className="text-[12px] text-[#8A8580]">
                    Invested in {t.zone}, {t.year}
                  </span>
                  <span className="h-4 w-px bg-[rgba(255,255,255,0.15)]" />
                  <span className="font-[family-name:var(--font-space)] text-[13px] text-[#9CCCB8]">
                    +{t.returnPct}% returns
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </GlassPanel>
        </motion.div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === current
                  ? 'w-8 bg-[#C8A96B]'
                  : 'w-1.5 bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.25)]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
