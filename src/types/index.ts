export type CountryId = 'uk' | 'au' | 'ca' | 'sg' | 'us'

export type CardItem = {
  id: string
  title: string
  description: string
  gradient: string
  countryId?: CountryId
}

export type Country = {
  id: CountryId
  label: string
  iso2: string
}

export type WorkflowStepId = 'university' | 'intake' | 'distance' | 'roomType'

export type WorkflowStep = {
  id: WorkflowStepId
  label: string
  cards: CardItem[]
}

export type WorkflowStage = 1 | 2 | 3 | 4 | 'complete'

export type DockSelection = {
  item: CardItem
  stage: 1 | 2 | 3 | 4
  stepId: WorkflowStepId
  layoutId: string
}
