import { Development } from '@/types/property';

export const developments: Development[] = [
  // ─── 1. TerraVista Kokapet ───
  {
    id: 'dev-001',
    name: 'TerraVista Kokapet',
    description:
      'The crown jewel of TerraVista\'s portfolio, this 45-plot premium development in Kokapet represents the finest land investment opportunity in Hyderabad\'s western growth corridor. Nestled between the Outer Ring Road and the scenic Gandipet Lake, TerraVista Kokapet features meticulously planned villa plots ranging from 150 to 500 sq yards. The development boasts world-class amenities including a signature clubhouse, infinity pool, landscaped central park, and dedicated jogging tracks. Every plot comes with HMDA approval, clear titles, and premium road-facing frontage. Kokapet has witnessed over 200% appreciation in the last 5 years, driven by proximity to the Financial District, Neopolis Smart City, and the IT corridor.',
    zone: 'Kokapet',
    location: {
      address: 'Survey No. 138-148, Kokapet Village, Gandipet Mandal',
      zone: 'Kokapet',
      lat: 17.4065,
      lng: 78.3535,
    },
    totalPlots: 45,
    availablePlots: 28,
    soldPlots: 17,
    priceRange: { min: 7_500_000, max: 35_000_000 },
    areaRange: { min: 150, max: 500 },
    amenities: [
      'Signature Clubhouse (12,000 sq ft)',
      'Infinity Swimming Pool',
      'Fully Equipped Gymnasium',
      'Landscaped Central Park (2 acres)',
      'Jogging & Cycling Track',
      'Children\'s Adventure Play Zone',
      'Amphitheatre',
      'Meditation Garden',
      'CCTV Surveillance Network',
      '24/7 Manned Security with Boom Barrier',
      'Underground Drainage & STP',
      'Avenue Plantation with Native Trees',
      'EV Charging Infrastructure',
      'Rainwater Harvesting System',
      'Dedicated Visitor Parking',
      'Fiber Optic Internet Ready',
    ],
    images: [
      'https://picsum.photos/1200/600?random=2001',
      'https://picsum.photos/1200/600?random=2002',
      'https://picsum.photos/1200/600?random=2003',
      'https://picsum.photos/1200/600?random=2004',
    ],
    featured: true,
    launchDate: '2024-06-15',
    reraNumber: 'P02400005432',
    approvals: [
      'HMDA Approved Layout',
      'RERA Registered',
      'DTCP LP Number Obtained',
      'Environmental Clearance',
      'Revenue Department NOC',
      'Gram Panchayat Approval',
      'Fire Department NOC',
    ],
  },

  // ─── 2. TerraVista Financial District ───
  {
    id: 'dev-002',
    name: 'TerraVista Financial District',
    description:
      'An exclusive 30-plot ultra-premium development in the heart of Hyderabad\'s Financial District — the city\'s most prestigious business address. TerraVista Financial District offers the rare opportunity to own land in a zone that commands the highest per-square-yard rates in Telangana. Each plot is positioned to maximize views of the Durgam Cheruvu lakefront and the glittering Cyberabad skyline. The development features smart city infrastructure including underground utility ducting, fiber-optic readiness, and EV charging at every plot. With immediate proximity to Fortune 500 campuses, 5-star hotels, and the metro line, this is Hyderabad\'s most coveted address.',
    zone: 'Financial District',
    location: {
      address: 'Sector 3 & 4, Financial District, Nanakramguda',
      zone: 'Financial District',
      lat: 17.4156,
      lng: 78.3816,
    },
    totalPlots: 30,
    availablePlots: 12,
    soldPlots: 18,
    priceRange: { min: 18_000_000, max: 50_000_000 },
    areaRange: { min: 200, max: 500 },
    amenities: [
      'Premium Clubhouse with Rooftop Lounge',
      'Temperature-Controlled Swimming Pool',
      'Tennis & Badminton Courts',
      'Business Centre & Co-working Space',
      'Yoga & Meditation Pavilion',
      'Art Walk & Sculpture Garden',
      'Pet-Friendly Zones',
      'Smart Entry with Biometric Access',
      'Underground Utility Ducting',
      'Centralized Waste Management',
      'Solar-Powered Common Area Lighting',
      'Dedicated Walking & Cycling Lanes',
      'Water ATM Stations',
      'Guest Suite for Visitors',
    ],
    images: [
      'https://picsum.photos/1200/600?random=2101',
      'https://picsum.photos/1200/600?random=2102',
      'https://picsum.photos/1200/600?random=2103',
      'https://picsum.photos/1200/600?random=2104',
    ],
    featured: true,
    launchDate: '2024-03-01',
    reraNumber: 'P02400003891',
    approvals: [
      'HMDA Approved Layout',
      'RERA Registered',
      'GHMC Building Permission Zone',
      'Environmental Impact Assessment Cleared',
      'Water Board NOC',
      'Electricity Board Approval',
      'Revenue Records Verified',
    ],
  },

  // ─── 3. TerraVista Shamshabad Aerocity ───
  {
    id: 'dev-003',
    name: 'TerraVista Shamshabad Aerocity',
    description:
      'A visionary 60-plot development strategically positioned in Shamshabad\'s emerging Aerocity zone, just 5 km from Rajiv Gandhi International Airport. TerraVista Shamshabad Aerocity is designed for forward-thinking investors who recognize the transformative potential of airport-adjacent real estate. The upcoming Aerospace SEZ, MMTS airport line extension, and Pharma City will create an unprecedented demand surge in this corridor. The development offers a mix of residential, commercial, and agricultural plots, catering to diverse investment strategies. With current prices at a fraction of western Hyderabad rates, early investors in Shamshabad Aerocity will witness returns comparable to the Gachibowli growth story of the 2010s.',
    zone: 'Shamshabad',
    location: {
      address: 'Survey No. 220-260, Shamshabad Mandal, Near Cargo Hub Road',
      zone: 'Shamshabad',
      lat: 17.2403,
      lng: 78.4294,
    },
    totalPlots: 60,
    availablePlots: 42,
    soldPlots: 18,
    priceRange: { min: 4_000_000, max: 16_000_000 },
    areaRange: { min: 150, max: 1000 },
    amenities: [
      'Community Centre',
      'Multi-Purpose Hall',
      'Children\'s Play Area',
      'Walking Track (1.2 km loop)',
      'Overhead Water Tank (50,000 L)',
      'Wide BT Internal Roads (40 ft)',
      'Gated Entry with Security',
      'Avenue Plantation',
      'Open Gym Equipment',
      'Drainage System',
      'Street Lighting (Solar)',
      'Compound Wall with Fencing',
    ],
    images: [
      'https://picsum.photos/1200/600?random=2201',
      'https://picsum.photos/1200/600?random=2202',
      'https://picsum.photos/1200/600?random=2203',
      'https://picsum.photos/1200/600?random=2204',
    ],
    featured: false,
    launchDate: '2024-09-20',
    reraNumber: 'P02400007215',
    approvals: [
      'HMDA Approved Layout',
      'RERA Registered',
      'Airport Authority NOC',
      'NHAI Road Access Permission',
      'Revenue Department Clearance',
      'Pollution Control Board NOC',
      'Gram Panchayat Approval',
    ],
  },

  // ─── 4. TerraVista Adibatla Tech Park ───
  {
    id: 'dev-004',
    name: 'TerraVista Adibatla Tech Park',
    description:
      'A future-forward 50-plot development in Adibatla, the epicenter of Hyderabad\'s next tech revolution. TerraVista Adibatla Tech Park is positioned to capitalize on the massive infrastructure investments pouring into this zone — from Amazon\'s 48-acre data center campus to the Hyderabad Pharma City, one of the largest pharmaceutical clusters globally. The Regional Ring Road (RRR), once operational, will place Adibatla within 30 minutes of the airport and the Financial District. This development offers the most aggressive price appreciation potential in the TerraVista portfolio, with current entry prices at ₹25,000-40,000 per sq yd — a fraction of what established western Hyderabad zones command today.',
    zone: 'Adibatla',
    location: {
      address: 'Survey No. 156-180, Adibatla Village, Ibrahimpatnam Mandal',
      zone: 'Adibatla',
      lat: 17.2141,
      lng: 78.5272,
    },
    totalPlots: 50,
    availablePlots: 38,
    soldPlots: 12,
    priceRange: { min: 3_500_000, max: 12_000_000 },
    areaRange: { min: 150, max: 500 },
    amenities: [
      'Gated Layout with Compound Wall',
      'BT Internal Roads (30 ft)',
      'Overhead Water Tank',
      'Electricity with Transformer',
      'Street Lighting',
      'Security Cabin',
      'Children\'s Park',
      'Open Green Space (1.5 acres)',
      'Drainage System',
      'Dedicated Parking Bays',
    ],
    images: [
      'https://picsum.photos/1200/600?random=2301',
      'https://picsum.photos/1200/600?random=2302',
      'https://picsum.photos/1200/600?random=2303',
      'https://picsum.photos/1200/600?random=2304',
    ],
    featured: false,
    launchDate: '2025-01-10',
    reraNumber: 'P02500000847',
    approvals: [
      'HMDA Approved Layout',
      'RERA Registered',
      'Revenue Records Verified',
      'Gram Panchayat NOC',
      'Electricity Board Connection Approved',
      'Water Board Approval',
    ],
  },
];

// ═══════════════════════════════════════════════════════════
// Utility Getters
// ═══════════════════════════════════════════════════════════

export const featuredDevelopments = developments.filter((d) => d.featured);

export function getDevelopmentById(id: string): Development | undefined {
  return developments.find((d) => d.id === id);
}

export function getDevelopmentByZone(zone: string): Development | undefined {
  return developments.find((d) =>
    d.zone.toLowerCase().includes(zone.toLowerCase())
  );
}
