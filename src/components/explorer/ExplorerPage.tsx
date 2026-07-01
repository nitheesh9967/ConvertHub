'use client';

import { useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import ViewModeToggle from './ViewModeToggle';
import PlotInfoPanel from './PlotInfoPanel';
import type { PlotData, ViewMode } from '@/types/property';

// Dynamic import with SSR disabled
const LandExplorer = dynamic(() => import('./LandExplorer'), {
  ssr: false,
  loading: () => null,
});

// ─── Loading Screen ─────────────────────────────────────────────────────────

function ExplorerLoading({ isVisible }: { isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0e1a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          <motion.div
            className="relative w-12 h-12 mb-6"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#C9A96E] border-r-[#C9A96E]/30" />
            <div className="absolute inset-2 rounded-full border border-transparent border-b-[#C9A96E]/50" />
          </motion.div>
          <p className="text-[#C9A96E]/80 text-sm tracking-[0.3em] uppercase font-light">
            Loading Explorer
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Header ─────────────────────────────────────────────────────────────────

interface ExplorerHeaderProps {
  developmentName: string;
  onBack: () => void;
}

function ExplorerHeader({ developmentName, onBack }: ExplorerHeaderProps) {
  return (
    <motion.div
      className="absolute top-0 left-0 right-0 z-30 px-6 py-4"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full backdrop-blur-xl bg-black/30 border border-white/10 flex items-center justify-center hover:bg-black/50 transition-colors cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="text-white text-lg font-bold tracking-wide">{developmentName}</h1>
          <p className="text-white/40 text-xs tracking-wider">Interactive 3D Explorer</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main ExplorerPage ──────────────────────────────────────────────────────

export default function ExplorerPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('satellite');
  const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Hide loading after initial mount delay
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handlePlotSelect = useCallback((plot: PlotData) => {
    setSelectedPlot(plot);
    setIsPanelOpen(true);
  }, []);

  const handleClosePanel = useCallback(() => {
    setIsPanelOpen(false);
    // Delay clearing the plot data so the exit animation completes
    setTimeout(() => setSelectedPlot(null), 400);
  }, []);

  const handleBack = useCallback(() => {
    window.history.back();
  }, []);

  const handleViewModeChange = useCallback((mode: ViewMode) => {
    setViewMode(mode);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a0e1a]">
      {/* Loading */}
      <ExplorerLoading isVisible={isLoading} />

      {/* 3D Scene */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1 }}
      >
        <LandExplorer
          viewMode={viewMode}
          selectedPlotId={selectedPlot?.id ?? null}
          onPlotSelect={handlePlotSelect}
        />
      </motion.div>

      {/* Header */}
      {!isLoading && (
        <ExplorerHeader
          developmentName="TerraVista Hills"
          onBack={handleBack}
        />
      )}

      {/* View mode toggle */}
      {!isLoading && (
        <ViewModeToggle
          activeMode={viewMode}
          onModeChange={handleViewModeChange}
        />
      )}

      {/* Plot info panel */}
      <PlotInfoPanel
        plot={selectedPlot}
        isOpen={isPanelOpen}
        onClose={handleClosePanel}
      />

      {/* Quick stats bar */}
      {!isLoading && !isPanelOpen && (
        <motion.div
          className="absolute top-4 right-24 z-20"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="backdrop-blur-xl bg-black/30 border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-6">
            <div className="text-center">
              <p className="text-[#C9A96E] text-lg font-bold">12</p>
              <p className="text-white/40 text-[10px] uppercase tracking-wider">Total</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <p className="text-[#2D5A45] text-lg font-bold">7</p>
              <p className="text-white/40 text-[10px] uppercase tracking-wider">Available</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <p className="text-[#C9A96E] text-lg font-bold">2</p>
              <p className="text-white/40 text-[10px] uppercase tracking-wider">Reserved</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <p className="text-[#8B4513] text-lg font-bold">3</p>
              <p className="text-white/40 text-[10px] uppercase tracking-wider">Sold</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
