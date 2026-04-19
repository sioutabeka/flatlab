import Image from 'next/image'
import SearchBar from './SearchBar'

interface HeroProps {
  locale: string
  t: {
    title: string
    subtitle: string
    search_destination: string
    search_checkin: string
    search_checkout: string
    search_guests: string
    search_button: string
  }
}

export default function Hero({ locale, t }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-neutral-900/50" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
          {t.title}
          <span className="block text-brand-light">{t.subtitle}</span>
        </h1>
        <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
          Dubai&apos;s premium short-term rental management agency
        </p>
        <SearchBar locale={locale} t={t} />
      </div>
    </section>
  )
}
