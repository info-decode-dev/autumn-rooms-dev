type SectionHeadingProps = {
  subheader: string
  header: string
  className?: string
}

export function SectionHeading({ subheader, header, className = '' }: SectionHeadingProps) {
  return (
    <div className={`text-left ${className}`}>
      <p className="heading-eyebrow">{subheader}</p>
      <h2 className="heading-section">{header}</h2>
    </div>
  )
}
