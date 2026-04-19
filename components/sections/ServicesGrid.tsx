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
] as const

export default function ServicesGrid({ title, locale }: ServicesGridProps) {
  const lang = locale as 'fr' | 'en'
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <div key={s.en} className="bg-neutral-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
            <div className="text-4xl mb-3" aria-hidden="true">
              {s.icon}
            </div>
            <div className="font-medium text-neutral-900">{s[lang]}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
