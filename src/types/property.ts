export type Property = {
  id: string
  cityId: string
  title: string
  location: string
  images: string[]
  pricePerWeek: number
  offerPricePerWeek?: number
  currency: string
  rating: number
  reviewCount: number
  amenities: string[]
  isPremium: boolean
  isVerified: boolean
  /** Student-focused recommendation shown in AI Summary. */
  aiSummary: string
}
