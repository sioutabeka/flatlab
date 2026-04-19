import Image from 'next/image'
import Button from '@/components/ui/Button'

interface OwnersCTABlockProps {
  locale: string
  t: {
    title: string
    subtitle: string
    benefit1: string
    benefit2: string
    benefit3: string
    cta: string
  }
}

export default function OwnersCTABlock({ locale, t }: OwnersCTABlockProps) {
  const benefits = [t.benefit1, t.benefit2, t.benefit3]
  return (
    <section className="bg-neutral-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-3">{t.title}</h2>
            <p className="text-lg text-gray-500 mb-6">{t.subtitle}</p>
            <ul className="space-y-3 mb-8">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-gray-700">
                  <span className="w-6 h-6 rounded-full bg-brand flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <Button href={`/${locale}/owners`}>{t.cta}</Button>
          </div>
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1560448075-bb485b1f5d33?w=800"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
