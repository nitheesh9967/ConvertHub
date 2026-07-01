'use client';

import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import PropertyCard from '@/components/ui/PropertyCard';
import { properties } from '@/data/properties';

export default function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="relative bg-[#0B0B0B] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="CURATED COLLECTION"
          title="Premium Investment Opportunities"
          subtitle="Hand-picked properties across Hyderabad's most promising investment corridors"
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {featured.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        {/* Explore all link */}
        <div className="mt-16 text-center">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-inter)] text-[13px] tracking-[0.05em] text-[#C8A96B] transition-colors duration-300 hover:text-[#DFC899]"
          >
            Explore All Properties
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
