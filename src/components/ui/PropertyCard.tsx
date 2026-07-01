'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useFormatPrice } from '@/hooks/useFormatPrice';
import type { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const statusStyles: Record<string, string> = {
  available: 'bg-[rgba(31,77,61,0.5)] text-[#9CCCB8]',
  sold: 'bg-[rgba(120,50,50,0.5)] text-[#E8A0A0]',
  reserved: 'bg-[rgba(200,169,107,0.2)] text-[#DFC899]',
  upcoming: 'bg-[rgba(80,100,140,0.5)] text-[#A0BDE0]',
};

const statusLabels: Record<string, string> = {
  available: 'Available',
  sold: 'Sold',
  reserved: 'Reserved',
  upcoming: 'Upcoming',
};

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-40px' });
  const [isHovered, setIsHovered] = useState(false);
  const { formatPrice } = useFormatPrice();

  const areaDisplay =
    property.areaUnit === 'acre'
      ? `${property.area} ${property.areaUnit}`
      : `${property.area.toLocaleString('en-IN')} ${property.areaUnit}`;

  /* Extract zone name from address — use city for non-Hyderabad properties */
  const zoneName = property.location.city === 'Hyderabad'
    ? property.location.address.split(',').pop()?.trim() || property.location.city
    : property.location.city;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={`/properties/${property.slug}`} className="group block">
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative overflow-hidden rounded-2xl transition-all duration-700 ${
            property.featured ? 'border-l-2 border-l-[#C8A96B]/60' : ''
          } ${
            isHovered
              ? 'shadow-[0_20px_60px_-15px_rgba(200,169,107,0.12)]'
              : ''
          }`}
        >
          {/* ─── Image ─── */}
          <div className="relative overflow-hidden" style={{ aspectRatio: '16 / 12' }}>
            <Image
              src={property.images[0]}
              alt={property.title}
              width={640}
              height={480}
              className={`h-full w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isHovered ? 'scale-[1.05]' : 'scale-100'
              }`}
              unoptimized
            />

            {/* Grain overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent" />

            {/* Status badge */}
            <span
              className={`absolute left-4 top-4 rounded-md px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] ${statusStyles[property.status]}`}
            >
              {statusLabels[property.status]}
            </span>
          </div>

          {/* ─── Content ─── */}
          <div className="bg-[#151515] p-5 pt-4">
            {/* Zone tag + type */}
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="rounded bg-[rgba(255,255,255,0.06)] px-2 py-0.5 font-[family-name:var(--font-space)] text-[10px] uppercase tracking-[0.1em] text-[#D8D2C8]">
                {zoneName}
              </span>
              <span className="text-[10px] capitalize tracking-wide text-[#8A8580]">
                {property.type}
              </span>
            </div>

            {/* Title */}
            <h3 className="mb-3 line-clamp-1 font-[family-name:var(--font-playfair)] text-[17px] font-normal text-[#F6F2EB]">
              {property.title}
            </h3>

            {/* Price */}
            <p className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-light text-[#C8A96B]">
              {formatPrice(property.price)}
            </p>

            {/* Metrics row */}
            <div className="flex items-center gap-4 border-t border-[rgba(255,255,255,0.06)] pt-3 text-[11px] text-[#8A8580]">
              <span className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="12" y1="3" x2="12" y2="21" />
                </svg>
                {areaDisplay}
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L12 22M12 2L8 6M12 2L16 6" />
                </svg>
                {property.features.facing}
              </span>
              <span className="ml-auto flex items-center gap-1.5 text-[#9CCCB8]">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="22,7 13.5,15.5 8.5,10.5 2,17" />
                  <polyline points="16,7 22,7 22,13" />
                </svg>
                {property.roiEstimate}% ROI
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
