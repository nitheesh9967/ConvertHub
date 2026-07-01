import { InvestmentZone } from '@/types/property';

export const investmentZones: InvestmentZone[] = [
  // ─── 1. Kokapet ───
  {
    id: 'zone-001',
    name: 'Kokapet',
    slug: 'kokapet',
    description:
      'Kokapet has emerged as Hyderabad\'s most prestigious residential address, commanding premium prices second only to Jubilee Hills and Banjara Hills. Strategically positioned between the ORR and Gandipet Lake, Kokapet offers seamless access to the Financial District (4 km), HITEC City (8 km), and the airport via the ORR. The zone has witnessed over 200% appreciation in 5 years, fueled by the Neopolis Smart City project, premium gated communities by My Home, Aparna, and Prestige, and the expanding IT corridor. With limited land availability and explosive demand, Kokapet represents the gold standard of Hyderabad land investment.',
    appreciation5Year: 210,
    avgPricePerSqYd: 85_000,
    infrastructure: [
      'Outer Ring Road (ORR) — Exit 14',
      '6-Lane NH-163 Connectivity',
      'HMDA Water & Sewer Network',
      'Underground Power Cabling',
      '100 ft & 150 ft DP Roads',
      'Upcoming Metro Line Extension',
      'Smart City Infrastructure (Neopolis)',
    ],
    upcomingProjects: [
      'Neopolis Smart City CBD',
      'World Trade Center Hyderabad (65 floors)',
      'Metro Rail Phase 2 Extension',
      'Kokapet-Narsingi Flyover',
      'Regional Ring Road (RRR) Interchange',
      'Premium Convention Centre',
    ],
    orrDistance: '0.5-2 km',
    airportDistance: '25-30 km',
    itParksNearby: [
      'Raheja Mindspace (7 km)',
      'DLF Cyber City (6 km)',
      'Nanakramguda IT Hub (4 km)',
      'HITEC City (8 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4001',
  },

  // ─── 2. Financial District ───
  {
    id: 'zone-002',
    name: 'Financial District',
    slug: 'financial-district',
    description:
      'The Financial District (Nanakramguda) is Hyderabad\'s premier commercial zone and the city\'s answer to Singapore\'s Marina Bay. Home to global headquarters of Deloitte, EY, TCS, Wipro, and Qualcomm, the FD commands the highest commercial rents in the city. The scenic Durgam Cheruvu cable bridge, HICC convention centre, and premium hotels like Novotel, Westin, and Park Hyatt anchor the lifestyle quotient. Residential plots here are extremely scarce and command ₹80,000-1,20,000 per sq yd. With the upcoming metro station and continued corporate expansion, the FD remains the safest blue-chip investment in Hyderabad.',
    appreciation5Year: 160,
    avgPricePerSqYd: 95_000,
    infrastructure: [
      'Durgam Cheruvu Cable Bridge',
      'HICC Convention Centre',
      'Metro Rail (Raidurg Station — 3 km)',
      'Multi-Level Parking Infrastructure',
      '8-Lane Internal Roads',
      'Smart Traffic Management System',
      'Centralized Sewage Treatment',
    ],
    upcomingProjects: [
      'Financial District Metro Station',
      'IT Tower Cluster Phase 3',
      'Lakefront Promenade Development',
      'Convention Centre Expansion',
      'Multi-Modal Transit Hub',
    ],
    orrDistance: '2-4 km',
    airportDistance: '24-28 km',
    itParksNearby: [
      'Wipro Campus (0.5 km)',
      'TCS Synergy Park (1 km)',
      'Deloitte India HQ (0.5 km)',
      'Qualcomm India (2 km)',
      'Raheja Mindspace (3 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4002',
  },

  // ─── 3. Gachibowli ───
  {
    id: 'zone-003',
    name: 'Gachibowli',
    slug: 'gachibowli',
    description:
      'Gachibowli is the original IT epicenter of Hyderabad, home to Microsoft, Google, Apple, Amazon, and Facebook offices. The zone has matured into a self-sustained ecosystem with premium residential projects, international schools, multi-specialty hospitals, and world-class sports facilities. Gachibowli plots are exceedingly rare, making them trophy assets that appreciate steadily at 12-15% annually. The upcoming Gachibowli-Kollur elevated corridor and metro extension will further cement its position as Hyderabad\'s most established tech hub.',
    appreciation5Year: 130,
    avgPricePerSqYd: 100_000,
    infrastructure: [
      'ORR Connectivity (Exit 12)',
      'Raidurg Metro Station (4 km)',
      'Gachibowli Flyover',
      'GHMC Zone — Full Municipal Services',
      'International Cricket Stadium',
      '100 ft DP Roads',
      'IT Corridor Dedicated Bus Route',
    ],
    upcomingProjects: [
      'Gachibowli-Kollur Elevated Corridor',
      'Metro Phase 2 — Gachibowli Station',
      'Sports Village Expansion',
      'Convention Centre (Hitex Phase 2)',
    ],
    orrDistance: '1-3 km',
    airportDistance: '28-32 km',
    itParksNearby: [
      'DLF Cyber City (1 km)',
      'Microsoft IDC (2 km)',
      'Google Hyderabad (2.5 km)',
      'Hitex IT Park (1.5 km)',
      'Wipro SEZ (3 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4003',
  },

  // ─── 4. Narsingi ───
  {
    id: 'zone-004',
    name: 'Narsingi',
    slug: 'narsingi',
    description:
      'Narsingi occupies a sweet spot in Hyderabad\'s western growth arc — more affordable than Kokapet and Gachibowli, yet equally well-connected via the ORR. The zone is flanked by the Indian School of Business (ISB), University of Hyderabad, and the ORR, creating a strong institutional and infrastructure backbone. Premium projects like My Home Vihanga, Aparna Sarovar, and Lanco Hills have established Narsingi as an aspirational residential zone. With steady 15-18% annual appreciation and proximity to the IT corridor, Narsingi offers excellent value for both end-users and investors.',
    appreciation5Year: 145,
    avgPricePerSqYd: 50_000,
    infrastructure: [
      'ORR Connectivity (Exit 13)',
      'ISB Road — Premium 4-Lane',
      'HMDA Water Supply Network',
      'UoH Campus Access Road',
      'Narsingi Flyover (Completed)',
    ],
    upcomingProjects: [
      'Narsingi-Kokapet Link Road Widening',
      'Proposed Metro Extension',
      'Retail & Commercial Hub',
      'Sports Complex',
    ],
    orrDistance: '1-3 km',
    airportDistance: '24-28 km',
    itParksNearby: [
      'Raheja Mindspace (5 km)',
      'Nanakramguda IT Hub (4 km)',
      'DLF Cyber City (6 km)',
      'HITEC City (7 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4004',
  },

  // ─── 5. Tellapur ───
  {
    id: 'zone-005',
    name: 'Tellapur',
    slug: 'tellapur',
    description:
      'Tellapur is Hyderabad\'s fastest-growing residential micro-market, positioned along the Hyderabad-Mumbai Industrial Corridor (HMIC). The zone has attracted massive residential development from top builders including Aparna, Rajapushpa, My Home, and Tata. The upcoming Metro Rail extension and HMIC connectivity will transform Tellapur from a peripheral suburb to a well-connected urban center within 3-5 years. Current entry prices of ₹35,000-45,000 per sq yd represent one of the best risk-reward ratios in western Hyderabad.',
    appreciation5Year: 180,
    avgPricePerSqYd: 40_000,
    infrastructure: [
      'ORR Connectivity (via Nallagandla)',
      'Tellapur-Patancheru Road (Widening)',
      'HMWSSB Water Pipeline',
      'Electricity Grid Upgraded',
      'Major Residential Township Roads',
    ],
    upcomingProjects: [
      'Metro Rail Extension to Tellapur',
      'Hyderabad-Mumbai Industrial Corridor (HMIC)',
      'International School Cluster',
      'Multi-Specialty Hospital',
      'Commercial & Retail Hub',
    ],
    orrDistance: '3-5 km',
    airportDistance: '32-38 km',
    itParksNearby: [
      'Raheja Mindspace (12 km)',
      'HITEC City (14 km)',
      'Upcoming Tellapur IT Hub',
    ],
    image: 'https://picsum.photos/800/500?random=4005',
  },

  // ─── 6. Shamshabad ───
  {
    id: 'zone-006',
    name: 'Shamshabad',
    slug: 'shamshabad',
    description:
      'Shamshabad is the gateway to Hyderabad\'s airport-driven growth corridor. The zone surrounding Rajiv Gandhi International Airport (RGIA) is witnessing unprecedented infrastructure investment — the Aerospace SEZ, Cargo Hub, proposed MMTS airport line, and NH-44 widening are collectively transforming this area. The upcoming Pharma City (12 km away) will add 200,000+ jobs, creating massive housing demand. Land prices have doubled in 4 years, yet remain at entry-level compared to western Hyderabad, making Shamshabad the top pick for high-risk, high-reward investors.',
    appreciation5Year: 120,
    avgPricePerSqYd: 20_000,
    infrastructure: [
      'Rajiv Gandhi International Airport (5 km)',
      'NH-44 (Bangalore Highway)',
      'GMR Aerospace SEZ',
      'Airport Express Road',
      'Cargo Hub Infrastructure',
    ],
    upcomingProjects: [
      'MMTS Airport Line Extension',
      'Aerospace Park Phase 2',
      'Pharma City (12 km)',
      'Airport City Township',
      'Regional Ring Road (RRR) Interchange',
      'Logistics & Warehousing Hub',
    ],
    orrDistance: '6-10 km',
    airportDistance: '3-8 km',
    itParksNearby: [
      'Airport IT Hub (Upcoming)',
      'Adibatla Tech Zone (15 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4006',
  },

  // ─── 7. Adibatla ───
  {
    id: 'zone-007',
    name: 'Adibatla',
    slug: 'adibatla',
    description:
      'Adibatla is poised to become the "next Gachibowli" of Hyderabad, driven by Amazon\'s massive data center investment, the Hyderabad Pharma City (one of the world\'s largest pharma clusters at 19,333 acres), and the upcoming Regional Ring Road (RRR). The Telangana government has designated Adibatla as a growth node with special incentives for IT, pharma, and aerospace industries. Current land prices of ₹20,000-30,000 per sq yd offer the lowest entry point among Hyderabad\'s high-growth corridors, with appreciation rates exceeding 25% annually.',
    appreciation5Year: 200,
    avgPricePerSqYd: 25_000,
    infrastructure: [
      'NH-65 (Hyderabad-Vijayawada Highway)',
      'Adibatla-Ibrahimpatnam Road',
      'TSPA (Telangana State Police Academy)',
      'Upcoming RRR Interchange',
    ],
    upcomingProjects: [
      'Amazon Data Center Campus (48 acres)',
      'Hyderabad Pharma City (19,333 acres)',
      'Regional Ring Road (RRR)',
      'Aerospace Component Manufacturing Zone',
      'IT/ITES SEZ',
      'Proposed Metro Extension',
    ],
    orrDistance: '10-15 km',
    airportDistance: '12-18 km',
    itParksNearby: [
      'Amazon Data Center (4 km)',
      'Upcoming IT SEZ Adibatla',
    ],
    image: 'https://picsum.photos/800/500?random=4007',
  },

  // ─── 8. Kompally ───
  {
    id: 'zone-008',
    name: 'Kompally',
    slug: 'kompally',
    description:
      'Kompally is North Hyderabad\'s most established residential hub, offering a mature ecosystem of schools, hospitals, and retail. Connected via the ORR and NH-44 (Delhi Highway), Kompally provides easy access to Secunderabad, Medchal Industrial Area, and the IT corridor via the ORR. The zone offers the most affordable plots in Hyderabad\'s organized layout segment, with prices ranging from ₹18,000-28,000 per sq yd. Steady 10-12% annual appreciation and strong rental demand from the Medchal industrial workforce make Kompally a dependable investment.',
    appreciation5Year: 85,
    avgPricePerSqYd: 22_000,
    infrastructure: [
      'ORR Connectivity (Kompally Junction)',
      'NH-44 (Hyderabad-Delhi Highway)',
      'HMDA & DTCP Approved Layouts',
      'Municipal Water & Sewer',
      'Kompally-Medchal Road (Widened)',
    ],
    upcomingProjects: [
      'Kompally IT Hub',
      'Metro Extension (Phase 3 — Proposed)',
      'Multi-Specialty Hospital Cluster',
      'Commercial Zone Development',
    ],
    orrDistance: '1-4 km',
    airportDistance: '38-45 km',
    itParksNearby: [
      'Upcoming Kompally IT Hub',
      'Medchal Industrial Area (5 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4008',
  },

  // ─── 9. Shadnagar ───
  {
    id: 'zone-009',
    name: 'Shadnagar',
    slug: 'shadnagar',
    description:
      'Shadnagar, located 55 km from Hyderabad along NH-44 (Bangalore Highway), is the top pick for agricultural land and large-format plot investments. The upcoming Regional Ring Road (RRR) will bring Shadnagar within 30 minutes of the airport and ORR, dramatically enhancing connectivity. The zone offers the lowest per-sq-yd rates among organized plots in the Greater Hyderabad region. With the RRR and Pharma City announcements, land prices have started an upward trajectory, with early investors positioned for substantial gains as infrastructure materializes.',
    appreciation5Year: 80,
    avgPricePerSqYd: 8_000,
    infrastructure: [
      'NH-44 (Bangalore Highway)',
      'Shadnagar Railway Station',
      'DTCP Approved Layouts',
      'Agricultural Market Yard',
    ],
    upcomingProjects: [
      'Regional Ring Road (RRR) — Shadnagar Interchange',
      'Jadcherla Industrial Expansion',
      'Proposed Pharma Ancillary Zone',
      'NH-44 Expressway Upgrade',
    ],
    orrDistance: '20-30 km',
    airportDistance: '28-35 km',
    itParksNearby: [],
    image: 'https://picsum.photos/800/500?random=4009',
  },

  // ─── 10. Patancheru ───
  {
    id: 'zone-010',
    name: 'Patancheru',
    slug: 'patancheru',
    description:
      'Patancheru is Hyderabad\'s established pharmaceutical and industrial hub, home to Dr. Reddy\'s, Aurobindo Pharma, Hetero, and Mylan. The IDA Patancheru and IDA Bollaram industrial estates house over 500 manufacturing units. The zone offers a unique mix of commercial and residential investment opportunities. The ORR connectivity, Patancheru-Shankarpalli Road widening, and upcoming Sangareddy metro proposal are catalysts for growth. Commercial plots near the industrial belt command ₹25,000-35,000 per sq yd and offer consistent rental income.',
    appreciation5Year: 90,
    avgPricePerSqYd: 28_000,
    infrastructure: [
      'ORR Connectivity (Patancheru Junction)',
      'IDA Patancheru Industrial Estate',
      'IDA Bollaram Industrial Estate',
      'NH-65 (Hyderabad-Mumbai Highway)',
      'Isnapur Railway Station',
    ],
    upcomingProjects: [
      'Patancheru-Shankarpalli Road Widening',
      'Proposed Metro Extension to Sangareddy',
      'Pharma Innovation Hub',
      'Logistics Park',
    ],
    orrDistance: '3-7 km',
    airportDistance: '35-42 km',
    itParksNearby: [
      'HITEC City (via ORR — 15 km)',
      'Miyapur IT Cluster (10 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4010',
  },

  // ─── 11. Neopolis / Kokapet CBD ───
  {
    id: 'zone-011',
    name: 'Neopolis',
    slug: 'neopolis',
    description:
      'Neopolis is Hyderabad\'s most ambitious urban project — a smart city within a city, being developed in the Kokapet zone. Spanning over 1,000 acres, Neopolis is envisioned as Hyderabad\'s new Central Business District (CBD) with the 65-storey World Trade Center as its crown jewel. The project includes Grade A commercial towers, premium residential developments, retail high streets, convention facilities, and green corridors. Land in the Neopolis zone is the most expensive in Hyderabad outside the established core, with prices exceeding ₹90,000 per sq yd. Appreciation has been the highest in the city at 28-30% annually since the project announcement.',
    appreciation5Year: 250,
    avgPricePerSqYd: 95_000,
    infrastructure: [
      'ORR Direct Access',
      'Smart City Backbone (Fiber, IoT)',
      'Underground Utility Corridor',
      'Grade A Road Network (150 ft)',
      'Centralized Waste & Water Management',
      'EV Charging Grid',
    ],
    upcomingProjects: [
      'World Trade Center (65 floors — Under Construction)',
      'Neopolis Commercial Hub Phase 1',
      'Premium Retail High Street',
      'International Convention Centre',
      'Green Transit Corridor',
      'Metro Rail Terminal Station',
    ],
    orrDistance: '0.5-1.5 km',
    airportDistance: '26-30 km',
    itParksNearby: [
      'Financial District (4 km)',
      'DLF Cyber City (5 km)',
      'Raheja Mindspace (7 km)',
      'Nanakramguda IT Hub (3 km)',
    ],
    image: 'https://picsum.photos/800/500?random=4011',
  },
];

// ═══════════════════════════════════════════════════════════
// Utility Getters
// ═══════════════════════════════════════════════════════════

export function getZoneBySlug(slug: string): InvestmentZone | undefined {
  return investmentZones.find((z) => z.slug === slug);
}

export function getZoneById(id: string): InvestmentZone | undefined {
  return investmentZones.find((z) => z.id === id);
}

export function getTopAppreciatingZones(limit: number = 5): InvestmentZone[] {
  return [...investmentZones]
    .sort((a, b) => b.appreciation5Year - a.appreciation5Year)
    .slice(0, limit);
}

export function getZonesByPriceRange(
  maxPrice: number
): InvestmentZone[] {
  return investmentZones.filter((z) => z.avgPricePerSqYd <= maxPrice);
}
