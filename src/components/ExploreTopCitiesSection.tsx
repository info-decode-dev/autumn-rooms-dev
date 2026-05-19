import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { propertiesForCity } from '../data/properties'
import { topCities } from '../data/topCities'
import type { CountryId } from '../types'
import {
  CountryFilterChips,
  type CountryFilterValue,
} from './CountryFilterChips'
import { CountryMapOverlay } from './CountryMapOverlay'
import { FadeDivider } from './FadeDivider'
import { PropertyCard } from './PropertyCard'
import { SectionHeading } from './SectionHeading'
import { flagUrl } from '../data/countries'

const HOME_PROPERTY_LIMIT = 3

const availableCountryIds = [
  ...new Set(topCities.map((city) => city.countryId)),
] as CountryId[]

type ExploreTopCitiesSectionProps = {
  onExploreMore?: (cityId: string, totalCount: number) => void
}

function CityCard({
  name,
  country,
  iso2,
  bedspaces,
  selected,
  onSelect,
}: {
  name: string
  country: string
  iso2: string
  bedspaces: number
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex min-w-[9.5rem] flex-1 flex-col rounded-xl border p-4 text-left backdrop-blur-sm transition-all sm:min-w-0 ${
        selected
          ? 'border-sky-400/50 bg-sky-500/10 ring-1 ring-sky-400/30'
          : 'border-white/[0.08] bg-zinc-900/80 hover:border-white/15 hover:bg-zinc-900'
      }`}
    >
      <div className="mb-3 flex items-center gap-2.5">
        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-white/20">
          <img
            src={flagUrl(iso2, 80)}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">{name}</h3>
          <p className="truncate text-[11px] text-zinc-500">{country}</p>
        </div>
      </div>
      <p className="mt-auto text-xs text-zinc-400">
        <span className="font-semibold tabular-nums text-sky-300/90">
          {bedspaces.toLocaleString('en-US')}
        </span>{' '}
        bedspaces
      </p>
    </button>
  )
}

export function ExploreTopCitiesSection({ onExploreMore }: ExploreTopCitiesSectionProps) {
  const [countryFilter, setCountryFilter] = useState<CountryFilterValue>('all')
  const [selectedCityId, setSelectedCityId] = useState<string | null>(
    () => topCities[0]?.id ?? null,
  )

  const filteredCities = useMemo(() => {
    if (countryFilter === 'all') return topCities
    return topCities.filter((city) => city.countryId === countryFilter)
  }, [countryFilter])

  const selectedCity = useMemo(
    () => topCities.find((c) => c.id === selectedCityId) ?? null,
    [selectedCityId],
  )

  const cityProperties = useMemo(
    () => (selectedCityId ? propertiesForCity(selectedCityId) : []),
    [selectedCityId],
  )

  const visibleProperties = useMemo(
    () => cityProperties.slice(0, HOME_PROPERTY_LIMIT),
    [cityProperties],
  )

  const remainingCount = Math.max(0, cityProperties.length - visibleProperties.length)

  useEffect(() => {
    if (filteredCities.length === 0) {
      setSelectedCityId(null)
      return
    }
    if (selectedCityId && filteredCities.some((c) => c.id === selectedCityId)) {
      return
    }
    setSelectedCityId(filteredCities[0].id)
  }, [filteredCities, selectedCityId])

  return (
    <section id="explore-cities" className="mt-16 w-full scroll-mt-6 pb-2">
      <FadeDivider className="mb-10" />

      <motion.div
        layout
        className="relative"
        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
      >
        <CountryMapOverlay selected={countryFilter} />
        <div className="relative z-10 pr-32 sm:pr-48 md:pr-56">
          <SectionHeading
            subheader="Explore top cities"
            header="Where students are staying"
          />
          <p className="mt-4 max-w-lg text-left text-sm leading-relaxed text-zinc-400 sm:text-base">
            Browse popular destinations with verified listings near universities
            and campuses.
          </p>

          <CountryFilterChips
            value={countryFilter}
            onChange={setCountryFilter}
            availableIds={availableCountryIds}
            className="mt-5"
          />
        </div>
      </motion.div>

      <div className="mt-6 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
        <AnimatePresence mode="popLayout">
          {filteredCities.map((city) => (
            <motion.div
              key={city.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="flex min-w-[9.5rem] flex-1 sm:min-w-0"
            >
              <CityCard
                name={city.name}
                country={city.country}
                iso2={city.iso2}
                bedspaces={city.bedspaces}
                selected={selectedCityId === city.id}
                onSelect={() =>
                  setSelectedCityId((prev) => (prev === city.id ? null : city.id))
                }
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredCities.length === 0 && (
        <p className="mt-6 text-left text-sm text-zinc-500">
          No cities in this country yet. Try another filter.
        </p>
      )}

      <AnimatePresence mode="wait">
        {selectedCity && cityProperties.length > 0 && (
          <motion.div
            key={selectedCity.id}
            id={`properties-${selectedCity.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="mt-10"
          >
            <div className="mb-5 text-left">
              <p className="heading-eyebrow">Properties in {selectedCity.name}</p>
              <p className="mt-1 text-sm text-zinc-500">
                {cityProperties.length > HOME_PROPERTY_LIMIT
                  ? `Showing ${visibleProperties.length} of ${cityProperties.length} verified listings`
                  : `${cityProperties.length} verified listing${cityProperties.length === 1 ? '' : 's'} available`}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {visibleProperties.map((property, i) => (
                <motion.div
                  key={property.id}
                  id={`property-${property.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                    delay: i * 0.06,
                  }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>

            {remainingCount > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="mt-8 border-t border-white/[0.06] pt-5"
              >
                <button
                  type="button"
                  onClick={() =>
                    onExploreMore?.(selectedCity.id, cityProperties.length)
                  }
                  className="group mx-auto flex w-full items-center justify-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                >
                  <span>Explore more</span>
                  <span className="text-zinc-600" aria-hidden>
                    ·
                  </span>
                  <span className="tabular-nums">
                    {cityProperties.length} properties
                  </span>
                  <ChevronRightIcon className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:opacity-70" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {selectedCity && cityProperties.length === 0 && (
        <p className="mt-8 text-left text-sm text-zinc-500">
          No properties listed for {selectedCity.name} yet. Check back soon.
        </p>
      )}
    </section>
  )
}

function ChevronRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )
}
