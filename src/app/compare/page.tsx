'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { properties } from '@/data/properties';
import { useFormatPrice } from '@/hooks/useFormatPrice';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassPanel from '@/components/ui/GlassPanel';
import type { Property } from '@/types/property';

const MAX_COMPARE = 3;

function getZoneName(p: Property): string {
  const addr = p.location.address.toLowerCase();
  if (addr.includes('kokapet')) return 'Kokapet';
  if (addr.includes('financial district')) return 'Financial District';
  if (addr.includes('gachibowli')) return 'Gachibowli';
  if (addr.includes('shamshabad')) return 'Shamshabad';
  if (addr.includes('narsingi')) return 'Narsingi';
  if (addr.includes('kompally')) return 'Kompally';
  if (addr.includes('tellapur')) return 'Tellapur';
  return p.location.city;
}

function getOrrDistance(p: Property): string {
  const addr = p.location.address.toLowerCase();
  if (addr.includes('kokapet') || addr.includes('financial')) return '2 km';
  if (addr.includes('gachibowli') || addr.includes('narsingi')) return '1 km';
  if (addr.includes('shamshabad')) return '3 km';
  return '5-8 km';
}

function getAirportDistance(p: Property): string {
  const addr = p.location.address.toLowerCase();
  if (addr.includes('shamshabad')) return '8 km';
  if (addr.includes('kokapet') || addr.includes('financial')) return '28 km';
  if (addr.includes('gachibowli') || addr.includes('narsingi')) return '30 km';
  return '25-35 km';
}

function getLegalStatus(p: Property): string {
  const amenities = p.amenities.join(' ').toLowerCase();
  if (amenities.includes('hmda') && amenities.includes('rera')) return 'HMDA + RERA';
  if (amenities.includes('hmda')) return 'HMDA Approved';
  if (amenities.includes('dtcp')) return 'DTCP Approved';
  return 'Clear Title';
}

function getAppreciation(p: Property): string {
  if (p.roiEstimate >= 20) return '30-40%';
  if (p.roiEstimate >= 15) return '20-30%';
  if (p.roiEstimate >= 10) return '15-20%';
  return '10-15%';
}

const comparisonFields: { key: string; label: string; getValue: (p: Property) => string }[] = [
  {
    key: 'price',
    label: 'Price',
    getValue: (p) => {
      if (p.price >= 10000000) return `₹${(p.price / 10000000).toFixed(1)} Cr`;
      if (p.price >= 100000) return `₹${(p.price / 100000).toFixed(1)} Lakh`;
      return `₹${p.price.toLocaleString('en-IN')}`;
    },
  },
  {
    key: 'area',
    label: 'Area',
    getValue: (p) =>
      p.areaUnit === 'acre'
        ? `${p.area} ${p.areaUnit}`
        : p.areaUnit === 'sqyd'
          ? `${p.area.toLocaleString('en-IN')} sq yd`
          : `${p.area.toLocaleString('en-IN')} sqft`,
  },
  {
    key: 'pricePerUnit',
    label: 'Price / sq yd',
    getValue: (p) => `₹${p.pricePerSqYd.toLocaleString('en-IN')}`,
  },
  {
    key: 'zone',
    label: 'Zone',
    getValue: (p) => getZoneName(p),
  },
  {
    key: 'orrDistance',
    label: 'ORR Distance',
    getValue: (p) => getOrrDistance(p),
  },
  {
    key: 'airportDistance',
    label: 'Airport Distance',
    getValue: (p) => getAirportDistance(p),
  },
  {
    key: 'roi',
    label: 'Est. ROI',
    getValue: (p) => `${p.roiEstimate}%`,
  },
  {
    key: 'legalStatus',
    label: 'Legal Status',
    getValue: (p) => getLegalStatus(p),
  },
  {
    key: 'appreciation',
    label: '2-Year Appreciation',
    getValue: (p) => getAppreciation(p),
  },
  {
    key: 'type',
    label: 'Type',
    getValue: (p) => p.type.charAt(0).toUpperCase() + p.type.slice(1),
  },
  {
    key: 'status',
    label: 'Status',
    getValue: (p) => p.status.charAt(0).toUpperCase() + p.status.slice(1),
  },
  {
    key: 'facing',
    label: 'Facing',
    getValue: (p) => p.features.facing,
  },
  {
    key: 'roadWidth',
    label: 'Road Width',
    getValue: (p) => p.features.roadWidth,
  },
  {
    key: 'waterSource',
    label: 'Water Source',
    getValue: (p) => p.features.waterSource,
  },
  {
    key: 'development',
    label: 'Development',
    getValue: (p) => p.developmentName,
  },
  {
    key: 'amenities',
    label: 'Amenities',
    getValue: (p) => `${p.amenities.length} amenities`,
  },
];

function getBestIndex(field: string, selected: Property[]): number | null {
  if (selected.length < 2) return null;
  switch (field) {
    case 'price':
      return selected.reduce(
        (best, p, i) => (p.price < selected[best].price ? i : best),
        0
      );
    case 'area': {
      const areas = selected.map((p) =>
        p.areaUnit === 'acre'
          ? p.area * 43560
          : p.area
      );
      return areas.reduce(
        (best, a, i) => (a > areas[best] ? i : best),
        0
      );
    }
    case 'pricePerUnit':
      return selected.reduce(
        (best, p, i) =>
          p.pricePerSqYd < selected[best].pricePerSqYd ? i : best,
        0
      );
    case 'roi':
      return selected.reduce(
        (best, p, i) =>
          p.roiEstimate > selected[best].roiEstimate ? i : best,
        0
      );
    default:
      return null;
  }
}

export default function ComparePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const { formatPrice } = useFormatPrice();

  const selectedProperties = useMemo(
    () =>
      selectedIds
        .map((id) => properties.find((p) => p.id === id))
        .filter((p): p is Property => !!p),
    [selectedIds]
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return properties
      .filter(
        (p) =>
          !selectedIds.includes(p.id) &&
          (p.title.toLowerCase().includes(q) ||
            p.location.city.toLowerCase().includes(q) ||
            p.location.address.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [searchQuery, selectedIds]);

  const addProperty = (id: string) => {
    if (selectedIds.length < MAX_COMPARE && !selectedIds.includes(id)) {
      setSelectedIds((prev) => [...prev, id]);
    }
    setSearchQuery('');
    setShowDropdown(false);
  };

  const removeProperty = (id: string) => {
    setSelectedIds((prev) => prev.filter((pid) => pid !== id));
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="INVESTMENT ANALYSIS"
          title="Compare Investment Opportunities"
          subtitle="Select up to 3 Hyderabad properties for a detailed side-by-side comparison"
        />

        {/* Selected Properties Header */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {selectedProperties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]"
            >
              <div className="relative h-44">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <button
                  onClick={() => removeProperty(property.id)}
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-red-500/70 text-sm text-white backdrop-blur-sm transition-colors hover:bg-red-500"
                  aria-label={`Remove ${property.title} from comparison`}
                >
                  ✕
                </button>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="line-clamp-1 text-sm font-light text-white">
                    {property.title}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <p className="font-[family-name:var(--font-playfair)] text-lg font-light text-[var(--gold)]">
                      {formatPrice(property.price)}
                    </p>
                    <span className="font-[family-name:var(--font-space)] text-[10px] tracking-wider text-white/50">
                      {getZoneName(property)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Add Property Card */}
          {selectedIds.length < MAX_COMPARE && (
            <div className="relative">
              <div
                className="flex h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.01] transition-all duration-300 hover:border-[var(--gold)]/30 hover:bg-white/[0.03]"
                onClick={() => setShowDropdown(true)}
                role="button"
                tabIndex={0}
                aria-label="Add property to compare"
                onKeyDown={(e) => e.key === 'Enter' && setShowDropdown(true)}
              >
                <span className="mb-2 text-3xl text-white/20">+</span>
                <span className="font-[family-name:var(--font-space)] text-[10px] tracking-[0.3em] text-[var(--warm-gray)]/50 uppercase">
                  Add Property
                </span>
              </div>

              {/* Search Dropdown */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute left-0 right-0 top-full z-20 mt-2 rounded-xl border border-white/10 bg-[var(--obsidian)] p-3 shadow-2xl"
                  >
                    <input
                      type="text"
                      placeholder="Search properties or zones..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="mb-2 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-[var(--gold)]/40"
                      autoFocus
                      aria-label="Search properties to compare"
                    />
                    <div className="max-h-48 overflow-y-auto">
                      {searchResults.length > 0 ? (
                        searchResults.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => addProperty(p.id)}
                            className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-white/[0.06]"
                          >
                            <div className="relative h-10 w-14 flex-shrink-0 overflow-hidden rounded-md">
                              <Image
                                src={p.images[0]}
                                alt={p.title}
                                fill
                                className="object-cover"
                                unoptimized
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm text-white/90">
                                {p.title}
                              </p>
                              <p className="text-xs text-[var(--warm-gray)]/50">
                                {getZoneName(p)} · {formatPrice(p.price)}
                              </p>
                            </div>
                          </button>
                        ))
                      ) : searchQuery ? (
                        <p className="py-3 text-center text-sm text-white/30">
                          No properties found
                        </p>
                      ) : (
                        <p className="py-3 text-center text-sm text-white/30">
                          Type to search...
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        setSearchQuery('');
                      }}
                      className="mt-2 w-full rounded-lg bg-white/[0.03] py-1.5 text-xs text-white/40 transition-colors hover:bg-white/[0.06]"
                    >
                      Cancel
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Comparison Table */}
        {selectedProperties.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-20"
          >
            <GlassPanel intensity="light" className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="py-3 pr-4 text-left font-[family-name:var(--font-space)] text-[10px] uppercase tracking-[0.2em] text-[var(--warm-gray)]/50">
                      Feature
                    </th>
                    {selectedProperties.map((p) => (
                      <th
                        key={p.id}
                        className="px-4 py-3 text-center text-xs font-light text-white/80"
                      >
                        {p.title.length > 25
                          ? p.title.slice(0, 25) + '…'
                          : p.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonFields.map((field) => {
                    const bestIdx = getBestIndex(
                      field.key,
                      selectedProperties
                    );
                    return (
                      <tr
                        key={field.key}
                        className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="py-3.5 pr-4 text-xs text-[var(--warm-gray)]/60">
                          {field.label}
                        </td>
                        {selectedProperties.map((p, i) => (
                          <td
                            key={p.id}
                            className={`px-4 py-3.5 text-center text-xs ${
                              bestIdx === i
                                ? 'font-medium text-[var(--gold)]'
                                : 'font-light text-white/70'
                            }`}
                          >
                            {field.getValue(p)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </GlassPanel>
          </motion.div>
        )}

        {selectedProperties.length < 2 && (
          <div className="flex flex-col items-center justify-center pb-20 pt-10 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.02]">
              <span className="text-3xl">⚖️</span>
            </div>
            <p className="text-lg font-light text-white/50">
              Select at least 2 properties to compare
            </p>
            <p className="mt-1 text-sm text-[var(--warm-gray)]/40">
              Use the + button above to add Hyderabad investment properties
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
