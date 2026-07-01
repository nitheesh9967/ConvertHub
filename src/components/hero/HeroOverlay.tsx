'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// ─── Magnetic Button ────────────────────────────────────────────────────────

interface MagneticButtonProps {
  children: React.ReactNode;
  variant: 'primary' | 'secondary';
  onClick?: () => void;
}

function MagneticButton({ children, variant, onClick }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) * 0.15);
      y.set((e.clientY - centerY) * 0.15);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const isPrimary = variant === 'primary';

  return (
    <motion.button
      ref={buttonRef}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={`
        relative px-8 py-4 rounded-full font-semibold text-base tracking-wide
        transition-all duration-300 cursor-pointer overflow-hidden
        ${
          isPrimary
            ? 'bg-gradient-to-r from-[#C9A96E] to-[#E8D5A3] text-[#1a1a2e] shadow-lg shadow-[#C9A96E]/30 hover:shadow-xl hover:shadow-[#C9A96E]/50'
            : 'bg-white/10 text-white border border-white/30 backdrop-blur-md hover:bg-white/20 hover:border-[#C9A96E]/50'
        }
      `}
    >
      <span className="relative z-10">{children}</span>
      {isPrimary && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#E8D5A3] to-[#C9A96E]"
          initial={{ x: '-100%' }}
          whileHover={{ x: '0%' }}
          transition={{ duration: 0.4 }}
        />
      )}
    </motion.button>
  );
}

// ─── Animated Word ──────────────────────────────────────────────────────────

interface AnimatedWordProps {
  word: string;
  index: number;
  totalDelay: number;
}

function AnimatedWord({ word, index, totalDelay }: AnimatedWordProps) {
  return (
    <motion.span
      className="inline-block mr-[0.3em]"
      initial={{ opacity: 0, y: 40, rotateX: -40 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        duration: 0.7,
        delay: totalDelay + index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {word}
    </motion.span>
  );
}

// ─── Scroll Indicator ───────────────────────────────────────────────────────

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3.5, duration: 1 }}
    >
      <span className="text-white/60 text-xs tracking-[0.3em] uppercase font-light">
        Scroll to explore
      </span>
      <motion.div
        className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5"
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
      <motion.svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="text-white/40"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M6 9l6 6 6-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </motion.div>
  );
}

// ─── Main Overlay ───────────────────────────────────────────────────────────

const headlineWords = ['Discover', 'Land', 'Beyond', 'Imagination'];

export default function HeroOverlay() {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
      {/* Gradient overlays for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Content */}
      <div className="relative text-center px-6 max-w-4xl mx-auto pointer-events-auto">
        {/* Glassmorphic container */}
        <motion.div
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl px-8 py-12 md:px-16 md:py-16 shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative line */}
          <motion.div
            className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent mx-auto mb-6"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          />

          {/* Tagline */}
          <motion.p
            className="text-[#C9A96E] text-sm md:text-base tracking-[0.35em] uppercase font-light mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            TerraVista Estates
          </motion.p>

          {/* Headline */}
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            style={{ perspective: '600px' }}
          >
            {headlineWords.map((word, i) => (
              <AnimatedWord key={word} word={word} index={i} totalDelay={1.3} />
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            className="text-white/70 text-lg md:text-xl lg:text-2xl font-light max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            Premium plots in India&apos;s most sought-after locations
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
          >
            <MagneticButton variant="primary">Explore Properties</MagneticButton>
            <MagneticButton variant="secondary">Virtual Tour</MagneticButton>
          </motion.div>

          {/* Decorative bottom line */}
          <motion.div
            className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent mx-auto mt-10"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.8, delay: 3.0 }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </div>
  );
}
