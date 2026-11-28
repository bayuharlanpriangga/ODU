import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import {
  DOC_PAGES,
  OriasAnimatedIcon,
  OriasButton,
  OriasCard,
  calculateScrollProgress,
  classifyInitialRevealElements,
  computeRevealStaggerDelay,
  getActiveSectionId,
  useIconBursts,
  type DocPageId,
  type DocPageMeta,
  type PageSectionItem,
} from '@orias/ui';
import { LiveSection, ReadingProgressBar } from './LiveSection';
import { MobileNavigationButtons } from './MobileNavigationButtons';
import { SideNavigation } from './SideNavigation';
import { SwitchNavigation, type SwitchPopoverKind } from './SwitchNavigation';

interface DocsShellProps {
  activePage: DocPageId;
  onSelectPage: (id: DocPageId) => void;
  onOpenExport: () => void;
  children: ReactNode;
}

export function DocsShell({
  activePage,
  onSelectPage,
  onOpenExport,
  children,
}: DocsShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [openPopover, setOpenPopover] = useState<SwitchPopoverKind>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [sections, setSections] = useState<PageSectionItem[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const pageStageRef = useRef<HTMLDivElement>(null);
  const paginationRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { bursts, triggerBurst } = useIconBursts();

  const currentMeta: DocPageMeta =
    DOC_PAGES.find((p) => p.id === activePage) ?? DOC_PAGES[0];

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

  // Discover live <h2> sections on the active page & track reading progress + active section
  useEffect(() => {
    const discoverAndTrack = () => {
      const container = mainRef.current;
      const scrollEl = scrollContainerRef.current;
      if (!container || !scrollEl) return;
      const headings = Array.from(container.querySelectorAll('h2'));
      const discovered: PageSectionItem[] = headings.map((heading, idx) => {
        const text = (heading.textContent ?? '').trim();
        const id = heading.id || `orias-sec-${activePage}-${idx + 1}`;
        if (!heading.id) {
          heading.id = id;
        }
        heading.style.scrollMarginTop = '24px';
        return { id, label: text };
      });
      setSections(discovered);

      const syncScroll = () => {
        const progress = calculateScrollProgress(
          scrollEl.scrollTop,
          scrollEl.scrollHeight,
          scrollEl.clientHeight
        );
        setScrollProgress(progress);
        setIsScrolled(scrollEl.scrollTop > 72);

        const positions = discovered
          .map((item) => {
            const el = document.getElementById(item.id);
            return el ? { id: item.id, top: el.getBoundingClientRect().top } : null;
          })
          .filter((item): item is { id: string; top: number } => item !== null);
        setActiveSectionId(getActiveSectionId(positions, 150));
      };

      syncScroll();

      let rafId = 0;
      const handleScroll = () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          syncScroll();
        });
      };

      scrollEl.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleScroll, { passive: true });
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        scrollEl.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
      };
    };

    const cleanup = discoverAndTrack();
    return () => {
      if (cleanup) cleanup();
    };
  }, [activePage]);

  // Iconic Orias Page Entrance (staggered above-fold) + Scroll-Triggered Crystal Levitation Reveal
  useLayoutEffect(() => {
    const scrollEl = scrollContainerRef.current;
    const stageEl = pageStageRef.current;
    if (!scrollEl || !stageEl) return;

    const pageRoot = stageEl.firstElementChild;
    const candidates: HTMLElement[] = [];

    if (pageRoot) {
      for (const child of Array.from(pageRoot.children)) {
        if (child instanceof HTMLElement) {
          candidates.push(child);
        }
      }
    }
    if (paginationRef.current) {
      candidates.push(paginationRef.current);
    }

    if (candidates.length === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const el of candidates) {
        el.dataset.oriasReveal = 'visible';
        el.style.setProperty('--orias-reveal-delay', '0ms');
      }
      return;
    }

    const scrollRect = scrollEl.getBoundingClientRect();
    const rects = candidates.map((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom };
    });

    const initialStates = classifyInitialRevealElements(
      rects,
      scrollRect.top,
      scrollRect.bottom,
      20
    );

    const pendingSet = new Set<HTMLElement>();
    let aboveIdx = 0;

    candidates.forEach((el, idx) => {
      if (initialStates[idx] === 'above-fold') {
        el.style.setProperty(
          '--orias-reveal-delay',
          `${computeRevealStaggerDelay(aboveIdx, 75, 280)}ms`
        );
        el.dataset.oriasReveal = 'visible';
        aboveIdx += 1;
      } else {
        el.style.setProperty('--orias-reveal-delay', '0ms');
        el.dataset.oriasReveal = 'pending';
        pendingSet.add(el);
      }
    });

    if (pendingSet.size === 0) return;

    const revealElement = (el: HTMLElement, batchIndex = 0) => {
      if (!pendingSet.has(el)) return;
      pendingSet.delete(el);
      el.style.setProperty(
        '--orias-reveal-delay',
        `${computeRevealStaggerDelay(batchIndex, 65, 195)}ms`
      );
      el.dataset.oriasReveal = 'visible';
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            revealElement(entry.target, batchIdx);
            observer.unobserve(entry.target);
            batchIdx += 1;
          }
        }
      },
      {
        root: scrollEl,
        rootMargin: '0px 0px -28px 0px',
        threshold: 0.04,
      }
    );

    for (const el of pendingSet) {
      observer.observe(el);
    }

    // Safety sweep during rapid scroll or LiveSection jump links so nothing above viewport stays hidden
    let sweepRaf = 0;
    const sweepVisibleOnScroll = () => {
      if (sweepRaf || pendingSet.size === 0) return;
      sweepRaf = window.requestAnimationFrame(() => {
        sweepRaf = 0;
        const currentBottom = scrollEl.getBoundingClientRect().bottom;
        let batchIdx = 0;
        for (const el of Array.from(pendingSet)) {
          if (el.getBoundingClientRect().top <= currentBottom - 20) {
            revealElement(el, batchIdx);
            observer.unobserve(el);
            batchIdx += 1;
          }
        }
      });
    };

    scrollEl.addEventListener('scroll', sweepVisibleOnScroll, { passive: true });

    return () => {
      if (sweepRaf) window.cancelAnimationFrame(sweepRaf);
      scrollEl.removeEventListener('scroll', sweepVisibleOnScroll);
      observer.disconnect();
    };
  }, [activePage]);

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

  const activeSection =
    sections.find((s) => s.id === activeSectionId) ?? sections[0] ?? null;

  const currentIdx = DOC_PAGES.findIndex((p) => p.id === activePage);
  const prevPage = currentIdx > 0 ? DOC_PAGES[currentIdx - 1] : null;
  const nextPage =
    currentIdx >= 0 && currentIdx < DOC_PAGES.length - 1
      ? DOC_PAGES[currentIdx + 1]
      : null;

  return (
    <div className="h-screen overflow-hidden bg-[#F4F5F8] text-[#1A1429] flex">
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
          className="relative shrink-0 z-30 h-16 bg-[#F4F5F8]/95 backdrop-blur-md border-b border-[#D4DBE6] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3"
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

          {/* Bottom Edge: Reading Progress Bar (from LiveSection.tsx) */}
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
            className="relative w-full max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-10 pt-6 lg:pt-8 pb-24 lg:pb-10"
          >
          {/* Prism Portal Sweep Light Beam on Page Entry */}
          <div
            key={`portal-${activePage}`}
            data-testid="orias-portal-sweep"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-[3px] overflow-hidden z-20"
          >
            <div className="orias-portal-sweep h-full w-3/5 rounded-full" />
          </div>

          <div key={activePage} ref={pageStageRef}>
            {children}
          </div>

          {/* Previous / Next Documentation Page Pagination */}
          <nav
            ref={paginationRef}
            aria-label="Navigasi antar halaman dokumentasi"
            className="mt-12 pt-6 border-t border-[#D4DBE6] grid grid-cols-1 sm:grid-cols-2 gap-4"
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
