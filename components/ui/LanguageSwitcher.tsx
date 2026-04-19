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
