import type { ReactNode } from 'react'

type AmenityIconProps = {
  amenity: string
  className?: string
}

const iconClass = 'h-3.5 w-3.5 shrink-0 text-sky-400/90'

export function AmenityIcon({ amenity, className = iconClass }: AmenityIconProps) {
  const key = amenity.toLowerCase().replace(/\s+/g, ' ').trim()

  if (key.includes('wi') && key.includes('fi')) return <WifiIcon className={className} />
  if (key.includes('ensuite') || key.includes('bath')) return <BathIcon className={className} />
  if (key.includes('gym') || key.includes('fitness')) return <GymIcon className={className} />
  if (key.includes('study')) return <StudyIcon className={className} />
  if (key.includes('kitchen')) return <KitchenIcon className={className} />
  if (key.includes('laundry')) return <LaundryIcon className={className} />
  if (key.includes('bike')) return <BikeIcon className={className} />
  if (key.includes('security')) return <ShieldIcon className={className} />
  if (key.includes('cinema') || key.includes('tv')) return <CinemaIcon className={className} />
  if (key.includes('parking') || key.includes('car')) return <ParkingIcon className={className} />
  if (key.includes('garden') || key.includes('outdoor')) return <GardenIcon className={className} />
  if (key.includes('pool') || key.includes('swim')) return <PoolIcon className={className} />
  if (key.includes('rooftop') || key.includes('terrace') || key.includes('balcony'))
    return <TerraceIcon className={className} />
  if (key.includes('lounge')) return <LoungeIcon className={className} />
  if (key.includes('pet')) return <PetIcon className={className} />
  if (key.includes('ac') || key.includes('air con') || key.includes('cooling'))
    return <AcIcon className={className} />
  if (key.includes('concierge') || key.includes('reception')) return <ConciergeIcon className={className} />
  if (key.includes('co-work') || key.includes('cowork') || key.includes('desk'))
    return <DeskIcon className={className} />

  return <DefaultAmenityIcon className={className} />
}

function IconBase({
  className,
  children,
}: {
  className: string
  children: ReactNode
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  )
}

function WifiIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M5 12.55a11 11 0 0114 0M8.5 16.05a6.5 6.5 0 017 0M12 20h.01" />
    </IconBase>
  )
}

function BathIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M4 12h16a1 1 0 011 1v3a4 4 0 01-4 4H7a4 4 0 01-4-4v-3a1 1 0 011-1zM6 12V5a2 2 0 012-2h3" />
    </IconBase>
  )
}

function GymIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M6.5 6.5h2v11h-2zM15.5 6.5h2v11h-2zM4 10h3v4H4zM17 10h3v4h-3zM9.5 12h5" />
    </IconBase>
  )
}

function StudyIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </IconBase>
  )
}

function KitchenIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M3 10h18M5 10V7a2 2 0 014 0v3M11 10V7a2 2 0 014 0v3M3 14v3h18v-3" />
    </IconBase>
  )
}

function LaundryIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="13" r="7" />
      <path d="M12 13a3.5 3.5 0 013.5-3.5M8 6V4h8v2" />
    </IconBase>
  )
}

function BikeIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <circle cx="6" cy="17" r="3" />
      <circle cx="18" cy="17" r="3" />
      <path d="M6 17l3-7h4l2 3h3M9 10l2-3h4" />
    </IconBase>
  )
}

function ShieldIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </IconBase>
  )
}

function CinemaIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <rect x="2" y="7" width="20" height="13" rx="2" />
      <path d="M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2" />
    </IconBase>
  )
}

function ParkingIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 17V7h4a3 3 0 010 6H9" />
    </IconBase>
  )
}

function GardenIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M12 22V12M12 12C12 7 8 4 4 6c0 5 4 6 8 6M12 12c0-5 4-8 8-6-1 5-5 6-8 6" />
    </IconBase>
  )
}

function PoolIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M2 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
      <path d="M2 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
    </IconBase>
  )
}

function TerraceIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M3 21h18M5 21V9l7-5 7 5v12" />
      <path d="M9 21v-6h6v6" />
    </IconBase>
  )
}

function LoungeIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M20 9V7a2 2 0 00-2-2H6a2 2 0 00-2 2v2M4 11h16v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5z" />
      <path d="M6 18v2M18 18v2" />
    </IconBase>
  )
}

function PetIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <circle cx="11" cy="4" r="2" />
      <circle cx="18" cy="8" r="2" />
      <circle cx="4" cy="8" r="2" />
      <circle cx="6" cy="15" r="2" />
      <circle cx="16" cy="15" r="2" />
      <path d="M9 20c1.5-2 4.5-2 6 0" />
    </IconBase>
  )
}

function AcIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
    </IconBase>
  )
}

function ConciergeIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </IconBase>
  )
}

function DeskIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <rect x="2" y="7" width="20" height="3" rx="1" />
      <path d="M6 10v8M18 10v8M12 10v4" />
    </IconBase>
  )
}

function DefaultAmenityIcon({ className }: { className: string }) {
  return (
    <IconBase className={className}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </IconBase>
  )
}
