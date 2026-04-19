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
        <Button href={`/${locale}/apartments`} variant="outline">
          {t.cta}
        </Button>
      </div>
    </section>
  )
}
