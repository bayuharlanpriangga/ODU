import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  OriasAnimatedIcon,
  OriasButton,
  OriasCard,
  OriasPageStage,
  useIconBursts,
  useOriasExperience,
  useOriasSectionSpy,
} from '@orias/ui';
import { DOC_PAGES, type DocPageId, type DocPageMeta } from '../../data/docPages';
import { LiveSection, ReadingProgressBar } from './LiveSection';
import { MobileNavigationButtons } from './MobileNavigationButtons';
import { SideNavigation } from './SideNavigation';
import { SwitchNavigation, type SwitchPopoverKind } from './SwitchNavigation';

interface DocsShellProps {
  activePage: DocPageId;
  fullBleed?: boolean;
  onSelectPage: (id: DocPageId) => void;
  onOpenExport: () => void;
  children: ReactNode;
}

export function DocsShell({
  activePage,
  fullBleed = false,
  onSelectPage,
  onOpenExport,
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

  // Close SwitchNavigation / LiveSection popovers on outside click or Escape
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

  const handleOpenExport = () => {
    triggerBurst('export-btn');
    setOpenPopover(null);
    onOpenExport();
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
      {/* Side Navigation (Desktop Rail + Mobile Slide-Over) */}
      <SideNavigation
        activePage={activePage}
        railCollapsed={railCollapsed}
        mobileOpen={mobileOpen}
        bursts={bursts}
        onNavigate={handleNavigate}
        onToggleCollapse={() => setRailCollapsed((c) => !c)}
        onCloseMobile={() => setMobileOpen(false)}
        onTriggerBurst={triggerBurst}
      />

      {/* Right Main Area: Pinned Header + Dedicated Scroll Viewport Below Header */}
      <div className="flex-1 min-w-0 h-screen flex flex-col overflow-hidden">
        <header
          ref={headerRef}
          className={`relative shrink-0 z-30 h-16 backdrop-blur-md border-b px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-colors ${
            hasActiveBg
              ? 'bg-white/72 border-[#D4DBE6]/80'
              : 'bg-[#F4F5F8]/95 border-[#D4DBE6]'
          }`}
        >
          {/* Left: SwitchNavigation + LiveSection (all symmetrical h-9) */}
          <div className="flex items-center gap-2 min-w-0">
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

            <LiveSection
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
          </div>

          {/* Right: Primary Arcane Pop Export CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <OriasButton
              variant="primary"
              size="sm"
              iconId="download"
              onClick={handleOpenExport}
            >
              <span>Ekspor Token</span>
            </OriasButton>
          </div>

          {/* Bottom Edge: Reading Progress Bar */}
          <ReadingProgressBar scrollProgress={scrollProgress} />
        </header>

        {/* Dedicated Scrollable Documentation Viewport (scrollbar stays strictly below header) */}
        <div
          ref={scrollContainerRef}
          data-testid="docs-scroll-viewport"
          className="flex-1 overflow-y-auto overflow-x-hidden"
        >
          <main
            ref={mainRef}
            className={
              fullBleed
                ? 'relative w-full min-h-full'
                : 'relative w-full max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-10 pt-6 lg:pt-8 pb-24 lg:pb-10'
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
                      Sebelumnya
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
                      Berikutnya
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
