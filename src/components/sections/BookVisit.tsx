'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import SectionHeading from '@/components/ui/SectionHeading';
import MagneticButton from '@/components/ui/MagneticButton';
import GlassPanel from '@/components/ui/GlassPanel';
import { investmentZones } from '@/data/zones';

export default function BookVisit() {
  const { ref, isInView } = useScrollAnimation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const inputClass =
    'w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] px-5 py-3.5 text-[14px] text-[var(--ivory)] font-light placeholder:text-[var(--warm-gray)]/50 outline-none backdrop-blur-md transition-all duration-300 focus:border-[var(--gold)]/40 focus:bg-[rgba(255,255,255,0.04)] focus:ring-1 focus:ring-[var(--gold)]/20';

  return (
    <section id="book-visit" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-16 lg:grid-cols-2 lg:gap-24"
        >
          {/* Left Column - Content */}
          <div className="flex flex-col justify-center">
            <SectionHeading
              label="EXPERIENCE IN PERSON"
              title="Book a Premium Site Visit"
              subtitle="Our relationship managers will personally guide you through our developments, providing detailed insights into the investment potential."
              alignment="left"
            />
            
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/20 bg-[var(--gold)]/5 text-[var(--gold)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
                    <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-[family-name:var(--font-playfair)] text-lg text-[var(--ivory)]">Chauffeur Driven Tours</h4>
                  <p className="mt-1 text-sm font-light text-[var(--warm-gray)]">Complimentary pick-up and drop from anywhere in Hyderabad.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/20 bg-[var(--gold)]/5 text-[var(--gold)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-[family-name:var(--font-playfair)] text-lg text-[var(--ivory)]">Flexible Timings</h4>
                  <p className="mt-1 text-sm font-light text-[var(--warm-gray)]">Schedule a visit at your convenience, 7 days a week.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="relative">
            {/* Decorative background glow */}
            <div className="absolute inset-0 -m-8 bg-[var(--gold)]/5 blur-[80px]" />
            
            <GlassPanel intensity="panel" className="relative p-8 sm:p-10">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center py-12 text-center"
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10 text-[var(--gold)]">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-playfair)] text-2xl text-[var(--ivory)]">Request Received</h3>
                  <p className="text-[15px] font-light text-[var(--warm-gray)]">
                    Our relationship manager will contact you shortly to confirm your visit.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-[family-name:var(--font-space)] text-[10px] tracking-widest text-[var(--warm-gray)]/80 uppercase">Name</label>
                      <input type="text" required placeholder="John Doe" className={inputClass} />
                    </div>
                    <div>
                      <label className="mb-2 block font-[family-name:var(--font-space)] text-[10px] tracking-widest text-[var(--warm-gray)]/80 uppercase">Phone</label>
                      <input type="tel" required placeholder="+91 XXXXX XXXXX" className={inputClass} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="mb-2 block font-[family-name:var(--font-space)] text-[10px] tracking-widest text-[var(--warm-gray)]/80 uppercase">Email</label>
                    <input type="email" required placeholder="john@example.com" className={inputClass} />
                  </div>

                  <div>
                    <label className="mb-2 block font-[family-name:var(--font-space)] text-[10px] tracking-widest text-[var(--warm-gray)]/80 uppercase">Preferred Zone</label>
                    <select required className={`${inputClass} appearance-none`}>
                      <option value="" disabled selected hidden>Select an investment zone</option>
                      {investmentZones.map((zone) => (
                        <option key={zone.id} value={zone.slug} className="bg-[var(--obsidian)] text-[var(--ivory)]">{zone.name}</option>
                      ))}
                      <option value="any" className="bg-[var(--obsidian)] text-[var(--ivory)]">Not sure yet</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block font-[family-name:var(--font-space)] text-[10px] tracking-widest text-[var(--warm-gray)]/80 uppercase">Preferred Date</label>
                    <input type="date" required className={`${inputClass} [&::-webkit-calendar-picker-indicator]:invert`} />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full overflow-hidden rounded-xl bg-[var(--gold)] px-6 py-4 text-[13px] font-medium tracking-wide text-[var(--obsidian)] transition-all duration-300 hover:bg-[var(--gold-light)] disabled:opacity-70 uppercase font-[family-name:var(--font-space)]"
                    >
                      {isSubmitting ? 'Processing...' : 'Confirm Site Visit'}
                    </button>
                  </div>
                </form>
              )}
            </GlassPanel>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
