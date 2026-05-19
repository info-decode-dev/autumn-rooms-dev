import type { CountryId } from '../types'

export type TopCity = {
  id: string
  name: string
  country: string
  iso2: string
  countryId: CountryId
  bedspaces: number
}

export const topCities: TopCity[] = [
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    iso2: 'gb',
    countryId: 'uk',
    bedspaces: 1240,
  },
  {
    id: 'manchester',
    name: 'Manchester',
    country: 'United Kingdom',
    iso2: 'gb',
    countryId: 'uk',
    bedspaces: 486,
  },
  {
    id: 'birmingham',
    name: 'Birmingham',
    country: 'United Kingdom',
    iso2: 'gb',
    countryId: 'uk',
    bedspaces: 355,
  },
  {
    id: 'melbourne',
    name: 'Melbourne',
    country: 'Australia',
    iso2: 'au',
    countryId: 'au',
    bedspaces: 892,
  },
  {
    id: 'toronto',
    name: 'Toronto',
    country: 'Canada',
    iso2: 'ca',
    countryId: 'ca',
    bedspaces: 654,
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    iso2: 'sg',
    countryId: 'sg',
    bedspaces: 421,
  },
]
