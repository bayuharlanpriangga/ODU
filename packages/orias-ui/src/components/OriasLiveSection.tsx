import { useEffect, useRef, useState, type RefObject } from 'react';
import { OriasAnimatedIcon, useIconBursts } from './OriasIcon';
import {
  calculateScrollProgress,
  getActiveSectionId,
  type PageSectionItem,
} from '../tokens/navigationUtils';

export interface OriasLiveSectionProps {
  sections: readonly PageSectionItem[];
  activeSection: PageSectionItem | null;
  isScrolled?: boolean;
  open?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
  onJumpSection: (sectionId: string) => void;
  heading?: string;
  bursts?: Record<string, number>;
  onTriggerBurst?: (key: string) => void;
  className?: string;
}

export interface OriasReadingProgressBarProps {
  scrollProgress: number;
  className?: string;
}

export interface UseOriasSectionSpyOptions {
  /** Container that scrolls. If omitted, tracks window scroll. */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /** Element whose headings (default `h2`) should be discovered. */
  contentRef: RefObject<HTMLElement | null>;
  /** Dependency key (e.g. active route) that re-triggers heading discovery. */
  depKey?: string | number;
  /** CSS selector for section headings. Defaults to `'h2'`. */
  headingSelector?: string;
  /** Scroll top threshold in px after which `isScrolled` becomes true. Defaults to `72`. */
  scrolledThresholdPx?: number;
}

function SectionStar({ size = 10, color = '#5227CC' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * useOriasSectionSpy — Discovers page headings and tracks live scroll progress & active section.
 */
export function useOriasSectionSpy({
  scrollContainerRef,
  contentRef,
  depKey = 'default',
  headingSelector = 'h2',
  scrolledThresholdPx = 72,
}: UseOriasSectionSpyOptions) {
  const [sections, setSections] = useState<PageSectionItem[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const container = contentRef.current;
    const scrollEl = scrollContainerRef?.current ?? null;
    if (!container) return;

    const headings = Array.from(
      container.querySelectorAll<HTMLElement>(headingSelector)
    );
    const discovered: PageSectionItem[] = headings.map((heading, idx) => {
      const text = (heading.textContent ?? '').trim();
      const id = heading.id || `orias-sec-${String(depKey)}-${idx + 1}`;
      if (!heading.id) {
        heading.id = id;
      }
      heading.style.scrollMarginTop = '24px';
      return { id, label: text };
    });
    setSections(discovered);

    const syncScroll = () => {
      const scrollTop = scrollEl ? scrollEl.scrollTop : window.scrollY;
      const scrollHeight = scrollEl
        ? scrollEl.scrollHeight
        : document.documentElement.scrollHeight;
      const clientHeight = scrollEl ? scrollEl.clientHeight : window.innerHeight;

      setScrollProgress(
        calculateScrollProgress(scrollTop, scrollHeight, clientHeight)
      );
      setIsScrolled(scrollTop > scrolledThresholdPx);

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

    const target: HTMLElement | Window = scrollEl ?? window;
    target.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      target.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollContainerRef, contentRef, depKey, headingSelector, scrolledThresholdPx]);

  const activeSection =
    sections.find((s) => s.id === activeSectionId) ?? sections[0] ?? null;

  return {
    sections,
    activeSection,
    activeSectionId,
    scrollProgress,
    isScrolled,
  };
}

/**
 * OriasLiveSection — Header Section Scrubber Pill with Crystal Jump Popover
 */
export function OriasLiveSection({
  sections,
  activeSection,
  isScrolled = false,
  open: controlledOpen,
  onOpenChange,
  onJumpSection,
  heading = 'DAFTAR BAGIAN HALAMAN INI',
  bursts: externalBursts,
  onTriggerBurst: externalTriggerBurst,
  className = '',
}: OriasLiveSectionProps) {
  const internalBurstsApi = useIconBursts();
  const bursts = externalBursts ?? internalBurstsApi.bursts;
  const triggerBurst = externalTriggerBurst ?? internalBurstsApi.triggerBurst;

  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const wrapRef = useRef<HTMLDivElement>(null);

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!isOpen || isControlled) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setInternalOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setInternalOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isControlled]);

  if (sections.length === 0 || !activeSection) {
    return null;
  }

  return (
    <div ref={wrapRef} className={`relative hidden xl:block ml-1 ${className}`}>
      <button
        type="button"
        onClick={() => {
          triggerBurst('section-scrubber');
          setOpen(!isOpen);
        }}
        aria-expanded={isOpen}
        aria-label={`Daftar bagian di halaman ini, saat ini ${activeSection.label}`}
        data-testid="live-section-btn"
        className={`h-9 px-3.5 inline-flex items-center gap-2 text-xs font-semibold leading-none max-w-[260px] cursor-pointer ${
          isOpen || isScrolled
            ? 'orias-tab-active !rounded-[11px]'
            : 'orias-dropdown-trigger text-[#1A1429]'
        }`}
      >
        <span aria-hidden="true" className="inline-flex items-center justify-center shrink-0">
          <SectionStar size={10} color="#5227CC" />
        </span>
        <span className="truncate">{activeSection.label}</span>
        <span
          className={`inline-flex transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="chevron-down"
            size={12}
            variant={isOpen ? 'duotone-purple' : 'mono'}
            burstKey={bursts['section-scrubber'] ?? 0}
            compact
          />
        </span>
      </button>

      {isOpen && (
        <div
          data-testid="section-jump-popover"
          className="orias-dropdown-prism absolute left-0 mt-2.5 w-76 z-[85] p-2 space-y-1"
        >
          {heading && (
            <div className="px-2.5 py-1 flex items-center justify-between gap-2">
              <p className="text-[10px] font-mono font-semibold text-[#5227CC]/80 tracking-[0.04em]">
                {heading}
              </p>
              <SectionStar size={10} color="#FFD426" />
            </div>
          )}
          {sections.map((sec, idx) => {
            const isCurrentSec = sec.id === activeSection.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  onJumpSection(sec.id);
                  setOpen(false);
                }}
                style={{ animationDelay: `${Math.min(idx * 22, 160)}ms` }}
                className={`orias-dropdown-item-cascade w-full px-3 py-2 rounded-[12px] text-left text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                  isCurrentSec
                    ? 'orias-nav-active'
                    : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/55'
                }`}
              >
                <span className="truncate">{sec.label}</span>
                {isCurrentSec && (
                  <span className="orias-nav-star-land inline-flex shrink-0">
                    <SectionStar size={11} color="#FFD426" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * OriasReadingProgressBar — Compositor-only 4-color gradient reading progress rail
 */
export function OriasReadingProgressBar({
  scrollProgress,
  className = '',
}: OriasReadingProgressBarProps) {
  return (
    <div
      aria-hidden="true"
      data-testid="reading-progress-rail"
      data-progress={scrollProgress.toFixed(2)}
      className={`pointer-events-none absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#E9ECF2]/70 overflow-hidden ${className}`}
    >
      <div
        className="h-full w-full origin-left will-change-transform"
        style={{
          background: 'var(--orias-scrollbar-gradient-x)',
          transform: `scaleX(${scrollProgress})`,
        }}
      />
    </div>
  );
}
