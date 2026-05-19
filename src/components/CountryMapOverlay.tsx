import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { CountryFilterValue } from './CountryFilterChips'
import { countryMapDefs } from '../data/countryMapPaths'

type CountryMapOverlayProps = {
  selected: CountryFilterValue
  className?: string
}

const transition = {
  duration: 0.75,
  ease: [0.4, 0, 0.2, 1] as const,
}

export function CountryMapOverlay({ selected, className = '' }: CountryMapOverlayProps) {
  const reduceMotion = useReducedMotion()
  const mapKey = selected in countryMapDefs ? (selected as keyof typeof countryMapDefs) : 'all'
  const def = countryMapDefs[mapKey]

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute right-0 top-0 z-0 h-36 w-36 sm:h-44 sm:w-44 md:h-52 md:w-52 ${className}`}
      initial={false}
    >
      <div className="absolute inset-0 rounded-full bg-sky-500/[0.06] blur-2xl" />
      <svg
        viewBox={def.viewBox}
        className="relative h-full w-full text-sky-400/90"
        preserveAspectRatio="xMidYMid meet"
      >
        <AnimatePresence mode="wait">
          <motion.g
            key={selected}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          >
            {def.paths.map((d, i) => (
              <motion.path
                key={`${selected}-${i}`}
                d={d}
                fill="currentColor"
                fillOpacity={0.1}
                stroke="currentColor"
                strokeOpacity={0.42}
                strokeWidth={selected === 'all' ? 1 : 1.25}
                strokeLinejoin="round"
                strokeLinecap="round"
                initial={
                  reduceMotion
                    ? false
                    : { pathLength: 0, opacity: 0 }
                }
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  ...transition,
                  delay: reduceMotion ? 0 : i * 0.06,
                }}
              />
            ))}
          </motion.g>
        </AnimatePresence>
      </svg>
    </motion.div>
  )
}
