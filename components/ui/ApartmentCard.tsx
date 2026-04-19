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
