import { Testimonial } from '@/types/property';

export const testimonials: Testimonial[] = [
  {
    id: 'test-001',
    name: 'Srinivas Reddy',
    role: 'IT Director, TCS',
    avatar: 'https://picsum.photos/100/100?random=3001',
    content:
      'I invested in a plot at Kokapet through TerraVista back in 2021, and the appreciation has been phenomenal — over 85% in just three years. What impressed me most was the transparency in documentation and HMDA approvals. As someone working in the Financial District, I wanted land close to my workplace, and TerraVista delivered exactly that. The gated community amenities and the 40-ft road frontage made it an easy decision. My family is now planning to build our dream villa here. TerraVista\'s team guided us through every step, from site visits to registration.',
    rating: 5,
    zone: 'Kokapet',
    investmentYear: 2021,
    returnPercentage: 85,
  },
  {
    id: 'test-002',
    name: 'Lakshmi Devi',
    role: 'Retired Professor, Osmania University',
    avatar: 'https://picsum.photos/100/100?random=3002',
    content:
      'After retiring from Osmania University, I wanted to invest my savings wisely. My son recommended TerraVista, and I purchased a plot in Shamshabad near the airport. The price was very reasonable at ₹12,000 per sq yd in 2020, and today it\'s crossed ₹22,000. The HMDA approval gave me confidence, and the TerraVista team handled all the paperwork. I appreciate how they explained every detail in Telugu and made the entire process stress-free. For senior citizens like me who want safe, high-return investments, land near the airport is the best choice.',
    rating: 5,
    zone: 'Shamshabad',
    investmentYear: 2020,
    returnPercentage: 83,
  },
  {
    id: 'test-003',
    name: 'Rajesh Kumar',
    role: 'Software Architect, Amazon (NRI - USA)',
    avatar: 'https://picsum.photos/100/100?random=3003',
    content:
      'Being an NRI based in Seattle, investing in Hyderabad land always felt risky until I found TerraVista. They managed everything remotely — virtual site tours, legal verification, and registration through Power of Attorney. I bought a 300 sq yd plot in the Financial District in 2022, and it\'s already appreciated by 42%. The fact that TerraVista provides RERA-registered developments with complete documentation gave me the confidence to invest from abroad. Every time I visit Hyderabad, I\'m amazed by how the area around my plot has developed. DLF, Microsoft, and Google campuses are literally next door.',
    rating: 5,
    zone: 'Financial District',
    investmentYear: 2022,
    returnPercentage: 42,
  },
  {
    id: 'test-004',
    name: 'Priya Sharma',
    role: 'Entrepreneur & Restaurateur',
    avatar: 'https://picsum.photos/100/100?random=3004',
    content:
      'I run a chain of restaurants in Hyderabad, and when I wanted to diversify into real estate, TerraVista\'s Adibatla Tech Park caught my eye. The pricing was aggressive — just ₹18,000 per sq yd — and with Amazon\'s data center and Pharma City coming up, the potential is massive. In just one year, I\'ve seen 30% appreciation. What sets TerraVista apart is their understanding of the Hyderabad market. They don\'t just sell plots; they educate you about infrastructure projects, government policies, and growth corridors. I\'ve since bought two more plots in their Kokapet development.',
    rating: 5,
    zone: 'Adibatla',
    investmentYear: 2023,
    returnPercentage: 30,
  },
  {
    id: 'test-005',
    name: 'Venkat Rao',
    role: 'Civil Engineer & Real Estate Consultant',
    avatar: 'https://picsum.photos/100/100?random=3005',
    content:
      'As a civil engineer with 25 years in Hyderabad\'s real estate sector, I can confidently say TerraVista operates at a different level. Their layouts are professionally planned with proper setbacks, drainage, and road widths. I invested in their Gachibowli development — a corner plot that I\'ve now built into a premium rental property generating ₹45,000 monthly. The plot itself has appreciated 65% since 2020. For anyone in the real estate industry, TerraVista\'s attention to infrastructure quality and legal compliance is immediately apparent. They\'re setting the standard for plotted developments in Hyderabad.',
    rating: 5,
    zone: 'Gachibowli',
    investmentYear: 2020,
    returnPercentage: 65,
  },
  {
    id: 'test-006',
    name: 'Anitha Kumari',
    role: 'Doctor, Apollo Hospitals',
    avatar: 'https://picsum.photos/100/100?random=3006',
    content:
      'My husband and I are doctors at Apollo Hospitals, Jubilee Hills. We always wanted a weekend farmhouse, and TerraVista\'s Mokila Valley project was perfect. The 2-acre plot with mature fruit trees and a natural stream felt like a dream. We\'ve built a beautiful farmhouse that our family escapes to every weekend. The drive from Jubilee Hills via ORR takes just 40 minutes. Beyond the lifestyle value, the land has appreciated 28% in two years. TerraVista made the entire process — from site selection to legal due diligence to construction permits — absolutely seamless. Highly recommend for anyone seeking a farmhouse near Hyderabad.',
    rating: 5,
    zone: 'Mokila/Shankarpalli',
    investmentYear: 2022,
    returnPercentage: 28,
  },
];

// ═══════════════════════════════════════════════════════════
// Utility Getters
// ═══════════════════════════════════════════════════════════

export function getTestimonialsByZone(zone: string): Testimonial[] {
  return testimonials.filter((t) =>
    t.zone.toLowerCase().includes(zone.toLowerCase())
  );
}
