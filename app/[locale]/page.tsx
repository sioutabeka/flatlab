import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'fr'
      ? 'FlatLab — Gestion locative courte durée à Dubai'
      : 'FlatLab — Short-term rental management in Dubai',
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
      <Hero
        locale={locale}
        t={{
          title: t('hero.title'),
          subtitle: t('hero.subtitle'),
          search_destination: t('hero.search_destination'),
          search_checkin: t('hero.search_checkin'),
          search_checkout: t('hero.search_checkout'),
          search_guests: t('hero.search_guests'),
          search_button: t('hero.search_button'),
        }}
      />
      <StatsBar
        t={{
          apartments: t('stats.apartments'),
          rating: t('stats.rating'),
          occupancy: t('stats.occupancy'),
          experience: t('stats.experience'),
        }}
      />
      <FeaturedApartments
        locale={locale}
        t={{ title: t('featured.title'), cta: t('featured.cta') }}
        perNight={t('apartments_page.per_night')}
      />
      <OwnersCTABlock
        locale={locale}
        t={{
          title: t('owners_block.title'),
          subtitle: t('owners_block.subtitle'),
          benefit1: t('owners_block.benefit1'),
          benefit2: t('owners_block.benefit2'),
          benefit3: t('owners_block.benefit3'),
          cta: t('owners_block.cta'),
        }}
      />
      <ProcessTimeline title={t('process.title')} steps={steps} />
      <TestimonialsSection title={t('testimonials.title')} items={testimonials} locale={locale} />
      <DoubleCTA
        locale={locale}
        t={{
          traveler_title: t('double_cta.traveler_title'),
          traveler_cta: t('double_cta.traveler_cta'),
          owner_title: t('double_cta.owner_title'),
          owner_cta: t('double_cta.owner_cta'),
        }}
      />
    </>
  )
}
