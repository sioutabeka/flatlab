import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'fr'
      ? 'Confier mon appartement — FlatLab Dubai'
      : 'List my property — FlatLab Dubai',
    description: locale === 'fr'
      ? 'Confiez votre appartement à FlatLab et générez des revenus sans effort. Estimez vos gains mensuels en 30 secondes.'
      : 'List your apartment with FlatLab and earn revenue effortlessly. Estimate your monthly income in 30 seconds.',
  }
}
import { getOwnerTestimonials } from '@/data/testimonials'
import Button from '@/components/ui/Button'
import RevenueSimulator from '@/components/sections/RevenueSimulator'
import ServicesGrid from '@/components/sections/ServicesGrid'
import ProcessTimeline from '@/components/sections/ProcessTimeline'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FAQAccordion from '@/components/sections/FAQAccordion'
import ContactForm from '@/components/sections/ContactForm'

const FAQ_FR = [
  { question: 'Quelle est votre commission ?', answer: 'Notre commission est de 20% sur les revenus générés. Aucun frais fixe mensuel.' },
  { question: 'Quelle durée de contrat minimum ?', answer: 'Nos contrats sont sans engagement minimum. Vous pouvez arrêter quand vous le souhaitez.' },
  { question: 'Comment sont fixés les prix ?', answer: 'Nous utilisons un outil de pricing dynamique qui ajuste les tarifs en temps réel selon la demande, les événements et la saison.' },
  { question: 'Puis-je utiliser mon appartement moi-même ?', answer: 'Oui, il vous suffit de bloquer les dates souhaitées dans votre espace propriétaire.' },
  { question: 'Comment recevez-vous les paiements ?', answer: 'Virement bancaire mensuel, avec un rapport détaillé des réservations et revenus.' },
  { question: 'Gérez-vous la maintenance ?', answer: 'Oui, nous avons une équipe de maintenance disponible pour les petites réparations. Les grosses interventions sont soumises à votre accord.' },
]

const FAQ_EN = [
  { question: 'What is your commission?', answer: 'Our commission is 20% of generated revenue. No fixed monthly fees.' },
  { question: 'What is the minimum contract length?', answer: 'Our contracts have no minimum commitment. You can stop whenever you like.' },
  { question: 'How are prices set?', answer: 'We use dynamic pricing that adjusts rates in real time based on demand, events, and seasonality.' },
  { question: 'Can I use my apartment myself?', answer: 'Yes, simply block the dates you want in your owner dashboard.' },
  { question: 'How do I receive payments?', answer: 'Monthly bank transfer with a detailed report of bookings and revenue.' },
  { question: 'Do you handle maintenance?', answer: 'Yes, we have a maintenance team for minor repairs. Major work is submitted for your approval.' },
]

export default async function OwnersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations()

  const steps = [
    { title: t('process.step1_title'), desc: t('process.step1_desc') },
    { title: t('process.step2_title'), desc: t('process.step2_desc') },
    { title: t('process.step3_title'), desc: t('process.step3_desc') },
    { title: t('process.step4_title'), desc: t('process.step4_desc') },
  ]

  const faqItems = locale === 'fr' ? FAQ_FR : FAQ_EN

  return (
    <>
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-neutral-900 to-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              {t('owners_page.hero_title')}
            </h1>
            <Button href="#simulator" size="lg">
              {t('owners_page.hero_cta')}
            </Button>
          </div>
        </div>
      </section>

      <div id="simulator" className="scroll-mt-16">
        <RevenueSimulator
          locale={locale}
          t={{
            simulator_title: t('owners_page.simulator_title'),
            simulator_surface: t('owners_page.simulator_surface'),
            simulator_type: t('owners_page.simulator_type'),
            simulator_type_studio: t('owners_page.simulator_type_studio'),
            simulator_type_1br: t('owners_page.simulator_type_1br'),
            simulator_type_2br: t('owners_page.simulator_type_2br'),
            simulator_type_3br: t('owners_page.simulator_type_3br'),
            simulator_location: t('owners_page.simulator_location'),
            simulator_location_marina: t('owners_page.simulator_location_marina'),
            simulator_location_downtown: t('owners_page.simulator_location_downtown'),
            simulator_location_palm: t('owners_page.simulator_location_palm'),
            simulator_location_jbr: t('owners_page.simulator_location_jbr'),
            simulator_location_other: t('owners_page.simulator_location_other'),
            simulator_cta: t('owners_page.simulator_cta'),
            simulator_result: t('owners_page.simulator_result'),
            simulator_expert_cta: t('owners_page.simulator_expert_cta'),
          }}
        />
      </div>

      <ServicesGrid title={t('owners_page.services_title')} locale={locale} />
      <ProcessTimeline title={t('process.title')} steps={steps} />
      <TestimonialsSection title={t('testimonials.title')} items={getOwnerTestimonials()} locale={locale} />
      <FAQAccordion title={t('owners_page.faq_title')} items={faqItems} />

      <section className="py-20 bg-neutral-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-10">{t('contact_page.title')}</h2>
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
      </section>
    </>
  )
}
