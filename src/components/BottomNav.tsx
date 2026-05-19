import { LayoutGroup, motion } from 'framer-motion'
import type { ReactNode } from 'react'

export type NavPage = 'home' | 'properties' | 'services' | 'about' | 'contact'

type BottomNavProps = {
  active: NavPage
  onChange: (page: NavPage) => void
}

type NavItem = {
  id: NavPage
  label: string
  icon: (active: boolean) => ReactNode
}

const spring = { type: 'spring' as const, stiffness: 380, damping: 34 }

function IconBuilding({ active }: { active: boolean }) {
  return (
    <svg
      className={`h-5 w-5 transition-colors duration-200 ${active ? 'text-white' : 'text-zinc-500'}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"
      />
    </svg>
  )
}

function IconServices({ active }: { active: boolean }) {
  return (
    <svg
      className={`h-5 w-5 transition-colors duration-200 ${active ? 'text-white' : 'text-zinc-500'}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      />
    </svg>
  )
}

function IconHome({ active }: { active: boolean }) {
  return (
    <svg
      className={`h-5 w-5 transition-colors duration-200 sm:h-[1.35rem] sm:w-[1.35rem] ${active ? 'text-white' : 'text-zinc-500'}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={active ? 2 : 1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3m8-12v10a1 1 0 01-1 1h-3m-4 0h4"
      />
    </svg>
  )
}

function IconAbout({ active }: { active: boolean }) {
  return (
    <svg
      className={`h-5 w-5 transition-colors duration-200 ${active ? 'text-white' : 'text-zinc-500'}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  )
}

function IconContact({ active }: { active: boolean }) {
  return (
    <svg
      className={`h-5 w-5 transition-colors duration-200 ${active ? 'text-white' : 'text-zinc-500'}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  )
}

const navItems: NavItem[] = [
  { id: 'properties', label: 'Properties', icon: (a) => <IconBuilding active={a} /> },
  { id: 'services', label: 'Services', icon: (a) => <IconServices active={a} /> },
  { id: 'home', label: 'Home', icon: (a) => <IconHome active={a} /> },
  { id: 'about', label: 'About Us', icon: (a) => <IconAbout active={a} /> },
  { id: 'contact', label: 'Contact Us', icon: (a) => <IconContact active={a} /> },
]

function NavButton({
  item,
  active,
  onChange,
}: {
  item: NavItem
  active: boolean
  onChange: (page: NavPage) => void
}) {
  const isHome = item.id === 'home'

  return (
    <button
      type="button"
      onClick={() => onChange(item.id)}
      className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-2 transition-transform active:scale-95 sm:px-1.5 sm:py-2.5 ${
        isHome ? 'min-h-[3.25rem]' : ''
      }`}
      aria-current={active ? 'page' : undefined}
    >
      {active && (
        <motion.div
          layoutId="bottom-nav-active"
          className="absolute inset-0 rounded-full bg-gradient-to-b from-sky-400 to-sky-600 shadow-[0_4px_18px_rgba(14,165,233,0.45)]"
          transition={spring}
        />
      )}
      <motion.span
        className="relative z-10 flex flex-col items-center gap-0.5"
        animate={{
          scale: active && isHome ? 1.05 : 1,
          y: active && isHome ? -1 : 0,
        }}
        transition={spring}
      >
        {item.icon(active)}
        <span
          className={`max-w-full truncate text-[9px] font-medium leading-none transition-colors duration-200 sm:text-[10px] ${
            active ? 'font-semibold text-white' : 'text-zinc-500'
          }`}
        >
          {item.label}
        </span>
      </motion.span>
    </button>
  )
}

const navSpring = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <motion.nav
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      aria-label="Main navigation"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={navSpring}
    >
      <LayoutGroup id="bottom-nav">
        <div className="pointer-events-auto mx-auto flex max-w-lg items-center justify-between gap-0.5 rounded-full border border-white/[0.08] bg-zinc-900/90 p-1.5 shadow-[0_8px_40px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-xl">
          {navItems.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              active={active === item.id}
              onChange={onChange}
            />
          ))}
        </div>
      </LayoutGroup>
    </motion.nav>
  )
}
