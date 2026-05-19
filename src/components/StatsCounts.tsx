import type { ReactNode } from 'react'

const stats = [
  {
    label: 'Countries',
    value: 6,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3c-2.2 2.4-3.5 5.2-3.5 9s1.3 6.6 3.5 9c2.2-2.4 3.5-5.2 3.5-9s-1.3-6.6-3.5-9z" />
      </svg>
    ),
  },
  {
    label: 'Bedspaces',
    value: 5087,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12v8h4v-5h10v5h4v-8M3 12l9-6 9 6M7 17v-5" />
      </svg>
    ),
  },
  {
    label: 'Platform Used',
    value: 35689,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" />
      </svg>
    ),
  },
  {
    label: 'Happy Tenants',
    value: 10741,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 9a2 2 0 11-4 0 2 2 0 014 0zM6 20v-1a6 6 0 0112 0v1M18 9a2 2 0 11-4 0 2 2 0 014 0zM2 20v-1a4 4 0 014-3.87M22 20v-1a4 4 0 00-4-3.87" />
      </svg>
    ),
  },
] as const

type StatsCountsProps = {
  className?: string
}

function StatTile({
  label,
  value,
  icon,
}: {
  label: string
  value: number
  icon: ReactNode
}) {
  return (
    <div className="flex min-w-[calc(50%-0.375rem)] flex-1 items-center gap-3 rounded-xl border border-white/[0.08] bg-zinc-900/80 p-3.5 backdrop-blur-sm sm:min-w-0 sm:p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
        {icon}
      </div>
      <div className="min-w-0 text-left">
        <p className="text-lg font-semibold tabular-nums leading-tight tracking-tight text-white sm:text-xl">
          {value.toLocaleString('en-US')}
        </p>
        <p className="mt-0.5 text-[11px] font-medium leading-snug text-zinc-500 sm:text-xs">
          {label}
        </p>
      </div>
    </div>
  )
}

export function StatsCounts({ className = '' }: StatsCountsProps) {
  return (
    <div className={`mt-10 flex flex-wrap gap-3 ${className}`}>
      {stats.map((stat) => (
        <StatTile key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} />
      ))}
    </div>
  )
}
