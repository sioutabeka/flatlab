'use client'

import { useState } from 'react'
import { estimateRevenue } from '@/lib/revenue-estimate'
import Button from '@/components/ui/Button'

interface RevenueSimulatorProps {
  locale: string
  t: {
    simulator_title: string
    simulator_surface: string
    simulator_type: string
    simulator_type_studio: string
    simulator_type_1br: string
    simulator_type_2br: string
    simulator_type_3br: string
    simulator_location: string
    simulator_location_marina: string
    simulator_location_downtown: string
    simulator_location_palm: string
    simulator_location_jbr: string
    simulator_location_other: string
    simulator_cta: string
    simulator_result: string
    simulator_expert_cta: string
  }
}

type PropertyType = 'studio' | '1br' | '2br' | '3br'
type LocationKey = 'marina' | 'downtown' | 'palm' | 'jbr' | 'other'

export default function RevenueSimulator({ locale, t }: RevenueSimulatorProps) {
  const [surface, setSurface] = useState(60)
  const [type, setType] = useState<PropertyType>('1br')
  const [location, setLocation] = useState<LocationKey>('marina')
  const [result, setResult] = useState<{ min: number; max: number } | null>(null)

  function calculate() {
    setResult(estimateRevenue(surface, type, location))
  }

  return (
    <section className="bg-neutral-50 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-neutral-900 text-center mb-10">{t.simulator_title}</h2>
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.simulator_surface}</label>
              <input
                type="number"
                min={20}
                max={500}
                value={surface}
                onChange={(e) => setSurface(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.simulator_type}</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as PropertyType)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm bg-white text-neutral-900"
              >
                <option value="studio">{t.simulator_type_studio}</option>
                <option value="1br">{t.simulator_type_1br}</option>
                <option value="2br">{t.simulator_type_2br}</option>
                <option value="3br">{t.simulator_type_3br}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.simulator_location}</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value as LocationKey)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm bg-white text-neutral-900"
              >
                <option value="marina">{t.simulator_location_marina}</option>
                <option value="downtown">{t.simulator_location_downtown}</option>
                <option value="palm">{t.simulator_location_palm}</option>
                <option value="jbr">{t.simulator_location_jbr}</option>
                <option value="other">{t.simulator_location_other}</option>
              </select>
            </div>
          </div>
          <Button onClick={calculate} className="w-full">
            {t.simulator_cta}
          </Button>

          {result && (
            <div className="mt-6 p-6 bg-brand/5 rounded-xl border border-brand/20 text-center">
              <div className="text-sm text-gray-500 mb-1">{t.simulator_result}</div>
              <div className="text-4xl font-bold text-brand">
                {result.min.toLocaleString()} – {result.max.toLocaleString()} AED
              </div>
              <div className="text-sm text-gray-400 mt-1">/ mois</div>
              <Button href={`/${locale}/contact`} variant="outline" className="mt-4">
                {t.simulator_expert_cta}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
