type FadeDividerProps = {
  className?: string
}

/** Horizontal line transparent at left and right edges, visible in the center. */
export function FadeDivider({ className = '' }: FadeDividerProps) {
  return (
    <div
      className={`h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent ${className}`}
      aria-hidden
    />
  )
}
