import { getMessages } from 'next-intl/server'
import { NextIntlClientProvider } from 'next-intl'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { routing, type Locale } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import type { Messages } from '@/types/messages'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

function isValidLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value)
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isValidLocale(locale)) {
    notFound()
  }

  const messages = (await getMessages()) as Messages

  return (
    <NextIntlClientProvider messages={messages}>
      <Navbar locale={locale} t={messages.nav} />
      <main className="pt-16">{children}</main>
      <Footer locale={locale} t={messages.footer} nav={messages.nav} />
      <WhatsAppButton />
    </NextIntlClientProvider>
  )
}
