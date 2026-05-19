type CardItemIconProps = {
  itemId: string
  className?: string
}

type IconDef = {
  viewBox?: string
  paths: React.ReactNode
}

const defaultClass = 'h-6 w-6 text-white'

function IconSvg({
  def,
  className,
}: {
  def: IconDef
  className: string
}) {
  return (
    <svg
      className={className}
      viewBox={def.viewBox ?? '0 0 24 24'}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {def.paths}
    </svg>
  )
}

const icons: Record<string, IconDef> = {
  // University
  'uni-manchester': {
    paths: (
      <>
        <path d="M4 19V5l8-3 8 3v14" />
        <path d="M9 22V12h6v10" />
        <path d="M9 9h6" />
      </>
    ),
  },
  'uni-kcl': {
    paths: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  'uni-edinburgh': {
    paths: (
      <>
        <path d="M12 3l7 4v14H5V7l7-4z" />
        <path d="M9 21v-5h6v5" />
      </>
    ),
  },
  'uni-melbourne': {
    paths: (
      <>
        <path d="M12 14v7" />
        <path d="M8 21h8" />
        <path d="M12 3a5 5 0 015 5c0 3-5 6-5 6s-5-3-5-6a5 5 0 015-5z" />
      </>
    ),
  },
  'uni-sydney': {
    paths: (
      <>
        <path d="M2 20h20" />
        <path d="M6 20V10l6-4 6 4v10" />
        <path d="M10 20v-4h4v4" />
      </>
    ),
  },
  'uni-toronto': {
    paths: (
      <>
        <path d="M3 21h18" />
        <path d="M12 3l9 5v13H3V8l9-5z" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  'uni-ubc': {
    paths: (
      <>
        <path d="M8 21h8" />
        <path d="M12 3v8" />
        <path d="M6 11l6-4 6 4" />
        <path d="M4 21V11l8-5 8 5v10" />
      </>
    ),
  },
  'uni-nus': {
    paths: (
      <>
        <path d="M12 3l8 4.5V21H4V7.5L12 3z" />
        <path d="M9 21v-5h6v5" />
      </>
    ),
  },
  'uni-nyu': {
    paths: (
      <>
        <path d="M3 21h18" />
        <path d="M6 21V9l6-3 6 3v12" />
        <path d="M10 21v-4h4v4" />
        <path d="M12 6v3" />
      </>
    ),
  },
  'uni-ucla': {
    paths: (
      <>
        <path d="M22 10v12H2V10" />
        <path d="M6 10V6a6 6 0 0112 0v4" />
        <path d="M12 14v4" />
      </>
    ),
  },
  // Intake
  'intake-fall': {
    paths: (
      <>
        <path d="M12 3v4" />
        <path d="M8 7h8" />
        <path d="M12 11c-3 2-5 4-5 7a5 5 0 0010 0c0-3-2-5-5-7z" />
      </>
    ),
  },
  'intake-spring': {
    paths: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </>
    ),
  },
  'intake-summer': {
    paths: (
      <>
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </>
    ),
  },
  'intake-rolling': {
    paths: (
      <>
        <path d="M3 12a9 9 0 109-9" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  // Distance
  'dist-campus': {
    paths: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  'dist-1km': {
    paths: (
      <>
        <path d="M12 13l-3 5h6l-3-5z" />
        <circle cx="12" cy="9" r="2.5" />
        <path d="M12 21a7 7 0 100-14 7 7 0 000 14z" />
      </>
    ),
  },
  'dist-3km': {
    paths: (
      <>
        <circle cx="5.5" cy="17.5" r="3.5" />
        <circle cx="18.5" cy="17.5" r="3.5" />
        <path d="M9 17h6M5.5 14V8h4l3-3h4v9" />
      </>
    ),
  },
  'dist-5km': {
    paths: (
      <>
        <path d="M8 6v3M16 6v3" />
        <path d="M4 11h16v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8z" />
        <circle cx="7.5" cy="15.5" r="1" />
        <circle cx="16.5" cy="15.5" r="1" />
      </>
    ),
  },
  'dist-5plus': {
    paths: (
      <>
        <path d="M2 17h2M6 17h2M10 17h2M14 17h2M18 17h2" />
        <path d="M3 17V9a2 2 0 012-2h3l2-2h4l2 2h3a2 2 0 012 2v8" />
        <path d="M8 11h8" />
      </>
    ),
  },
  // Room type
  'room-ensuite': {
    paths: (
      <>
        <path d="M4 12h16" />
        <path d="M6 12V8a2 2 0 012-2h1v6M15 6h1a2 2 0 012 2v4" />
        <path d="M8 20v-4h8v4" />
      </>
    ),
  },
  'room-standard': {
    paths: (
      <>
        <path d="M3 7v11M21 7v11" />
        <path d="M3 12h18" />
        <path d="M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2" />
      </>
    ),
  },
  'room-shared': {
    paths: (
      <>
        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="3" />
        <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </>
    ),
  },
  'room-studio': {
    paths: (
      <>
        <path d="M3 10.5V19a2 2 0 002 2h14a2 2 0 002-2v-8.5" />
        <path d="M7 10V7a2 2 0 012-2h6a2 2 0 012 2v3" />
        <path d="M9 15h6" />
      </>
    ),
  },
  'room-twin': {
    paths: (
      <>
        <path d="M2 8v12M22 8v12" />
        <path d="M2 14h20" />
        <path d="M6 8V6h3v2M15 8V6h3v2" />
      </>
    ),
  },
}

const fallback: IconDef = {
  paths: <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" />,
}

export function CardItemIcon({ itemId, className = defaultClass }: CardItemIconProps) {
  const def = icons[itemId] ?? fallback
  return <IconSvg def={def} className={className} />
}
