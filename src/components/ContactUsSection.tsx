import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import {
  contactTopics,
  quickContactActions,
  supportPhone,
  supportPhoneHref,
} from '../data/contact'
import { FadeDivider } from './FadeDivider'
import { SectionHeading } from './SectionHeading'

const THUMB_SIZE = 56
const TRACK_PADDING = 4

const inputClass =
  'w-full rounded-xl border border-white/[0.08] bg-zinc-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-[border-color,box-shadow] focus:border-sky-500/40 focus:ring-2 focus:ring-sky-500/20'

function ContactForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  const [topic, setTopic] = useState<string>(contactTopics[0])

  const handleSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 4000)
  }, [])

  return (
    <form onSubmit={handleSubmit} className="relative z-10">
      {!compact && (
        <>
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Send us a message
          </h3>
          <p className="mt-1 text-sm text-zinc-500">
            Tell us about your university, intake, or any listing — we&apos;ll get
            back to you soon.
          </p>
        </>
      )}

      <motion.div className={`space-y-4 ${compact ? '' : 'mt-5'}`}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-zinc-400">
              Full name
            </span>
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="Your name"
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-zinc-400">
              Email
            </span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@university.edu"
              className={inputClass}
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-zinc-400">
            Topic
          </span>
          <select
            name="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className={`${inputClass} appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2371717a'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
            }}
          >
            {contactTopics.map((t) => (
              <option key={t} value={t} className="bg-zinc-900">
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-zinc-400">
            Message
          </span>
          <textarea
            name="message"
            required
            rows={compact ? 3 : 4}
            placeholder="How can we help you find accommodation?"
            className={`${inputClass} resize-none`}
          />
        </label>

        <button
          type="submit"
          disabled={submitted}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(14,165,233,0.35)] transition-[opacity,transform] hover:from-sky-400 hover:to-sky-500 active:scale-[0.98] disabled:opacity-70"
        >
          {submitted ? (
            <>
              <CheckIcon className="h-4 w-4" />
              Message sent
            </>
          ) : (
            'Send message'
          )}
        </button>
      </motion.div>
    </form>
  )
}

function ContactFormModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Send us a message"
        >
          <button
            type="button"
            className="absolute inset-0 bg-zinc-950/85 backdrop-blur-md"
            onClick={onClose}
            aria-label="Close"
          />
          <motion.div
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-zinc-900 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-6"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white">Send us a message</h3>
                <p className="mt-0.5 text-sm text-zinc-500">
                  We&apos;ll reply within one business day.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-zinc-800 text-zinc-400 transition-colors hover:text-white"
                aria-label="Close"
              >
                <CloseIcon />
              </button>
            </motion.div>
            <ContactForm compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function QuickActionIcon({ id }: { id: (typeof quickContactActions)[number]['id'] }) {
  switch (id) {
    case 'email':
      return <EmailIcon />
    case 'whatsapp':
      return <WhatsAppIcon />
    case 'facebook':
      return <FacebookIcon />
    case 'ai-chat':
      return <AiChatIcon />
  }
}

const actionStyles = {
  email: {
    btn: 'from-sky-500/30 via-sky-500/15 to-sky-600/5 ring-sky-400/30 hover:ring-sky-400/55',
    icon: 'text-sky-300',
    glow: 'shadow-[0_6px_24px_rgba(14,165,233,0.25)]',
    label: 'text-sky-300/90',
  },
  whatsapp: {
    btn: 'from-emerald-500/30 via-emerald-500/15 to-emerald-600/5 ring-emerald-400/30 hover:ring-emerald-400/55',
    icon: 'text-emerald-300',
    glow: 'shadow-[0_6px_24px_rgba(16,185,129,0.25)]',
    label: 'text-emerald-300/90',
  },
  facebook: {
    btn: 'from-blue-500/30 via-blue-500/15 to-blue-600/5 ring-blue-400/30 hover:ring-blue-400/55',
    icon: 'text-blue-300',
    glow: 'shadow-[0_6px_24px_rgba(59,130,246,0.25)]',
    label: 'text-blue-300/90',
  },
  'ai-chat': {
    btn: 'from-violet-500/35 via-fuchsia-500/15 to-violet-600/5 ring-violet-400/40 hover:ring-violet-300/60',
    icon: 'text-violet-200',
    glow: 'shadow-[0_6px_28px_rgba(139,92,246,0.4)]',
    label: 'text-violet-200/90',
  },
} as const

function QuickActionButtons({ onOpenForm }: { onOpenForm: () => void }) {
  return (
    <motion.div className="relative z-10 grid grid-cols-4 gap-2 px-4 pb-4 pt-2 sm:gap-3 sm:px-5">
      {quickContactActions.map((action, i) => {
        const isAi = action.id === 'ai-chat'
        const style = actionStyles[action.id]

        const inner = (
          <>
            <span className="relative">
              {isAi && (
                <span
                  className="absolute -right-0.5 -top-0.5 z-10 h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]"
                  aria-hidden
                />
              )}
              <span
                className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 backdrop-blur-md transition-[box-shadow,ring-color] sm:h-[3.75rem] sm:w-[3.75rem] sm:rounded-[1.125rem] ${style.btn} ${style.glow}`}
              >
                <span
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/15 to-transparent sm:rounded-[1.125rem]"
                  aria-hidden
                />
                <span className={`relative ${style.icon}`}>
                  <QuickActionIcon id={action.id} />
                </span>
              </span>
            </span>
            <span
              className={`mt-2 max-w-[5rem] truncate text-center text-[11px] font-semibold tracking-wide sm:text-xs ${style.label}`}
            >
              {action.label}
            </span>
          </>
        )

        if (isAi) {
          return (
            <motion.button
              key={action.id}
              type="button"
              onClick={onOpenForm}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28, delay: i * 0.05 }}
              whileHover={{ y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              className="flex flex-col items-center"
              aria-label="Open AI chat assistance"
            >
              {inner}
            </motion.button>
          )
        }

        return (
          <motion.a
            key={action.id}
            href={action.href}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28, delay: i * 0.05 }}
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            className="flex flex-col items-center"
            {...(action.id === 'facebook'
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            {inner}
          </motion.a>
        )
      })}
    </motion.div>
  )
}

function SwipeToCallSlider({
  onSwipeComplete,
}: {
  onSwipeComplete: () => void
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [maxDrag, setMaxDrag] = useState(0)
  const x = useMotionValue(0)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      const w = trackRef.current.offsetWidth - THUMB_SIZE - TRACK_PADDING * 2
      setMaxDrag(Math.max(0, w))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    return () => ro.disconnect()
  }, [])

  const resetThumb = useCallback(() => {
    animate(x, 0, { type: 'spring', stiffness: 420, damping: 32 })
  }, [x])

  const handleDragEnd = useCallback(() => {
    if (completed) return
    const current = x.get()
    if (maxDrag > 0 && current >= maxDrag * 0.82) {
      setCompleted(true)
      animate(x, maxDrag, { type: 'spring', stiffness: 400, damping: 30 })
      window.setTimeout(() => {
        onSwipeComplete()
        setCompleted(false)
        resetThumb()
      }, 280)
    } else {
      resetThumb()
    }
  }, [completed, maxDrag, onSwipeComplete, resetThumb, x])

  return (
    <div className="relative z-10 px-5 pb-3 sm:px-6">
      <motion.div
        ref={trackRef}
        className="relative h-[3.5rem] overflow-hidden rounded-full bg-emerald-500/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_20px_rgba(16,185,129,0.4)]"
      >
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center pl-14 text-sm font-medium tracking-wide text-white/90"
          aria-hidden
        >
          <span className="flex items-center gap-1 opacity-80">
            <ChevronIcon />
            <ChevronIcon className="-ml-2 opacity-60" />
            <ChevronIcon className="-ml-2 opacity-30" />
          </span>
          <span className="ml-1">slide to call</span>
        </span>

        <motion.div
          className="absolute left-1 top-1 z-10 flex h-[3rem] w-[3rem] cursor-grab items-center justify-center rounded-full bg-white text-emerald-600 shadow-[0_2px_14px_rgba(0,0,0,0.25)] active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: 0, right: maxDrag }}
          dragElastic={0.04}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          whileTap={{ scale: 1.04 }}
          aria-label="Slide right to open message form"
        >
          <PhoneIcon className="h-6 w-6" />
        </motion.div>
      </motion.div>
    </div>
  )
}

function MobileContactShell({ onOpenForm }: { onOpenForm: () => void }) {
  return (
    <motion.div
      className="relative mx-auto mt-8 w-full max-w-[340px] sm:max-w-[380px]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-32px' }}
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
    >
      {/* Half phone — borders on left, right, bottom only */}
      <div
        className="relative overflow-hidden rounded-b-[2.5rem] border-x border-b border-white/[0.16] bg-zinc-900 shadow-[0_24px_72px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-b-[2.75rem]"
        style={{ height: '28rem' }}
      >
        {/* Screen wallpaper / incoming-call style header */}
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950"
          aria-hidden
        />
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(14,165,233,0.18),transparent)]"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-zinc-950 via-zinc-950/75 to-transparent sm:h-32"
          aria-hidden
        />

        <div className="relative flex h-full flex-col">
          {/* Upper half of visible screen — caller info */}
          <div className="flex flex-1 flex-col items-center justify-center px-8 pt-8 text-center">
            <span className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-sky-600 text-3xl font-semibold text-white shadow-[0_10px_40px_rgba(14,165,233,0.45)] ring-2 ring-white/10 sm:h-[5.5rem] sm:w-[5.5rem]">
              SH
            </span>
            <p className="text-xl font-semibold text-white sm:text-[1.35rem]">
              Student Support
            </p>
            <p className="mt-1.5 text-sm text-zinc-400 sm:text-base">{supportPhone}</p>
            <p className="mt-3 text-xs text-zinc-500 sm:text-sm">Mon–Fri · 9am–6pm GMT</p>
          </div>

          {/* Bottom controls */}
          <div className="mt-auto bg-gradient-to-t from-zinc-950 via-zinc-950/95 to-transparent pb-1 pt-2">
            <QuickActionButtons onOpenForm={onOpenForm} />
            <SwipeToCallSlider onSwipeComplete={onOpenForm} />
            <div className="flex justify-center pb-3 pt-1.5">
              <span
                className="h-1 w-32 rounded-full bg-white/35 sm:w-36"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[11px] text-zinc-600 sm:text-xs">
        Slide right to message · Tap icons to connect
      </p>
    </motion.div>
  )
}

function ChevronIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )
}

function PhoneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.57c-2.83-1.44-5.15-3.75-6.59-6.59l1.57-1.57a.98.98 0 00.24-1.01A11.36 11.36 0 008.56 4.5a1 1 0 00-1-.87H4.87A1 1 0 003.5 4.66C3.16 9.84 8.16 14.84 13.34 15.18a1 1 0 00.87-1v-3.19a1 1 0 00-.87-1.01z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function AiChatIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  )
}

function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

export function ContactUsSection() {
  const [formOpen, setFormOpen] = useState(false)

  const openForm = useCallback(() => setFormOpen(true), [])
  const closeForm = useCallback(() => setFormOpen(false), [])

  return (
    <section id="contact-us" className="mt-16 w-full scroll-mt-6 pb-8">
      <FadeDivider className="mb-10" />
      <SectionHeading subheader="Contact us" header="We're here to help" />
      <p className="mt-4 max-w-xl text-left text-sm leading-relaxed text-zinc-400 sm:text-base">
        Questions about a listing, your shortlist, or booking abroad? Slide to
        message or tap an icon below.
      </p>

      <MobileContactShell onOpenForm={openForm} />
      <ContactFormModal open={formOpen} onClose={closeForm} />

      <a
        href={supportPhoneHref}
        className="sr-only"
      >
        Call {supportPhone}
      </a>
    </section>
  )
}
