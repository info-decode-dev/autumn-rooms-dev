import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  TOTAL_STEPS,
  universitiesForCountry,
  workflowSteps,
} from '../data/options'
import type { CardItem, CountryId, DockSelection, WorkflowStage } from '../types'
import { filterCardsByQuery } from '../utils/filterCards'

const layoutIdFor = (item: CardItem, stepIndex: number) => `card-${stepIndex}-${item.id}`

type EditStage = 1 | 2 | 3 | 4

function buildCardsForStep(
  step: EditStage,
  countryId: CountryId,
  dismissedUniversityIds: Set<string>,
  includeCard?: CardItem,
): CardItem[] {
  const pool =
    step === 1
      ? universitiesForCountry(countryId)
      : [...workflowSteps[step - 1].cards]

  let cards =
    step === 1
      ? pool.filter((c) => !dismissedUniversityIds.has(c.id) || c.id === includeCard?.id)
      : pool

  if (includeCard) {
    cards = [includeCard, ...cards.filter((c) => c.id !== includeCard.id)]
  }

  return cards
}

export function useCardWorkflow() {
  const [stage, setStage] = useState<WorkflowStage>(1)
  const [selectedCountryId, setSelectedCountryId] = useState<CountryId>('uk')
  const [dismissedUniversityIds, setDismissedUniversityIds] = useState<Set<string>>(
    () => new Set(),
  )
  const [activeCards, setActiveCards] = useState<CardItem[]>(() =>
    universitiesForCountry('uk'),
  )
  const [dockSelections, setDockSelections] = useState<DockSelection[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingStep, setEditingStep] = useState<EditStage | null>(null)
  const [stashedSelection, setStashedSelection] = useState<DockSelection | null>(null)
  const [returnStageAfterEdit, setReturnStageAfterEdit] = useState<WorkflowStage | null>(
    null,
  )

  const currentStep = stage === 'complete' ? null : workflowSteps[stage - 1]

  useEffect(() => {
    if (editingStep === null) {
      setSearchQuery('')
    }
  }, [stage, editingStep])

  const filteredCards = useMemo(
    () => filterCardsByQuery(activeCards, searchQuery),
    [activeCards, searchQuery],
  )

  const searchPlaceholder = useMemo(() => {
    if (!currentStep) return 'Search…'
    const labels: Record<string, string> = {
      university: 'Search universities…',
      intake: 'Search intakes…',
      distance: 'Search distance…',
      roomType: 'Search room types…',
    }
    return labels[currentStep.id] ?? 'Search options…'
  }, [currentStep])

  const stageLabel = useMemo(() => {
    if (stage === 'complete') return 'All choices saved!'
    if (editingStep !== null && stashedSelection) {
      return `Re-choose ${workflowSteps[editingStep - 1].label}`
    }
    return `Choose ${currentStep?.label ?? ''}`
  }, [stage, currentStep, editingStep, stashedSelection])

  const upsertDockSelection = useCallback((entry: DockSelection) => {
    setDockSelections((prev) => {
      const next = prev.filter((d) => d.stage !== entry.stage)
      next.push(entry)
      return next.sort((a, b) => a.stage - b.stage)
    })
  }, [])

  const clearEditState = useCallback(() => {
    setEditingStep(null)
    setStashedSelection(null)
    setReturnStageAfterEdit(null)
  }, [])

  const finishEditAndReturn = useCallback(
    (entry: DockSelection) => {
      upsertDockSelection(entry)
      const returnTo = returnStageAfterEdit
      clearEditState()

      if (returnTo === 'complete') {
        setStage('complete')
        return
      }
      if (returnTo && returnTo > entry.stage) {
        setStage(returnTo)
        setActiveCards(buildCardsForStep(returnTo, selectedCountryId, dismissedUniversityIds))
        return
      }
      if (entry.stage < TOTAL_STEPS) {
        const next = (entry.stage + 1) as EditStage
        setStage(next)
        setActiveCards(buildCardsForStep(next, selectedCountryId, dismissedUniversityIds))
      } else {
        setStage('complete')
      }
    },
    [
      returnStageAfterEdit,
      clearEditState,
      upsertDockSelection,
      selectedCountryId,
      dismissedUniversityIds,
    ],
  )

  const reopenStepFromDock = useCallback(
    (selection: DockSelection) => {
      if (isAnimating) return

      if (editingStep === selection.stage && stashedSelection) {
        const returnTo = returnStageAfterEdit ?? 'complete'
        upsertDockSelection(stashedSelection)
        clearEditState()
        if (returnTo === 'complete') {
          setStage('complete')
        } else {
          setStage(returnTo)
          setActiveCards(
            buildCardsForStep(returnTo, selectedCountryId, dismissedUniversityIds),
          )
        }
        return
      }

      if (stashedSelection && editingStep !== null) {
        upsertDockSelection(stashedSelection)
      }

      setEditingStep(selection.stage)
      setStashedSelection(selection)
      setReturnStageAfterEdit(stage)
      setDockSelections((prev) => prev.filter((d) => d.stage !== selection.stage))
      setStage(selection.stage)
      setSearchQuery('')

      if (selection.stage === 1 && selection.item.countryId) {
        setSelectedCountryId(selection.item.countryId)
      }

      setActiveCards(
        buildCardsForStep(
          selection.stage,
          selection.item.countryId ?? selectedCountryId,
          dismissedUniversityIds,
          selection.item,
        ),
      )
    },
    [
      isAnimating,
      editingStep,
      stashedSelection,
      returnStageAfterEdit,
      stage,
      upsertDockSelection,
      clearEditState,
      selectedCountryId,
      dismissedUniversityIds,
    ],
  )

  const setCountryFilter = useCallback(
    (countryId: CountryId) => {
      setSelectedCountryId(countryId)
      if (stage !== 1) return
      const include =
        editingStep === 1 && stashedSelection?.item.countryId === countryId
          ? stashedSelection.item
          : undefined
      setActiveCards(
        buildCardsForStep(1, countryId, dismissedUniversityIds, include),
      )
    },
    [stage, dismissedUniversityIds, editingStep, stashedSelection],
  )

  const selectCard = useCallback(
    (card: CardItem) => {
      if (isAnimating || stage === 'complete' || !currentStep) return
      setIsAnimating(true)

      const entry: DockSelection = {
        item: card,
        stage: stage as EditStage,
        stepId: currentStep.id,
        layoutId: layoutIdFor(card, stage as EditStage),
      }

      if (editingStep === stage && stashedSelection) {
        setActiveCards((prev) => prev.filter((c) => c.id !== card.id))
        if (stage === 1) {
          setDismissedUniversityIds((prev) => {
            const next = new Set(prev)
            next.delete(stashedSelection.item.id)
            next.delete(card.id)
            return next
          })
        }
        setTimeout(() => {
          finishEditAndReturn(entry)
          setIsAnimating(false)
        }, 420)
        return
      }

      setActiveCards((prev) => prev.filter((c) => c.id !== card.id))
      if (stage === 1) {
        setDismissedUniversityIds((prev) => new Set(prev).add(card.id))
      }

      setDockSelections((prev) => [...prev, entry])

      setTimeout(() => {
        if (stage === TOTAL_STEPS) {
          setStage('complete')
        } else {
          const nextStage = (stage + 1) as EditStage
          setStage(nextStage)
          setActiveCards(
            buildCardsForStep(nextStage, selectedCountryId, dismissedUniversityIds),
          )
        }
        setIsAnimating(false)
      }, 420)
    },
    [
      isAnimating,
      stage,
      currentStep,
      editingStep,
      stashedSelection,
      finishEditAndReturn,
      selectedCountryId,
      dismissedUniversityIds,
    ],
  )

  const dismissCard = useCallback(
    (card: CardItem) => {
      if (isAnimating) return
      setIsAnimating(true)
      setActiveCards((prev) => prev.filter((c) => c.id !== card.id))
      if (stage === 1) {
        setDismissedUniversityIds((prev) => new Set(prev).add(card.id))
      }
      setTimeout(() => setIsAnimating(false), 480)
    },
    [isAnimating, stage],
  )

  const reset = useCallback(() => {
    setStage(1)
    setSelectedCountryId('uk')
    setDismissedUniversityIds(new Set())
    setActiveCards(universitiesForCountry('uk'))
    setDockSelections([])
    setSearchQuery('')
    clearEditState()
    setIsAnimating(false)
  }, [clearEditState])

  const clearShortlist = reset

  return {
    stage,
    stageLabel,
    currentStep,
    activeCards,
    filteredCards,
    searchQuery,
    setSearchQuery,
    searchPlaceholder,
    dockSelections,
    editingStep,
    isAnimating,
    selectedCountryId,
    setCountryFilter,
    selectCard,
    dismissCard,
    reopenStepFromDock,
    reset,
    clearShortlist,
    setIsAnimating,
    totalSteps: TOTAL_STEPS,
  }
}
