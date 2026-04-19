import Image from 'next/image'
import Link from 'next/link'

interface FooterProps {
  locale: string
  t: { tagline: string; nav_heading: string; contact_heading: string; legal: string }
  nav: { apartments: string; owners: string; about: string; contact: string }
}

export default function Footer({ locale, t, nav }: FooterProps) {
  return (
    <footer className="bg-neutral-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          <div>
            <Image src="/logo.png" alt="" width={100} height={30} className="h-8 w-auto mb-3" />
            <p className="text-gray-400 text-sm">{t.tagline}</p>
          </div>
          <nav aria-label={t.nav_heading}>
            <h4 className="font-semibold mb-3">{t.nav_heading}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href={`/${locale}/apartments`} className="hover:text-white transition-colors">{nav.apartments}</Link></li>
              <li><Link href={`/${locale}/owners`} className="hover:text-white transition-colors">{nav.owners}</Link></li>
              <li><Link href={`/${locale}/about`} className="hover:text-white transition-colors">{nav.about}</Link></li>
              <li><Link href={`/${locale}/contact`} className="hover:text-white transition-colors">{nav.contact}</Link></li>
            </ul>
          </nav>
          <div>
            <h4 className="font-semibold mb-3">{t.contact_heading}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>contact@flat-lab.com</li>
              <li>+971 XX XXX XXXX</li>
              <li>Dubai, UAE</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-gray-500 text-xs mt-6">{t.legal}</p>
      </div>
    </footer>
  )
}
