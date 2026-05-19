import type { CountryId } from '../types'

export type TestimonialAccent = 'sky' | 'emerald' | 'violet' | 'amber'

export type Testimonial = {
  id: string
  quote: string
  name: string
  university: string
  city: string
  countryId: CountryId
  iso2: string
  rating: number
  accent: TestimonialAccent
  poster: string
  videoUrl: string
  duration: string
  featured?: boolean
}

const poster = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=80`

export const testimonials: Testimonial[] = [
  {
    id: 'priya',
    quote:
      'Found a studio ten minutes from UCL in under two days. The shortlist flow made it obvious which places were actually walkable to campus.',
    name: 'Priya Sharma',
    university: 'University College London',
    city: 'London',
    countryId: 'uk',
    iso2: 'gb',
    rating: 5,
    accent: 'sky',
    poster: poster('photo-1523050854058-8df90110c9f1'),
    videoUrl:
      'https://videos.pexels.com/video-files/3253481/3253481-sd_640_360_25fps.mp4',
    duration: '0:48',
    featured: true,
  },
  {
    id: 'james',
    quote:
      'Booked with a roommate I met through the invite link. Splitting rent was way easier than hunting on random Facebook groups.',
    name: 'James Chen',
    university: 'University of Melbourne',
    city: 'Melbourne',
    countryId: 'au',
    iso2: 'au',
    rating: 5,
    accent: 'emerald',
    poster: poster('photo-1523240795612-9a054b0db644'),
    videoUrl:
      'https://videos.pexels.com/video-files/3195394/3195394-sd_640_360_25fps.mp4',
    duration: '0:36',
  },
  {
    id: 'sophie',
    quote:
      'Every listing felt legit — contracts, photos, and distance to campus were all clear before I paid anything.',
    name: 'Sophie Martin',
    university: 'McGill University',
    city: 'Montreal',
    countryId: 'ca',
    iso2: 'ca',
    rating: 5,
    accent: 'violet',
    poster: poster('photo-1519452575417-564c1401ecc0'),
    videoUrl:
      'https://videos.pexels.com/video-files/4769638/4769638-sd_360_640_30fps.mp4',
    duration: '0:42',
  },
  {
    id: 'arjun',
    quote:
      'The AI summary saved me hours. I knew which flats suited my budget and commute before booking a viewing.',
    name: 'Arjun Patel',
    university: 'NUS',
    city: 'Singapore',
    countryId: 'sg',
    iso2: 'sg',
    rating: 5,
    accent: 'amber',
    poster: poster('photo-1434030214721-735b9281f43f'),
    videoUrl:
      'https://videos.pexels.com/video-files/7578552/7578552-sd_360_640_30fps.mp4',
    duration: '0:31',
  },
  {
    id: 'emma',
    quote:
      'Moved from the US to Manchester for my masters. Verified listings near campus meant I could book before I landed.',
    name: 'Emma Rodriguez',
    university: 'University of Manchester',
    city: 'Manchester',
    countryId: 'uk',
    iso2: 'gb',
    rating: 5,
    accent: 'emerald',
    poster: poster('photo-1522202176988-66273c2fd55f'),
    videoUrl:
      'https://videos.pexels.com/video-files/6279862/6279862-sd_360_640_30fps.mp4',
    duration: '0:39',
  },
]

export const testimonialStats = {
  averageRating: 4.9,
  totalReviews: 2400,
}
