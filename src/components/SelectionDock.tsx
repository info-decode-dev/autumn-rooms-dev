import { AnimatePresence, motion } from 'framer-motion'
import { workflowSteps } from '../data/options'
import { CONTENT_MAX } from '../constants/layout'
import type { DockSelection } from '../types'
import { CardItemIcon } from './CardItemIcon'

type SelectionDockProps = {
  selections: DockSelection[]
  editingStage?: 1 | 2 | 3 | 4 | null
  onReopen: (selection: DockSelection) => void
  onClear: () => void
}

const chipSpring = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 32,
}

const dockSpring = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
}

const stepLabel = (stepId: DockSelection['stepId']) =>
  workflowSteps.find((s) => s.id === stepId)?.label ?? stepId

export function SelectionDock({
  selections,
  editingStage = null,
  onReopen,
  onClear,
}: SelectionDockProps) {
  return (
    <AnimatePresence>
      {selections.length > 0 && (
        <motion.div
          key="selection-dock"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-50 w-full max-w-full overflow-x-clip"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={dockSpring}
        >
          <div
            className={`pointer-events-auto mx-auto w-full min-w-0 max-w-full ${CONTENT_MAX} overflow-hidden rounded-t-2xl border-t border-white/10 bg-zinc-900/95 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md`}
          >
            <motion.div
              className="mb-3 flex items-center justify-between gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.2 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Your shortlist
              </p>
              <button
                type="button"
                onClick={onClear}
                className="shrink-0 rounded-lg border border-white/10 bg-zinc-800/80 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-zinc-800 hover:text-white active:scale-[0.98]"
              >
                Clear
              </button>
            </motion.div>

            <div className="flex min-h-[5.25rem] w-full min-w-0 max-w-full justify-center gap-3 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <AnimatePresence mode="popLayout">
                {selections.map((sel) => {
                  const isEditing = editingStage === sel.stage
                  return (
                    <motion.button
                      key={sel.layoutId}
                      type="button"
                      layoutId={isEditing ? undefined : sel.layoutId}
                      className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-1.5 py-1 transition-colors ${
                        isEditing
                          ? 'bg-sky-500/15 ring-2 ring-sky-400'
                          : 'hover:bg-white/5 active:bg-white/10'
                      }`}
                      onClick={() => onReopen(sel)}
                      transition={chipSpring}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                    >
                      <span
                        className={`text-[9px] font-semibold uppercase tracking-wide ${
                          isEditing ? 'text-sky-300' : 'text-sky-400/80'
                        }`}
                      >
                        {stepLabel(sel.stepId)}
                      </span>
                      <motion.div
                        className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${sel.item.gradient} shadow-md ${
                          isEditing ? 'ring-2 ring-white' : 'ring-1 ring-white/25'
                        }`}
                        layoutId={isEditing ? undefined : `${sel.layoutId}-bg`}
                        transition={chipSpring}
                      >
                        <CardItemIcon
                          itemId={sel.item.id}
                          className="h-7 w-7 text-white drop-shadow"
                        />
                      </motion.div>
                      <span
                        className={`max-w-[5rem] truncate text-[10px] leading-tight ${
                          isEditing ? 'font-medium text-white' : 'text-zinc-400'
                        }`}
                      >
                        {sel.item.title}
                      </span>
                      {isEditing && (
                        <span className="text-[9px] font-medium text-sky-300/90">
                          Tap again to keep
                        </span>
                      )}
                    </motion.button>
                  )
                })}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
