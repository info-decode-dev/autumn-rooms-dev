import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { countries, flagUrl } from '../data/countries'
import { getCountryWorkflowStats, type CountryWorkflowStats } from '../data/countryStats'
import type { CountryId } from '../types'
import {
  extendedIndexFromLogical,
  logicalIndexFromExtended,
  normalizeToMiddleSet,
} from '../utils/infiniteCarousel'

const ITEM_WIDTH = 80
const FLAG_SLOT_H = 72
const SPRING = { type: 'spring' as const, stiffness: 480, damping: 36 }

function formatCount(n: number) {
  return n.toLocaleString('en-US')
}

function CountryStatsStrip({
  stats,
  countryLabel,
}: {
  stats: CountryWorkflowStats
  countryLabel: string
}) {
  const metrics = [
    {
      value: formatCount(stats.universityCount),
      label: stats.universityCount === 1 ? 'University' : 'Universities',
      accent: 'text-white',
      dot: 'bg-white/70',
    },
    {
      value: formatCount(stats.availableBedspaces),
      label: 'Available',
      accent: 'text-sky-300',
      dot: 'bg-sky-400',
    },
    {
      value: formatCount(stats.providingBedspaces),
      label: 'Providing',
      accent: 'text-violet-300',
      dot: 'bg-violet-400',
    },
  ] as const

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="mt-3 w-full"
    >
      <motion.div
        layout
        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/70 shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md"
      >
        <motion.div
          layout
          className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
            In {countryLabel}
          </p>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300/90 ring-1 ring-emerald-400/20">
            Live
          </span>
        </motion.div>
        <motion.div layout className="grid grid-cols-3 divide-x divide-white/[0.06]">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="group relative flex flex-col items-center px-2 py-3 text-center sm:px-3 sm:py-3.5"
            >
              <span
                className={`mb-1.5 h-1 w-1 rounded-full ${metric.dot} shadow-[0_0_8px_currentColor] opacity-80`}
                aria-hidden
              />
              <motion.span
                layout
                className={`text-base font-semibold tabular-nums tracking-tight sm:text-lg ${metric.accent}`}
              >
                {metric.value}
              </motion.span>
              <span className="mt-0.5 text-[10px] font-medium leading-tight text-zinc-500 sm:text-[11px]">
                {metric.label}
              </span>
              <span
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

type CountryFlagDraggerProps = {
  selectedId: CountryId
  onChange: (id: CountryId) => void
}

function FlagCircle({
  iso2,
  label,
  selected,
}: {
  iso2: string
  label: string
  selected: boolean
}) {
  const size = selected ? 64 : 44

  return (
    <div
      className="flex flex-col items-center gap-2"
      style={{ width: ITEM_WIDTH }}
    >
      <div className="flex items-center justify-center" style={{ height: FLAG_SLOT_H }}>
        <span
          className={`relative shrink-0 overflow-hidden rounded-full bg-zinc-800 shadow-lg ${
            selected ? 'ring-2 ring-white' : 'ring-1 ring-white/25'
          }`}
          style={{ width: size, height: size }}
        >
          <img
            src={flagUrl(iso2, 160)}
            alt={label}
            width={size}
            height={size}
            className="absolute left-1/2 top-1/2 block max-w-none -translate-x-1/2 -translate-y-1/2"
            style={{
              width: Math.round(size * 1.55),
              height: Math.round(size * 1.05),
              objectFit: 'cover',
            }}
            draggable={false}
            loading="lazy"
          />
        </span>
      </div>
      <span
        className={`max-w-[4.75rem] truncate text-center font-medium leading-tight ${
          selected ? 'text-xs text-white' : 'text-[10px] text-white/55'
        }`}
      >
        {label}
      </span>
    </div>
  )
}

export function CountryFlagDragger({ selectedId, onChange }: CountryFlagDraggerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const [width, setWidth] = useState(0)

  const count = countries.length
  const extendedCountries = useMemo(
    () => [...countries, ...countries, ...countries],
    [],
  )

  const selectedIndex = countries.findIndex((c) => c.id === selectedId)

  const stats = useMemo(
    () => getCountryWorkflowStats(selectedId),
    [selectedId],
  )

  const selectedCountryLabel =
    countries.find((c) => c.id === selectedId)?.label ?? ''

  const { centerPad, minDrag, maxDrag } = useMemo(() => {
    if (width <= 0) {
      return { centerPad: 0, minDrag: 0, maxDrag: 0 }
    }
    const pad = width / 2 - ITEM_WIDTH / 2
    return {
      centerPad: pad,
      maxDrag: pad,
      minDrag: pad - (extendedCountries.length - 1) * ITEM_WIDTH,
    }
  }, [width, extendedCountries.length])

  const xForExtendedIndex = useCallback(
    (extIndex: number) => centerPad - extIndex * ITEM_WIDTH,
    [centerPad],
  )

  const snapToLogicalIndex = useCallback(
    (logicalIndex: number, instant = false) => {
      if (width <= 0 || count <= 0) return
      const wrapped = ((logicalIndex % count) + count) % count
      const ext = extendedIndexFromLogical(wrapped, count)
      const targetX = xForExtendedIndex(ext)
      if (instant) {
        x.set(targetX)
      } else {
        animate(x, targetX, SPRING)
      }
      if (countries[wrapped].id !== selectedId) {
        onChange(countries[wrapped].id)
      }
    },
    [width, count, xForExtendedIndex, x, selectedId, onChange],
  )

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (width > 0 && selectedIndex >= 0) {
      const ext = extendedIndexFromLogical(selectedIndex, count)
      x.set(xForExtendedIndex(ext))
    }
  }, [width, selectedIndex, count, xForExtendedIndex, x])

  const handleDragEnd = () => {
    if (width <= 0 || count <= 0) return
    const currentX = x.get()
    let extIndex = Math.round((centerPad - currentX) / ITEM_WIDTH)
    extIndex = normalizeToMiddleSet(extIndex, count)
    const logical = logicalIndexFromExtended(extIndex, count)
    const targetX = xForExtendedIndex(extIndex)

    if (Math.abs(currentX - targetX) > 0.5) x.set(targetX)
    animate(x, targetX, SPRING)
    if (countries[logical].id !== selectedId) {
      onChange(countries[logical].id)
    }
  }

  return (
    <div className="w-full">
    <div
      ref={containerRef}
      className="relative w-full touch-pan-x select-none overflow-x-clip"
      style={{ height: FLAG_SLOT_H + 28 }}
    >
      <motion.div
        className="absolute left-0 top-0 flex cursor-grab items-start active:cursor-grabbing"
        style={{ x, height: FLAG_SLOT_H + 28 }}
        drag="x"
        dragConstraints={{ left: minDrag, right: maxDrag }}
        dragElastic={0.1}
        dragMomentum
        dragTransition={{ bounceStiffness: 520, bounceDamping: 28 }}
        onDragEnd={handleDragEnd}
        onPointerDown={(e) => e.stopPropagation()}
      >
        {extendedCountries.map((country, i) => (
          <button
            key={`${country.id}-${i}`}
            type="button"
            className="shrink-0 border-0 bg-transparent p-0 transition-opacity duration-200"
            style={{
              width: ITEM_WIDTH,
              opacity: country.id === selectedId ? 1 : 0.5,
            }}
            onClick={() => snapToLogicalIndex(i % count)}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <FlagCircle
              iso2={country.iso2}
              label={country.label}
              selected={country.id === selectedId}
            />
          </button>
        ))}
      </motion.div>
      <span
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent sm:w-14"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-zinc-950 via-zinc-950/70 to-transparent sm:w-14"
        aria-hidden
      />
    </div>
      <AnimatePresence mode="wait" initial={false}>
        <CountryStatsStrip
          key={selectedId}
          stats={stats}
          countryLabel={selectedCountryLabel}
        />
      </AnimatePresence>
    </div>
  )
}
