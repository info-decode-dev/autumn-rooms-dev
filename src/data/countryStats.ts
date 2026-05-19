import type { CountryId } from '../types'
import { universitiesForCountry } from './options'
import { topCities } from './topCities'

export type CountryWorkflowStats = {
  universityCount: number
  availableBedspaces: number
  providingBedspaces: number
}

/** Bedspace totals where city listings are not yet in topCities */
const bedspaceFallback: Partial<
  Record<CountryId, Pick<CountryWorkflowStats, 'availableBedspaces' | 'providingBedspaces'>>
> = {
  us: { availableBedspaces: 1840, providingBedspaces: 2310 },
}

const providingMultiplier: Partial<Record<CountryId, number>> = {
  uk: 1.27,
  au: 1.25,
  ca: 1.24,
  sg: 1.23,
}

export function getCountryWorkflowStats(countryId: CountryId): CountryWorkflowStats {
  const universityCount = universitiesForCountry(countryId).length
  const fallback = bedspaceFallback[countryId]

  if (fallback) {
    return { universityCount, ...fallback }
  }

  const availableBedspaces = topCities
    .filter((city) => city.countryId === countryId)
    .reduce((sum, city) => sum + city.bedspaces, 0)

  const mult = providingMultiplier[countryId] ?? 1.22
  const providingBedspaces = Math.round(availableBedspaces * mult)

  return { universityCount, availableBedspaces, providingBedspaces }
}
