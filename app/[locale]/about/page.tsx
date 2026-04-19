import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'fr' ? 'À propos — FlatLab Dubai' : 'About — FlatLab Dubai',
    description: locale === 'fr'
      ? "FlatLab est une agence de conciergerie spécialisée dans la location courte durée à Dubai."
      : 'FlatLab is a concierge agency specializing in short-term rentals in Dubai.',
  }
}

const METHOD = [
  { icon: '🎯', fr: "Optimisation du taux d'occupation", en: 'Occupancy rate optimization' },
  { icon: '💰', fr: 'Pricing dynamique basé sur la data', en: 'Data-driven dynamic pricing' },
  { icon: '✨', fr: 'Expérience voyageur 5 étoiles', en: '5-star guest experience' },
  { icon: '📊', fr: 'Reporting transparent mensuel', en: 'Transparent monthly reporting' },
] as const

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
              ? "FlatLab est une agence de conciergerie spécialisée dans la location courte durée à Dubai. Nous gérons les appartements de A à Z pour que vous n'ayez rien à faire."
              : "FlatLab is a concierge agency specializing in short-term rentals in Dubai. We manage apartments from A to Z so you don't have to do anything."}
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-neutral-900 mb-12">{t('about_page.method_title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {METHOD.map((m) => (
            <div key={m.en} className="flex items-start gap-4 bg-neutral-50 rounded-2xl p-6">
              <span className="text-3xl" aria-hidden="true">{m.icon}</span>
              <h3 className="font-semibold text-neutral-900 self-center">{m[lang]}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
