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
            <Button href={`/${locale}/apartments`} variant="secondary">
              {t.traveler_cta}
            </Button>
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">{t.owner_title}</h3>
            <Button href={`/${locale}/owners`} variant="secondary">
              {t.owner_cta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
