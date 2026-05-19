import { AnimatePresence, motion } from 'framer-motion'
import { CONTENT_MAX } from '../constants/layout'

type StickyLogoHeaderProps = {
  visible: boolean
  location?: string
}

const headerSpring = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
}

export function StickyLogoHeader({
  visible,
  location = 'London, UK',
}: StickyLogoHeaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          key="sticky-logo-header"
          className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-zinc-950/85 pt-[max(0px,env(safe-area-inset-top))] shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={headerSpring}
        >
          <motion.div
            className={`mx-auto flex min-h-[3.75rem] items-center justify-between gap-3 px-4 py-2.5 sm:min-h-[4rem] sm:px-6 ${CONTENT_MAX}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.04, duration: 0.2 }}
          >
            <LocationBlock location={location} />
            <ProfileButton />
          </motion.div>
        </motion.header>
      )}
    </AnimatePresence>
  )
}

function LocationBlock({ location }: { location: string }) {
  return (
    <button
      type="button"
      className="group flex min-w-0 max-w-[58%] items-center gap-2.5 rounded-xl border border-transparent py-1 pr-2 text-left transition-colors hover:border-white/[0.06] hover:bg-white/[0.04] active:scale-[0.99] sm:max-w-[65%] sm:gap-3"
      aria-label={`Current location: ${location}. Change location`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-cyan-500/10 text-sky-400 ring-1 ring-sky-400/20 transition-shadow group-hover:shadow-[0_0_20px_rgba(56,189,248,0.15)] sm:h-11 sm:w-11">
        <LocationPinIcon className="h-[1.125rem] w-[1.125rem] sm:h-5 sm:w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500 sm:text-[11px]">
            Current location
          </span>
        </span>
        <span className="mt-0.5 block truncate text-sm font-semibold leading-tight text-white sm:text-[0.9375rem]">
          {location}
        </span>
      </span>
    </button>
  )
}

function ProfileButton() {
  return (
    <button
      type="button"
      className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-zinc-900/80 p-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all hover:border-white/15 hover:bg-zinc-900 active:scale-[0.98] sm:h-auto sm:w-auto sm:gap-2 sm:py-1.5 sm:pl-1.5 sm:pr-3"
      aria-label="Open profile"
    >
      <span className="relative flex shrink-0 items-center justify-center">
        <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-sky-400 via-sky-500 to-violet-600 text-xs font-bold leading-none text-white shadow-[0_4px_14px_rgba(14,165,233,0.35)] ring-2 ring-zinc-950 sm:h-10 sm:w-10 sm:text-sm">
          <span className="select-none" aria-hidden>
            AK
          </span>
        </span>
        <span
          className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-zinc-950 bg-emerald-400"
          aria-hidden
        />
      </span>
      <span className="hidden min-w-0 text-left sm:block">
        <span className="block truncate text-xs font-semibold leading-tight text-white">
          Alex Kumar
        </span>
        <span className="block text-[10px] leading-tight text-zinc-500">Student</span>
      </span>
      <ChevronDownIcon className="hidden h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-y-0.5 sm:block" />
    </button>
  )
}

function LocationPinIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
      />
    </svg>
  )
}

function ChevronDownIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}
