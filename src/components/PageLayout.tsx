import type { ReactNode } from 'react'

type PageLayoutProps = {
  children: ReactNode
}

/** Full-viewport page shell (no phone frame). */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-dvh w-full max-w-full flex-col overflow-x-clip bg-zinc-950">
      {children}
    </div>
  )
}
