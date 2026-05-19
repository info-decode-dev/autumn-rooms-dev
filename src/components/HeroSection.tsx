import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { CONTENT_MAX } from '../constants/layout'

const heroInnerHeight = 'h-64 sm:h-72 md:h-80 lg:h-96'

/** Higher = parallax completes over more scroll distance (slower drift). */
const PARALLAX_SCROLL_MULTIPLIER = 2.75
const PARALLAX_IMAGE_TRAVEL = 56
const PARALLAX_TEXT_TRAVEL = 36

type HeroSectionProps = {
  /** When true, hero stays fixed while page content scrolls over it. */
  fixed?: boolean
}

export function HeroSection({ fixed = false }: HeroSectionProps) {
  const spacerRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()
  const [heroScrollRange, setHeroScrollRange] = useState(0)

  useLayoutEffect(() => {
    scrollContainerRef.current = document.body
  }, [])

  const { scrollY } = useScroll({ container: scrollContainerRef })

  useLayoutEffect(() => {
    if (!fixed) return

    const measure = () => {
      const el = spacerRef.current
      if (el) setHeroScrollRange(el.offsetHeight)
    }

    measure()
    const observer = new ResizeObserver(measure)
    if (spacerRef.current) observer.observe(spacerRef.current)

    return () => observer.disconnect()
  }, [fixed])

  const scrollEnd = Math.max(heroScrollRange * PARALLAX_SCROLL_MULTIPLIER, 1)
  const parallaxEnabled = fixed && !reduceMotion && heroScrollRange > 0

  const imageY = useTransform(
    scrollY,
    parallaxEnabled ? [0, scrollEnd] : [0, 1],
    parallaxEnabled ? [0, PARALLAX_IMAGE_TRAVEL] : [0, 0],
  )
  const textY = useTransform(
    scrollY,
    parallaxEnabled ? [0, scrollEnd] : [0, 1],
    parallaxEnabled ? [0, PARALLAX_TEXT_TRAVEL] : [0, 0],
  )

  const parallax = parallaxEnabled ? { imageY, textY } : undefined

  const heroContent = <HeroInner parallax={parallax} />

  if (fixed) {
    return (
      <>
        <div
          ref={spacerRef}
          aria-hidden
          className={`mx-auto w-full min-w-0 max-w-full shrink-0 pt-[max(0px,env(safe-area-inset-top))] ${CONTENT_MAX}`}
        >
          <div className={heroInnerHeight} />
        </div>
        <header
          className={`pointer-events-none fixed inset-x-0 top-0 z-[1] mx-auto w-full min-w-0 max-w-full overflow-visible pt-[max(0px,env(safe-area-inset-top))] ${CONTENT_MAX}`}
        >
          {heroContent}
        </header>
      </>
    )
  }

  return (
    <header
      className={`mx-auto w-full min-w-0 max-w-full shrink-0 overflow-hidden pt-[max(0px,env(safe-area-inset-top))] ${CONTENT_MAX}`}
    >
      {heroContent}
    </header>
  )
}

type HeroParallax = {
  imageY: MotionValue<number>
  textY: MotionValue<number>
}

function HeroInner({ parallax }: { parallax?: HeroParallax }) {
  const quote = (
    <p className="text-right text-xs italic leading-relaxed text-zinc-300/95 sm:text-sm md:text-[15px]">
      &ldquo;Hi, this platform will help you to find the best Accomodation&rdquo;
    </p>
  )

  const quoteClassName =
    'absolute inset-y-0 right-[40%] z-20 flex w-[10.5rem] items-end justify-end pb-10 pr-4 sm:right-[38%] sm:w-48 sm:pb-11 sm:pr-5 md:right-[36%] md:w-52 md:pb-12 md:pr-6 lg:right-[34%]'

  const imageClassName =
    'relative z-10 max-h-[70%] w-auto max-w-[58%] object-contain object-bottom drop-shadow-[0_16px_48px_rgba(56,189,248,0.22)] sm:max-h-[72%] sm:max-w-[52%] md:max-w-[46%] lg:max-w-[42%]'

  return (
    <div
      className={`relative flex ${heroInnerHeight} items-end justify-end overflow-visible pr-10 sm:pr-16 md:pr-24 lg:pr-32`}
    >
      <img
        src="/images/logo.png"
        alt="Logo"
        className="absolute left-1/2 top-4 z-20 h-8 w-auto -translate-x-1/2 object-contain sm:top-5 sm:h-9 md:h-10"
        decoding="async"
      />

      {parallax ? (
        <motion.div className={quoteClassName} style={{ y: parallax.textY }}>
          {quote}
        </motion.div>
      ) : (
        <div className={quoteClassName}>{quote}</div>
      )}

      <div
        className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-br from-indigo-950/70 via-sky-950/40 to-zinc-950/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_90%_75%_at_12%_0%,rgba(186,230,253,0.32),transparent_52%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_55%_45%_at_55%_15%,rgba(125,211,252,0.18),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_80%_65%_at_92%_80%,rgba(34,211,238,0.24),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-sky-400/[0.08] via-cyan-500/[0.04] to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 overflow-hidden bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent sm:h-24 md:h-28"
        aria-hidden
      />

      {parallax ? (
        <motion.img
          src="/images/hero-image.png"
          alt=""
          className={imageClassName}
          style={{ y: parallax.imageY }}
          decoding="async"
        />
      ) : (
        <img
          src="/images/hero-image.png"
          alt=""
          className={`${imageClassName} translate-y-2 sm:translate-y-3`}
          decoding="async"
        />
      )}
    </div>
  )
}
