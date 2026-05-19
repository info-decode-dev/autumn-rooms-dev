import type { CardItem } from '../types'

export function filterCardsByQuery(cards: CardItem[], query: string): CardItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return cards
  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(q) ||
      card.description.toLowerCase().includes(q),
  )
}
