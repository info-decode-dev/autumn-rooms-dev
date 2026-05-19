type NavPlaceholderProps = {
  title: string
  description: string
}

export function NavPlaceholder({ title, description }: NavPlaceholderProps) {
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col items-center px-4 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-2xl text-sky-300">
        ✦
      </div>
      <h2 className="heading-title text-xl sm:text-2xl">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">{description}</p>
    </div>
  )
}
