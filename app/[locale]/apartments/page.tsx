import type { Metadata } from 'next'
import ApartmentsPageClient from './_ApartmentsContent'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'fr'
      ? 'Appartements à Dubai — FlatLab'
      : 'Dubai Apartments — FlatLab',
    description: locale === 'fr'
      ? 'Découvrez nos appartements de standing à Dubai : Marina, Downtown, Palm Jumeirah, JBR. Réservation en ligne.'
      : 'Discover our premium Dubai apartments: Marina, Downtown, Palm Jumeirah, JBR. Book online.',
  }
}

export default function ApartmentsPage() {
  return <ApartmentsPageClient />
}
