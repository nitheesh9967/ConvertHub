'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import HeroOverlay from './HeroOverlay';

// Dynamic import with SSR disabled for 3D canvas
const TerrainScene = dynamic(() => import('./TerrainScene'), {
  ssr: false,
  loading: () => null, // We handle loading state ourselves
});

// ─── Luxury Loading Screen ──────────────────────────────────────────────────

function LoadingScreen({ isVisible }: { isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0e1a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Gold spinner */}
          <motion.div
            className="relative w-16 h-16 mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#C9A96E] border-r-[#C9A96E]/40" />
            <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-[#C9A96E]/60 border-l-[#C9A96E]/20" />
            <div className="absolute inset-4 rounded-full border border-transparent border-t-[#C9A96E]/40" />
          </motion.div>

          {/* Loading text */}
          <motion.div className="text-center">
            <motion.p
              className="text-[#C9A96E] text-sm tracking-[0.4em] uppercase font-light mb-2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Loading Experience
            </motion.p>
            <motion.div className="flex gap-1 justify-center mt-3">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]"
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Subtle bottom gradient line */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main CinematicHero ─────────────────────────────────────────────────────

export default function CinematicHero() {
  const [isLoading, setIsLoading] = useState(true);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    // Minimum loading duration for the luxury feel
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    // Delay overlay slightly after loading screen fades
    const overlayTimer = setTimeout(() => {
      setShowOverlay(true);
    }, 3200);

    return () => {
      clearTimeout(loadingTimer);
      clearTimeout(overlayTimer);
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#0a0e1a]">
      {/* Loading screen */}
      <LoadingScreen isVisible={isLoading} />

      {/* 3D Terrain (always mounted, loads in background) */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <TerrainScene />
      </motion.div>

      {/* UI Overlay */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <HeroOverlay />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
