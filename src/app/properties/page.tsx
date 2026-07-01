'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PropertyCard from '@/components/ui/PropertyCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { properties } from '@/data/properties';

type SortOption = 'price-asc' | 'price-desc' | 'area-desc' | 'newest';
type StatusFilter = 'all' | 'available' | 'sold' | 'reserved';
type TypeFilter = 'all' | 'residential' | 'commercial' | 'agricultural';

const hyderabadZones = [
  'All Zones',
  'Kokapet',
  'Financial District',
  'Gachibowli',
  'Narsingi',
  'Shamshabad',
  'Kompally',
  'Tellapur',
  'Patancheru',
  'Mokila',
  'Kollur',
  'Adibatla',
];

export default function PropertiesPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [zoneFilter, setZoneFilter] = useState('All Zones');

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.city.toLowerCase().includes(q) ||
          p.location.address.toLowerCase().includes(q) ||
          p.developmentName.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter((p) => p.status === statusFilter);
    }

    // Type filter
    if (typeFilter !== 'all') {
      result = result.filter((p) => p.type === typeFilter);
    }

    // Zone filter — match against address or city
    if (zoneFilter !== 'All Zones') {
      const zone = zoneFilter.toLowerCase();
      result = result.filter(
        (p) =>
          p.location.address.toLowerCase().includes(zone) ||
          p.location.city.toLowerCase().includes(zone) ||
          p.developmentName.toLowerCase().includes(zone)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'area-desc':
        result.sort((a, b) => b.area - a.area);
        break;
      case 'newest':
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return result;
  }, [search, sortBy, statusFilter, typeFilter, zoneFilter]);

  const selectClass =
    'appearance-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/90 outline-none backdrop-blur-sm transition-all duration-300 focus:border-[var(--gold)]/40 focus:bg-white/[0.06] focus:ring-1 focus:ring-[var(--gold)]/20 cursor-pointer';

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="CURATED COLLECTION"
          title="Premium Hyderabad Lands"
          subtitle="HMDA & DTCP approved plots across Hyderabad's top investment zones"
        />

        {/* Filters Bar */}
        <div className="mb-12 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-sm sm:p-7">
          {/* Filter label */}
          <p className="mb-4 font-[family-name:var(--font-space)] text-[10px] tracking-[0.4em] text-[var(--gold)]/60 uppercase">
            Filter &amp; Discover
          </p>

          {/* Search */}
          <div className="mb-5">
            <input
              type="text"
              placeholder="Search by name, zone, or development..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder-white/30 outline-none backdrop-blur-sm transition-all duration-300 focus:border-[var(--gold)]/40 focus:bg-white/[0.06] focus:ring-1 focus:ring-[var(--gold)]/20"
              aria-label="Search properties"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className={selectClass}
              aria-label="Filter by zone"
            >
              {hyderabadZones.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
              className={selectClass}
              aria-label="Filter by type"
            >
              <option value="all">All Types</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="agricultural">Agricultural</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className={selectClass}
              aria-label="Filter by status"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="reserved">Reserved</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className={selectClass}
              aria-label="Sort properties"
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="area-desc">Area: Largest First</option>
            </select>

            <span className="ml-auto font-[family-name:var(--font-space)] text-xs tracking-wider text-[var(--warm-gray)]/70">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
            </span>
          </div>
        </div>

        {/* Property Grid */}
        <AnimatePresence mode="wait">
          {filteredProperties.length > 0 ? (
            <motion.div
              key="grid"
              className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              layout
            >
              {filteredProperties.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  index={index}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                <span className="text-3xl">🏜️</span>
              </div>
              <p className="text-lg font-light text-white/60">
                No properties match your filters
              </p>
              <p className="mt-1 text-sm text-[var(--warm-gray)]/60">
                Try adjusting your search criteria or zone selection
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
