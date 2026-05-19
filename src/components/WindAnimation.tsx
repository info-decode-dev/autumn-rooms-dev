import { motion, useReducedMotion } from 'framer-motion'

type WindAnimationProps = {
  className?: string
}

const windPaths = [
  { d: 'M-20 28 C35 18, 75 32, 140 22 S200 26, 220 20', duration: 4.2, delay: 0 },
  { d: 'M-30 52 C40 42, 90 58, 150 48 S210 55, 230 46', duration: 5, delay: 0.6 },
  { d: 'M-15 76 C45 68, 95 82, 160 72 S215 78, 235 70', duration: 4.6, delay: 1.1 },
  { d: 'M-25 38 C30 30, 70 40, 120 34', duration: 3.8, delay: 0.3, thin: true },
  { d: 'M-20 64 C50 56, 110 70, 175 60', duration: 4.4, delay: 0.9, thin: true },
]

export function WindAnimation({ className = '' }: WindAnimationProps) {
  const reduceMotion = useReducedMotion()

  return (
    <svg
      className={`pointer-events-none absolute inset-0 z-20 h-full w-full ${className}`}
      viewBox="0 0 200 100"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="wind-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(186, 230, 253, 0)" />
          <stop offset="35%" stopColor="rgba(186, 230, 253, 0.18)" />
          <stop offset="70%" stopColor="rgba(125, 211, 252, 0.14)" />
          <stop offset="100%" stopColor="rgba(186, 230, 253, 0)" />
        </linearGradient>
      </defs>

      {windPaths.map((path, i) => (
        <motion.path
          key={i}
          d={path.d}
          stroke="url(#wind-gradient)"
          strokeWidth={path.thin ? 1 : 1.5}
          strokeLinecap="round"
          fill="none"
          initial={{ opacity: 0.08, x: -8 }}
          animate={
            reduceMotion
              ? { opacity: 0.14, x: 0 }
              : {
                  opacity: [0.05, 0.2, 0.05],
                  x: [-12, 28, -12],
                }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: path.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: path.delay,
                }
          }
        />
      ))}

      {/* Soft gust accents */}
      {!reduceMotion &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={`gust-${i}`}
            cx={40 + i * 55}
            cy={22 + i * 24}
            r={3}
            fill="rgba(186, 230, 253, 0.12)"
            animate={{
              cx: [40 + i * 55, 90 + i * 50, 40 + i * 55],
              opacity: [0, 0.16, 0],
            }}
            transition={{
              duration: 3.5 + i * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.8,
            }}
          />
        ))}
    </svg>
  )
}
