'use client';

import { motion } from 'framer-motion';
import type { ViewMode } from '@/types/property';

// ─── View Mode Config ───────────────────────────────────────────────────────

interface ViewModeConfig {
  id: ViewMode;
  label: string;
  icon: React.ReactNode;
}

const viewModes: ViewModeConfig[] = [
  {
    id: 'satellite',
    label: 'Satellite',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
  {
    id: 'masterplan',
    label: 'Master Plan',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: 'terrain',
    label: 'Terrain',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 3l4 8 5-5 5 15H2L8 3z" />
      </svg>
    ),
  },
  {
    id: 'night',
    label: 'Night',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
  },
];

// ─── Props ──────────────────────────────────────────────────────────────────

interface ViewModeToggleProps {
  activeMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function ViewModeToggle({ activeMode, onModeChange }: ViewModeToggleProps) {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-1 backdrop-blur-xl bg-black/40 border border-white/10 rounded-full px-2 py-2 shadow-2xl shadow-black/30">
        {viewModes.map((mode) => {
          const isActive = activeMode === mode.id;
          return (
            <motion.button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`
                relative flex items-center gap-2 px-4 py-2.5 rounded-full
                text-sm font-medium transition-colors duration-200 cursor-pointer
                ${isActive ? 'text-[#0a0e1a]' : 'text-white/70 hover:text-white'}
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#C9A96E] to-[#E8D5A3] rounded-full"
                  layoutId="activeViewMode"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {mode.icon}
                <span className="hidden sm:inline">{mode.label}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
