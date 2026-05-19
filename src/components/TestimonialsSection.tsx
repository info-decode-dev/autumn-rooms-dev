import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials, testimonialStats } from '../data/testimonials'
import type { Testimonial } from '../data/testimonials'
import { flagUrl } from '../data/countries'
import { FadeDivider } from './FadeDivider'
import { SectionHeading } from './SectionHeading'

const accentRing = {
  sky: 'ring-sky-400/40 group-hover:ring-sky-400/60',
  emerald: 'ring-emerald-400/40 group-hover:ring-emerald-400/60',
  violet: 'ring-violet-400/40 group-hover:ring-violet-400/60',
  amber: 'ring-amber-400/40 group-hover:ring-amber-400/60',
} as const

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
}

const itemMotion = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 380, damping: 28 },
  },
}

function StarRating({ rating }: { rating: number }) {
  return (
    <motion.div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`h-3.5 w-3.5 ${i < rating ? 'text-amber-400' : 'text-zinc-700'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </motion.div>
  )
}

type VideoTestimonialCardProps = {
  item: Testimonial
  onPlay: (item: Testimonial) => void
}

function VideoTestimonialCard({ item, onPlay }: VideoTestimonialCardProps) {
  const ring = accentRing[item.accent]

  return (
    <motion.article
      variants={itemMotion}
      className="group w-[10.25rem] shrink-0 snap-center sm:w-[11.25rem]"
    >
      <button
        type="button"
        onClick={() => onPlay(item)}
        className={`relative flex h-[18rem] w-full flex-col overflow-hidden rounded-2xl text-left shadow-[0_12px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/10 transition-[transform,box-shadow,ring-color] duration-300 hover:shadow-[0_18px_48px_rgba(0,0,0,0.5)] active:scale-[0.98] sm:h-[19rem] ${ring}`}
        aria-label={`Play video testimonial from ${item.name}`}
      >
        <img
          src={item.poster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />

        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/10"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-transparent to-transparent"
          aria-hidden
        />

        <span className="absolute left-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md sm:text-[10px]">
          <VideoIcon className="h-3 w-3 text-sky-300" />
          Story
        </span>

        <span className="absolute right-2.5 top-2.5 z-10 rounded-md bg-black/55 px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums text-white backdrop-blur-sm">
          {item.duration}
        </span>

        <span className="absolute inset-0 z-10 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-[0_4px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
            <PlayIcon className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6" />
          </span>
        </span>

        <footer className="absolute bottom-0 left-0 right-0 z-10 p-3 pt-8">
          <motion.div className="flex items-end gap-2">
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20">
              <img
                src={flagUrl(item.iso2, 80)}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </span>
            <motion.div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">{item.name}</p>
              <p className="truncate text-[10px] text-zinc-400">{item.city}</p>
            </motion.div>
          </motion.div>
          <p className="mt-2 line-clamp-2 text-[10px] leading-snug text-zinc-300/90 sm:text-[11px]">
            {item.quote}
          </p>
        </footer>
      </button>
    </motion.article>
  )
}

type VideoTestimonialModalProps = {
  item: Testimonial
  onClose: () => void
}

function VideoTestimonialModal({ item, onClose }: VideoTestimonialModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Video testimonial from ${item.name}`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-zinc-950/85 backdrop-blur-md"
        onClick={onClose}
        aria-label="Close video"
      />

      <motion.div
        className="relative z-10 flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[9/16] max-h-[70vh] w-full bg-black sm:max-h-[65vh]">
          <video
            ref={videoRef}
            src={item.videoUrl}
            poster={item.poster}
            className="h-full w-full object-cover"
            controls
            playsInline
            autoPlay
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
            aria-label="Close"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
          <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-0.5 font-mono text-xs tabular-nums text-white backdrop-blur-sm">
            {item.duration}
          </span>
        </div>

        <div className="border-t border-white/[0.06] p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white/15">
              <img
                src={flagUrl(item.iso2, 80)}
                alt=""
                className="h-full w-full object-cover"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <StarRating rating={item.rating} />
              </div>
              <p className="mt-0.5 text-xs text-zinc-500">{item.university}</p>
              <p className="text-[11px] text-zinc-600">{item.city}</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function RatingSummary() {
  const { averageRating, totalReviews } = testimonialStats

  return (
    <motion.div
      className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
    >
      <motion.div
        className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-zinc-900/60 px-4 py-3 backdrop-blur-sm"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        <span className="font-heading text-3xl font-semibold tabular-nums text-white sm:text-4xl">
          {averageRating}
        </span>
        <div>
          <StarRating rating={5} />
          <p className="mt-1 text-xs text-zinc-500">
            from{' '}
            <span className="font-medium tabular-nums text-zinc-400">
              {totalReviews.toLocaleString('en-US')}+
            </span>{' '}
            video reviews
          </p>
        </div>
      </motion.div>
      <p className="text-sm text-zinc-500">
        Tap a story to watch students share how they found accommodation abroad.
      </p>
    </motion.div>
  )
}

function PlayIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5.14v14.72a1 1 0 001.5.86l11.04-7.36a1 1 0 000-1.72L9.5 4.28A1 1 0 008 5.14z" />
    </svg>
  )
}

function VideoIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
      />
    </svg>
  )
}

function CloseIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

export function TestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const handlePlay = useCallback((item: Testimonial) => {
    setActiveVideo(item)
  }, [])

  const handleClose = useCallback(() => {
    setActiveVideo(null)
  }, [])

  return (
    <section id="testimonials" className="mt-16 w-full scroll-mt-6 pb-4">
      <FadeDivider className="mb-10" />
      <SectionHeading
        subheader="Testimonials"
        header="Student stories on video"
      />
      <p className="mt-4 max-w-xl text-left text-sm leading-relaxed text-zinc-400 sm:text-base">
        Watch real experiences from international students — from first shortlist
        to move-in day.
      </p>

      <RatingSummary />

      <motion.div
        ref={scrollRef}
        className="mt-8 flex gap-3.5 overflow-x-auto pb-2 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-48px' }}
      >
        {testimonials.map((item) => (
          <VideoTestimonialCard key={item.id} item={item} onPlay={handlePlay} />
        ))}
      </motion.div>

      <p className="mt-3 text-center text-[11px] text-zinc-600 sm:text-xs">
        Swipe to explore more stories
      </p>

      <AnimatePresence>
        {activeVideo && (
          <VideoTestimonialModal item={activeVideo} onClose={handleClose} />
        )}
      </AnimatePresence>
    </section>
  )
}
