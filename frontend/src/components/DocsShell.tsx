import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  OriasAnimatedIcon,
  OriasCard,
  OriasEdgeEnergyOverlay,
  OriasFloatingHeader,
  OriasPageStage,
  useIconBursts,
  useOriasExperience,
  useOriasSectionSpy,
} from '@orias/ui';
import { DOC_PAGES, type DocPageId, type DocPageMeta } from '../data/docPages';
import { ReadingProgressBar } from './ReadingProgressBar';
import { MobileNavigationButtons } from './MobileNavigationButtons';
import { SideNavigation } from './SideNavigation';
import { SwitchNavigation, type SwitchPopoverKind } from './SwitchNavigation';

interface DocsShellProps {
  activePage: DocPageId;
  fullBleed?: boolean;
  onSelectPage: (id: DocPageId) => void;
  children: ReactNode;
}

export function DocsShell({
  activePage,
  fullBleed = false,
  onSelectPage,
  children,
}: DocsShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [openPopover, setOpenPopover] = useState<SwitchPopoverKind>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const paginationRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const extraRevealRefs = useMemo(() => [paginationRef], []);
  const { bursts, triggerBurst } = useIconBursts();

  const currentMeta: DocPageMeta =
    DOC_PAGES.find((p) => p.id === activePage) ?? DOC_PAGES[0];

  const { sections, activeSection, scrollProgress, isScrolled } =
    useOriasSectionSpy({
      scrollContainerRef,
      contentRef: mainRef,
      depKey: activePage,
    });

  // Close SwitchNavigation / ReadingProgressBar popovers on outside click or Escape
  useEffect(() => {
    if (!openPopover) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenPopover(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPopover(null);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKey);
    };
  }, [openPopover]);

  const handleNavigate = (id: DocPageId) => {
    triggerBurst(`nav-${id}`);
    onSelectPage(id);
    setMobileOpen(false);
    setOpenPopover(null);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleJumpSection = (sectionId: string) => {
    setOpenPopover(null);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = DOC_PAGES.findIndex((p) => p.id === activePage);
  const prevPage = currentIdx > 0 ? DOC_PAGES[currentIdx - 1] : null;
  const nextPage =
    currentIdx >= 0 && currentIdx < DOC_PAGES.length - 1
      ? DOC_PAGES[currentIdx + 1]
      : null;

  const exp = useOriasExperience();
  const hasActiveBg = Boolean(exp && exp.effectiveBackground.variant !== 'none');

  return (
    <div
      className={`h-screen overflow-hidden text-[#1A1429] flex ${
        hasActiveBg ? 'bg-transparent' : 'bg-[#F4F5F8]'
      }`}
    >
      {/* Side Navigation (Desktop Floating Crystal Island + Mobile Slide-Over) */}
      <SideNavigation
        activePage={activePage}
        railCollapsed={railCollapsed}
        mobileOpen={mobileOpen}
        scrollProgress={scrollProgress}
        bursts={bursts}
        onNavigate={handleNavigate}
        onToggleCollapse={() => setRailCollapsed((c) => !c)}
        onCloseMobile={() => setMobileOpen(false)}
        onTriggerBurst={triggerBurst}
      />

      {/* Right Main Area: Borderless Floating Header + Full-Height Scroll Viewport */}
      <div className="relative flex-1 min-w-0 h-screen flex flex-col overflow-hidden">
        <OriasFloatingHeader
          ref={headerRef}
          position="absolute"
          scrollProgress={scrollProgress}
          onGrimoireClick={handleScrollTop}
          left={
            <>
              <SwitchNavigation
                activePage={activePage}
                currentMeta={currentMeta}
                openPopover={openPopover}
                bursts={bursts}
                onTogglePopover={(kind) =>
                  setOpenPopover((p) => (p === kind ? null : kind))
                }
                onNavigate={handleNavigate}
                onTriggerBurst={triggerBurst}
              />

              <ReadingProgressBar
                sections={sections}
                activeSection={activeSection}
                isScrolled={isScrolled}
                openPopover={openPopover}
                bursts={bursts}
                onTogglePopover={() =>
                  setOpenPopover((p) => (p === 'section' ? null : 'section'))
                }
                onJumpSection={handleJumpSection}
                onTriggerBurst={triggerBurst}
              />
            </>
          }
        />

        {/* Full-Height Scrollable Documentation Viewport (0px gutter + Living Edge Energy Stream) */}
        <div
          ref={scrollContainerRef}
          data-testid="docs-scroll-viewport"
          className="flex-1 orias-scroll-hidden overflow-y-auto overflow-x-hidden"
        >
          <main
            ref={mainRef}
            className={
              fullBleed
                ? 'relative w-full min-h-full'
                : 'relative w-full max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 lg:pt-22 pb-24 lg:pb-10'
            }
          >
            <OriasPageStage
              pageKey={activePage}
              scrollContainerRef={scrollContainerRef}
              extraRefs={extraRevealRefs}
            >
              {children}
            </OriasPageStage>

            {/* Previous / Next Documentation Page Pagination */}
            <nav
              ref={paginationRef}
              aria-label="Navigasi antar halaman dokumentasi"
              className={`${
                fullBleed
                  ? 'max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 pb-24 lg:pb-10 pt-6 border-t border-[#D4DBE6]'
                  : 'mt-12 pt-6 border-t border-[#D4DBE6]'
              } grid grid-cols-1 sm:grid-cols-2 gap-4`}
            >
              {prevPage ? (
                <OriasCard
                  as="button"
                  sparkle={false}
                  onClick={() => {
                    triggerBurst('pag-prev');
                    handleNavigate(prevPage.id);
                  }}
                  className="p-4 flex items-center gap-3"
                >
                  <OriasAnimatedIcon
                    iconId="chevron-left"
                    size={18}
                    variant="duotone-ice"
                    burstKey={bursts['pag-prev'] ?? 0}
                    compact
                  />
                  <span>
                    <span className="block text-xs text-[#545A6E]">
                      Previous
                    </span>
                    <span className="mt-0.5 block font-display text-base font-bold text-[#1A1429]">
                      {prevPage.title}
                    </span>
                  </span>
                </OriasCard>
              ) : (
                <div />
              )}

              {nextPage && (
                <OriasCard
                  as="button"
                  sparkle={false}
                  onClick={() => {
                    triggerBurst('pag-next');
                    handleNavigate(nextPage.id);
                  }}
                  className="p-4 !text-right flex items-center justify-end gap-3"
                >
                  <span>
                    <span className="block text-xs text-[#545A6E]">
                      Next
                    </span>
                    <span className="mt-0.5 block font-display text-base font-bold text-[#5227CC]">
                      {nextPage.title}
                    </span>
                  </span>
                  <OriasAnimatedIcon
                    iconId="chevron-right"
                    size={18}
                    variant="duotone-purple"
                    burstKey={bursts['pag-next'] ?? 0}
                    compact
                  />
                </OriasCard>
              )}
            </nav>
          </main>
        </div>

        <OriasEdgeEnergyOverlay
          scrollRef={scrollContainerRef}
          orientation="vertical"
          depKey={activePage}
        />
      </div>

      {/* Mobile Navigation Buttons */}
      <MobileNavigationButtons
        currentMeta={currentMeta}
        prevPage={prevPage}
        nextPage={nextPage}
        bursts={bursts}
        onOpenMobileMenu={() => setMobileOpen(true)}
        onNavigate={handleNavigate}
        onTriggerBurst={triggerBurst}
      />
    </div>
  );
}
