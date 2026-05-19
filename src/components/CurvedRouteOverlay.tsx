import { motion, useReducedMotion } from 'framer-motion'
import { useId, useLayoutEffect, useState } from 'react'
import type { RefObject } from 'react'

type CurvedRouteOverlayProps = {
  containerRef: RefObject<HTMLElement | null>
  startRef: RefObject<HTMLElement | null>
  endRef: RefObject<HTMLElement | null>
  active?: boolean
}

function buildRoutePath(sx: number, sy: number, ex: number, ey: number) {
  const dx = ex - sx
  const dy = ey - sy
  const sway = Math.min(Math.max(dx * 0.5, 80), 180)
  const startEase = Math.min(56, dx * 0.1)
  const endEase = Math.min(48, dx * 0.08)

  return [
    `M ${sx} ${sy}`,
    `C ${sx + startEase} ${sy + 6}, ${sx + dx * 0.12 + sway * 0.55} ${sy + dy * 0.14}, ${sx + dx * 0.26} ${sy + dy * 0.22}`,
    `C ${sx + dx * 0.38 - sway} ${sy + dy * 0.32}, ${sx + dx * 0.46 + sway * 0.75} ${sy + dy * 0.42}, ${sx + dx * 0.52} ${sy + dy * 0.48}`,
    `C ${sx + dx * 0.6 - sway * 0.55} ${sy + dy * 0.56}, ${sx + dx * 0.7 + sway * 0.45} ${sy + dy * 0.66}, ${sx + dx * 0.78} ${sy + dy * 0.74}`,
    `C ${sx + dx * 0.88 - sway * 0.25} ${sy + dy * 0.86}, ${ex - endEase} ${ey - 10}, ${ex} ${ey}`,
  ].join(' ')
}

export function CurvedRouteOverlay({
  containerRef,
  startRef,
  endRef,
  active = true,
}: CurvedRouteOverlayProps) {
  const gradientId = useId().replace(/:/g, '')
  const reduceMotion = useReducedMotion()
  const [pathD, setPathD] = useState('')
  const [size, setSize] = useState({ width: 0, height: 0 })
  useLayoutEffect(() => {
    if (!active) {
      setPathD('')
      return
    }

    const update = () => {
      const container = containerRef.current
      const startEl = startRef.current
      const endEl = endRef.current
      if (!container || !startEl || !endEl) return

      const box = container.getBoundingClientRect()
      const start = startEl.getBoundingClientRect()
      const end = endEl.getBoundingClientRect()

      const sx = start.left - box.left + start.width / 2
      const sy = start.top - box.top + start.height / 2
      const ex = end.left - box.left + end.width / 2
      const ey = end.top - box.top + end.height / 2

      if (box.width <= 0 || box.height <= 0) return
      if (ey <= sy + 24) return

      setSize({ width: box.width, height: box.height })
      setPathD(buildRoutePath(sx, sy, ex, ey))
    }

    const scheduleUpdate = () => {
      requestAnimationFrame(() => requestAnimationFrame(update))
    }

    scheduleUpdate()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const ro = new ResizeObserver(scheduleUpdate)
    const container = containerRef.current
    if (container) ro.observe(container)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      ro.disconnect()
    }
  }, [active, containerRef, startRef, endRef])

  if (!active || !pathD || size.width <= 0) return null

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      width={size.width}
      height={size.height}
      viewBox={`0 0 ${size.width} ${size.height}`}
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={0}
          x2={size.width}
          y2={size.height}
        >
          <stop offset="0%" stopColor="rgb(56, 189, 248)" stopOpacity={0.55} />
          <stop offset="50%" stopColor="rgb(34, 211, 238)" stopOpacity={0.4} />
          <stop offset="100%" stopColor="rgb(129, 140, 248)" stopOpacity={0.5} />
        </linearGradient>
      </defs>
      <motion.path
        d={pathD}
        stroke={`url(#${gradientId})`}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 12"
        fill="none"
        initial={{ opacity: 0 }}
        animate={
          reduceMotion
            ? { opacity: 0.38, strokeDashoffset: 0 }
            : { opacity: 0.38, strokeDashoffset: [0, -40] }
        }
        transition={{
          opacity: { duration: 0.85, ease: [0.33, 1, 0.32, 1] },
          strokeDashoffset: reduceMotion
            ? undefined
            : { duration: 5, ease: 'linear', repeat: Infinity },
        }}
      />
    </svg>
  )
}
