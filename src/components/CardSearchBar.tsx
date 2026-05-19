import { motion } from 'framer-motion'
import { CARD_MAX } from '../constants/layout'

type CardSearchBarProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function CardSearchBar({
  value,
  onChange,
  placeholder = 'Search options…',
}: CardSearchBarProps) {
  return (
    <div className={`mb-4 w-full ${CARD_MAX} mx-auto`}>
      <div className="relative flex h-11 items-center">
        <svg
          className="pointer-events-none absolute left-3.5 z-10 h-4 w-4 text-zinc-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onPointerDown={(e) => e.stopPropagation()}
          placeholder={placeholder}
          className="h-11 w-full rounded-xl border border-white/10 bg-zinc-900/90 py-0 pl-10 pr-11 text-sm leading-none text-white placeholder:text-zinc-500 outline-none transition-colors focus:border-sky-500/50 focus:bg-zinc-900"
          aria-label="Search cards"
        />
        {value.length > 0 && (
          <motion.button
            type="button"
            className="absolute right-1.5 z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white"
            onClick={() => onChange('')}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label="Clear search"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        )}
      </div>
    </div>
  )
}
