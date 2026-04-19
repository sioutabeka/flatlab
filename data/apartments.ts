export interface Apartment {
  slug: string
  name: { fr: string; en: string }
  location: string
  area: string
  price: number
  currency: string
  rating: number
  reviews: number
  bedrooms: number
  capacity: number
  surface: number
  images: string[]
  amenities: { fr: string[]; en: string[] }
  description: { fr: string; en: string }
  featured: boolean
}

export const apartments: Apartment[] = [
  {
    slug: 'marina-view-1br',
    name: { fr: 'Marina View 1 chambre', en: 'Marina View 1BR' },
    location: 'Dubai Marina',
    area: 'marina',
    price: 350,
    currency: 'AED',
    rating: 4.9,
    reviews: 87,
    bedrooms: 1,
    capacity: 2,
    surface: 55,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
    ],
    amenities: {
      fr: ['WiFi', 'Parking', 'Piscine', 'Climatisation', 'Cuisine équipée', 'Gym'],
      en: ['WiFi', 'Parking', 'Pool', 'Air conditioning', 'Full kitchen', 'Gym'],
    },
    description: {
      fr: 'Superbe appartement avec vue panoramique sur la Marina de Dubai. Entièrement équipé, lumineux et moderne.',
      en: 'Stunning apartment with panoramic views over Dubai Marina. Fully equipped, bright and modern.',
    },
    featured: true,
  },
  {
    slug: 'downtown-studio',
    name: { fr: 'Studio Downtown', en: 'Downtown Studio' },
    location: 'Downtown Dubai',
    area: 'downtown',
    price: 280,
    currency: 'AED',
    rating: 4.8,
    reviews: 54,
    bedrooms: 0,
    capacity: 2,
    surface: 38,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
    ],
    amenities: {
      fr: ['WiFi', 'Climatisation', 'Cuisine équipée', 'Vue Burj Khalifa'],
      en: ['WiFi', 'Air conditioning', 'Full kitchen', 'Burj Khalifa view'],
    },
    description: {
      fr: 'Studio cosy en plein cœur de Downtown, à deux pas du Burj Khalifa et du Dubai Mall.',
      en: 'Cozy studio in the heart of Downtown, steps from Burj Khalifa and Dubai Mall.',
    },
    featured: true,
  },
  {
    slug: 'jbr-beach-2br',
    name: { fr: 'JBR Bord de mer 2 chambres', en: 'JBR Beachfront 2BR' },
    location: 'Jumeirah Beach Residence',
    area: 'jbr',
    price: 520,
    currency: 'AED',
    rating: 5.0,
    reviews: 41,
    bedrooms: 2,
    capacity: 4,
    surface: 95,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    ],
    amenities: {
      fr: ['WiFi', 'Parking', 'Accès plage', 'Piscine', 'Climatisation', 'Cuisine équipée', 'Balcon'],
      en: ['WiFi', 'Parking', 'Beach access', 'Pool', 'Air conditioning', 'Full kitchen', 'Balcony'],
    },
    description: {
      fr: 'Magnifique appartement en bord de mer à JBR. Vue mer directe, accès plage privée.',
      en: 'Beautiful beachfront apartment at JBR. Direct sea view with private beach access.',
    },
    featured: true,
  },
  {
    slug: 'palm-3br',
    name: { fr: 'Palm Jumeirah 3 chambres', en: 'Palm Jumeirah 3BR' },
    location: 'Palm Jumeirah',
    area: 'palm',
    price: 980,
    currency: 'AED',
    rating: 4.9,
    reviews: 29,
    bedrooms: 3,
    capacity: 6,
    surface: 180,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    ],
    amenities: {
      fr: ['WiFi', 'Parking', 'Piscine privée', 'Vue mer', 'Climatisation', 'Cuisine équipée', 'Terrasse'],
      en: ['WiFi', 'Parking', 'Private pool', 'Sea view', 'Air conditioning', 'Full kitchen', 'Terrace'],
    },
    description: {
      fr: "Villa d'exception sur Palm Jumeirah avec piscine privée et vue panoramique sur le Golfe.",
      en: 'Exceptional villa on Palm Jumeirah with private pool and panoramic Gulf views.',
    },
    featured: false,
  },
  {
    slug: 'marina-studio',
    name: { fr: 'Studio Marina', en: 'Marina Studio' },
    location: 'Dubai Marina',
    area: 'marina',
    price: 220,
    currency: 'AED',
    rating: 4.7,
    reviews: 63,
    bedrooms: 0,
    capacity: 2,
    surface: 32,
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
    ],
    amenities: {
      fr: ['WiFi', 'Climatisation', 'Cuisine équipée'],
      en: ['WiFi', 'Air conditioning', 'Full kitchen'],
    },
    description: {
      fr: 'Studio moderne et fonctionnel en pleine Marina. Idéal pour un séjour solo ou en couple.',
      en: 'Modern and functional studio in the heart of the Marina. Ideal for solo or couple stays.',
    },
    featured: false,
  },
]

export function getApartmentBySlug(slug: string): Apartment | undefined {
  return apartments.find((a) => a.slug === slug)
}

export function getFeaturedApartments(): Apartment[] {
  return apartments.filter((a) => a.featured)
}
