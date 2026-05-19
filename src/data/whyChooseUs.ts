export type WhyChooseUsAccent = 'sky' | 'emerald' | 'violet' | 'amber'

export type WhyChooseUsItem = {
  id: string
  title: string
  description: string
  tag: string
  accent: WhyChooseUsAccent
  illustration: string
  featured?: boolean
}

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: 'verified',
    title: 'Verified listings only',
    description:
      'Every property is checked for safety, contracts, and student-friendly terms before it goes live.',
    tag: 'Trust & safety',
    accent: 'emerald',
    illustration: '/svgIcons/verified-listing.svg',
    featured: true,
  },
  {
    id: 'campus',
    title: 'Near campus, always',
    description:
      'See exact distances and whether a place suits walking, biking, or public transit.',
    tag: 'Location',
    accent: 'sky',
    illustration: '/svgIcons/near-campus.svg',
  },
  {
    id: 'ai',
    title: 'AI student summaries',
    description:
      'Tap for quick recommendations on commute, lifestyle fit, and who each home is best for.',
    tag: 'Smart picks',
    accent: 'violet',
    illustration: '/svgIcons/ai-summary.svg',
  },
  {
    id: 'shortlist',
    title: 'Shortlist in minutes',
    description:
      'Swipe through university, intake, distance, and room type — your picks stay in one dock.',
    tag: 'Fast workflow',
    accent: 'sky',
    illustration: '/svgIcons/shortlist.svg',
  },
  {
    id: 'roommate',
    title: 'Invite a roommate',
    description:
      'Share a listing in one tap and find someone to split rent before you book.',
    tag: 'Share & save',
    accent: 'amber',
    illustration: '/svgIcons/invite.svg',
  },
  {
    id: 'cities',
    title: 'Top student cities',
    description:
      'Browse bedspaces across the UK, Australia, Canada, Singapore, and more.',
    tag: 'Global reach',
    accent: 'emerald',
    illustration: '/svgIcons/top-student-cities.svg',
  },
]
