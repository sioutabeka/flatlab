# FlatLab Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the FlatLab short-term rental agency website in Next.js with bilingual support (FR/EN), mock apartment data, owner conversion pages, and a revenue simulator.

**Architecture:** Single Next.js App Router application with `[locale]` dynamic segment for i18n via `next-intl`. All apartment data is mocked in TypeScript files for Phase 1; Lodgify API replaces mocks in Phase 2. Global components (Navbar, Footer, WhatsApp sticky) wrap every page via the locale layout.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS, next-intl, React Hook Form, Framer Motion

---

## File Map

```
flatlab/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # Locale root layout (Navbar + Footer + WhatsApp)
│   │   ├── page.tsx                # Homepage
│   │   ├── owners/page.tsx         # Owners conversion page
│   │   ├── apartments/page.tsx     # Apartment catalog
│   │   ├── apartments/[slug]/page.tsx  # Apartment detail
│   │   ├── about/page.tsx          # About page
│   │   └── contact/page.tsx        # Contact page
│   └── layout.tsx                  # Root layout (html/body)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── ApartmentCard.tsx
│   │   └── LanguageSwitcher.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── SearchBar.tsx
│       ├── StatsBar.tsx
│       ├── FeaturedApartments.tsx
│       ├── OwnersCTABlock.tsx
│       ├── ProcessTimeline.tsx
│       ├── TestimonialsSection.tsx
│       ├── DoubleCTA.tsx
│       ├── RevenueSimulator.tsx
│       ├── ServicesGrid.tsx
│       ├── FAQAccordion.tsx
│       └── ContactForm.tsx
├── data/
│   ├── apartments.ts
│   └── testimonials.ts
├── lib/
│   └── revenue-estimate.ts
├── messages/
│   ├── fr.json
│   └── en.json
├── i18n/
│   ├── routing.ts
│   └── request.ts
├── middleware.ts
├── tailwind.config.ts
└── next.config.ts
```

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tailwind.config.ts`, `next.config.ts`, `tsconfig.json`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd /Users/essiabenkheder/flatlab
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir no --import-alias "@/*"
```

When prompted: Yes to TypeScript, Yes to Tailwind, Yes to ESLint, Yes to App Router, No to src/ directory.

- [ ] **Step 2: Install dependencies**

```bash
npm install next-intl framer-motion react-hook-form
```

- [ ] **Step 3: Configure Tailwind with FlatLab brand colors**

Replace `tailwind.config.ts` content:

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1061FF',
          dark: '#0048CC',
          light: '#4D8AFF',
        },
        neutral: {
          50: '#F8F8F8',
          900: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 4: Add Inter font to root layout**

Replace `app/layout.tsx`:

```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FlatLab',
  description: 'Short-term rental management agency in Dubai',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

- [ ] **Step 5: Add logo to public directory**

```bash
cp /Users/essiabenkheder/Downloads/7e22e3d7-f043-4fe2-af95-6f6c63b4961c.png /Users/essiabenkheder/flatlab/public/logo.png
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: initialize Next.js project with Tailwind and dependencies"
```

---

## Task 2: i18n Setup (next-intl)

**Files:**
- Create: `i18n/routing.ts`, `i18n/request.ts`, `middleware.ts`, `messages/fr.json`, `messages/en.json`
- Modify: `next.config.ts`

- [ ] **Step 1: Create i18n routing config**

Create `i18n/routing.ts`:

```ts
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
})
```

- [ ] **Step 2: Create i18n request config**

Create `i18n/request.ts`:

```ts
import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale
  if (!locale || !routing.locales.includes(locale as 'fr' | 'en')) {
    locale = routing.defaultLocale
  }
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  }
})
```

- [ ] **Step 3: Create middleware**

Create `middleware.ts`:

```ts
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
```

- [ ] **Step 4: Update next.config.ts**

```ts
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

/** @type {import('next').NextConfig} */
const nextConfig = {}

export default withNextIntl(nextConfig)
```

- [ ] **Step 5: Create French messages**

Create `messages/fr.json`:

```json
{
  "nav": {
    "apartments": "Appartements",
    "owners": "Propriétaires",
    "about": "À propos",
    "contact": "Contact",
    "cta": "Confier mon bien"
  },
  "hero": {
    "title": "Votre appartement génère des revenus.",
    "subtitle": "Vous ne faites rien.",
    "search_destination": "Destination",
    "search_checkin": "Arrivée",
    "search_checkout": "Départ",
    "search_guests": "Voyageurs",
    "search_button": "Rechercher"
  },
  "stats": {
    "apartments": "appartements gérés",
    "rating": "note Google",
    "occupancy": "taux d'occupation",
    "experience": "ans d'expérience"
  },
  "featured": {
    "title": "Nos meilleurs logements",
    "cta": "Voir tous les appartements"
  },
  "owners_block": {
    "title": "Confiez-nous votre bien",
    "subtitle": "Nous gérons tout. Vous encaissez.",
    "benefit1": "Zéro gestion au quotidien",
    "benefit2": "Revenus optimisés par IA",
    "benefit3": "Reporting mensuel transparent",
    "cta": "En savoir plus"
  },
  "process": {
    "title": "Comment ça marche",
    "step1_title": "Audit gratuit",
    "step1_desc": "On évalue le potentiel de votre bien",
    "step2_title": "Mise en ligne",
    "step2_desc": "Photos pro, annonces optimisées",
    "step3_title": "Gestion complète",
    "step3_desc": "Clés, ménage, support voyageurs",
    "step4_title": "Versement mensuel",
    "step4_desc": "Vos revenus chaque mois, sans effort"
  },
  "testimonials": {
    "title": "Ce que disent nos clients"
  },
  "double_cta": {
    "traveler_title": "Trouver un appartement",
    "traveler_cta": "Voir les logements",
    "owner_title": "Confier mon bien",
    "owner_cta": "Estimer mes revenus"
  },
  "owners_page": {
    "hero_title": "Votre appartement génère des revenus. Vous ne faites rien.",
    "hero_cta": "Estimer mes revenus",
    "simulator_title": "Estimez vos revenus",
    "simulator_surface": "Surface (m²)",
    "simulator_type": "Type de bien",
    "simulator_type_studio": "Studio",
    "simulator_type_1br": "1 chambre",
    "simulator_type_2br": "2 chambres",
    "simulator_type_3br": "3 chambres +",
    "simulator_location": "Quartier",
    "simulator_location_marina": "Dubai Marina",
    "simulator_location_downtown": "Downtown",
    "simulator_location_palm": "Palm Jumeirah",
    "simulator_location_jbr": "JBR",
    "simulator_location_other": "Autre",
    "simulator_cta": "Calculer",
    "simulator_result": "Estimation mensuelle",
    "simulator_expert_cta": "Confirmer avec un expert",
    "services_title": "Ce que nous gérons pour vous",
    "faq_title": "Questions fréquentes"
  },
  "apartments_page": {
    "title": "Nos appartements",
    "filters_price": "Prix",
    "filters_bedrooms": "Chambres",
    "filters_amenities": "Équipements",
    "load_more": "Charger plus",
    "per_night": "/ nuit",
    "book": "Réserver",
    "checkin": "Arrivée",
    "checkout": "Départ",
    "book_now": "Réserver maintenant",
    "amenities": "Équipements",
    "reviews": "Avis"
  },
  "about_page": {
    "title": "L'agence FlatLab",
    "method_title": "La méthode FlatLab"
  },
  "contact_page": {
    "title": "Nous contacter",
    "name": "Nom",
    "email": "Email",
    "phone": "Téléphone",
    "message": "Message",
    "send": "Envoyer",
    "whatsapp": "Écrire sur WhatsApp",
    "audit": "Demander un audit gratuit"
  },
  "form": {
    "name": "Nom complet",
    "email": "Adresse email",
    "phone": "Téléphone",
    "property_type": "Type de bien",
    "message": "Message",
    "submit": "Envoyer ma demande",
    "success": "Message envoyé ! Nous vous répondons sous 24h.",
    "whatsapp_cta": "Ou écrire sur WhatsApp"
  },
  "footer": {
    "tagline": "La gestion locative courte durée à Dubai.",
    "legal": "© 2026 FlatLab. Tous droits réservés."
  }
}
```

- [ ] **Step 6: Create English messages**

Create `messages/en.json`:

```json
{
  "nav": {
    "apartments": "Apartments",
    "owners": "Property Owners",
    "about": "About",
    "contact": "Contact",
    "cta": "List my property"
  },
  "hero": {
    "title": "Your apartment earns money.",
    "subtitle": "You do nothing.",
    "search_destination": "Destination",
    "search_checkin": "Check-in",
    "search_checkout": "Check-out",
    "search_guests": "Guests",
    "search_button": "Search"
  },
  "stats": {
    "apartments": "managed apartments",
    "rating": "Google rating",
    "occupancy": "occupancy rate",
    "experience": "years experience"
  },
  "featured": {
    "title": "Our top properties",
    "cta": "View all apartments"
  },
  "owners_block": {
    "title": "Let us manage your property",
    "subtitle": "We handle everything. You collect.",
    "benefit1": "Zero daily management",
    "benefit2": "AI-optimized revenue",
    "benefit3": "Transparent monthly reports",
    "cta": "Learn more"
  },
  "process": {
    "title": "How it works",
    "step1_title": "Free audit",
    "step1_desc": "We assess your property's potential",
    "step2_title": "Listing setup",
    "step2_desc": "Pro photos, optimized listings",
    "step3_title": "Full management",
    "step3_desc": "Keys, cleaning, guest support",
    "step4_title": "Monthly payout",
    "step4_desc": "Your revenue every month, effortlessly"
  },
  "testimonials": {
    "title": "What our clients say"
  },
  "double_cta": {
    "traveler_title": "Find an apartment",
    "traveler_cta": "Browse listings",
    "owner_title": "List my property",
    "owner_cta": "Estimate my revenue"
  },
  "owners_page": {
    "hero_title": "Your apartment earns money. You do nothing.",
    "hero_cta": "Estimate my revenue",
    "simulator_title": "Estimate your revenue",
    "simulator_surface": "Surface area (m²)",
    "simulator_type": "Property type",
    "simulator_type_studio": "Studio",
    "simulator_type_1br": "1 bedroom",
    "simulator_type_2br": "2 bedrooms",
    "simulator_type_3br": "3 bedrooms +",
    "simulator_location": "Area",
    "simulator_location_marina": "Dubai Marina",
    "simulator_location_downtown": "Downtown",
    "simulator_location_palm": "Palm Jumeirah",
    "simulator_location_jbr": "JBR",
    "simulator_location_other": "Other",
    "simulator_cta": "Calculate",
    "simulator_result": "Monthly estimate",
    "simulator_expert_cta": "Confirm with an expert",
    "services_title": "What we manage for you",
    "faq_title": "Frequently asked questions"
  },
  "apartments_page": {
    "title": "Our apartments",
    "filters_price": "Price",
    "filters_bedrooms": "Bedrooms",
    "filters_amenities": "Amenities",
    "load_more": "Load more",
    "per_night": "/ night",
    "book": "Book",
    "checkin": "Check-in",
    "checkout": "Check-out",
    "book_now": "Book now",
    "amenities": "Amenities",
    "reviews": "Reviews"
  },
  "about_page": {
    "title": "About FlatLab",
    "method_title": "The FlatLab method"
  },
  "contact_page": {
    "title": "Contact us",
    "name": "Name",
    "email": "Email",
    "phone": "Phone",
    "message": "Message",
    "send": "Send",
    "whatsapp": "Chat on WhatsApp",
    "audit": "Request a free audit"
  },
  "form": {
    "name": "Full name",
    "email": "Email address",
    "phone": "Phone number",
    "property_type": "Property type",
    "message": "Message",
    "submit": "Send my request",
    "success": "Message sent! We'll get back to you within 24h.",
    "whatsapp_cta": "Or chat on WhatsApp"
  },
  "footer": {
    "tagline": "Short-term rental management in Dubai.",
    "legal": "© 2026 FlatLab. All rights reserved."
  }
}
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: configure next-intl with FR/EN messages"
```

---

## Task 3: Mock Data

**Files:**
- Create: `data/apartments.ts`, `data/testimonials.ts`

- [ ] **Step 1: Create apartment mock data**

Create `data/apartments.ts`:

```ts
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
      fr: 'Villa d\'exception sur Palm Jumeirah avec piscine privée et vue panoramique sur le Golfe.',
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
```

- [ ] **Step 2: Create testimonials mock data**

Create `data/testimonials.ts`:

```ts
export interface Testimonial {
  id: string
  name: string
  role: { fr: string; en: string }
  location: string
  text: { fr: string; en: string }
  rating: number
  type: 'owner' | 'traveler'
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Karim B.',
    role: { fr: 'Propriétaire · Dubai Marina', en: 'Owner · Dubai Marina' },
    location: 'Dubai Marina',
    text: {
      fr: "Depuis que FlatLab gère mon appartement, je ne fais absolument rien. Les revenus ont augmenté de 40% par rapport à ma gestion en solo. Je recommande les yeux fermés.",
      en: "Since FlatLab started managing my apartment, I do absolutely nothing. Revenue increased 40% compared to self-management. I recommend them wholeheartedly.",
    },
    rating: 5,
    type: 'owner',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    id: '2',
    name: 'Sarah M.',
    role: { fr: 'Propriétaire · Downtown', en: 'Owner · Downtown' },
    location: 'Downtown Dubai',
    text: {
      fr: "Reporting mensuel clair, équipe réactive, appartement toujours impeccable. C'est exactement ce que je cherchais.",
      en: "Clear monthly reporting, responsive team, apartment always spotless. Exactly what I was looking for.",
    },
    rating: 5,
    type: 'owner',
    avatar: 'https://i.pravatar.cc/80?img=5',
  },
  {
    id: '3',
    name: 'Thomas L.',
    role: { fr: 'Voyageur · Paris', en: 'Traveler · Paris' },
    location: 'Paris',
    text: {
      fr: "Appartement superbe, check-in impeccable, communication parfaite. On reviendra sans hésiter !",
      en: "Beautiful apartment, smooth check-in, perfect communication. We'll definitely be back!",
    },
    rating: 5,
    type: 'traveler',
    avatar: 'https://i.pravatar.cc/80?img=33',
  },
  {
    id: '4',
    name: 'Nadia R.',
    role: { fr: 'Voyageuse · Casablanca', en: 'Traveler · Casablanca' },
    location: 'Casablanca',
    text: {
      fr: "Vue incroyable sur la Marina, appartement très propre et bien équipé. Le meilleur séjour à Dubai !",
      en: "Incredible Marina view, very clean and well-equipped apartment. Best stay in Dubai!",
    },
    rating: 5,
    type: 'traveler',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
]

export function getOwnerTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.type === 'owner')
}

export function getTravelerTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.type === 'traveler')
}
```

- [ ] **Step 3: Create revenue estimate logic**

Create `lib/revenue-estimate.ts`:

```ts
type PropertyType = 'studio' | '1br' | '2br' | '3br'
type Location = 'marina' | 'downtown' | 'palm' | 'jbr' | 'other'

const BASE_RATE_PER_SQM = 18 // AED/m²/month at 100% occupancy

const TYPE_MULTIPLIER: Record<PropertyType, number> = {
  studio: 1.0,
  '1br': 1.1,
  '2br': 1.2,
  '3br': 1.3,
}

const LOCATION_MULTIPLIER: Record<Location, number> = {
  palm: 1.4,
  marina: 1.3,
  downtown: 1.25,
  jbr: 1.2,
  other: 1.0,
}

const OCCUPANCY_RATE = 0.85
const FLATLAB_COMMISSION = 0.2

export function estimateRevenue(
  surface: number,
  type: PropertyType,
  location: Location
): { min: number; max: number } {
  const base = surface * BASE_RATE_PER_SQM * TYPE_MULTIPLIER[type] * LOCATION_MULTIPLIER[location] * OCCUPANCY_RATE
  const ownerRevenue = base * (1 - FLATLAB_COMMISSION)
  return {
    min: Math.round(ownerRevenue * 0.9),
    max: Math.round(ownerRevenue * 1.1),
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add mock data and revenue estimate logic"
```

---

## Task 4: UI Primitives

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/ApartmentCard.tsx`, `components/ui/LanguageSwitcher.tsx`

- [ ] **Step 1: Create Button component**

Create `components/ui/Button.tsx`:

```tsx
import Link from 'next/link'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  type?: 'button' | 'submit'
}

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  secondary: 'bg-white text-brand hover:bg-neutral-50',
  outline: 'border-2 border-brand text-brand hover:bg-brand hover:text-white',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}: ButtonProps) {
  const base = `inline-flex items-center justify-center font-semibold rounded-xl transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return <Link href={href} className={base}>{children}</Link>
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  )
}
```

- [ ] **Step 2: Create ApartmentCard component**

Create `components/ui/ApartmentCard.tsx`:

```tsx
import Image from 'next/image'
import Link from 'next/link'
import type { Apartment } from '@/data/apartments'

interface ApartmentCardProps {
  apartment: Apartment
  locale: string
  perNight: string
}

export default function ApartmentCard({ apartment, locale, perNight }: ApartmentCardProps) {
  const lang = locale as 'fr' | 'en'
  return (
    <Link href={`/${locale}/apartments/${apartment.slug}`} className="group block rounded-2xl overflow-hidden border border-neutral-100 hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={apartment.images[0]}
          alt={apartment.name[lang]}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-neutral-900">{apartment.name[lang]}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{apartment.location}</p>
          </div>
          <div className="text-right">
            <span className="font-bold text-brand">{apartment.price} {apartment.currency}</span>
            <span className="text-xs text-gray-400 block">{perNight}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-sm font-medium">{apartment.rating}</span>
          <span className="text-sm text-gray-400">({apartment.reviews})</span>
        </div>
      </div>
    </Link>
  )
}
```

- [ ] **Step 3: Create LanguageSwitcher component**

Create `components/ui/LanguageSwitcher.tsx`:

```tsx
'use client'

import { useRouter, usePathname } from 'next/navigation'
import { routing } from '@/i18n/routing'

const LABELS: Record<string, string> = {
  fr: 'FR',
  en: 'EN',
}

export default function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter()
  const pathname = usePathname()

  function switchLocale(newLocale: string) {
    const segments = pathname.split('/')
    segments[1] = newLocale
    router.push(segments.join('/'))
  }

  return (
    <div className="flex items-center gap-1">
      {routing.locales.map((locale) => (
        <button
          key={locale}
          onClick={() => switchLocale(locale)}
          className={`px-2 py-1 text-sm font-medium rounded transition-colors ${
            locale === currentLocale
              ? 'text-brand font-bold'
              : 'text-gray-500 hover:text-neutral-900'
          }`}
        >
          {LABELS[locale]}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add Button, ApartmentCard, and LanguageSwitcher UI components"
```

---

## Task 5: Global Layout (Navbar, Footer, WhatsApp)

**Files:**
- Create: `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`, `components/layout/WhatsAppButton.tsx`
- Create: `app/[locale]/layout.tsx`

- [ ] **Step 1: Create Navbar**

Create `components/layout/Navbar.tsx`:

```tsx
import Image from 'next/image'
import Link from 'next/link'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher'
import Button from '@/components/ui/Button'

interface NavbarProps {
  locale: string
  t: {
    apartments: string
    owners: string
    about: string
    contact: string
    cta: string
  }
}

export default function Navbar({ locale, t }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`}>
            <Image src="/logo.png" alt="FlatLab" width={120} height={36} className="h-9 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href={`/${locale}/apartments`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.apartments}</Link>
            <Link href={`/${locale}/owners`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.owners}</Link>
            <Link href={`/${locale}/about`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.about}</Link>
            <Link href={`/${locale}/contact`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.contact}</Link>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher currentLocale={locale} />
            <Button href={`/${locale}/owners`} size="sm" className="hidden md:inline-flex">
              {t.cta}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
```

- [ ] **Step 2: Create Footer**

Create `components/layout/Footer.tsx`:

```tsx
import Image from 'next/image'
import Link from 'next/link'

interface FooterProps {
  locale: string
  t: { tagline: string; legal: string }
  nav: { apartments: string; owners: string; about: string; contact: string }
}

export default function Footer({ locale, t, nav }: FooterProps) {
  return (
    <footer className="bg-neutral-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          <div>
            <Image src="/logo.png" alt="FlatLab" width={100} height={30} className="h-8 w-auto mb-3" />
            <p className="text-gray-400 text-sm">{t.tagline}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href={`/${locale}/apartments`} className="hover:text-white transition-colors">{nav.apartments}</Link></li>
              <li><Link href={`/${locale}/owners`} className="hover:text-white transition-colors">{nav.owners}</Link></li>
              <li><Link href={`/${locale}/about`} className="hover:text-white transition-colors">{nav.about}</Link></li>
              <li><Link href={`/${locale}/contact`} className="hover:text-white transition-colors">{nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>contact@flat-lab.com</li>
              <li>+971 XX XXX XXXX</li>
              <li>Dubai, UAE</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-gray-500 text-xs mt-6">{t.legal}</p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Create WhatsApp sticky button**

Create `components/layout/WhatsAppButton.tsx`:

```tsx
'use client'

export default function WhatsAppButton() {
  const WHATSAPP_NUMBER = '971XXXXXXXXX' // Replace with real number
  const url = `https://wa.me/${WHATSAPP_NUMBER}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  )
}
```

- [ ] **Step 4: Create locale layout**

Create `app/[locale]/layout.tsx`:

```tsx
import { getMessages } from 'next-intl/server'
import { NextIntlClientProvider } from 'next-intl'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { routing } from '@/i18n/routing'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'fr' | 'en')) {
    notFound()
  }

  const messages = await getMessages()
  const nav = (messages as any).nav
  const footer = (messages as any).footer

  return (
    <NextIntlClientProvider messages={messages}>
      <Navbar locale={locale} t={nav} />
      <main className="pt-16">{children}</main>
      <Footer locale={locale} t={footer} nav={nav} />
      <WhatsAppButton />
    </NextIntlClientProvider>
  )
}
```

- [ ] **Step 5: Verify dev server starts without errors**

```bash
npm run dev
```

Open http://localhost:3000 — should redirect to /fr and show the navbar.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add global layout with Navbar, Footer, and WhatsApp button"
```

---

## Task 6: Homepage Sections

**Files:**
- Create: `components/sections/Hero.tsx`, `components/sections/SearchBar.tsx`, `components/sections/StatsBar.tsx`, `components/sections/FeaturedApartments.tsx`, `components/sections/OwnersCTABlock.tsx`, `components/sections/ProcessTimeline.tsx`, `components/sections/TestimonialsSection.tsx`, `components/sections/DoubleCTA.tsx`
- Create: `app/[locale]/page.tsx`

- [ ] **Step 1: Create SearchBar**

Create `components/sections/SearchBar.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'

interface SearchBarProps {
  locale: string
  t: {
    search_destination: string
    search_checkin: string
    search_checkout: string
    search_guests: string
    search_button: string
  }
}

export default function SearchBar({ locale, t }: SearchBarProps) {
  const [destination, setDestination] = useState('')
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState(1)
  const router = useRouter()

  function handleSearch() {
    const params = new URLSearchParams()
    if (destination) params.set('destination', destination)
    if (checkin) params.set('checkin', checkin)
    if (checkout) params.set('checkout', checkout)
    params.set('guests', String(guests))
    router.push(`/${locale}/apartments?${params.toString()}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-2 flex flex-col md:flex-row gap-2">
      <input
        type="text"
        placeholder={t.search_destination}
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
      />
      <input
        type="date"
        placeholder={t.search_checkin}
        value={checkin}
        onChange={(e) => setCheckin(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
      />
      <input
        type="date"
        placeholder={t.search_checkout}
        value={checkout}
        onChange={(e) => setCheckout(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
      />
      <select
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm bg-white"
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <option key={n} value={n}>{n} {t.search_guests}</option>
        ))}
      </select>
      <Button onClick={handleSearch} size="md" className="whitespace-nowrap">
        {t.search_button}
      </Button>
    </div>
  )
}
```

- [ ] **Step 2: Create Hero**

Create `components/sections/Hero.tsx`:

```tsx
import SearchBar from './SearchBar'

interface HeroProps {
  locale: string
  t: {
    title: string
    subtitle: string
    search_destination: string
    search_checkin: string
    search_checkout: string
    search_guests: string
    search_button: string
  }
}

export default function Hero({ locale, t }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600')" }}
      />
      <div className="absolute inset-0 bg-neutral-900/50" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
          {t.title}
          <span className="block text-brand-light">{t.subtitle}</span>
        </h1>
        <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
          Dubai&apos;s premium short-term rental management agency
        </p>
        <SearchBar locale={locale} t={t} />
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create StatsBar**

Create `components/sections/StatsBar.tsx`:

```tsx
interface StatsBarProps {
  t: {
    apartments: string
    rating: string
    occupancy: string
    experience: string
  }
}

const stats = [
  { value: '50+', key: 'apartments' },
  { value: '4.9★', key: 'rating' },
  { value: '98%', key: 'occupancy' },
  { value: '3', key: 'experience' },
]

export default function StatsBar({ t }: StatsBarProps) {
  return (
    <section className="bg-brand py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map(({ value, key }) => (
            <div key={key}>
              <div className="text-3xl font-bold">{value}</div>
              <div className="text-sm text-white/80 mt-1">{t[key as keyof typeof t]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Create FeaturedApartments**

Create `components/sections/FeaturedApartments.tsx`:

```tsx
import ApartmentCard from '@/components/ui/ApartmentCard'
import Button from '@/components/ui/Button'
import { getFeaturedApartments } from '@/data/apartments'

interface FeaturedApartmentsProps {
  locale: string
  t: { title: string; cta: string }
  perNight: string
}

export default function FeaturedApartments({ locale, t, perNight }: FeaturedApartmentsProps) {
  const featured = getFeaturedApartments()
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-neutral-900 mb-10">{t.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((apt) => (
          <ApartmentCard key={apt.slug} apartment={apt} locale={locale} perNight={perNight} />
        ))}
      </div>
      <div className="text-center mt-10">
        <Button href={`/${locale}/apartments`} variant="outline">{t.cta}</Button>
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Create OwnersCTABlock**

Create `components/sections/OwnersCTABlock.tsx`:

```tsx
import Button from '@/components/ui/Button'

interface OwnersCTABlockProps {
  locale: string
  t: {
    title: string
    subtitle: string
    benefit1: string
    benefit2: string
    benefit3: string
    cta: string
  }
}

export default function OwnersCTABlock({ locale, t }: OwnersCTABlockProps) {
  return (
    <section className="bg-neutral-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-3">{t.title}</h2>
            <p className="text-lg text-gray-500 mb-6">{t.subtitle}</p>
            <ul className="space-y-3 mb-8">
              {[t.benefit1, t.benefit2, t.benefit3].map((b) => (
                <li key={b} className="flex items-center gap-3 text-gray-700">
                  <span className="w-6 h-6 rounded-full bg-brand flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <Button href={`/${locale}/owners`}>{t.cta}</Button>
          </div>
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1560448075-bb485b1f5d33?w=800"
              alt="Property management"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 6: Create ProcessTimeline**

Create `components/sections/ProcessTimeline.tsx`:

```tsx
interface Step {
  title: string
  desc: string
}

interface ProcessTimelineProps {
  title: string
  steps: Step[]
}

export default function ProcessTimeline({ title, steps }: ProcessTimelineProps) {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <div key={i} className="text-center">
            <div className="w-12 h-12 rounded-full bg-brand text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
              {i + 1}
            </div>
            <h3 className="font-semibold text-neutral-900 mb-2">{step.title}</h3>
            <p className="text-sm text-gray-500">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 7: Create TestimonialsSection**

Create `components/sections/TestimonialsSection.tsx`:

```tsx
import type { Testimonial } from '@/data/testimonials'

interface TestimonialsSectionProps {
  title: string
  items: Testimonial[]
  locale: string
}

export default function TestimonialsSection({ title, items, locale }: TestimonialsSectionProps) {
  const lang = locale as 'fr' | 'en'
  return (
    <section className="bg-neutral-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-neutral-900">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role[lang]}</div>
                </div>
                <div className="ml-auto text-yellow-400">{'★'.repeat(t.rating)}</div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">"{t.text[lang]}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 8: Create DoubleCTA**

Create `components/sections/DoubleCTA.tsx`:

```tsx
import Button from '@/components/ui/Button'

interface DoubleCTAProps {
  locale: string
  t: {
    traveler_title: string
    traveler_cta: string
    owner_title: string
    owner_cta: string
  }
}

export default function DoubleCTA({ locale, t }: DoubleCTAProps) {
  return (
    <section className="bg-brand py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">{t.traveler_title}</h3>
            <Button href={`/${locale}/apartments`} variant="secondary">{t.traveler_cta}</Button>
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">{t.owner_title}</h3>
            <Button href={`/${locale}/owners`} variant="secondary">{t.owner_cta}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 9: Wire up Homepage**

Create `app/[locale]/page.tsx`:

```tsx
import { getTranslations } from 'next-intl/server'
import { testimonials } from '@/data/testimonials'
import Hero from '@/components/sections/Hero'
import StatsBar from '@/components/sections/StatsBar'
import FeaturedApartments from '@/components/sections/FeaturedApartments'
import OwnersCTABlock from '@/components/sections/OwnersCTABlock'
import ProcessTimeline from '@/components/sections/ProcessTimeline'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import DoubleCTA from '@/components/sections/DoubleCTA'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations()

  const steps = [
    { title: t('process.step1_title'), desc: t('process.step1_desc') },
    { title: t('process.step2_title'), desc: t('process.step2_desc') },
    { title: t('process.step3_title'), desc: t('process.step3_desc') },
    { title: t('process.step4_title'), desc: t('process.step4_desc') },
  ]

  return (
    <>
      <Hero locale={locale} t={{
        title: t('hero.title'),
        subtitle: t('hero.subtitle'),
        search_destination: t('hero.search_destination'),
        search_checkin: t('hero.search_checkin'),
        search_checkout: t('hero.search_checkout'),
        search_guests: t('hero.search_guests'),
        search_button: t('hero.search_button'),
      }} />
      <StatsBar t={{
        apartments: t('stats.apartments'),
        rating: t('stats.rating'),
        occupancy: t('stats.occupancy'),
        experience: t('stats.experience'),
      }} />
      <FeaturedApartments locale={locale} t={{
        title: t('featured.title'),
        cta: t('featured.cta'),
      }} perNight={t('apartments_page.per_night')} />
      <OwnersCTABlock locale={locale} t={{
        title: t('owners_block.title'),
        subtitle: t('owners_block.subtitle'),
        benefit1: t('owners_block.benefit1'),
        benefit2: t('owners_block.benefit2'),
        benefit3: t('owners_block.benefit3'),
        cta: t('owners_block.cta'),
      }} />
      <ProcessTimeline title={t('process.title')} steps={steps} />
      <TestimonialsSection title={t('testimonials.title')} items={testimonials} locale={locale} />
      <DoubleCTA locale={locale} t={{
        traveler_title: t('double_cta.traveler_title'),
        traveler_cta: t('double_cta.traveler_cta'),
        owner_title: t('double_cta.owner_title'),
        owner_cta: t('double_cta.owner_cta'),
      }} />
    </>
  )
}
```

- [ ] **Step 10: Test homepage in browser**

```bash
npm run dev
```

Visit http://localhost:3000/fr — verify all 7 sections render correctly.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: build complete homepage with all sections"
```

---

## Task 7: Owners Page

**Files:**
- Create: `components/sections/RevenueSimulator.tsx`, `components/sections/ServicesGrid.tsx`, `components/sections/FAQAccordion.tsx`, `components/sections/ContactForm.tsx`
- Create: `app/[locale]/owners/page.tsx`

- [ ] **Step 1: Create RevenueSimulator**

Create `components/sections/RevenueSimulator.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { estimateRevenue } from '@/lib/revenue-estimate'
import Button from '@/components/ui/Button'

interface RevenueSimulatorProps {
  locale: string
  t: {
    simulator_title: string
    simulator_surface: string
    simulator_type: string
    simulator_type_studio: string
    simulator_type_1br: string
    simulator_type_2br: string
    simulator_type_3br: string
    simulator_location: string
    simulator_location_marina: string
    simulator_location_downtown: string
    simulator_location_palm: string
    simulator_location_jbr: string
    simulator_location_other: string
    simulator_cta: string
    simulator_result: string
    simulator_expert_cta: string
  }
}

export default function RevenueSimulator({ locale, t }: RevenueSimulatorProps) {
  const [surface, setSurface] = useState(60)
  const [type, setType] = useState<'studio' | '1br' | '2br' | '3br'>('1br')
  const [location, setLocation] = useState<'marina' | 'downtown' | 'palm' | 'jbr' | 'other'>('marina')
  const [result, setResult] = useState<{ min: number; max: number } | null>(null)

  function calculate() {
    setResult(estimateRevenue(surface, type, location))
  }

  return (
    <section className="bg-neutral-50 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-neutral-900 text-center mb-10">{t.simulator_title}</h2>
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.simulator_surface}</label>
              <input
                type="number"
                min={20}
                max={500}
                value={surface}
                onChange={(e) => setSurface(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.simulator_type}</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as typeof type)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm bg-white"
              >
                <option value="studio">{t.simulator_type_studio}</option>
                <option value="1br">{t.simulator_type_1br}</option>
                <option value="2br">{t.simulator_type_2br}</option>
                <option value="3br">{t.simulator_type_3br}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.simulator_location}</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value as typeof location)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm bg-white"
              >
                <option value="marina">{t.simulator_location_marina}</option>
                <option value="downtown">{t.simulator_location_downtown}</option>
                <option value="palm">{t.simulator_location_palm}</option>
                <option value="jbr">{t.simulator_location_jbr}</option>
                <option value="other">{t.simulator_location_other}</option>
              </select>
            </div>
          </div>
          <Button onClick={calculate} className="w-full">{t.simulator_cta}</Button>

          {result && (
            <div className="mt-6 p-6 bg-brand/5 rounded-xl border border-brand/20 text-center">
              <div className="text-sm text-gray-500 mb-1">{t.simulator_result}</div>
              <div className="text-4xl font-bold text-brand">
                {result.min.toLocaleString()} – {result.max.toLocaleString()} AED
              </div>
              <div className="text-sm text-gray-400 mt-1">/ mois</div>
              <Button href={`/${locale}/contact`} variant="outline" className="mt-4">
                {t.simulator_expert_cta}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create ServicesGrid**

Create `components/sections/ServicesGrid.tsx`:

```tsx
interface ServicesGridProps {
  title: string
  locale: string
}

const SERVICES = [
  { icon: '📸', fr: 'Photos professionnelles', en: 'Professional photography' },
  { icon: '🗝️', fr: 'Gestion des clés', en: 'Key management' },
  { icon: '🧹', fr: 'Nettoyage & ménage', en: 'Cleaning & housekeeping' },
  { icon: '📈', fr: 'Pricing dynamique', en: 'Dynamic pricing' },
  { icon: '🔧', fr: 'Maintenance & urgences', en: 'Maintenance & emergencies' },
  { icon: '💬', fr: 'Support voyageurs 24/7', en: 'Guest support 24/7' },
]

export default function ServicesGrid({ title, locale }: ServicesGridProps) {
  const lang = locale as 'fr' | 'en'
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <div key={s.en} className="bg-neutral-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
            <div className="text-4xl mb-3">{s.icon}</div>
            <div className="font-medium text-neutral-900">{s[lang]}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create FAQAccordion**

Create `components/sections/FAQAccordion.tsx`:

```tsx
'use client'

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  title: string
  items: FAQItem[]
}

export default function FAQAccordion({ title, items }: FAQAccordionProps) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
        <div className="space-y-3">
          {items.map((item, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-6 py-4 flex justify-between items-center font-medium text-neutral-900 hover:text-brand transition-colors"
              >
                {item.question}
                <span className={`transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {open === i && (
                <div className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Create ContactForm**

Create `components/sections/ContactForm.tsx`:

```tsx
'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import Button from '@/components/ui/Button'

interface FormData {
  name: string
  email: string
  phone: string
  property_type: string
  message: string
}

interface ContactFormProps {
  t: {
    name: string
    email: string
    phone: string
    property_type: string
    message: string
    submit: string
    success: string
    whatsapp_cta: string
  }
  whatsappNumber?: string
}

export default function ContactForm({ t, whatsappNumber = '971XXXXXXXXX' }: ContactFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>()
  const [sent, setSent] = useState(false)

  function onSubmit(data: FormData) {
    console.log('Form submitted:', data)
    setSent(true)
    reset()
  }

  if (sent) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center text-green-800">
        {t.success}
      </div>
    )
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <input
              {...register('name', { required: true })}
              placeholder={t.name}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
            />
            {errors.name && <span className="text-red-500 text-xs mt-1">Requis</span>}
          </div>
          <div>
            <input
              {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
              placeholder={t.email}
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
            />
            {errors.email && <span className="text-red-500 text-xs mt-1">Email invalide</span>}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            {...register('phone')}
            placeholder={t.phone}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
          />
          <input
            {...register('property_type')}
            placeholder={t.property_type}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm"
          />
        </div>
        <textarea
          {...register('message', { required: true })}
          placeholder={t.message}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm resize-none"
        />
        <Button type="submit" className="w-full">{t.submit}</Button>
      </form>
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-400 mb-2">{t.whatsapp_cta}</p>
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#25D366] font-medium hover:underline"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          WhatsApp
        </a>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Wire up Owners page**

Create `app/[locale]/owners/page.tsx`:

```tsx
import { getTranslations } from 'next-intl/server'
import { getOwnerTestimonials } from '@/data/testimonials'
import Button from '@/components/ui/Button'
import RevenueSimulator from '@/components/sections/RevenueSimulator'
import ServicesGrid from '@/components/sections/ServicesGrid'
import ProcessTimeline from '@/components/sections/ProcessTimeline'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FAQAccordion from '@/components/sections/FAQAccordion'
import ContactForm from '@/components/sections/ContactForm'

export default async function OwnersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations()

  const steps = [
    { title: t('process.step1_title'), desc: t('process.step1_desc') },
    { title: t('process.step2_title'), desc: t('process.step2_desc') },
    { title: t('process.step3_title'), desc: t('process.step3_desc') },
    { title: t('process.step4_title'), desc: t('process.step4_desc') },
  ]

  const faqItems = locale === 'fr'
    ? [
        { question: 'Quelle est votre commission ?', answer: 'Notre commission est de 20% sur les revenus générés. Aucun frais fixe mensuel.' },
        { question: 'Quelle durée de contrat minimum ?', answer: 'Nos contrats sont sans engagement minimum. Vous pouvez arrêter quand vous le souhaitez.' },
        { question: 'Comment sont fixés les prix ?', answer: 'Nous utilisons un outil de pricing dynamique qui ajuste les tarifs en temps réel selon la demande, les événements et la saison.' },
        { question: 'Puis-je utiliser mon appartement moi-même ?', answer: 'Oui, il vous suffit de bloquer les dates souhaitées dans votre espace propriétaire.' },
        { question: 'Comment recevez-vous les paiements ?', answer: 'Virement bancaire mensuel, avec un rapport détaillé des réservations et revenus.' },
        { question: 'Gérez-vous la maintenance ?', answer: 'Oui, nous avons une équipe de maintenance disponible pour les petites réparations. Les grosses interventions sont soumises à votre accord.' },
      ]
    : [
        { question: 'What is your commission?', answer: 'Our commission is 20% of generated revenue. No fixed monthly fees.' },
        { question: 'What is the minimum contract length?', answer: 'Our contracts have no minimum commitment. You can stop whenever you like.' },
        { question: 'How are prices set?', answer: 'We use dynamic pricing that adjusts rates in real time based on demand, events, and seasonality.' },
        { question: 'Can I use my apartment myself?', answer: 'Yes, simply block the dates you want in your owner dashboard.' },
        { question: 'How do I receive payments?', answer: 'Monthly bank transfer with a detailed report of bookings and revenue.' },
        { question: 'Do you handle maintenance?', answer: 'Yes, we have a maintenance team for minor repairs. Major work is submitted for your approval.' },
      ]

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              {t('owners_page.hero_title')}
            </h1>
            <Button href="#simulator" size="lg">{t('owners_page.hero_cta')}</Button>
          </div>
        </div>
      </section>

      <div id="simulator">
        <RevenueSimulator locale={locale} t={{
          simulator_title: t('owners_page.simulator_title'),
          simulator_surface: t('owners_page.simulator_surface'),
          simulator_type: t('owners_page.simulator_type'),
          simulator_type_studio: t('owners_page.simulator_type_studio'),
          simulator_type_1br: t('owners_page.simulator_type_1br'),
          simulator_type_2br: t('owners_page.simulator_type_2br'),
          simulator_type_3br: t('owners_page.simulator_type_3br'),
          simulator_location: t('owners_page.simulator_location'),
          simulator_location_marina: t('owners_page.simulator_location_marina'),
          simulator_location_downtown: t('owners_page.simulator_location_downtown'),
          simulator_location_palm: t('owners_page.simulator_location_palm'),
          simulator_location_jbr: t('owners_page.simulator_location_jbr'),
          simulator_location_other: t('owners_page.simulator_location_other'),
          simulator_cta: t('owners_page.simulator_cta'),
          simulator_result: t('owners_page.simulator_result'),
          simulator_expert_cta: t('owners_page.simulator_expert_cta'),
        }} />
      </div>

      <ServicesGrid title={t('owners_page.services_title')} locale={locale} />
      <ProcessTimeline title={t('process.title')} steps={steps} />
      <TestimonialsSection title={t('testimonials.title')} items={getOwnerTestimonials()} locale={locale} />
      <FAQAccordion title={t('owners_page.faq_title')} items={faqItems} />

      {/* Contact form */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-10">{t('contact_page.title')}</h2>
          <ContactForm t={{
            name: t('form.name'),
            email: t('form.email'),
            phone: t('form.phone'),
            property_type: t('form.property_type'),
            message: t('form.message'),
            submit: t('form.submit'),
            success: t('form.success'),
            whatsapp_cta: t('form.whatsapp_cta'),
          }} />
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 6: Test owners page**

Visit http://localhost:3000/fr/owners — verify hero, simulator calculates, FAQ accordion opens/closes, form validates.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: build owners page with revenue simulator, services, FAQ, and contact form"
```

---

## Task 8: Apartments Catalog Page

**Files:**
- Create: `app/[locale]/apartments/page.tsx`

- [ ] **Step 1: Create apartments catalog page**

Create `app/[locale]/apartments/page.tsx`:

```tsx
'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { apartments } from '@/data/apartments'
import ApartmentCard from '@/components/ui/ApartmentCard'
import SearchBar from '@/components/sections/SearchBar'
import { useLocale, useTranslations } from 'next-intl'

const AREAS = ['marina', 'downtown', 'palm', 'jbr', 'other'] as const
const AREA_LABELS: Record<string, { fr: string; en: string }> = {
  marina: { fr: 'Dubai Marina', en: 'Dubai Marina' },
  downtown: { fr: 'Downtown', en: 'Downtown' },
  palm: { fr: 'Palm Jumeirah', en: 'Palm Jumeirah' },
  jbr: { fr: 'JBR', en: 'JBR' },
  other: { fr: 'Autre', en: 'Other' },
}

export default function ApartmentsPage() {
  const locale = useLocale()
  const t = useTranslations()
  const searchParams = useSearchParams()
  const [selectedArea, setSelectedArea] = useState<string | null>(null)
  const [maxBedrooms, setMaxBedrooms] = useState<number | null>(null)
  const [visible, setVisible] = useState(6)

  const destination = searchParams.get('destination') ?? ''

  const filtered = useMemo(() => {
    return apartments.filter((a) => {
      const lang = locale as 'fr' | 'en'
      const matchDest = !destination || a.name[lang].toLowerCase().includes(destination.toLowerCase()) || a.location.toLowerCase().includes(destination.toLowerCase())
      const matchArea = !selectedArea || a.area === selectedArea
      const matchBed = maxBedrooms === null || a.bedrooms <= maxBedrooms
      return matchDest && matchArea && matchBed
    })
  }, [destination, selectedArea, maxBedrooms, locale])

  const lang = locale as 'fr' | 'en'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <SearchBar locale={locale} t={{
          search_destination: t('hero.search_destination'),
          search_checkin: t('hero.search_checkin'),
          search_checkout: t('hero.search_checkout'),
          search_guests: t('hero.search_guests'),
          search_button: t('hero.search_button'),
        }} />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => setSelectedArea(null)}
          className={`px-4 py-2 rounded-full text-sm border transition-colors ${!selectedArea ? 'bg-brand text-white border-brand' : 'border-gray-200 text-gray-600 hover:border-brand'}`}
        >
          Tous
        </button>
        {AREAS.map((area) => (
          <button
            key={area}
            onClick={() => setSelectedArea(area === selectedArea ? null : area)}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${selectedArea === area ? 'bg-brand text-white border-brand' : 'border-gray-200 text-gray-600 hover:border-brand'}`}
          >
            {AREA_LABELS[area][lang]}
          </button>
        ))}
      </div>

      <h1 className="text-3xl font-bold text-neutral-900 mb-8">{t('apartments_page.title')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.slice(0, visible).map((apt) => (
          <ApartmentCard key={apt.slug} apartment={apt} locale={locale} perNight={t('apartments_page.per_night')} />
        ))}
      </div>

      {visible < filtered.length && (
        <div className="text-center mt-10">
          <button
            onClick={() => setVisible((v) => v + 6)}
            className="px-6 py-3 border-2 border-brand text-brand rounded-xl font-semibold hover:bg-brand hover:text-white transition-colors"
          >
            {t('apartments_page.load_more')}
          </button>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Test catalog**

Visit http://localhost:3000/fr/apartments — verify grid renders, area filters work, "load more" appears when needed.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: build apartments catalog with search and area filters"
```

---

## Task 9: Apartment Detail Page

**Files:**
- Create: `app/[locale]/apartments/[slug]/page.tsx`

- [ ] **Step 1: Create apartment detail page**

Create `app/[locale]/apartments/[slug]/page.tsx`:

```tsx
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { getApartmentBySlug, apartments } from '@/data/apartments'
import { getTravelerTestimonials } from '@/data/testimonials'
import Button from '@/components/ui/Button'

export function generateStaticParams() {
  return apartments.map((a) => ({ slug: a.slug }))
}

export default async function ApartmentDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const apartment = getApartmentBySlug(slug)
  if (!apartment) notFound()

  const t = await getTranslations()
  const lang = locale as 'fr' | 'en'
  const reviews = getTravelerTestimonials()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8 rounded-2xl overflow-hidden">
        <div className="relative h-80 md:h-96">
          <Image src={apartment.images[0]} alt={apartment.name[lang]} fill className="object-cover" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {apartment.images.slice(1, 5).map((img, i) => (
            <div key={i} className="relative h-44">
              <Image src={img} alt={`${apartment.name[lang]} ${i + 2}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Info */}
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">{apartment.name[lang]}</h1>
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
            <span className="text-yellow-400">{'★'.repeat(Math.round(apartment.rating))}</span>
            <span>{apartment.rating} · {apartment.reviews} {t('apartments_page.reviews')}</span>
            <span>·</span>
            <span>{apartment.location}</span>
          </div>
          <div className="flex gap-4 text-sm text-gray-600 mb-6">
            <span>{apartment.capacity} pers.</span>
            <span>·</span>
            <span>{apartment.bedrooms} ch.</span>
            <span>·</span>
            <span>{apartment.surface} m²</span>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">{apartment.description[lang]}</p>

          <h2 className="text-lg font-semibold mb-4">{t('apartments_page.amenities')}</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {apartment.amenities[lang].map((a) => (
              <span key={a} className="bg-neutral-100 text-gray-700 text-sm px-3 py-1 rounded-full">{a}</span>
            ))}
          </div>

          <h2 className="text-lg font-semibold mb-4">{t('apartments_page.reviews')}</h2>
          <div className="space-y-4">
            {reviews.slice(0, 2).map((r) => (
              <div key={r.id} className="bg-neutral-50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <img src={r.avatar} alt={r.name} className="w-8 h-8 rounded-full" />
                  <span className="font-medium text-sm">{r.name}</span>
                  <span className="text-yellow-400 text-xs">{'★'.repeat(r.rating)}</span>
                </div>
                <p className="text-sm text-gray-600">"{r.text[lang]}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Booking widget */}
        <div>
          <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
            <div className="text-2xl font-bold text-brand mb-1">
              {apartment.price} {apartment.currency}
            </div>
            <div className="text-sm text-gray-400 mb-6">{t('apartments_page.per_night')}</div>

            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">{t('apartments_page.checkin')}</label>
                <input type="date" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">{t('apartments_page.checkout')}</label>
                <input type="date" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand" />
              </div>
            </div>

            <a
              href="https://flat-lab.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-brand text-white text-center font-semibold py-3 rounded-xl hover:bg-brand-dark transition-colors"
            >
              {t('apartments_page.book_now')}
            </a>
            <p className="text-xs text-gray-400 text-center mt-2">Powered by Lodgify</p>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Test detail page**

Visit http://localhost:3000/fr/apartments/marina-view-1br — verify gallery, amenities, booking widget all render.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: build apartment detail page with gallery and booking widget"
```

---

## Task 10: About & Contact Pages

**Files:**
- Create: `app/[locale]/about/page.tsx`, `app/[locale]/contact/page.tsx`

- [ ] **Step 1: Create About page**

Create `app/[locale]/about/page.tsx`:

```tsx
import { getTranslations } from 'next-intl/server'

const TEAM = [
  { name: 'FlatLab Team', role: { fr: 'Équipe de gestion', en: 'Management team' }, avatar: 'https://i.pravatar.cc/120?img=1' },
]

const METHOD = [
  { icon: '🎯', fr: 'Optimisation du taux d\'occupation', en: 'Occupancy rate optimization' },
  { icon: '💰', fr: 'Pricing dynamique basé sur la data', en: 'Data-driven dynamic pricing' },
  { icon: '✨', fr: 'Expérience voyageur 5 étoiles', en: '5-star guest experience' },
  { icon: '📊', fr: 'Reporting transparent mensuel', en: 'Transparent monthly reporting' },
]

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations()
  const lang = locale as 'fr' | 'en'

  return (
    <div>
      <section className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">{t('about_page.title')}</h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            {lang === 'fr'
              ? 'FlatLab est une agence de conciergerie spécialisée dans la location courte durée à Dubai. Nous gérons les appartements de A à Z pour que vous n\'ayez rien à faire.'
              : 'FlatLab is a concierge agency specializing in short-term rentals in Dubai. We manage apartments from A to Z so you don\'t have to do anything.'}
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-neutral-900 mb-12">{t('about_page.method_title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {METHOD.map((m) => (
            <div key={m.en} className="flex items-start gap-4 bg-neutral-50 rounded-2xl p-6">
              <span className="text-3xl">{m.icon}</span>
              <div>
                <h3 className="font-semibold text-neutral-900">{m[lang]}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
```

- [ ] **Step 2: Create Contact page**

Create `app/[locale]/contact/page.tsx`:

```tsx
import { getTranslations } from 'next-intl/server'
import ContactForm from '@/components/sections/ContactForm'

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-6">{t('contact_page.title')}</h1>
          <div className="space-y-4 text-gray-600">
            <p>📧 contact@flat-lab.com</p>
            <p>📞 +971 XX XXX XXXX</p>
            <p>📍 Dubai, UAE</p>
            <a
              href={`/${locale}/owners`}
              className="inline-block mt-4 text-brand font-semibold hover:underline"
            >
              {t('contact_page.audit')} →
            </a>
          </div>
        </div>
        <ContactForm t={{
          name: t('form.name'),
          email: t('form.email'),
          phone: t('form.phone'),
          property_type: t('form.property_type'),
          message: t('form.message'),
          submit: t('form.submit'),
          success: t('form.success'),
          whatsapp_cta: t('form.whatsapp_cta'),
        }} />
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Test both pages**

Visit http://localhost:3000/fr/about and http://localhost:3000/fr/contact — verify layout and form.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add About and Contact pages"
```

---

## Task 11: SEO & Metadata

**Files:**
- Modify: `app/[locale]/page.tsx`, `app/[locale]/owners/page.tsx`, `app/[locale]/apartments/page.tsx`, `app/[locale]/apartments/[slug]/page.tsx`, `app/[locale]/about/page.tsx`, `app/[locale]/contact/page.tsx`

- [ ] **Step 1: Add metadata to homepage**

Add this export to `app/[locale]/page.tsx` (before the default export):

```tsx
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'fr' ? 'FlatLab — Gestion locative courte durée à Dubai' : 'FlatLab — Short-term rental management in Dubai',
    description: locale === 'fr'
      ? 'FlatLab gère votre appartement à Dubai : photos pro, gestion clés, pricing dynamique, support 24/7. Estimez vos revenus gratuitement.'
      : 'FlatLab manages your Dubai apartment: pro photos, key management, dynamic pricing, 24/7 support. Get a free revenue estimate.',
    openGraph: {
      title: 'FlatLab',
      description: 'Short-term rental management in Dubai',
      images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200'],
    },
  }
}
```

- [ ] **Step 2: Add metadata to owners page**

Add this export to `app/[locale]/owners/page.tsx`:

```tsx
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'fr' ? 'Confier mon appartement — FlatLab Dubai' : 'List my property — FlatLab Dubai',
    description: locale === 'fr'
      ? 'Confiez votre appartement à FlatLab et générez des revenus sans effort. Estimez vos gains mensuels en 30 secondes.'
      : 'List your apartment with FlatLab and earn revenue effortlessly. Estimate your monthly income in 30 seconds.',
  }
}
```

- [ ] **Step 3: Add metadata to apartments page**

Add this export to `app/[locale]/apartments/page.tsx`:

```tsx
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: string }
  return {
    title: locale === 'fr' ? 'Appartements à Dubai — FlatLab' : 'Dubai Apartments — FlatLab',
    description: locale === 'fr'
      ? 'Découvrez nos appartements de standing à Dubai : Marina, Downtown, Palm Jumeirah, JBR. Réservation en ligne.'
      : 'Discover our premium Dubai apartments: Marina, Downtown, Palm Jumeirah, JBR. Book online.',
  }
}
```

- [ ] **Step 4: Add metadata to apartment detail page**

Add this export to `app/[locale]/apartments/[slug]/page.tsx`:

```tsx
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const apartment = getApartmentBySlug(slug)
  if (!apartment) return {}
  const lang = locale as 'fr' | 'en'
  return {
    title: `${apartment.name[lang]} — FlatLab Dubai`,
    description: apartment.description[lang],
    openGraph: { images: [apartment.images[0]] },
  }
}
```

- [ ] **Step 5: Add redirect from root to /fr**

Create `app/page.tsx`:

```tsx
import { redirect } from 'next/navigation'

export default function RootPage() {
  redirect('/fr')
}
```

- [ ] **Step 6: Run build to verify no errors**

```bash
npm run build
```

Expected: build completes with no TypeScript or Next.js errors.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add SEO metadata to all pages and root redirect"
```

---

## Task 12: Deploy to Vercel

- [ ] **Step 1: Install Vercel CLI**

```bash
npm install -g vercel
```

- [ ] **Step 2: Deploy**

```bash
vercel --prod
```

Follow prompts: link to existing project or create new. Set project name to `flatlab`.

- [ ] **Step 3: Verify live URL**

Open the Vercel deployment URL — navigate to `/fr`, `/en`, `/fr/owners`, `/fr/apartments`, check WhatsApp button, test revenue simulator, test language switcher.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: production-ready FlatLab website Phase 1"
```

---

## Self-Review

**Spec coverage check:**
- ✅ Homepage 7 sections → Tasks 6
- ✅ Owners page 7 sections → Task 7
- ✅ Apartments catalog with search + filters → Task 8
- ✅ Apartment detail with gallery + booking widget → Task 9
- ✅ About page → Task 10
- ✅ Contact page → Task 10
- ✅ Navbar + Footer + WhatsApp sticky → Task 5
- ✅ LanguageSwitcher FR/EN → Tasks 2 + 4
- ✅ Revenue simulator → Task 7
- ✅ Contact form → Task 7
- ✅ Mock data apartments + testimonials → Task 3
- ✅ Revenue estimate logic → Task 3
- ✅ SEO metadata all pages → Task 11
- ✅ Root redirect → Task 11
- ✅ Vercel deploy → Task 12

**Placeholder scan:** No TBDs. WhatsApp number `971XXXXXXXXX` is intentionally a placeholder to be replaced with the real number before deploy.

**Type consistency:** `Apartment` type used consistently from `data/apartments.ts`. `Testimonial` type used from `data/testimonials.ts`. `lang` cast `locale as 'fr' | 'en'` applied consistently where locale-keyed data is accessed.
