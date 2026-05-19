import type { Property } from '../types/property'

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const properties: Property[] = [
  {
    id: 'london-studio-kings',
    cityId: 'london',
    title: 'Kings Cross Studio Lofts',
    location: 'York Way, Kings Cross · 8 min to UCL',
    images: [
      img('photo-1522708323590-d24dbb6b0267'),
      img('photo-1502672260266-1c1ef2d93688'),
      img('photo-1560448204-e02f11c45730'),
    ],
    pricePerWeek: 385,
    offerPricePerWeek: 349,
    currency: '£',
    rating: 4.8,
    reviewCount: 124,
    amenities: ['Wi‑Fi', 'Ensuite', 'Gym', 'Study room'],
    isPremium: true,
    isVerified: true,
    aiSummary:
      'Just an 8-minute walk to UCL—ideal if you like a quick daily commute on foot. Great for students who want to stay central without relying on transit.',
  },
  {
    id: 'london-shared-camden',
    cityId: 'london',
    title: 'Camden Student House',
    location: 'Camden High St · 12 min to King’s Cross',
    images: [
      img('photo-1493809842364-78817add7ffb'),
      img('photo-1484154218962-a197022b5858'),
    ],
    pricePerWeek: 265,
    currency: '£',
    rating: 4.5,
    reviewCount: 89,
    amenities: ['Wi‑Fi', 'Shared kitchen', 'Laundry', 'Bike storage'],
    isPremium: false,
    isVerified: true,
    aiSummary:
      'About 12 minutes from King’s Cross—comfortable on foot or by bike. The shared house setup suits students who enjoy a social home base with easy Tube access when you’re in a rush.',
  },
  {
    id: 'london-shoreditch',
    cityId: 'london',
    title: 'Shoreditch Heights',
    location: 'Old St · 6 min to City University',
    images: [
      img('photo-1600607687644-c7171b42498f'),
      img('photo-1600566752355-3576beda131a'),
    ],
    pricePerWeek: 310,
    offerPricePerWeek: 289,
    currency: '£',
    rating: 4.6,
    reviewCount: 58,
    amenities: ['Wi‑Fi', 'Ensuite', 'Co-working', 'Gym'],
    isPremium: true,
    isVerified: true,
    aiSummary:
      'Roughly 6 minutes to City University—one of the best picks for walkers. Co-working on site is a bonus if you split time between campus and remote study.',
  },
  {
    id: 'london-greenwich',
    cityId: 'london',
    title: 'Greenwich Riverside Flats',
    location: 'Greenwich High Rd · 10 min to Greenwich campus',
    images: [
      img('photo-1600585154526-990dced4db0d'),
      img('photo-1600047509367-677b0f38e373'),
    ],
    pricePerWeek: 245,
    currency: '£',
    rating: 4.3,
    reviewCount: 36,
    amenities: ['Wi‑Fi', 'Study lounge', 'Laundry', 'Garden'],
    isPremium: false,
    isVerified: true,
    aiSummary:
      'This property is about a 10-minute walk from Greenwich campus—pleasant on foot most days. If you’re heading into central London often, plan on bike or DLR for longer hops.',
  },
  {
    id: 'manchester-urban',
    cityId: 'manchester',
    title: 'Urban Quarter Residences',
    location: 'Whitworth St · 5 min to University of Manchester',
    images: [
      img('photo-1560185127-6ed189bf02f4'),
      img('photo-1554995207-c18c203602cb'),
      img('photo-1574643156968-548e688070b0'),
    ],
    pricePerWeek: 220,
    offerPricePerWeek: 199,
    currency: '£',
    rating: 4.7,
    reviewCount: 67,
    amenities: ['Wi‑Fi', 'Ensuite', '24/7 security', 'Cinema room'],
    isPremium: true,
    isVerified: true,
    aiSummary:
      'Only 5 minutes from the University of Manchester—excellent for daily walkers. Cinema room and 24/7 security make it a strong fit for first-year students.',
  },
  {
    id: 'birmingham-canal',
    cityId: 'birmingham',
    title: 'Canal Side Studios',
    location: 'Broad St · 10 min to Aston University',
    images: [
      img('photo-1505693416388-ac5ce068fe85'),
      img('photo-1560185007-c5ca9d2c014d'),
    ],
    pricePerWeek: 195,
    currency: '£',
    rating: 4.4,
    reviewCount: 41,
    amenities: ['Wi‑Fi', 'Ensuite', 'Parking', 'Garden'],
    isPremium: false,
    isVerified: true,
    aiSummary:
      'Around 10 minutes to Aston University on foot—manageable for most students. Parking is handy if you occasionally drive; otherwise the canal path is a nice walk to campus.',
  },
  {
    id: 'melbourne-southbank',
    cityId: 'melbourne',
    title: 'Southbank Skyline Suites',
    location: 'City Rd, Southbank · 7 min to RMIT',
    images: [
      img('photo-1567767293410-75f6b586eacb'),
      img('photo-1560448075-cbc16ba4a94d'),
      img('photo-1600596542815-ffad4c1539a9'),
    ],
    pricePerWeek: 420,
    offerPricePerWeek: 389,
    currency: 'A$',
    rating: 4.9,
    reviewCount: 156,
    amenities: ['Wi‑Fi', 'Pool', 'Gym', 'Rooftop terrace'],
    isPremium: true,
    isVerified: true,
    aiSummary:
      'A quick 7-minute walk to RMIT—perfect if you prefer not to depend on trams. Pool and rooftop spaces suit students who want amenities without leaving the building.',
  },
  {
    id: 'toronto-harbourside',
    cityId: 'toronto',
    title: 'Harbourside Student Living',
    location: 'Queens Quay W · 15 min to U of T',
    images: [
      img('photo-1600585154340-be6162a9a972'),
      img('photo-1600607687939-ce8a6c25118c'),
    ],
    pricePerWeek: 340,
    currency: 'C$',
    rating: 4.6,
    reviewCount: 93,
    amenities: ['Wi‑Fi', 'Ensuite', 'Study lounge', 'Pet friendly'],
    isPremium: false,
    isVerified: true,
    aiSummary:
      'This property is about a 15-minute walk to U of T—or a short streetcar ride when the weather turns. Best suited if you’re fine mixing walking with public transit on busier days.',
  },
  {
    id: 'singapore-orchard',
    cityId: 'singapore',
    title: 'Orchard Edge Residences',
    location: 'Orchard Rd · 12 min to NUS shuttle',
    images: [
      img('photo-1600210492486-724fe5c67fb0'),
      img('photo-1600566753190-17f0baa2a6c3'),
      img('photo-1600047509807-ba8f99d2cd7a'),
    ],
    pricePerWeek: 520,
    offerPricePerWeek: 475,
    currency: 'S$',
    rating: 4.8,
    reviewCount: 72,
    amenities: ['Wi‑Fi', 'AC', 'Concierge', 'Co-working'],
    isPremium: true,
    isVerified: true,
    aiSummary:
      'About 12 minutes to the NUS shuttle—ideal if you’re comfortable with a short bus leg. AC and co-working are strong perks for Singapore’s climate and study-heavy semesters.',
  },
]

export function propertiesForCity(cityId: string): Property[] {
  return properties.filter((p) => p.cityId === cityId)
}
