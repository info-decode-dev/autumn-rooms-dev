import { countries, flagUrl } from '../data/countries'
import type { Country } from '../types'

export type CountryFilterValue = Country['id'] | 'all'

type CountryFilterChipsProps = {
  value: CountryFilterValue
  onChange: (value: CountryFilterValue) => void
  /** Only show countries that appear in this list (by id). */
  availableIds: Country['id'][]
  className?: string
}

export function CountryFilterChips({
  value,
  onChange,
  availableIds,
  className = '',
}: CountryFilterChipsProps) {
  const options = countries.filter((c) => availableIds.includes(c.id))

  return (
    <div
      className={`flex flex-wrap gap-2 ${className}`}
      role="group"
      aria-label="Filter by country"
    >
      <FilterChip
        label="All"
        active={value === 'all'}
        onClick={() => onChange('all')}
      />
      {options.map((country) => (
        <FilterChip
          key={country.id}
          label={country.label}
          flagIso2={country.iso2}
          active={value === country.id}
          onClick={() => onChange(country.id)}
        />
      ))}
    </div>
  )
}

function FilterChip({
  label,
  flagIso2,
  active,
  onClick,
}: {
  label: string
  flagIso2?: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
          : 'border-white/[0.08] bg-zinc-900/70 text-zinc-400 hover:border-white/15 hover:text-zinc-300'
      }`}
      aria-pressed={active}
    >
      {flagIso2 && (
        <span className="relative h-4 w-4 shrink-0 overflow-hidden rounded-full ring-1 ring-white/20">
          <img
            src={flagUrl(flagIso2, 40)}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </span>
      )}
      {label}
    </button>
  )
}
