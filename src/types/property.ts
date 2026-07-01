// ═══════════════════════════════════════════════════════════
// TerraVista — Type Definitions
// Hyderabad Ultra-Premium Land Platform
// ═══════════════════════════════════════════════════════════

export interface Property {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  pricePerSqYd: number;
  area: number;
  areaUnit: 'sqyd' | 'sqft' | 'acre';
  location: {
    address: string;
    zone: string;
    city: 'Hyderabad';
    state: 'Telangana';
    lat: number;
    lng: number;
    orrDistance: string;
    airportDistance: string;
    metroStation: string;
  };
  features: {
    facing: string;
    soilType: string;
    terrain: string;
    roadWidth: string;
    waterSource: string;
    legalStatus: string;
  };
  amenities: string[];
  nearbyPlaces: { name: string; type: string; distance: string }[];
  images: string[];
  status: 'available' | 'sold' | 'reserved' | 'upcoming';
  type: 'residential' | 'commercial' | 'farmland' | 'villa-plot';
  developmentId: string;
  developmentName: string;
  featured: boolean;
  roiEstimate: number;
  appreciationHistory: { year: number; percentage: number }[];
  createdAt: string;
}

export interface InvestmentZone {
  id: string;
  name: string;
  slug: string;
  description: string;
  appreciation5Year: number;
  avgPricePerSqYd: number;
  infrastructure: string[];
  upcomingProjects: string[];
  orrDistance: string;
  airportDistance: string;
  itParksNearby: string[];
  image: string;
}

export interface Development {
  id: string;
  name: string;
  description: string;
  zone: string;
  location: { address: string; zone: string; lat: number; lng: number };
  totalPlots: number;
  availablePlots: number;
  soldPlots: number;
  priceRange: { min: number; max: number };
  areaRange: { min: number; max: number };
  amenities: string[];
  images: string[];
  featured: boolean;
  launchDate: string;
  reraNumber: string;
  approvals: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  zone: string;
  investmentYear: number;
  returnPercentage: number;
}

// ═══════════════════════════════════════════════════════════
// 3D Visualization Types
// ═══════════════════════════════════════════════════════════

export type PlotStatus = 'available' | 'sold' | 'reserved';

export type FacingDirection =
  | 'North'
  | 'South'
  | 'East'
  | 'West'
  | 'North-East'
  | 'North-West'
  | 'South-East'
  | 'South-West';

export type ViewMode = 'satellite' | 'masterplan' | 'terrain' | 'night';

export interface PlotDimensions {
  width: number;
  depth: number;
}

export interface PlotData {
  id: string;
  plotNumber: string;
  position: [number, number, number];
  dimensions: PlotDimensions;
  area: number;
  price: number;
  pricePerSqFt: number;
  status: PlotStatus;
  facing: FacingDirection;
  features: string[];
  zone: string;
}

// ═══════════════════════════════════════════════════════════
// Color Constants
// ═══════════════════════════════════════════════════════════

export const COLORS = {
  terrain: {
    deepGreen: '#2D5A45',
    forestGreen: '#1B3A2D',
    brown: '#8B7355',
    sandy: '#D4C5A9',
    rock: '#6B6B6B',
  },
  water: {
    deep: '#1a3a4a',
    light: '#4a8fa8',
  },
  sky: {
    warmSunset: '#FFD4A0',
    orange: '#FF6B35',
    deepPurple: '#1B1464',
  },
  gold: '#C8A96B',
  night: {
    navy: '#0a0e1a',
    softBlue: '#4a6fa5',
  },
  plot: {
    available: '#1F4D3D',
    sold: '#8B4513',
    reserved: '#C8A96B',
  },
} as const;

export const STATUS_LABELS: Record<PlotStatus, string> = {
  available: 'Available',
  sold: 'Sold',
  reserved: 'Reserved',
};

export const STATUS_COLORS: Record<PlotStatus, string> = {
  available: COLORS.plot.available,
  sold: COLORS.plot.sold,
  reserved: COLORS.plot.reserved,
};

// ═══════════════════════════════════════════════════════════
// Price Formatter — Indian Notation
// ═══════════════════════════════════════════════════════════

export function formatPrice(price: number): string {
  if (price >= 10_000_000) return `₹${(price / 10_000_000).toFixed(2)} Cr`;
  if (price >= 100_000) return `₹${(price / 100_000).toFixed(1)} Lakh`;
  return `₹${price.toLocaleString('en-IN')}`;
}
