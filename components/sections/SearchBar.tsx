'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'

interface SearchBarProps {
  locale: string
  t: {
    search_destination: string
    search_checkin: string
    search_checkout: string
    search_guests: string
    search_button: string
  }
}

export default function SearchBar({ locale, t }: SearchBarProps) {
  const [destination, setDestination] = useState('')
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState(1)
  const router = useRouter()

  function handleSearch() {
    const params = new URLSearchParams()
    if (destination) params.set('destination', destination)
    if (checkin) params.set('checkin', checkin)
    if (checkout) params.set('checkout', checkout)
    params.set('guests', String(guests))
    router.push(`/${locale}/apartments?${params.toString()}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-2 flex flex-col md:flex-row gap-2">
      <input
        type="text"
        placeholder={t.search_destination}
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
      />
      <input
        type="date"
        aria-label={t.search_checkin}
        value={checkin}
        onChange={(e) => setCheckin(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
      />
      <input
        type="date"
        aria-label={t.search_checkout}
        value={checkout}
        onChange={(e) => setCheckout(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
      />
      <select
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
        aria-label={t.search_guests}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm bg-white text-neutral-900"
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <option key={n} value={n}>
            {n} {t.search_guests}
          </option>
        ))}
      </select>
      <Button onClick={handleSearch} size="md" className="whitespace-nowrap">
        {t.search_button}
      </Button>
    </div>
  )
}
