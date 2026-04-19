type PropertyType = 'studio' | '1br' | '2br' | '3br'
type Location = 'marina' | 'downtown' | 'palm' | 'jbr' | 'other'

const BASE_RATE_PER_SQM = 18 // AED/m²/month at 100% occupancy

const TYPE_MULTIPLIER: Record<PropertyType, number> = {
  studio: 1.0,
  '1br': 1.1,
  '2br': 1.2,
  '3br': 1.3,
}

const LOCATION_MULTIPLIER: Record<Location, number> = {
  palm: 1.4,
  marina: 1.3,
  downtown: 1.25,
  jbr: 1.2,
  other: 1.0,
}

const OCCUPANCY_RATE = 0.85
const FLATLAB_COMMISSION = 0.2

export function estimateRevenue(
  surface: number,
  type: PropertyType,
  location: Location
): { min: number; max: number } {
  const base = surface * BASE_RATE_PER_SQM * TYPE_MULTIPLIER[type] * LOCATION_MULTIPLIER[location] * OCCUPANCY_RATE
  const ownerRevenue = base * (1 - FLATLAB_COMMISSION)
  return {
    min: Math.round(ownerRevenue * 0.9),
    max: Math.round(ownerRevenue * 1.1),
  }
}
