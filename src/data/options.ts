import type { CardItem, CountryId, WorkflowStep } from '../types'

export const allUniversities: CardItem[] = [
  {
    id: 'uni-manchester',
    title: 'University of Manchester',
    description: 'Large campus, strong international student community.',
    gradient: 'from-red-600 via-rose-600 to-pink-600',
    countryId: 'uk',
  },
  {
    id: 'uni-kcl',
    title: "King's College London",
    description: 'Central London, multiple residence halls.',
    gradient: 'from-red-700 via-red-800 to-rose-900',
    countryId: 'uk',
  },
  {
    id: 'uni-edinburgh',
    title: 'University of Edinburgh',
    description: 'Historic city, vibrant student districts.',
    gradient: 'from-indigo-600 via-blue-700 to-slate-800',
    countryId: 'uk',
  },
  {
    id: 'uni-melbourne',
    title: 'University of Melbourne',
    description: 'City campus, ranked top for global students.',
    gradient: 'from-blue-600 via-indigo-600 to-violet-700',
    countryId: 'au',
  },
  {
    id: 'uni-sydney',
    title: 'University of Sydney',
    description: 'Harbour city living, large abroad cohort.',
    gradient: 'from-sky-600 via-blue-600 to-indigo-700',
    countryId: 'au',
  },
  {
    id: 'uni-toronto',
    title: 'University of Toronto',
    description: 'Downtown location, diverse student housing.',
    gradient: 'from-sky-600 via-blue-600 to-indigo-700',
    countryId: 'ca',
  },
  {
    id: 'uni-ubc',
    title: 'University of British Columbia',
    description: 'Scenic campus, on-campus and off-campus halls.',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
    countryId: 'ca',
  },
  {
    id: 'uni-nus',
    title: 'National University of Singapore',
    description: 'On-campus halls and nearby private options.',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
    countryId: 'sg',
  },
  {
    id: 'uni-nyu',
    title: 'New York University',
    description: 'Urban campus housing across Manhattan.',
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-700',
    countryId: 'us',
  },
  {
    id: 'uni-ucla',
    title: 'UCLA',
    description: 'Westwood residences and LA flatshares.',
    gradient: 'from-blue-500 via-indigo-600 to-blue-800',
    countryId: 'us',
  },
]

export const workflowSteps: WorkflowStep[] = [
  {
    id: 'university',
    label: 'University',
    cards: allUniversities,
  },
  {
    id: 'intake',
    label: 'Intake',
    cards: [
      {
        id: 'intake-fall',
        title: 'September / Fall',
        description: 'Main academic year start — widest housing availability.',
        gradient: 'from-amber-500 via-orange-500 to-red-500',
      },
      {
        id: 'intake-spring',
        title: 'January / Spring',
        description: 'Mid-year intake — apply early for remaining rooms.',
        gradient: 'from-cyan-500 via-sky-500 to-blue-600',
      },
      {
        id: 'intake-summer',
        title: 'Summer Intake',
        description: 'Short programmes — often sublets and hall vacancies.',
        gradient: 'from-yellow-400 via-amber-400 to-orange-500',
      },
      {
        id: 'intake-rolling',
        title: 'Rolling Admission',
        description: 'Flexible start date — check move-in windows per listing.',
        gradient: 'from-violet-500 via-purple-500 to-fuchsia-600',
      },
    ],
  },
  {
    id: 'distance',
    label: 'Distance',
    cards: [
      {
        id: 'dist-campus',
        title: 'On Campus',
        description: 'Walk to lectures — university halls and residences.',
        gradient: 'from-green-500 via-emerald-500 to-teal-600',
      },
      {
        id: 'dist-1km',
        title: 'Within 1 km',
        description: '5–10 min walk — popular for first-year students.',
        gradient: 'from-teal-500 via-cyan-500 to-sky-600',
      },
      {
        id: 'dist-3km',
        title: '1–3 km',
        description: 'Bike or bus commute — more flats and shared houses.',
        gradient: 'from-blue-500 via-indigo-500 to-violet-600',
      },
      {
        id: 'dist-5km',
        title: '3–5 km',
        description: 'Lower rent, longer commute — check transit links.',
        gradient: 'from-indigo-600 via-violet-600 to-purple-700',
      },
      {
        id: 'dist-5plus',
        title: '5+ km',
        description: 'Budget-friendly — confirm daily travel time to campus.',
        gradient: 'from-slate-600 via-zinc-700 to-stone-800',
      },
    ],
  },
  {
    id: 'roomType',
    label: 'Room Type',
    cards: [
      {
        id: 'room-ensuite',
        title: 'En-suite',
        description: 'Private bathroom, often shared kitchen on your floor.',
        gradient: 'from-blue-500 via-indigo-500 to-violet-600',
      },
      {
        id: 'room-standard',
        title: 'Standard Single',
        description: 'Private bedroom, shared bathroom — common in halls.',
        gradient: 'from-sky-500 via-blue-500 to-indigo-600',
      },
      {
        id: 'room-shared',
        title: 'Shared Room',
        description: 'Split with one roommate — lower cost abroad.',
        gradient: 'from-pink-500 via-rose-500 to-red-500',
      },
      {
        id: 'room-studio',
        title: 'Studio',
        description: 'Self-contained with kitchenette — more independence.',
        gradient: 'from-violet-500 via-purple-500 to-fuchsia-600',
      },
      {
        id: 'room-twin',
        title: 'Twin Room',
        description: 'Two beds in one room — check if listings allow pairs.',
        gradient: 'from-amber-500 via-orange-500 to-yellow-500',
      },
    ],
  },
]

export const TOTAL_STEPS = workflowSteps.length

export function universitiesForCountry(countryId: CountryId) {
  return allUniversities.filter((u) => u.countryId === countryId)
}
