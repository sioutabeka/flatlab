interface StatsBarProps {
  t: {
    apartments: string
    rating: string
    occupancy: string
    experience: string
  }
}

const stats = [
  { value: '50+', key: 'apartments' },
  { value: '4.9★', key: 'rating' },
  { value: '98%', key: 'occupancy' },
  { value: '3', key: 'experience' },
] as const

export default function StatsBar({ t }: StatsBarProps) {
  return (
    <section className="bg-brand py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map(({ value, key }) => (
            <div key={key}>
              <div className="text-3xl font-bold">{value}</div>
              <div className="text-sm text-white/80 mt-1">{t[key]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
