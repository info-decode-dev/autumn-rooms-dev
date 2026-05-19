import { FadeDivider } from './FadeDivider'
import { SectionHeading } from './SectionHeading'
import { StatsCounts } from './StatsCounts'

export function AboutUsSection() {
  return (
    <section id="about-us" className="mt-16 w-full scroll-mt-6 pb-4">
      <FadeDivider className="mb-10" />
      <SectionHeading
        subheader="About us"
        header="Helping students find a home abroad"
      />
      <p className="mt-4 text-left text-sm leading-relaxed text-zinc-400 sm:text-base">
        We connect international students with verified accommodation near campus —
        from shared flats to private studios. Our shortlist flow matches you with
        housing that fits your university, intake, distance, and room type.
      </p>
      <p className="mt-3 text-left text-sm leading-relaxed text-zinc-400 sm:text-base">
        Every listing is checked for safety, location, and student-friendly terms so
        you can focus on your studies, not your search.
      </p>
      <div className="relative mt-8 w-full max-w-md overflow-hidden rounded-2xl">
        <img
          src="/images/guiding.png"
          alt="Guidance for students finding accommodation abroad"
          className="relative z-10 w-full rounded-2xl object-cover shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          decoding="async"
          loading="lazy"
        />
        <span
          className="pointer-events-none absolute inset-0 z-[15] rounded-2xl bg-gradient-to-t from-sky-500/25 via-sky-400/5 to-transparent"
          aria-hidden
        />
      </div>
      <StatsCounts />
    </section>
  )
}
