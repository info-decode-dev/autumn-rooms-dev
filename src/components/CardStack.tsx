import { AnimatePresence } from 'framer-motion'
import { useCallback } from 'react'
import type { CardItem, CountryId, WorkflowStage } from '../types'
import { CountryFlagDragger } from './CountryFlagDragger'
import { CARD_MAX } from '../constants/layout'
import { SwipeCard } from './SwipeCard'

const MAX_VISIBLE = 4
const stackWidth = `w-full ${CARD_MAX} mx-auto`

type CardStackProps = {
  stage: WorkflowStage
  cards: CardItem[]
  hasSearchQuery?: boolean
  dockLayoutIds: Set<string>
  isAnimating: boolean
  selectedCountryId?: CountryId
  onCountryChange?: (id: CountryId) => void
  onSelect: (card: CardItem) => void
  onDismiss: (card: CardItem) => void
  setIsAnimating: (v: boolean) => void
}

export function CardStack({
  stage,
  cards,
  hasSearchQuery = false,
  dockLayoutIds,
  isAnimating,
  selectedCountryId,
  onCountryChange,
  onSelect,
  onDismiss,
  setIsAnimating,
}: CardStackProps) {
  const isUniversityStep = stage === 1
  const showCountryBar =
    isUniversityStep && !!selectedCountryId && !!onCountryChange
  const handleDismiss = useCallback(
    (card: CardItem, _direction: 'left' | 'right') => {
      if (isAnimating) return
      setIsAnimating(true)
      onDismiss(card)
    },
    [isAnimating, onDismiss, setIsAnimating],
  )

  const countryBar = showCountryBar && (
    <div className={`mt-5 ${stackWidth} shrink-0`}>
      <CountryFlagDragger
        selectedId={selectedCountryId}
        onChange={onCountryChange}
      />
    </div>
  )

  if (cards.length === 0) {
    return (
      <div className={`flex min-w-0 max-w-full ${stackWidth} flex-col items-center`}>
        <div className="flex aspect-square w-full items-center justify-center rounded-3xl border border-dashed border-zinc-700 bg-zinc-900/50 px-6 text-center text-zinc-400">
          <p className="text-sm">
            {hasSearchQuery
              ? 'No matches for your search. Try different keywords.'
              : isUniversityStep
                ? 'No universities for this country. Try another below.'
                : 'No more cards in this stack.'}
          </p>
        </div>
        {countryBar}
      </div>
    )
  }

  const visible = cards.slice(0, MAX_VISIBLE)

  return (
    <div className={`flex min-w-0 max-w-full ${stackWidth} flex-col items-center`}>
      <div className="relative aspect-square w-full overflow-visible">
        <AnimatePresence initial={false}>
          {[...visible].reverse().map((card) => {
            const stackIndex = visible.findIndex((c) => c.id === card.id)
            const layoutIdKey =
              stage !== 'complete' ? `card-${stage}-${card.id}` : undefined
            const layoutId =
              layoutIdKey && !dockLayoutIds.has(layoutIdKey) ? layoutIdKey : undefined

            return (
              <SwipeCard
                key={card.id}
                item={card}
                stackIndex={stackIndex}
                layoutId={layoutId}
                dragEnabled={!isAnimating}
                onSelect={() => {
                  if (!isAnimating) {
                    setIsAnimating(true)
                    onSelect(card)
                  }
                }}
                onDismiss={(direction) => handleDismiss(card, direction)}
                onDragEndComplete={() => setIsAnimating(false)}
              />
            )
          })}
        </AnimatePresence>
      </div>
      {countryBar}
    </div>
  )
}
