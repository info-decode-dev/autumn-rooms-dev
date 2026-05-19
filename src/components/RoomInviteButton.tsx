import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'

const INVITE_LOTTIE_SRC =
  'https://lottie.host/f7ed1a4d-3fc3-4ce2-8757-3172a5402fdd/RtNHQ0KFiK.lottie'

type RoomInviteButtonProps = {
  propertyTitle: string
  propertyId: string
  className?: string
}

export function RoomInviteButton({
  propertyTitle,
  propertyId,
  className = '',
}: RoomInviteButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleInvite = useCallback(async () => {
    const url = `${window.location.origin}${window.location.pathname}#property-${propertyId}`
    const payload = {
      title: `Share room — ${propertyTitle}`,
      text: `Join me at ${propertyTitle}! Check out this student room.`,
      url,
    }

    try {
      if (navigator.share) {
        await navigator.share(payload)
      } else {
        await navigator.clipboard.writeText(`${payload.text}\n${url}`)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2200)
      }
    } catch {
      /* user cancelled or unavailable */
    }
  }, [propertyId, propertyTitle])

  return (
    <motion.button
      type="button"
      onClick={handleInvite}
      whileTap={{ scale: 0.96 }}
      aria-label={copied ? 'Invite link copied' : 'Invite someone to share this room'}
      className={`group relative flex min-h-8 shrink-0 items-center overflow-visible rounded-xl border border-white/[0.1] bg-zinc-800/70 py-1.5 pl-0 pr-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm transition-[border-color,background-color] hover:border-sky-400/30 hover:bg-zinc-800 sm:min-h-10 sm:pr-2.5 ${className}`}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden
      />

      {/* Anchored to chip bottom edge; translateY compensates Lottie canvas padding */}
      <span
        className="pointer-events-none absolute bottom-1 left-[-10px] z-10 h-[4.5rem] w-[4.5rem] origin-bottom translate-y-[22%] sm:h-[4.75rem] sm:w-[4.75rem] sm:translate-y-[24%]"
        aria-hidden
      >
        <DotLottieReact src={INVITE_LOTTIE_SRC} loop autoplay className="h-full w-full" />
      </span>

      <span className="relative z-10 ml-[2.35rem] hidden flex-col justify-center text-left leading-tight sm:ml-[2.5rem] sm:flex">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.18 }}
            >
              <span className="text-[10px] font-semibold text-emerald-300">Copied</span>
            </motion.span>
          ) : (
            <motion.span
              key="invite"
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.18 }}
            >
              <span className="text-[10px] font-semibold text-zinc-200">Invite roomate</span>
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      <span className="relative z-10 ml-[2.35rem] pl-0.5 text-[9px] font-medium leading-none text-zinc-500 sm:hidden">
        {copied ? '✓' : 'Invite roomate'}
      </span>
    </motion.button>
  )
}
