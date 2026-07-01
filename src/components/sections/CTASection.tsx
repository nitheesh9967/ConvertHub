'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import MagneticButton from '@/components/ui/MagneticButton';
import SectionHeading from '@/components/ui/SectionHeading';

export default function CTASection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="relative overflow-hidden py-32">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--obsidian)] via-[var(--emerald)]/20 to-[var(--obsidian)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,107,0.05)_0%,transparent_60%)]" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[var(--gold)]/40 blur-[1px]"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        ref={ref}
        className="relative mx-auto max-w-4xl px-6 text-center lg:px-8"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <SectionHeading
          label="TAKE THE NEXT STEP"
          title="Your Land Investment Journey Begins Here"
          subtitle="Join 500+ investors who have discovered Hyderabad's premium land opportunities through TerraVista."
          alignment="center"
        />

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <MagneticButton variant="primary" size="lg" href="/properties">
            Explore Properties
          </MagneticButton>
          <MagneticButton variant="secondary" size="lg" href="#book-visit">
            Book Site Visit
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
