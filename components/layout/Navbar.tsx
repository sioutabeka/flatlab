import Image from 'next/image'
import Link from 'next/link'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher'
import Button from '@/components/ui/Button'

interface NavbarProps {
  locale: string
  t: {
    apartments: string
    owners: string
    about: string
    contact: string
    cta: string
  }
}

export default function Navbar({ locale, t }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} aria-label="FlatLab — Home">
            <Image src="/logo.png" alt="" width={120} height={36} preload className="h-9 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href={`/${locale}/apartments`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.apartments}</Link>
            <Link href={`/${locale}/owners`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.owners}</Link>
            <Link href={`/${locale}/about`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.about}</Link>
            <Link href={`/${locale}/contact`} className="text-sm text-gray-600 hover:text-neutral-900 transition-colors">{t.contact}</Link>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher currentLocale={locale} />
            <Button href={`/${locale}/owners`} size="sm" className="hidden md:inline-flex">
              {t.cta}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
