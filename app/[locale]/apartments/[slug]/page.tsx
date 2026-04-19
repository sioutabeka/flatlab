import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { apartments, getApartmentBySlug } from '@/data/apartments'
import { getTravelerTestimonials } from '@/data/testimonials'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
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

export function generateStaticParams() {
  return apartments.flatMap((apt) =>
    ['fr', 'en'].map((locale) => ({ locale, slug: apt.slug }))
  )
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
  const reviews = getTravelerTestimonials().slice(0, 2)

  const [heroImage, ...galleryImages] = apartment.images

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Photo gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10 rounded-2xl overflow-hidden">
        <div className="relative h-80 md:h-[480px]">
          <Image
            src={heroImage}
            alt={apartment.name[lang]}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            preload
          />
        </div>
        {galleryImages.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {galleryImages.slice(0, 4).map((src, i) => (
              <div key={src} className="relative h-[150px] md:h-[234px]">
                <Image
                  src={src}
                  alt={`${apartment.name[lang]} — photo ${i + 2}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Info */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            {apartment.name[lang]}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-5">
            <span className="flex items-center gap-1">
              <span className="text-yellow-400" aria-hidden="true">★</span>
              <span className="font-medium text-neutral-900">{apartment.rating}</span>
              <span>({apartment.reviews})</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{apartment.location}</span>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-100">
            <span>
              {apartment.capacity} {lang === 'fr' ? 'voyageurs' : 'guests'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {apartment.bedrooms === 0
                ? 'Studio'
                : `${apartment.bedrooms} ${lang === 'fr' ? 'chambre(s)' : 'bedroom(s)'}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{apartment.surface} m²</span>
          </div>

          <p className="text-gray-700 leading-relaxed mb-10">
            {apartment.description[lang]}
          </p>

          {/* Amenities */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-neutral-900 mb-4">
              {t('apartments_page.amenities')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {apartment.amenities[lang].map((amenity) => (
                <span
                  key={amenity}
                  className="px-3 py-1.5 bg-neutral-100 text-neutral-700 text-sm rounded-full"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Reviews */}
          {reviews.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-neutral-900 mb-6">
                {t('apartments_page.reviews')}
              </h2>
              <div className="space-y-6">
                {reviews.map((r) => (
                  <figure key={r.id} className="flex gap-4">
                    <div className="relative w-12 h-12 flex-shrink-0 rounded-full overflow-hidden">
                      <Image
                        src={r.avatar}
                        alt={r.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-neutral-900">{r.name}</span>
                        <span className="text-yellow-400 text-sm" aria-label={`${r.rating} stars`}>
                          {'★'.repeat(r.rating)}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{r.text[lang]}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-2xl font-bold text-neutral-900">
                {apartment.price} {apartment.currency}
              </span>
              <span className="text-gray-500 text-sm">{t('apartments_page.per_night')}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  {t('apartments_page.checkin')}
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand text-neutral-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  {t('apartments_page.checkout')}
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand text-neutral-900"
                />
              </div>
            </div>

            <a
              href="https://flat-lab.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full font-semibold rounded-xl transition-colors duration-200 bg-brand text-white hover:bg-brand-dark px-6 py-3 text-base mb-3"
            >
              {t('apartments_page.book_now')}
            </a>

            <p className="text-center text-xs text-gray-400">
              {lang === 'fr' ? 'Propulsé par' : 'Powered by'} Lodgify
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
