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

export type OriasReadingProgressVariant = 'comet' | 'constellation';
export type OriasReadingProgressPlacement = 'bottom' | 'top' | 'inline';
export type OriasReadingProgressSize = 'sm' | 'md' | 'lg';

export interface OriasReadingProgressBarProps {
  /** Normalized scroll reading progress between 0 and 1 */
  scrollProgress: number;
  /** Visual style: 'comet' (riding starlight comet) or 'constellation' (with glowing milestone stars) */
  variant?: OriasReadingProgressVariant;
  /** Positioning mode: 'bottom'/'top' for sticky bars, or 'inline' inside article cards */
  placement?: OriasReadingProgressPlacement;
  /** Track thickness preset (default 'sm' for headers, 'md'/'lg' for article showcases) */
  size?: OriasReadingProgressSize;
  /** Show live percentage crystal pill badge (default false) */
  showBadge?: boolean;
  /** Optional reading title displayed beside the badge in inline mode */
  label?: string;
  className?: string;
  testId?: string;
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

const READING_HEIGHT_CLASS: Record<OriasReadingProgressSize, string> = {
  sm: 'h-[4px]',
  md: 'h-[7px]',
  lg: 'h-[10px]',
};

const READING_COMET_SIZE: Record<OriasReadingProgressSize, number> = {
  sm: 13,
  md: 17,
  lg: 21,
};

const CONSTELLATION_NODES = [25, 50, 75, 100] as const;

/**
 * OriasReadingProgressBar — Playful Magical Starlight Comet Reading Rail
 * Replaces plain flat scroll bars with a living 4-color crystal prism beam,
 * flowing starlight shimmer wave, riding spinning Citrine comet star at the leading tip,
 * optional constellation checkpoints, and celebratory 100% completion glow!
 */
export function OriasReadingProgressBar({
  scrollProgress,
  variant = 'comet',
  placement = 'bottom',
  size = 'sm',
  showBadge = false,
  label,
  className = '',
  testId = 'reading-progress-rail',
}: OriasReadingProgressBarProps) {
  const clamped = Number.isFinite(scrollProgress)
    ? Math.min(1, Math.max(0, scrollProgress))
    : 0;
  const pct = clamped * 100;
  const roundedPct = Math.round(pct);
  const isComplete = roundedPct >= 99;
  const isReading = clamped > 0.01;
  const starSize = READING_COMET_SIZE[size];

  const placementClass =
    placement === 'inline'
      ? 'relative w-full'
      : placement === 'top'
        ? 'pointer-events-none absolute left-0 right-0 top-0 z-20'
        : 'pointer-events-none absolute left-0 right-0 bottom-0 z-20';

  return (
    <div
      aria-hidden={placement !== 'inline'}
      role={placement === 'inline' ? 'progressbar' : undefined}
      aria-valuenow={placement === 'inline' ? roundedPct : undefined}
      aria-valuemin={placement === 'inline' ? 0 : undefined}
      aria-valuemax={placement === 'inline' ? 100 : undefined}
      aria-label={placement === 'inline' ? label ?? 'Progres membaca' : undefined}
      data-testid={testId}
      data-variant={variant}
      data-progress={clamped.toFixed(2)}
      className={`${placementClass} ${className}`}
    >
      {/* Optional Header Row for Inline Reading Cards */}
      {placement === 'inline' && (showBadge || label) && (
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#1A1429] truncate">
            <span className="text-[#FFD426] drop-shadow-[0_1px_1px_#1A1429]">✦</span>
            <span>{label ?? 'Progres Membaca'}</span>
          </span>
          {showBadge && (
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-extrabold tabular-nums transition-colors ${
                isComplete
                  ? 'border-[#FFD426] bg-[#FFF9DB] text-[#5227CC] shadow-[0_0_12px_rgba(255,212,38,0.45)]'
                  : 'border-[#D4C5FC] bg-[#EFEAFE] text-[#5227CC]'
              }`}
            >
              <span>{isComplete ? '✦ Selesai 100%' : `${roundedPct}%`}</span>
            </span>
          )}
        </div>
      )}

      {/* Main Sculpted Crystal Rail + Riding Starlight Comet */}
      <div
        className={`relative w-full ${READING_HEIGHT_CLASS[size]} ${
          placement === 'inline'
            ? 'rounded-full border border-[#D4DFEE] bg-gradient-to-b from-[#E5ECF7] to-[#F4F7FC] shadow-[inset_0_1px_3px_rgba(26,20,41,0.1)]'
            : 'bg-[#E9ECF2]/75'
        } overflow-visible`}
      >
        {/* Glowing Clipped Fill Track */}
        <div
          className={`absolute inset-0 overflow-hidden ${
            placement === 'inline' ? 'rounded-full' : ''
          }`}
        >
          <div
            className="relative h-full w-full origin-left will-change-transform"
            style={{
              background:
                'linear-gradient(90deg, #5227CC 0%, #6D44EA 28%, #49A6F2 62%, #93D2FF 82%, #FFD426 100%)',
              transform: `scaleX(${clamped})`,
              boxShadow: isReading
                ? '0 0 12px rgba(73, 166, 242, 0.55)'
                : 'none',
            }}
          >
            {/* Flowing Starlight Energy Shimmer Wave */}
            {isReading && (
              <div className="orias-slider-shimmer absolute inset-0 opacity-75" />
            )}
          </div>
        </div>

        {/* Constellation Milestone Stars (variant === 'constellation') */}
        {variant === 'constellation' &&
          CONSTELLATION_NODES.map((nodePct) => {
            const lit = pct >= nodePct - 0.5;
            return (
              <span
                key={nodePct}
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center rounded-full border transition-all duration-300 ${
                  lit
                    ? 'w-3.5 h-3.5 bg-[#FFD426] border-[#1A1429] scale-110 shadow-[0_0_10px_rgba(255,212,38,0.85)]'
                    : 'w-2.5 h-2.5 bg-white border-[#B9C7E0]'
                }`}
                style={{ left: `${nodePct}%` }}
              >
                {lit && (
                  <span className="text-[7px] leading-none text-[#5227CC] font-bold">
                    ✦
                  </span>
                )}
              </span>
            );
          })}

        {/* Riding Starlight Comet Tip (Glides Right at Leading Edge of Beam!) */}
        {isReading && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
            style={{ left: `${pct}%` }}
          >
            {/* Glowing Golden Trail Halo */}
            <span
              className={`absolute rounded-full blur-[3px] ${
                isComplete
                  ? 'w-6 h-6 bg-[#FFD426]/80 orias-comet-pulse'
                  : 'w-4 h-4 bg-[#FFD426]/65'
              }`}
            />
            {/* Spinning Playful 4-Point Crystal Star */}
            <svg
              width={starSize}
              height={starSize}
              viewBox="0 0 16 16"
              fill="none"
              className={isComplete ? 'orias-portal-spin-fast relative' : 'orias-comet-pulse relative'}
            >
              <path
                d="M8 0.5L10 6L15.5 8L10 10L8 15.5L6 10L0.5 8L6 6L8 0.5Z"
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="8" cy="8" r="2" fill="#FFFFFF" />
            </svg>
          </div>
        )}
      </div>

      {/* Optional Floating Corner Badge when used in Sticky Top/Bottom Header Mode */}
      {placement !== 'inline' && showBadge && isReading && (
        <div className="pointer-events-none absolute right-3 top-2.5 z-30">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] font-extrabold tabular-nums shadow-sm ${
              isComplete
                ? 'border-[#FFD426] bg-[#FFF9DB] text-[#5227CC]'
                : 'border-[#D4C5FC] bg-white/95 text-[#5227CC]'
            }`}
          >
            <span className="text-[#FFD426]">✦</span>
            <span>{isComplete ? 'Selesai!' : `${roundedPct}%`}</span>
          </span>
        </div>
      )}
    </div>
  );
}
