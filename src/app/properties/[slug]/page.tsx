'use client';

import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { properties } from '@/data/properties';
import { useFormatPrice } from '@/hooks/useFormatPrice';
import GlassPanel from '@/components/ui/GlassPanel';
import MagneticButton from '@/components/ui/MagneticButton';
import PropertyCard from '@/components/ui/PropertyCard';

const statusColors: Record<string, string> = {
  available: 'bg-emerald-500/80 text-white',
  sold: 'bg-red-500/80 text-white',
  reserved: 'bg-[var(--gold)]/80 text-[var(--obsidian)]',
  upcoming: 'bg-blue-500/80 text-white',
};

/* Hyderabad-specific infrastructure data keyed by zone keywords */
const zoneInfrastructure: Record<string, {
  orrDistance: string;
  airportDistance: string;
  nearestMetro: string;
  appreciation5yr: number[];
  legalApprovals: string[];
  investmentHighlights: string[];
}> = {
  default: {
    orrDistance: '5-8 km',
    airportDistance: '25-35 km',
    nearestMetro: 'Under Construction',
    appreciation5yr: [100, 118, 135, 158, 182, 210],
    legalApprovals: ['HMDA Approved', 'Clear Title', 'Encumbrance Certificate'],
    investmentHighlights: [
      'Located in one of Hyderabad\'s fastest-growing corridors',
      'Proximity to major IT hubs and commercial centers',
      'Well-connected via ORR and national highways',
      'HMDA-approved layout with clear legal documentation',
      'Strong rental demand from working professionals',
    ],
  },
  kokapet: {
    orrDistance: '2 km',
    airportDistance: '28 km',
    nearestMetro: 'Financial District Metro — 4 km',
    appreciation5yr: [100, 125, 148, 175, 212, 258],
    legalApprovals: ['HMDA Approved', 'RERA Registered', 'Clear Title', 'NOC from Revenue Dept'],
    investmentHighlights: [
      'Adjacent to Hyderabad\'s Financial District — India\'s Wall Street',
      '35% land appreciation in last 2 years alone',
      'Amazon, Google, Apple offices within 5 km radius',
      'Upcoming Kokapet-Narsingi Metro corridor',
      'Premium gated community with world-class amenities',
    ],
  },
  shamshabad: {
    orrDistance: '3 km',
    airportDistance: '8 km',
    nearestMetro: 'Airport Express Metro — Proposed',
    appreciation5yr: [100, 115, 132, 150, 172, 198],
    legalApprovals: ['HMDA Approved', 'DTCP Layout', 'Clear Title'],
    investmentHighlights: [
      'Minutes from Rajiv Gandhi International Airport',
      'Pharma City and Aerospace Park driving massive demand',
      'Direct ORR connectivity to all parts of the city',
      'Rapid urbanization with 15%+ annual appreciation',
      'Ideal for both residential living and investment',
    ],
  },
  gachibowli: {
    orrDistance: '1 km',
    airportDistance: '30 km',
    nearestMetro: 'Raidurg Metro — 3 km',
    appreciation5yr: [100, 122, 145, 170, 198, 230],
    legalApprovals: ['HMDA Approved', 'RERA Registered', 'Clear Title', 'Municipal Corporation NOC'],
    investmentHighlights: [
      'Heart of Hyderabad\'s IT corridor — 500+ tech companies',
      'ISB, University of Hyderabad within 5 km',
      'Premium residential demand from tech professionals',
      'Metro connectivity already operational',
      'Surrounded by 5-star hotels and shopping malls',
    ],
  },
};

function getZoneData(address: string) {
  const addr = address.toLowerCase();
  if (addr.includes('kokapet') || addr.includes('financial district')) return zoneInfrastructure.kokapet;
  if (addr.includes('shamshabad')) return zoneInfrastructure.shamshabad;
  if (addr.includes('gachibowli') || addr.includes('narsingi')) return zoneInfrastructure.gachibowli;
  return zoneInfrastructure.default;
}

function getZoneName(address: string): string {
  const addr = address.toLowerCase();
  if (addr.includes('kokapet')) return 'Kokapet';
  if (addr.includes('financial district')) return 'Financial District';
  if (addr.includes('gachibowli')) return 'Gachibowli';
  if (addr.includes('shamshabad')) return 'Shamshabad';
  if (addr.includes('narsingi')) return 'Narsingi';
  if (addr.includes('kompally')) return 'Kompally';
  if (addr.includes('tellapur')) return 'Tellapur';
  return 'Hyderabad';
}

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { formatPrice, formatPricePerSqYd, formatArea } = useFormatPrice();
  const [selectedImage, setSelectedImage] = useState(0);
  const [investmentAmount, setInvestmentAmount] = useState('');

  const property = properties.find((p) => p.slug === slug);

  if (!property) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-24">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
            <span className="text-4xl">🏜️</span>
          </div>
          <h1 className="mb-2 font-[family-name:var(--font-playfair)] text-2xl font-light text-white">
            Property Not Found
          </h1>
          <p className="mb-8 text-[var(--warm-gray)]">
            The property you&apos;re looking for doesn&apos;t exist.
          </p>
          <MagneticButton variant="primary" href="/properties">
            Back to Properties
          </MagneticButton>
        </div>
      </div>
    );
  }

  const zoneData = getZoneData(property.location.address);
  const zoneName = getZoneName(property.location.address);

  const relatedProperties = properties
    .filter((p) => p.id !== property.id && p.type === property.type)
    .slice(0, 3);

  const investment = parseFloat(investmentAmount) || property.price;
  const roiRate = property.roiEstimate / 100;
  const projections = [1, 3, 5, 10].map((year) => ({
    year,
    value: investment * Math.pow(1 + roiRate, year),
    gain: investment * Math.pow(1 + roiRate, year) - investment,
  }));

  const areaDisplay =
    property.areaUnit === 'acre'
      ? `${property.area} ${property.areaUnit}`
      : property.areaUnit === 'sqyd'
        ? `${property.area.toLocaleString('en-IN')} sq yd`
        : `${property.area.toLocaleString('en-IN')} sqft`;

  const pricePerUnit = property.areaUnit === 'sqyd' ? 'sq yd' : 'sqft';
  const appreciationYears = ['2021', '2022', '2023', '2024', '2025', '2026'];
  const maxAppreciation = Math.max(...zoneData.appreciation5yr);

  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-[var(--warm-gray)]/70" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="text-white/20">›</span>
          <Link href="/properties" className="transition-colors hover:text-white">
            Properties
          </Link>
          <span className="text-white/20">›</span>
          <Link href={`/zones`} className="transition-colors hover:text-white">
            {zoneName}
          </Link>
          <span className="text-white/20">›</span>
          <span className="max-w-[200px] truncate text-white/90">{property.title}</span>
        </nav>
      </div>

      {/* Cinematic Image Gallery */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
          {/* Main Image */}
          <motion.div
            className="relative col-span-1 aspect-[16/10] overflow-hidden rounded-2xl lg:col-span-3"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={property.images[selectedImage]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm ${statusColors[property.status]}`}
              >
                {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
              </span>
            </div>
          </motion.div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-3">
            {property.images.slice(0, 3).map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`relative aspect-[16/10] overflow-hidden rounded-xl transition-all duration-300 ${
                  selectedImage === i
                    ? 'ring-2 ring-[var(--gold)] ring-offset-1 ring-offset-[var(--obsidian)]'
                    : 'opacity-60 hover:opacity-100'
                }`}
                aria-label={`View image ${i + 1}`}
              >
                <Image
                  src={img}
                  alt={`${property.title} - Image ${i + 1}`}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Property Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Left Column - Details */}
          <div className="space-y-8 lg:col-span-2">
            {/* Header */}
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-white/[0.06] px-3 py-1 text-xs capitalize text-[var(--gold)]">
                  {property.type}
                </span>
                {property.featured && (
                  <span className="rounded-full bg-[var(--gold)]/15 px-3 py-1 text-xs text-[var(--gold)]">
                    ★ Featured
                  </span>
                )}
              </div>
              <h1 className="mb-2 font-[family-name:var(--font-playfair)] text-3xl font-light tracking-tight text-white sm:text-4xl">
                {property.title}
              </h1>
              <p className="text-[var(--warm-gray)]">
                📍 {property.location.address}, {property.location.city},{' '}
                {property.location.state}
              </p>
            </div>

            {/* Hyderabad-Specific Info */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-center">
                <p className="font-[family-name:var(--font-space)] text-[10px] tracking-[0.2em] text-[var(--warm-gray)]/60 uppercase">ORR Distance</p>
                <p className="mt-1 text-lg font-light text-white">{zoneData.orrDistance}</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-center">
                <p className="font-[family-name:var(--font-space)] text-[10px] tracking-[0.2em] text-[var(--warm-gray)]/60 uppercase">Airport</p>
                <p className="mt-1 text-lg font-light text-white">{zoneData.airportDistance}</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-center">
                <p className="font-[family-name:var(--font-space)] text-[10px] tracking-[0.2em] text-[var(--warm-gray)]/60 uppercase">Metro</p>
                <p className="mt-1 text-sm font-light text-white">{zoneData.nearestMetro}</p>
              </div>
            </div>

            {/* Description */}
            <GlassPanel intensity="light">
              <h2 className="mb-3 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                About This Property
              </h2>
              <p className="leading-relaxed text-white/70">{property.description}</p>
            </GlassPanel>

            {/* Investment Highlights */}
            <GlassPanel intensity="light">
              <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                Investment Highlights
              </h2>
              <ul className="space-y-3">
                {zoneData.investmentHighlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--gold)]" />
                    <span className="text-sm leading-relaxed text-white/70">{highlight}</span>
                  </li>
                ))}
              </ul>
            </GlassPanel>

            {/* Appreciation History Chart */}
            <GlassPanel intensity="light">
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                5-Year Appreciation Trend
              </h2>
              <p className="mb-6 text-xs text-[var(--warm-gray)]/60">
                Index value — base year 2021 = 100
              </p>
              <div className="flex items-end gap-2 sm:gap-3" style={{ height: 160 }}>
                {zoneData.appreciation5yr.map((val, i) => {
                  const height = (val / maxAppreciation) * 100;
                  return (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1">
                      <span className="text-[10px] font-medium text-[var(--gold)]">{val}</span>
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-[var(--gold)]/40 to-[var(--gold)]/80 transition-all duration-500"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-[10px] text-[var(--warm-gray)]/50">{appreciationYears[i]}</span>
                    </div>
                  );
                })}
              </div>
            </GlassPanel>

            {/* Legal & Approvals */}
            <GlassPanel intensity="light">
              <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                Legal &amp; Approvals
              </h2>
              <div className="flex flex-wrap gap-2">
                {zoneData.legalApprovals.map((approval) => (
                  <span
                    key={approval}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-400"
                  >
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {approval}
                  </span>
                ))}
              </div>
            </GlassPanel>

            {/* Features */}
            <GlassPanel intensity="light">
              <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                Property Features
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {Object.entries(property.features).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--warm-gray)]/50">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="mt-1 text-sm font-light text-white">{value}</p>
                  </div>
                ))}
              </div>
            </GlassPanel>

            {/* Amenities */}
            <GlassPanel intensity="light">
              <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                Amenities
              </h2>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 text-xs text-white/70"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </GlassPanel>

            {/* Nearby Infrastructure (Hyderabad landmarks) */}
            <GlassPanel intensity="light">
              <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                Nearby Infrastructure
              </h2>
              <div className="space-y-2">
                {property.nearbyPlaces.map((place) => (
                  <div
                    key={place.name}
                    className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-light text-white">{place.name}</p>
                      <p className="text-[10px] tracking-wider text-[var(--warm-gray)]/50 uppercase">{place.type}</p>
                    </div>
                    <span className="font-[family-name:var(--font-space)] text-sm text-[var(--gold)]">
                      {place.distance}
                    </span>
                  </div>
                ))}
              </div>
            </GlassPanel>

            {/* ROI Calculator */}
            <GlassPanel intensity="medium">
              <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-xl font-light text-white">
                ROI Calculator
              </h2>
              <p className="mb-5 text-sm text-[var(--warm-gray)]/60">
                Estimated annual ROI:{' '}
                <span className="font-medium text-emerald-400">{property.roiEstimate}%</span>
              </p>
              <input
                type="number"
                placeholder={`Investment amount (default: ₹${property.price.toLocaleString('en-IN')})`}
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(e.target.value)}
                className="mb-5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all duration-300 focus:border-[var(--gold)]/40 focus:ring-1 focus:ring-[var(--gold)]/20"
                aria-label="Investment amount"
              />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {projections.map((proj) => (
                  <div
                    key={proj.year}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 text-center"
                  >
                    <p className="text-[10px] tracking-wider text-[var(--warm-gray)]/50 uppercase">
                      {proj.year} Year{proj.year > 1 ? 's' : ''}
                    </p>
                    <p className="mt-1 text-sm font-light text-white">
                      {formatPrice(Math.round(proj.value))}
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-400/80">
                      +{formatPrice(Math.round(proj.gain))}
                    </p>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <GlassPanel intensity="medium">
                <p className="mb-1 font-[family-name:var(--font-space)] text-[10px] tracking-[0.3em] text-[var(--warm-gray)]/50 uppercase">
                  Investment Value
                </p>
                <p className="mb-5 font-[family-name:var(--font-playfair)] text-3xl font-light text-[var(--gold)]">
                  {formatPrice(property.price)}
                </p>
                <div className="mb-6 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--warm-gray)]/60">Price per {pricePerUnit}</span>
                    <span className="text-white/90">{formatPricePerSqYd(property.pricePerSqYd)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--warm-gray)]/60">Total Area</span>
                    <span className="text-white/90">{areaDisplay}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--warm-gray)]/60">Est. ROI</span>
                    <span className="font-medium text-emerald-400">{property.roiEstimate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--warm-gray)]/60">Zone</span>
                    <span className="text-white/90">{zoneName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--warm-gray)]/60">Development</span>
                    <span className="text-white/90">{property.developmentName}</span>
                  </div>
                </div>
                <MagneticButton
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {}}
                >
                  Book Site Visit
                </MagneticButton>
                <div className="mt-3">
                  <MagneticButton
                    variant="outline"
                    size="md"
                    className="w-full"
                    onClick={() => {}}
                  >
                    Contact Investment Advisor
                  </MagneticButton>
                </div>
              </GlassPanel>

              {/* Location */}
              <GlassPanel intensity="light">
                <h3 className="mb-3 font-[family-name:var(--font-space)] text-[10px] tracking-[0.3em] text-[var(--warm-gray)]/50 uppercase">
                  Location
                </h3>
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-white/[0.06] bg-[var(--charcoal)]">
                  <div className="text-center">
                    <p className="mb-2 text-3xl">🗺️</p>
                    <p className="text-sm text-[var(--warm-gray)]/60">
                      {property.location.city}, {property.location.state}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-space)] text-[10px] text-white/30">
                      {property.location.lat.toFixed(4)}°N, {property.location.lng.toFixed(4)}°E
                    </p>
                  </div>
                </div>
              </GlassPanel>
            </div>
          </div>
        </div>

        {/* Related Properties */}
        {relatedProperties.length > 0 && (
          <div className="mt-20 border-t border-white/[0.06] pt-16">
            <h2 className="mb-8 font-[family-name:var(--font-playfair)] text-2xl font-light text-white">
              Similar Investment Opportunities
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProperties.map((prop, index) => (
                <PropertyCard key={prop.id} property={prop} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
