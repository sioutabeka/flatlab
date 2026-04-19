import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'fr' ? 'Contact — FlatLab Dubai' : 'Contact — FlatLab Dubai',
    description: locale === 'fr'
      ? 'Contactez FlatLab pour confier votre appartement ou réserver un logement à Dubai.'
      : 'Contact FlatLab to list your apartment or book a stay in Dubai.',
  }
}
import ContactForm from '@/components/sections/ContactForm'

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-6">{t('contact_page.title')}</h1>
          <div className="space-y-4 text-gray-600">
            <p>📧 contact@flat-lab.com</p>
            <p>📞 +971 XX XXX XXXX</p>
            <p>📍 Dubai, UAE</p>
            <a
              href={`/${locale}/owners`}
              className="inline-block mt-4 text-brand font-semibold hover:underline"
            >
              {t('contact_page.audit')} →
            </a>
          </div>
        </div>
        <ContactForm
          t={{
            name: t('form.name'),
            email: t('form.email'),
            phone: t('form.phone'),
            property_type: t('form.property_type'),
            message: t('form.message'),
            submit: t('form.submit'),
            success: t('form.success'),
            whatsapp_cta: t('form.whatsapp_cta'),
          }}
        />
      </div>
    </div>
  )
}
