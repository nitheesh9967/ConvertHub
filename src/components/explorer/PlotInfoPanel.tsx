'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { PlotData } from '@/types/property';
import { formatPrice, STATUS_LABELS, STATUS_COLORS } from '@/types/property';

// ─── Props ──────────────────────────────────────────────────────────────────

interface PlotInfoPanelProps {
  plot: PlotData | null;
  isOpen: boolean;
  onClose: () => void;
}

// ─── Info Row ───────────────────────────────────────────────────────────────

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-white/5">
      <span className="text-white/50 text-sm">{label}</span>
      <span className="text-white font-medium text-sm">{value}</span>
    </div>
  );
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function PlotInfoPanel({ plot, isOpen, onClose }: PlotInfoPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && plot && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
          >
            <div className="h-full backdrop-blur-2xl bg-[#0a0e1a]/90 border-l border-white/10 flex flex-col overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <div>
                  <h2 className="text-white text-xl font-bold">{plot.plotNumber}</h2>
                  <p className="text-white/50 text-sm mt-0.5">{plot.zone}</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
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
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Status badge */}
              <div className="px-6 py-4">
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: STATUS_COLORS[plot.status] + '20',
                    color: STATUS_COLORS[plot.status],
                    border: `1px solid ${STATUS_COLORS[plot.status]}40`,
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: STATUS_COLORS[plot.status] }}
                  />
                  {STATUS_LABELS[plot.status]}
                </div>
              </div>

              {/* Price */}
              <div className="px-6 py-4 mx-6 rounded-2xl bg-gradient-to-br from-[#C9A96E]/10 to-[#C9A96E]/5 border border-[#C9A96E]/20 mb-4">
                <p className="text-[#C9A96E]/60 text-xs uppercase tracking-widest mb-1">Price</p>
                <p className="text-[#C9A96E] text-3xl font-bold">{formatPrice(plot.price)}</p>
                <p className="text-white/40 text-sm mt-1">
                  {formatPrice(plot.pricePerSqFt)} per sq ft
                </p>
              </div>

              {/* Details */}
              <div className="px-6 flex-1">
                <h3 className="text-white/30 text-xs uppercase tracking-widest mb-3">
                  Plot Details
                </h3>
                <InfoRow label="Plot Area" value={`${plot.area.toLocaleString()} sq ft`} />
                <InfoRow
                  label="Dimensions"
                  value={`${plot.dimensions.width}' × ${plot.dimensions.depth}'`}
                />
                <InfoRow label="Facing" value={plot.facing} />
                <InfoRow label="Zone" value={plot.zone} />

                {/* Features */}
                {plot.features.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-white/30 text-xs uppercase tracking-widest mb-3">
                      Features
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {plot.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1.5 rounded-full text-xs text-white/70 bg-white/5 border border-white/10"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* CTA Buttons */}
              <div className="p-6 border-t border-white/10 space-y-3">
                <button
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C9A96E] to-[#E8D5A3] text-[#0a0e1a] font-semibold text-sm tracking-wide hover:shadow-lg hover:shadow-[#C9A96E]/30 transition-all cursor-pointer"
                  disabled={plot.status === 'sold'}
                >
                  {plot.status === 'sold' ? 'Sold Out' : 'Book Site Visit'}
                </button>
                <button className="w-full py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-all cursor-pointer">
                  Add to Compare
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
