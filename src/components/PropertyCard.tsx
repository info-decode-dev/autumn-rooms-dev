import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState, type ReactNode } from 'react'
import type { Property } from '../types/property'
import { AmenityIcon } from './AmenityIcon'
import { PropertyImageSwiper } from './PropertyImageSwiper'
import { RoomInviteButton } from './RoomInviteButton'

type PropertyCardProps = {
  property: Property
  className?: string
}

export function PropertyCard({ property, className = '' }: PropertyCardProps) {
  const [favorited, setFavorited] = useState(false)
  const [shareHint, setShareHint] = useState(false)
  const [summaryOpen, setSummaryOpen] = useState(false)

  const {
    title,
    location,
    images,
    pricePerWeek,
    offerPricePerWeek,
    currency,
    rating,
    reviewCount,
    amenities,
    isPremium,
    isVerified,
    aiSummary,
  } = property

  const displayPrice = offerPricePerWeek ?? pricePerWeek
  const hasOffer = offerPricePerWeek != null && offerPricePerWeek < pricePerWeek

  const handleShare = useCallback(async () => {
    const url = `${window.location.origin}${window.location.pathname}#property-${property.id}`
    const payload = {
      title,
      text: `${title} — ${location}`,
      url,
    }
    try {
      if (navigator.share) {
        await navigator.share(payload)
      } else {
        await navigator.clipboard.writeText(url)
        setShareHint(true)
        window.setTimeout(() => setShareHint(false), 2000)
      }
    } catch {
      /* user cancelled or unavailable */
    }
  }, [property.id, title, location])

  return (
    <article
      className={`overflow-visible rounded-2xl border border-white/[0.08] bg-zinc-900/90 shadow-[0_16px_48px_rgba(0,0,0,0.35)] backdrop-blur-sm ${className}`}
    >
      <div className="relative overflow-hidden rounded-t-2xl">
        <PropertyImageSwiper images={images} alt={title} />

        <motion.div
          className="absolute left-3 top-3 z-20 flex flex-wrap gap-1.5"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
        >
          {isPremium && (
            <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-gradient-to-r from-amber-500/25 to-orange-500/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-200 shadow-sm backdrop-blur-md">
              Premium Properties
            </span>
          )}
          {isVerified && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-200 backdrop-blur-md">
              <VerifiedIcon />
              Verified Properties
            </span>
          )}
        </motion.div>

        <div className="absolute right-3 top-3 z-20 flex flex-col gap-2">
          <IconButton
            label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            onClick={() => setFavorited((v) => !v)}
            active={favorited}
          >
            <HeartIcon filled={favorited} />
          </IconButton>
          <IconButton
            label={shareHint ? 'Link copied' : 'Share property'}
            onClick={handleShare}
            pressed={shareHint}
          >
            <ShareIcon />
          </IconButton>
        </div>
      </div>

      <motion.div
        className="p-4 sm:p-5"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.35 }}
      >
        <div className="flex items-start justify-between gap-3">
          <motion.div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold leading-snug tracking-tight text-white sm:text-xl">
              {title}
            </h3>
            <p className="mt-1.5 flex items-start gap-1.5 text-sm text-zinc-400">
              <LocationIcon />
              <span className="leading-snug">{location}</span>
            </p>
          </motion.div>
          <RatingBadge rating={rating} reviewCount={reviewCount} />
        </div>

        <div className="mt-4 flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {amenities.map((tag) => (
            <span
              key={tag}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.08] bg-zinc-800/80 px-2.5 py-1 text-[11px] font-medium text-zinc-300"
            >
              <AmenityIcon amenity={tag} />
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 border-t border-white/[0.06] pt-4">
          <div className="flex items-center justify-between gap-2 overflow-visible">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                From
              </p>
              <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                <span className="text-2xl font-bold tabular-nums tracking-tight text-white">
                  {currency}
                  {displayPrice}
                </span>
                <span className="text-sm font-medium text-zinc-500">/ week</span>
                {hasOffer && (
                  <span className="text-sm tabular-nums text-zinc-500 line-through">
                    {currency}
                    {pricePerWeek}
                  </span>
                )}
              </div>
              {hasOffer && (
                <span className="mt-1 inline-block rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  Limited offer
                </span>
              )}
            </div>

            <RoomInviteButton propertyTitle={title} propertyId={property.id} />
          </div>

          <AnimatePresence initial={false}>
            {summaryOpen && (
              <motion.div
                id={`ai-summary-${property.id}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 rounded-xl border border-violet-400/15 bg-gradient-to-br from-violet-500/[0.08] to-sky-500/[0.05] p-3.5 sm:p-4">
                  <div className="flex items-center gap-2">
                    <AiSparkleIcon />
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/90">
                      Best for students
                    </p>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{aiSummary}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex gap-2 sm:justify-end">
            <button
              type="button"
              onClick={() => setSummaryOpen((open) => !open)}
              aria-expanded={summaryOpen}
              aria-controls={`ai-summary-${property.id}`}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-sm font-medium transition-colors active:scale-[0.98] sm:flex-none sm:px-4 ${
                summaryOpen
                  ? 'border-violet-400/35 bg-violet-500/15 text-violet-200'
                  : 'border-white/[0.1] bg-zinc-800/60 text-zinc-300 hover:border-violet-400/25 hover:bg-violet-500/10 hover:text-violet-100'
              }`}
            >
              <AiSparkleIcon />
              <span>AI Summary</span>
            </button>
            <button
              type="button"
              className="inline-flex flex-1 items-center justify-center rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(14,165,233,0.35)] transition-colors hover:bg-sky-400 active:scale-[0.98] sm:flex-none sm:px-5"
            >
              Book now
            </button>
          </div>
        </div>
      </motion.div>
    </article>
  )
}

function IconButton({
  children,
  label,
  onClick,
  active,
  pressed,
}: {
  children: ReactNode
  label: string
  onClick: () => void
  active?: boolean
  pressed?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-950/55 text-white backdrop-blur-md transition-colors hover:bg-zinc-950/75 ${
        active ? 'text-rose-400' : pressed ? 'text-sky-300' : 'text-white/90'
      }`}
    >
      {children}
    </button>
  )
}

function RatingBadge({
  rating,
  reviewCount,
}: {
  rating: number
  reviewCount: number
}) {
  return (
    <div className="flex shrink-0 flex-col items-end gap-0.5">
      <motion.div className="flex items-center gap-1 rounded-lg bg-zinc-800/90 px-2 py-1">
        <StarIcon />
        <span className="text-sm font-bold tabular-nums text-white">{rating.toFixed(1)}</span>
      </motion.div>
      <span className="text-[10px] text-zinc-500">{reviewCount} reviews</span>
    </div>
  )
}

function StarIcon() {
  return (
    <svg className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
      />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/80"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

function AiSparkleIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-violet-300"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.455 2.456zM16.898 20.553L16.5 21.75l-.398-1.197a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.197-.398a2.25 2.25 0 001.423-1.423l.398-1.197.398 1.197a2.25 2.25 0 001.423 1.423l1.197.398-1.197.398a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  )
}

function VerifiedIcon() {
  return (
    <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
        clipRule="evenodd"
      />
    </svg>
  )
}
