export interface Testimonial {
  id: string
  name: string
  role: { fr: string; en: string }
  location: string
  text: { fr: string; en: string }
  rating: number
  type: 'owner' | 'traveler'
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Karim B.',
    role: { fr: 'Propriétaire · Dubai Marina', en: 'Owner · Dubai Marina' },
    location: 'Dubai Marina',
    text: {
      fr: "Depuis que FlatLab gère mon appartement, je ne fais absolument rien. Les revenus ont augmenté de 40% par rapport à ma gestion en solo. Je recommande les yeux fermés.",
      en: "Since FlatLab started managing my apartment, I do absolutely nothing. Revenue increased 40% compared to self-management. I recommend them wholeheartedly.",
    },
    rating: 5,
    type: 'owner',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    id: '2',
    name: 'Sarah M.',
    role: { fr: 'Propriétaire · Downtown', en: 'Owner · Downtown' },
    location: 'Downtown Dubai',
    text: {
      fr: "Reporting mensuel clair, équipe réactive, appartement toujours impeccable. C'est exactement ce que je cherchais.",
      en: "Clear monthly reporting, responsive team, apartment always spotless. Exactly what I was looking for.",
    },
    rating: 5,
    type: 'owner',
    avatar: 'https://i.pravatar.cc/80?img=5',
  },
  {
    id: '3',
    name: 'Thomas L.',
    role: { fr: 'Voyageur · Paris', en: 'Traveler · Paris' },
    location: 'Paris',
    text: {
      fr: "Appartement superbe, check-in impeccable, communication parfaite. On reviendra sans hésiter !",
      en: "Beautiful apartment, smooth check-in, perfect communication. We'll definitely be back!",
    },
    rating: 5,
    type: 'traveler',
    avatar: 'https://i.pravatar.cc/80?img=33',
  },
  {
    id: '4',
    name: 'Nadia R.',
    role: { fr: 'Voyageuse · Casablanca', en: 'Traveler · Casablanca' },
    location: 'Casablanca',
    text: {
      fr: "Vue incroyable sur la Marina, appartement très propre et bien équipé. Le meilleur séjour à Dubai !",
      en: "Incredible Marina view, very clean and well-equipped apartment. Best stay in Dubai!",
    },
    rating: 5,
    type: 'traveler',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
]

export function getOwnerTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.type === 'owner')
}

export function getTravelerTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.type === 'traveler')
}
