# FlatLab — Website

Bilingual (FR/EN) website for FlatLab, a short-term rental concierge agency in Dubai.

## Stack

- **Next.js 16.2.4** — App Router, server components, `generateMetadata`, static params
- **Tailwind CSS v4** — CSS-based `@theme` config in `app/globals.css` (no `tailwind.config.ts`)
- **next-intl v4** — `defineRouting`, `getTranslations` (server), `useTranslations` (client)
- **React Hook Form** — contact form validation
- **TypeScript** — strict mode

## Project Structure

```
app/
  [locale]/           # FR + EN routes
    page.tsx          # Homepage
    owners/           # Property owners page (revenue simulator)
    apartments/       # Catalog + detail pages
    about/
    contact/
  page.tsx            # Root redirect → /fr
components/
  layout/             # Navbar, Footer, WhatsAppButton
  sections/           # Hero, SearchBar, RevenueSimulator, ContactForm, FAQAccordion…
  ui/                 # Button, ApartmentCard, LanguageSwitcher
data/
  apartments.ts       # Mock apartment data (Phase 2: Lodgify API)
  testimonials.ts     # Mock testimonials
lib/
  revenue-estimate.ts # Revenue simulator logic
messages/
  fr.json / en.json   # Translation catalogs
i18n/
  routing.ts          # Locale routing config
  request.ts          # next-intl server config
proxy.ts              # Next.js 16 middleware (renamed from middleware.ts)
```

## Key Conventions

- **`proxy.ts`** not `middleware.ts` — Next.js 16 breaking change
- **`preload`** not `priority` on `next/image` — Next.js 16 deprecation
- **`params: Promise<{ locale, slug }>`** — Next.js 16 async params pattern
- **Tailwind brand color** — `bg-brand` / `text-brand` defined in `app/globals.css` via `@theme`
- Client components (`'use client'`) only where hooks/events are needed; everything else is server

## Dev

```bash
npm install
npm run dev       # http://localhost:3000/fr
npm run build     # production build check
```

## Environment Variables

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=971XXXXXXXXX   # WhatsApp number (no +)
```

## Deployment

Deploy to Vercel:

```bash
npx vercel --prod
```

Set root directory to `flatlab` if deploying from the parent repo.

## Phase 2 Roadmap

- Lodgify API integration (real availability + booking)
- Arabic (RTL) + Spanish locales
- Real apartment images (replace Unsplash mock)
- Real WhatsApp number via env var
- Analytics (Plausible or GA4)
