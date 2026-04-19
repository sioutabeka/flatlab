import Image from 'next/image'
import type { Testimonial } from '@/data/testimonials'

interface TestimonialsSectionProps {
  title: string
  items: Testimonial[]
  locale: string
}

export default function TestimonialsSection({ title, items, locale }: TestimonialsSectionProps) {
  const lang = locale as 'fr' | 'en'
  return (
    <section className="bg-neutral-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((t) => (
            <figure key={t.id} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src={t.avatar}
                  alt=""
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <figcaption>
                  <div className="font-semibold text-neutral-900">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role[lang]}</div>
                </figcaption>
                <div className="ml-auto text-yellow-400" aria-label={`${t.rating} out of 5`}>
                  {'★'.repeat(t.rating)}
                </div>
              </div>
              <blockquote className="text-gray-600 text-sm leading-relaxed">
                {'\u201C'}
                {t.text[lang]}
                {'\u201D'}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
