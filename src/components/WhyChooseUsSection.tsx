import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { whyChooseUsItems, type WhyChooseUsItem } from '../data/whyChooseUs'
import { FadeDivider } from './FadeDivider'
import { SectionHeading } from './SectionHeading'

const accentStyles = {
  sky: {
    glow: 'from-sky-500/25 via-sky-500/5',
    orb: 'bg-sky-500/30',
    pill: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
    hoverBorder: 'hover:border-sky-500/20',
    index: 'text-sky-500/20',
  },
  emerald: {
    glow: 'from-emerald-500/25 via-emerald-500/5',
    orb: 'bg-emerald-500/30',
    pill: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
    hoverBorder: 'hover:border-emerald-500/20',
    index: 'text-emerald-500/20',
  },
  violet: {
    glow: 'from-violet-500/25 via-violet-500/5',
    orb: 'bg-violet-500/30',
    pill: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
    hoverBorder: 'hover:border-violet-500/20',
    index: 'text-violet-500/20',
  },
  amber: {
    glow: 'from-amber-500/25 via-amber-500/5',
    orb: 'bg-amber-500/30',
    pill: 'border-amber-400/25 bg-amber-500/10 text-amber-300',
    hoverBorder: 'hover:border-amber-500/20',
    index: 'text-amber-500/20',
  },
} as const

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
}

const itemMotion = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 360, damping: 28 },
  },
}

function BenefitCard({ item, index }: { item: WhyChooseUsItem; index: number }) {
  const accent = accentStyles[item.accent]
  const indexLabel = String(index + 1).padStart(2, '0')

  if (item.featured) {
    return (
      <motion.article
        variants={itemMotion}
        whileHover={{ y: -5 }}
        className={`group relative col-span-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/50 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[border-color,box-shadow] sm:col-span-2 ${accent.hoverBorder} hover:shadow-[0_16px_48px_rgba(0,0,0,0.45)]`}
      >
        <CardChrome accent={accent} />
        <div className="relative flex min-h-[9.5rem] flex-col gap-4 p-5 sm:min-h-[10.5rem] sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          <CardCopy item={item} accent={accent} indexLabel={indexLabel} featured />
          <CardIllustration
            src={item.illustration}
            featured
            orbClass={accent.orb}
          />
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      variants={itemMotion}
      whileHover={{ y: -5 }}
      className={`group relative min-h-[10.5rem] overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/50 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md transition-[border-color,box-shadow] ${accent.hoverBorder} hover:shadow-[0_14px_40px_rgba(0,0,0,0.38)]`}
    >
      <CardChrome accent={accent} />
      <div className="relative flex h-full flex-col p-5">
        <CardCopy item={item} accent={accent} indexLabel={indexLabel} />
        <CardIllustration
          src={item.illustration}
          orbClass={accent.orb}
          className="mt-auto self-end"
        />
      </div>
    </motion.article>
  )
}

function CardChrome({
  accent,
}: {
  accent: (typeof accentStyles)[keyof typeof accentStyles]
}) {
  return (
    <>
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        aria-hidden
      />
      <span
        className={`pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full ${accent.orb} blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-70`}
        aria-hidden
      />
      <span
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
        aria-hidden
      />
    </>
  )
}

function CardCopy({
  item,
  accent,
  indexLabel,
  featured = false,
}: {
  item: WhyChooseUsItem
  accent: (typeof accentStyles)[keyof typeof accentStyles]
  indexLabel: string
  featured?: boolean
}) {
  return (
    <div className={`relative z-10 min-w-0 flex-1 text-left ${featured ? 'sm:max-w-[55%]' : 'pr-2'}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${accent.pill}`}
        >
          {item.tag}
        </span>
        <span
          className={`font-mono text-xs font-medium tabular-nums ${accent.index} group-hover:text-white/25 transition-colors`}
          aria-hidden
        >
          {indexLabel}
        </span>
      </div>
      <h3
        className={`font-semibold leading-snug tracking-tight text-white ${
          featured ? 'text-lg sm:text-xl' : 'text-base'
        }`}
      >
        {item.title}
      </h3>
      <p
        className={`mt-2 leading-relaxed text-zinc-400 ${
          featured ? 'text-sm sm:text-[0.9375rem]' : 'text-sm'
        }`}
      >
        {item.description}
      </p>
    </div>
  )
}

function CardIllustration({
  src,
  orbClass,
  featured = false,
  className = '',
}: {
  src: string
  orbClass: string
  featured?: boolean
  className?: string
}) {
  return (
    <div
      className={`relative z-10 shrink-0 ${className} ${
        featured
          ? 'h-28 w-28 sm:h-32 sm:w-32 lg:h-36 lg:w-36'
          : 'h-[4.75rem] w-[4.75rem] sm:h-20 sm:w-20'
      }`}
    >
      <span
        className={`pointer-events-none absolute inset-2 rounded-full ${orbClass} blur-2xl opacity-50`}
        aria-hidden
      />
      <img
        src={src}
        alt=""
        className="relative h-full w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-translate-y-1"
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="mt-16 w-full scroll-mt-6 pb-4">
      <FadeDivider className="mb-10" />
      <SectionHeading subheader="Why choose us?" header="Built for students going abroad" />
      <p className="mt-4 max-w-xl text-left text-sm leading-relaxed text-zinc-400 sm:text-base">
        From verified homes near campus to AI tips and roommate invites — everything is
        designed to make finding your next place feel simple, safe, and fast.
      </p>

      <motion.div
        className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-48px' }}
      >
        {whyChooseUsItems.map((item, index) => (
          <BenefitCard key={item.id} item={item} index={index} />
        ))}
      </motion.div>

      <TrustMarquee />
    </section>
  )
}

const trustItems = [
  { id: 'verified', label: 'Verified partners', icon: <ShieldMiniIcon /> },
  { id: 'book', label: 'Book in under 48h', icon: <ClockMiniIcon /> },
  { id: 'tenants', label: '10k+ happy tenants', icon: <HeartMiniIcon /> },
] as const

function TrustMarquee() {
  return (
    <motion.div
      className="group/trust mt-8"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 360, damping: 32, delay: 0.12 }}
    >
      <p className="heading-eyebrow mb-4 text-center text-zinc-500">
        Why students trust us
      </p>
      <div
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        aria-label="Why students trust us"
      >
        <div className="flex w-max animate-trust-marquee group-hover/trust:[animation-play-state:paused]">
          <div className="flex shrink-0 items-center gap-3 pr-3">
            {trustItems.map((item) => (
              <TrustBadge key={item.id} icon={item.icon}>
                {item.label}
              </TrustBadge>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-3 pr-3" aria-hidden>
            {trustItems.map((item) => (
              <TrustBadge key={`${item.id}-dup`} icon={item.icon}>
                {item.label}
              </TrustBadge>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function TrustBadge({ children, icon }: { children: ReactNode; icon: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.06] bg-zinc-950/50 px-3 py-2 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/10 hover:bg-zinc-900/80 sm:text-xs">
      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
        {icon}
      </span>
      {children}
    </span>
  )
}

function ShieldMiniIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )
}

function ClockMiniIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function HeartMiniIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  )
}
