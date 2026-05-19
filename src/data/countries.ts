import type { Country } from '../types'

export const countries: Country[] = [
  { id: 'uk', label: 'UK', iso2: 'gb' },
  { id: 'au', label: 'Australia', iso2: 'au' },
  { id: 'ca', label: 'Canada', iso2: 'ca' },
  { id: 'sg', label: 'Singapore', iso2: 'sg' },
  { id: 'us', label: 'USA', iso2: 'us' },
]

export function flagUrl(iso2: string, size = 80) {
  return `https://flagcdn.com/w${size}/${iso2}.png`
}
