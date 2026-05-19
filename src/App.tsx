import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { CurvedRouteOverlay } from './components/CurvedRouteOverlay'
import { BottomNav, type NavPage } from './components/BottomNav'
import { CardSearchBar } from './components/CardSearchBar'
import { CardStack } from './components/CardStack'
import { AboutUsSection } from './components/AboutUsSection'
import { ExploreTopCitiesSection } from './components/ExploreTopCitiesSection'
import { WhyChooseUsSection } from './components/WhyChooseUsSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { ContactUsSection } from './components/ContactUsSection'
import { HeroScrollShell } from './components/HeroScrollShell'
import { NavPlaceholder } from './components/NavPlaceholder'
import { PageLayout } from './components/PageLayout'
import { SelectionDock } from './components/SelectionDock'
import { WorkflowStepIndicator } from './components/WorkflowStepIndicator'
import { BOTTOM_NAV_OFFSET, CONTENT_MAX } from './constants/layout'
import { useCardWorkflow } from './hooks/useCardWorkflow'

const NAV_PAGES: Record<
  Exclude<NavPage, 'home' | 'about'>,
  { title: string; description: string }
> = {
  properties: {
    title: 'Properties',
    description: 'Browse verified student accommodation near your university.',
  },
  services: {
    title: 'Services',
    description: 'Support for booking, move-in, and settling abroad.',
  },
  contact: {
    title: 'Contact Us',
    description: 'Reach our team for questions about listings or your shortlist.',
  },
}

function App() {
  const {
    stage,
    stageLabel,
    filteredCards,
    searchQuery,
    setSearchQuery,
    searchPlaceholder,
    dockSelections,
    editingStep,
    reopenStepFromDock,
    isAnimating,
    selectCard,
    dismissCard,
    reset,
    clearShortlist,
    setIsAnimating,
    selectedCountryId,
    setCountryFilter,
    totalSteps,
  } = useCardWorkflow()

  const [activePage, setActivePage] = useState<NavPage>('home')
  const routeSectionRef = useRef<HTMLDivElement>(null)
  const routeBleedRef = useRef<HTMLDivElement>(null)
  const routeStartRef = useRef<HTMLSpanElement>(null)
  const routeEndRef = useRef<HTMLSpanElement>(null)
  const dockLayoutIds = new Set(dockSelections.map((d) => d.layoutId))
  const showStack = stage !== 'complete'
  const stepNumber = stage === 'complete' ? totalSteps : stage
  const hasShortlist = dockSelections.length > 0
  const isHome =
    activePage === 'home' || activePage === 'about' || activePage === 'contact'
  const showBottomNav = !isHome || !hasShortlist
  const showShortlistDock = isHome && hasShortlist

  const handleNavChange = useCallback((page: NavPage) => {
    if (page === 'about') {
      setActivePage('about')
      window.setTimeout(() => {
        document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
      return
    }
    if (page === 'contact') {
      setActivePage('contact')
      window.setTimeout(() => {
        document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
      return
    }
    setActivePage(page)
    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <LayoutGroup>
      <PageLayout>
        {isHome && <HeroScrollShell />}

        <main
          className={`relative z-10 mx-auto flex w-full min-w-0 max-w-full flex-1 flex-col items-center overflow-x-clip overflow-y-visible rounded-t-2xl border border-white/[0.08] bg-zinc-950 px-6 py-8 shadow-[0_-8px_32px_rgba(0,0,0,0.18),0_4px_24px_rgba(0,0,0,0.12)] sm:rounded-t-3xl ${CONTENT_MAX} ${isHome ? '-mt-3 sm:-mt-4' : 'mt-0'}`}
          style={{
            paddingBottom: showShortlistDock
              ? 'calc(10.5rem + max(0.75rem, env(safe-area-inset-bottom)))'
              : BOTTOM_NAV_OFFSET,
          }}
        >
          {!isHome ? (
            <NavPlaceholder
              title={NAV_PAGES[activePage].title}
              description={NAV_PAGES[activePage].description}
            />
          ) : (
            <div className="flex w-full min-w-0 max-w-full flex-col">
              <AnimatePresence mode="wait">
                {showStack ? (
                  <motion.div
                    key={stage}
                    ref={routeSectionRef}
                    className="relative flex w-full flex-col items-center overflow-visible"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <div
                  ref={routeBleedRef}
                  className="pointer-events-none absolute inset-y-0 -left-6 -right-6 z-0 overflow-hidden"
                  aria-hidden
                >
                  <CurvedRouteOverlay
                    containerRef={routeBleedRef}
                    startRef={routeStartRef}
                    endRef={routeEndRef}
                    active={isHome && showStack}
                  />
                  <span
                    ref={routeStartRef}
                    className="absolute -left-4 -top-4 h-1 w-1 sm:-left-2 sm:-top-2 md:left-0 md:top-0"
                  />
                  <span
                    ref={routeEndRef}
                    className="absolute bottom-3 right-0 h-1 w-1 sm:bottom-4"
                  />
                </div>
                <div className="relative z-[1] flex w-full min-w-0 flex-col items-center overflow-x-clip">
                <CardSearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder={searchPlaceholder}
                />
                <WorkflowStepIndicator
                  stepNumber={stepNumber}
                  totalSteps={totalSteps}
                  stageLabel={stageLabel}
                />
                <CardStack
                  stage={stage}
                  cards={filteredCards}
                  hasSearchQuery={searchQuery.trim().length > 0}
                  dockLayoutIds={dockLayoutIds}
                  isAnimating={isAnimating}
                  selectedCountryId={stage === 1 ? selectedCountryId : undefined}
                  onCountryChange={stage === 1 ? setCountryFilter : undefined}
                  onSelect={selectCard}
                  onDismiss={dismissCard}
                  setIsAnimating={setIsAnimating}
                />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="complete"
                className="flex w-full flex-col items-center px-4 py-12 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-3xl">
                  ✓
                </div>
                <h2 className="heading-display">Ready to search!</h2>
                <p className="mt-2 max-w-md text-sm text-zinc-400 sm:text-base">
                  University, Intake, Distance, and Room Type are saved in your shortlist
                  below.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-8 min-h-11 rounded-xl bg-white/10 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
                >
                  Start over
                </button>
              </motion.div>
                )}
              </AnimatePresence>
              <AboutUsSection />
              <ExploreTopCitiesSection
                onExploreMore={() => setActivePage('properties')}
              />
              <WhyChooseUsSection />
              <TestimonialsSection />
              <ContactUsSection />
            </div>
          )}
        </main>

        {isHome && (
          <SelectionDock
            selections={dockSelections}
            editingStage={editingStep}
            onReopen={reopenStepFromDock}
            onClear={clearShortlist}
          />
        )}

        <AnimatePresence>
          {showBottomNav && (
            <BottomNav
              key="bottom-nav"
              active={activePage}
              onChange={handleNavChange}
            />
          )}
        </AnimatePresence>
      </PageLayout>
    </LayoutGroup>
  )
}

export default App
