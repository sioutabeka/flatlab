'use client'

import { Suspense, useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { apartments } from '@/data/apartments'
import ApartmentCard from '@/components/ui/ApartmentCard'
import SearchBar from '@/components/sections/SearchBar'
import { useLocale, useTranslations } from 'next-intl'

const AREAS = ['marina', 'downtown', 'palm', 'jbr', 'other'] as const
const AREA_LABELS: Record<(typeof AREAS)[number], { fr: string; en: string }> = {
  marina: { fr: 'Dubai Marina', en: 'Dubai Marina' },
  downtown: { fr: 'Downtown', en: 'Downtown' },
  palm: { fr: 'Palm Jumeirah', en: 'Palm Jumeirah' },
  jbr: { fr: 'JBR', en: 'JBR' },
  other: { fr: 'Autre', en: 'Other' },
}

function ApartmentsContent() {
  const locale = useLocale()
  const t = useTranslations()
  const searchParams = useSearchParams()
  const [selectedArea, setSelectedArea] = useState<(typeof AREAS)[number] | null>(null)
  const [visible, setVisible] = useState(6)

  const destination = searchParams.get('destination') ?? ''
  const lang = locale as 'fr' | 'en'

  const filtered = useMemo(() => {
    return apartments.filter((a) => {
      const matchDest =
        !destination ||
        a.name[lang].toLowerCase().includes(destination.toLowerCase()) ||
        a.location.toLowerCase().includes(destination.toLowerCase())
      const matchArea = !selectedArea || a.area === selectedArea
      return matchDest && matchArea
    })
  }, [destination, selectedArea, lang])

  const allLabel = lang === 'fr' ? 'Tous' : 'All'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <SearchBar
          locale={locale}
          t={{
            search_destination: t('hero.search_destination'),
            search_checkin: t('hero.search_checkin'),
            search_checkout: t('hero.search_checkout'),
            search_guests: t('hero.search_guests'),
            search_button: t('hero.search_button'),
          }}
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button
          type="button"
          onClick={() => setSelectedArea(null)}
          className={`px-4 py-2 rounded-full text-sm border transition-colors ${
            !selectedArea ? 'bg-brand text-white border-brand' : 'border-gray-200 text-gray-600 hover:border-brand'
          }`}
        >
          {allLabel}
        </button>
        {AREAS.map((area) => {
          const active = selectedArea === area
          return (
            <button
              type="button"
              key={area}
              onClick={() => setSelectedArea(active ? null : area)}
              aria-pressed={active}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                active ? 'bg-brand text-white border-brand' : 'border-gray-200 text-gray-600 hover:border-brand'
              }`}
            >
              {AREA_LABELS[area][lang]}
            </button>
          )
        })}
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
            type="button"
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

export default function ApartmentsPageClient() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12">…</div>}>
      <ApartmentsContent />
    </Suspense>
  )
}
