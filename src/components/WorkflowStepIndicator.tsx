import { CARD_MAX } from '../constants/layout'

type WorkflowStepIndicatorProps = {
  stepNumber: number
  totalSteps: number
  stageLabel: string
}

export function WorkflowStepIndicator({
  stepNumber,
  totalSteps,
  stageLabel,
}: WorkflowStepIndicatorProps) {
  return (
    <div
      className={`mb-6 flex w-full flex-wrap items-center justify-center gap-2 ${CARD_MAX} mx-auto`}
    >
      <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-medium text-sky-300">
        Step {stepNumber} of {totalSteps}
      </span>
      <span className="text-sm font-medium text-white">{stageLabel}</span>
    </div>
  )
}
