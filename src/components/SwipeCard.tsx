import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'framer-motion'
import { useEffect, useRef } from 'react'
import { CARD_MAX } from '../constants/layout'
import type { CardItem } from '../types'

const SWIPE_OFFSET = 80
const SWIPE_VELOCITY = 450
const PEEK_OFFSET = 22
const EXIT_X = 420

const springTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 28,
}

const exitSpring = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 32,
}

type SwipeCardProps = {
  item: CardItem
  stackIndex: number
  layoutId?: string
  dragEnabled?: boolean
  onSelect: () => void
  onDismiss: (direction: 'left' | 'right') => void
  onDragEndComplete?: () => void
}

export function SwipeCard({
  item,
  stackIndex,
  layoutId,
  dragEnabled = true,
  onSelect,
  onDismiss,
  onDragEndComplete,
}: SwipeCardProps) {
  const isTop = stackIndex === 0
  const restX = stackIndex * PEEK_OFFSET
  const x = useMotionValue(restX)
  const dismissingRef = useRef(false)

  const rotate = useTransform(x, (latest) => {
    const delta = latest - restX
    return Math.max(-14, Math.min(14, delta * 0.065))
  })

  const opacity = useTransform(x, (latest) => {
    if (!isTop) return 1
    const delta = Math.abs(latest - restX)
    return 1 - Math.min(0.45, delta / 200)
  })

  const depthScale = 1 - stackIndex * 0.04
  const depthY = stackIndex * 16

  useEffect(() => {
    dismissingRef.current = false
    x.set(isTop ? restX + 48 : restX)
    const controls = animate(x, restX, springTransition)
    return () => controls.stop()
  }, [item.id, isTop, restX, x])

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (!isTop || !dragEnabled || dismissingRef.current) return

    const dragDelta = info.offset.x
    const dismissLeft =
      dragDelta < -SWIPE_OFFSET || info.velocity.x < -SWIPE_VELOCITY
    const dismissRight =
      dragDelta > SWIPE_OFFSET || info.velocity.x > SWIPE_VELOCITY

    if (dismissLeft || dismissRight) {
      dismissingRef.current = true
      const direction = dismissRight ? 'right' : 'left'
      const targetX = direction === 'right' ? EXIT_X : -EXIT_X
      animate(x, targetX, exitSpring).then(() => {
        onDismiss(direction)
      })
      return
    }

    animate(x, restX, springTransition).then(() => {
      onDragEndComplete?.()
    })
  }

  return (
    <motion.div
      className={`absolute inset-0 flex items-center justify-center ${
        isTop && dragEnabled
          ? 'cursor-grab touch-pan-y active:cursor-grabbing'
          : 'pointer-events-none'
      }`}
      layoutId={isTop ? layoutId : undefined}
      style={{ x, rotate, opacity, zIndex: 20 - stackIndex }}
      drag={isTop && dragEnabled ? 'x' : false}
      dragConstraints={{ left: restX - 240, right: restX + 240 }}
      dragElastic={0.12}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      initial={false}
      animate={{ scale: depthScale, y: depthY }}
      transition={springTransition}
      whileDrag={
        isTop && dragEnabled ? { scale: depthScale + 0.02, zIndex: 50 } : undefined
      }
    >
      <div
        className={`relative flex aspect-square w-full ${CARD_MAX} flex-col overflow-hidden rounded-3xl shadow-2xl ${
          isTop ? 'pointer-events-auto' : ''
        }`}
      >
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
          layoutId={isTop && layoutId ? `${layoutId}-bg` : undefined}
          transition={springTransition}
        />
        <motion.div className="relative z-10 mt-auto flex flex-col bg-gradient-to-t from-black/85 via-black/55 to-transparent p-5 pb-6">
          <h2 className="heading-title text-xl">{item.title}</h2>
          <p className="mt-1 line-clamp-2 text-sm text-white/80">{item.description}</p>
          {isTop && (
            <motion.button
              type="button"
              className="mt-4 min-h-11 w-full rounded-xl bg-white/95 px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white active:scale-[0.98]"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation()
                onSelect()
              }}
              whileTap={{ scale: 0.97 }}
            >
              Select
            </motion.button>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
