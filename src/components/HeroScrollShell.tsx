import { useEffect, useRef, useState } from 'react'
import { HeroSection } from './HeroSection'
import { StickyLogoHeader } from './StickyLogoHeader'

/** Fixed hero + scroll sentinel; shows top logo bar when hero has scrolled fully away. */
export function HeroScrollShell() {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [showNav, setShowNav] = useState(false)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => setShowNav(!entry.isIntersecting),
      { threshold: 0 },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="relative shrink-0">
        <HeroSection fixed />
        <div
          ref={sentinelRef}
          className="pointer-events-none absolute bottom-0 left-0 h-px w-full"
          aria-hidden
        />
      </div>
      <StickyLogoHeader visible={showNav} />
    </>
  )
}
