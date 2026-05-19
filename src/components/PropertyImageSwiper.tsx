import { animate, motion, useMotionValue } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  extendedIndexFromLogical,
  logicalIndexFromExtended,
  normalizeToMiddleSet,
} from '../utils/infiniteCarousel'

type PropertyImageSwiperProps = {
  images: string[]
  alt: string
  className?: string
}

const SWIPE_THRESHOLD = 48
const SPRING = { type: 'spring' as const, stiffness: 420, damping: 36 }

export function PropertyImageSwiper({
  images,
  alt,
  className = '',
}: PropertyImageSwiperProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [index, setIndex] = useState(0)
  const x = useMotionValue(0)
  const count = images.length

  const slides = useMemo(
    () => (count > 1 ? [...images, ...images, ...images] : images),
    [images, count],
  )

  const snapToLogical = useCallback(
    (logical: number, instant = false) => {
      if (count <= 1 || width <= 0) return
      const wrapped = ((logical % count) + count) % count
      const ext = extendedIndexFromLogical(wrapped, count)
      const targetX = -ext * width
      setIndex(wrapped)
      if (instant) {
        x.set(targetX)
        return
      }
      animate(x, targetX, SPRING)
    },
    [count, width, x],
  )

  const goTo = useCallback(
    (next: number) => {
      snapToLogical(next)
    },
    [snapToLogical],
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
    if (width <= 0 || count <= 1) return
    snapToLogical(index, true)
    // Re-align track when width is measured; index changes are handled by goTo / drag.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, count])

  const onDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    if (count <= 1 || width <= 0) return
    const dragX = x.get()
    const { x: ox } = info.offset
    const vx = info.velocity.x

    let extIndex = Math.round(-dragX / width)
    if (ox < -SWIPE_THRESHOLD || vx < -300) extIndex += 1
    else if (ox > SWIPE_THRESHOLD || vx > 300) extIndex -= 1

    extIndex = normalizeToMiddleSet(extIndex, count)
    const logical = logicalIndexFromExtended(extIndex, count)
    const targetX = -extIndex * width

    if (Math.abs(dragX - targetX) > 1) x.set(targetX)
    setIndex(logical)
    animate(x, targetX, SPRING)
  }

  const dragConstraints = useMemo(() => {
    if (width <= 0 || count <= 1) return { left: 0, right: 0 }
    return {
      left: -(slides.length - 1) * width,
      right: -count * width,
    }
  }, [width, count, slides.length])

  if (count === 0) return null

  return (
    <div
      ref={containerRef}
      className={`group relative aspect-[16/10] w-full overflow-hidden bg-zinc-800 ${className}`}
    >
      {count > 1 ? (
        <motion.div
          className="flex h-full cursor-grab active:cursor-grabbing"
          style={{ x, width: width * slides.length }}
          drag="x"
          dragConstraints={dragConstraints}
          dragElastic={0.1}
          dragMomentum={false}
          onDragEnd={onDragEnd}
        >
          {slides.map((src, i) => (
            <img
              key={`${src}-${i}`}
              src={src}
              alt={alt}
              className="h-full shrink-0 object-cover"
              style={{ width }}
              draggable={false}
              loading={i < count + 1 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
        </motion.div>
      ) : (
        <img
          src={images[0]}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
        />
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-zinc-950/30"
        aria-hidden
      />

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="absolute left-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-zinc-950/50 text-white/90 opacity-0 backdrop-blur-md transition-opacity hover:bg-zinc-950/70 group-hover:opacity-100 sm:flex"
            aria-label="Previous image"
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="absolute right-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-zinc-950/50 text-white/90 opacity-0 backdrop-blur-md transition-opacity hover:bg-zinc-950/70 group-hover:opacity-100 sm:flex"
            aria-label="Next image"
          >
            <ChevronIcon direction="right" />
          </button>

          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Image ${i + 1} of ${count}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      {direction === 'left' ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      )}
    </svg>
  )
}
