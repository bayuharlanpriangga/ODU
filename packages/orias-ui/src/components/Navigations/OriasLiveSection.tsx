import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { OriasAnimatedIcon, useIconBursts } from '../Icons/IkonUI/OriasIcon';
import { OriasTooltip, type OriasTooltipPlacement } from '../Modals/OriasTooltip';
import {
  calculateScrollProgress,
  getActiveSectionId,
  type PageSectionItem,
} from '../../tokens/navigationUtils';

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

export type OriasGrimoireProgressSize = 'sm' | 'md' | 'lg';

export interface OriasGrimoireProgressProps {
  /** Normalized scroll reading progress between 0 and 1 */
  scrollProgress: number;
  /** Size preset: 'sm' (header), 'md' (medium), or 'lg' (showcase) */
  size?: OriasGrimoireProgressSize;
  /** Show permanent compact percentage pill beside the book (default false; OriasTooltip shows % on hover) */
  showPercent?: boolean;
  /** Placement for the built-in OriasTooltip shown on hover/focus (default 'left') */
  tooltipPlacement?: OriasTooltipPlacement;
  /** Optional click handler (e.g. scroll back to top when finished) */
  onClick?: () => void;
  /** Accessible label for screen readers */
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const GRIMOIRE_SIZE_CFG: Record<
  OriasGrimoireProgressSize,
  { width: number; height: number }
> = {
  sm: { width: 78, height: 54 },
  md: { width: 102, height: 70 },
  lg: { width: 156, height: 108 },
};

const GRIMOIRE_ENERGY_SPARKS = [
  { left: '22%', gx: '-10px', delay: '0ms', color: '#FFD426', size: 11 },
  { left: '48%', gx: '0px', delay: '340ms', color: '#49A6F2', size: 13 },
  { left: '74%', gx: '10px', delay: '680ms', color: '#7C5AF0', size: 10 },
  { left: '36%', gx: '-5px', delay: '1020ms', color: '#FFD426', size: 9 },
  { left: '62%', gx: '6px', delay: '1360ms', color: '#93D2FF', size: 10 },
] as const;

/**
 * OriasGrimoireProgress — Vivid 3D Tilted Arcane Grimoire Reading Progress Indicator
 * Handcrafted crisp Orias vector 3D geometry showing the underside page thickness & spine:
 * - Closed royal-amethyst & gold tome at 0%
 * - Opens symmetrically into the center spread with matching left & right thick page blocks as you read
 * - Wide open at 100%, radiating crisp prism energy & rising 4-point sparkles behind/above the pages!
 * - Clean standalone artifact by default; exact percentage reveals smoothly on hover/focus.
 */
export function OriasGrimoireProgress({
  scrollProgress,
  size = 'sm',
  showPercent = false,
  tooltipPlacement = 'left',
  onClick,
  ariaLabel,
  className = '',
  testId = 'orias-grimoire-progress',
}: OriasGrimoireProgressProps) {
  const uid = useId().replace(/:/g, '');

  const clamped = Number.isFinite(scrollProgress)
    ? Math.min(1, Math.max(0, scrollProgress))
    : 0;
  const roundedPct = Math.round(clamped * 100);
  const isComplete = clamped >= 0.96;
  const isOpen = clamped > 0.04;

  const cfg = GRIMOIRE_SIZE_CFG[size];

  // Smooth symmetric spread opening (0 = closed, 1 = wide open in the middle of the book)
  const openT = Math.min(1, Math.max(0, (clamped - 0.03) / 0.95));
  const eased = 1 - Math.pow(1 - openT, 1.45);

  // Center spine sits at x=70 when open; shifts gently when closed
  const cx = 70;
  const spineTopY = 38 + eased * 4;
  const spineBotY = 74 + eased * 2;

  // Symmetric half-width grows smoothly from 24 (cracking open) -> 54 (wide center spread!)
  const halfW = 24 + eased * 30;
  // Perspective tilt: outer edges rise slightly above spine & curve forward so underside thickness is clear!
  const outerLiftTop = 10 - eased * 4;
  const outerLiftBot = 10 - eased * 5;
  const archHeight = 14 - eased * 6; // Steeper page arch when half-open, lush gentle arch when wide open

  // Left & Right thick page blocks (both sides grow thick & balanced like opening the middle of the book!)
  const leftDepth = 4 + eased * 5.5;
  const rightDepth = 10.5 - eased * 1.2;

  // Key 3D projected coordinates for BOTH left and right open halves
  const lOuterTopX = cx - halfW + 4;
  const lOuterTopY = spineTopY - outerLiftTop;
  const lOuterBotX = cx - halfW;
  const lOuterBotY = spineBotY - outerLiftBot;

  const rOuterTopX = cx + halfW - 4;
  const rOuterTopY = spineTopY - outerLiftTop;
  const rOuterBotX = cx + halfW;
  const rOuterBotY = spineBotY - outerLiftBot;

  // Left & Right arched cubic Bézier control points
  const lCtrlTopX = cx - halfW * 0.44;
  const lCtrlTopY = spineTopY - archHeight;
  const lCtrlBotX = cx - halfW * 0.44;
  const lCtrlBotY = spineBotY - archHeight;

  const rCtrlTopX = cx + halfW * 0.44;
  const rCtrlTopY = spineTopY - archHeight;
  const rCtrlBotX = cx + halfW * 0.44;
  const rCtrlBotY = spineBotY - archHeight;

  // Subtle single turning page mid-flip only while actively scrolling (settles flat before 94%!)
  const showTurningLeaf = clamped > 0.14 && clamped < 0.92;
  const leafCycle = ((clamped - 0.14) / 0.78) * 3;
  const leafPhase = leafCycle - Math.floor(leafCycle); // 0 -> 1 right to left
  const leafCos = Math.cos(leafPhase * Math.PI); // +1 (right) -> -1 (left)
  const leafSin = Math.sin(leafPhase * Math.PI); // 0 -> 1 -> 0
  const leafTipX = cx + leafCos * (halfW * 0.82);
  const leafTipTopY = spineTopY - 4 - leafSin * 16;
  const leafTipBotY = spineBotY - 4 - leafSin * 13;

  const WrapperTag = onClick ? 'button' : 'div';

  const bookNode = (
    <WrapperTag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      role={onClick ? undefined : 'progressbar'}
      aria-valuenow={onClick ? undefined : roundedPct}
      aria-valuemin={onClick ? undefined : 0}
      aria-valuemax={onClick ? undefined : 100}
      aria-label={
        ariaLabel ??
        (isComplete
          ? 'Selesai membaca 100% — Grimoire terbuka penuh'
          : `Progres membaca ${roundedPct}%`)
      }
      data-testid={testId}
      data-progress={clamped.toFixed(2)}
      data-complete={isComplete ? 'true' : 'false'}
      className={`group relative inline-flex items-center gap-2 select-none transition-transform duration-200 hover:-translate-y-0.5 ${
        onClick
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] rounded-2xl'
          : ''
      } ${className}`}
    >
      {/* Crisp 3D Vector Grimoire Stage */}
      <div
        className="relative shrink-0 overflow-visible"
        style={{ width: cfg.width, height: cfg.height }}
      >
        {/* BACK LAYER (z-0): Radiant Prism Energy Aura BEHIND Book at 100% (Never Washes Out the Book!) */}
        {isComplete && (
          <div
            aria-hidden="true"
            data-testid={`${testId}-energy`}
            className="pointer-events-none absolute inset-0 overflow-visible z-0"
          >
            {/* Glowing Prism Halo Rising Behind Open Spine */}
            <span
              className="orias-grimoire-energy-aura absolute left-1/2 top-[34%] rounded-full blur-[8px]"
              style={{
                width: cfg.width * 1.15,
                height: cfg.height * 1.05,
                background:
                  'radial-gradient(circle, rgba(255,212,38,0.82) 0%, rgba(73,166,242,0.52) 45%, rgba(82,39,204,0.28) 72%, rgba(82,39,204,0) 100%)',
              }}
            />

            {/* Crisp Expanding Energy Rings Behind Book */}
            <span
              className="orias-grimoire-energy-ring absolute left-1/2 top-[56%] rounded-full border-[1.5px] border-[#FFD426]"
              style={{ width: cfg.width * 0.62, height: cfg.width * 0.62 }}
            />
            <span
              className="orias-grimoire-energy-ring absolute left-1/2 top-[56%] rounded-full border-[1.5px] border-[#49A6F2]"
              style={{
                width: cfg.width * 0.62,
                height: cfg.width * 0.62,
                animationDelay: '950ms',
              }}
            />
          </div>
        )}

        {/* MAIN LAYER (z-10): Razor-Sharp Orias 3D Tilted Grimoire SVG */}
        <svg
          viewBox="0 0 140 96"
          width={cfg.width}
          height={cfg.height}
          fill="none"
          aria-hidden="true"
          className="orias-grimoire-progress-float relative z-10 block overflow-visible drop-shadow-[0_6px_10px_rgba(59,24,153,0.26)]"
        >
          <defs>
            <linearGradient id={`${uid}-cover`} x1="20" y1="18" x2="120" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D3DF2" />
              <stop offset="52%" stopColor="#5227CC" />
              <stop offset="100%" stopColor="#311284" />
            </linearGradient>
            <linearGradient id={`${uid}-cover-dark`} x1="20" y1="30" x2="120" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#431BA8" />
              <stop offset="100%" stopColor="#260D6B" />
            </linearGradient>
            <linearGradient id={`${uid}-page-l`} x1="16" y1="36" x2="70" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="72%" stopColor="#FFF8E6" />
              <stop offset="100%" stopColor="#DFD2F6" />
            </linearGradient>
            <linearGradient id={`${uid}-page-r`} x1="70" y1="36" x2="124" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DFD2F6" />
              <stop offset="28%" stopColor="#FFFDF7" />
              <stop offset="100%" stopColor="#FFF6DC" />
            </linearGradient>
            <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFDF4" />
              <stop offset="50%" stopColor="#EFE4C8" />
              <stop offset="100%" stopColor="#DCCCA7" />
            </linearGradient>
            <linearGradient id={`${uid}-energy-beam`} x1="70" y1="74" x2="70" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD426" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#49A6F2" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#7C5AF0" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Ground Contact Ellipse Shadow */}
          <ellipse
            cx="70"
            cy="88"
            rx={isOpen ? 24 + eased * 28 : 26}
            ry="4.5"
            fill={isComplete ? 'rgba(229,184,0,0.34)' : 'rgba(59,24,153,0.22)'}
          />

          {/* Rising Prism Light Fan Emerging From Open Spine at 100% */}
          {isComplete && (
            <path
              d="M 70 68 L 34 8 Q 70 -2 106 8 Z"
              fill={`url(#${uid}-energy-beam)`}
              opacity="0.72"
            />
          )}

          {!isOpen ? (
            /* ================================================================
               STATE 0 (0%): VIVID CLOSED 3D TILTED GRIMOIRE (Underside Visible)
               ================================================================ */
            <g>
              {/* Back Cover Lip Under Page Stack */}
              <path
                d="M 41 72 L 99 63 Q 103 62 103 66 L 103 70 Q 103 74 99 75 L 43 84 Q 37 85 37 79 Z"
                fill={`url(#${uid}-cover-dark)`}
                stroke="#1A1429"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />

              {/* Thick 3D Underside Ivory Page Block */}
              <path
                d="M 42 66 L 97 57 L 99 67 L 44 76 Z"
                fill={`url(#${uid}-edge)`}
                stroke="#1A1429"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Crisp Page Striation Lines Along Bottom Edge */}
              <path d="M 44 70 L 97 61" stroke="#C6B58F" strokeWidth="1.1" />
              <path d="M 45 73 L 98 64" stroke="#B6A37A" strokeWidth="1.1" />

              {/* Golden Bookmark Ribbon Peeking From Underside */}
              <path
                d="M 76 68 L 83 67 L 83 80 L 79.5 76.5 L 76 80 Z"
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />

              {/* Rounded 3D Spine Edge on Left */}
              <path
                d="M 38 35 Q 34 38 35 44 L 38 76 Q 39 81 44 80 L 44 68 L 41 34 Z"
                fill="#341388"
                stroke="#1A1429"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Gold Spine Rib Bands */}
              <path d="M 36 46 L 42 45" stroke="#FFD426" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 38 64 L 44 63" stroke="#FFD426" strokeWidth="1.8" strokeLinecap="round" />

              {/* Front Tilted Royal Amethyst Hardcover */}
              <path
                d="M 41 34 L 94 26 Q 99 25 100 30 L 102 57 Q 102 61 97 62 L 44 70 Q 40 70 40 66 Z"
                fill={`url(#${uid}-cover)`}
                stroke="#1A1429"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />

              {/* Vivid Inner Citrine Gold Frame */}
              <path
                d="M 46 38 L 92 31 L 95 57 L 49 64 Z"
                fill="none"
                stroke="#FFD426"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />

              {/* Signature Glowing 4-Point Citrine Star Crest */}
              <path
                d="M 71 39 L 73.8 45.2 L 80 46.8 L 74.2 50 L 72.5 56.5 L 69.7 50.3 L 63.5 48.7 L 69.3 45.5 Z"
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="71.6" cy="47.8" r="2.2" fill="#FFFFFF" />
            </g>
          ) : (
            /* ================================================================
               STATE 1..100%: SYMMETRIC 3D OPEN GRIMOIRE (Middle Spread!)
               Both Left & Right halves widen symmetrically with thick page blocks
               ================================================================ */
            <g>
              {/* 1. LEFT & RIGHT ROYAL AMETHYST HARDCOVER BOARDS (Framing BOTH Sides!) */}
              {/* Left Cover Board */}
              <path
                d={`M ${cx} ${spineTopY + 3}
                    L ${lOuterTopX - 4} ${lOuterTopY + 2}
                    L ${lOuterBotX - 5} ${lOuterBotY + leftDepth + 3}
                    L ${cx} ${spineBotY + leftDepth + 2} Z`}
                fill={`url(#${uid}-cover)`}
                stroke="#1A1429"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              {/* Right Cover Board */}
              <path
                d={`M ${cx} ${spineTopY + 3}
                    L ${rOuterTopX + 4} ${rOuterTopY + 2}
                    L ${rOuterBotX + 5} ${rOuterBotY + rightDepth + 3}
                    L ${cx} ${spineBotY + rightDepth + 2} Z`}
                fill={`url(#${uid}-cover)`}
                stroke="#1A1429"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />

              {/* Gold Corner Accents on BOTH Left & Right Hardcovers */}
              <path
                d={`M ${lOuterBotX - 4} ${lOuterBotY + leftDepth + 2} L ${lOuterBotX + 4} ${lOuterBotY + leftDepth + 3}`}
                stroke="#FFD426"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d={`M ${rOuterBotX + 4} ${rOuterBotY + rightDepth + 2} L ${rOuterBotX - 4} ${rOuterBotY + rightDepth + 3}`}
                stroke="#FFD426"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* 2. BOTTOM CENTER SPINE CAP + GOLDEN BOOKMARK RIBBON */}
              <path
                d={`M ${cx - 5} ${spineBotY + leftDepth} Q ${cx} ${spineBotY + Math.max(leftDepth, rightDepth) + 6} ${cx + 5} ${spineBotY + rightDepth} Z`}
                fill="#2E117D"
                stroke="#1A1429"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d={`M ${cx - 3} ${spineBotY + 5} L ${cx + 3} ${spineBotY + 5} L ${cx + 3} ${spineBotY + 17} L ${cx} ${spineBotY + 13.5} L ${cx - 3} ${spineBotY + 17} Z`}
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />

              {/* 3. THICK 3D UNDERSIDE PAGE BLOCKS ON BOTH LEFT & RIGHT SIDES! */}
              {/* Left Bottom Page Thickness */}
              <path
                d={`M ${cx} ${spineBotY}
                    Q ${lCtrlBotX} ${lCtrlBotY} ${lOuterBotX} ${lOuterBotY}
                    L ${lOuterBotX} ${lOuterBotY + leftDepth}
                    Q ${lCtrlBotX} ${lCtrlBotY + leftDepth} ${cx} ${spineBotY + leftDepth} Z`}
                fill={`url(#${uid}-edge)`}
                stroke="#1A1429"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Left Striation Line */}
              <path
                d={`M ${cx - 2} ${spineBotY + leftDepth * 0.5} Q ${lCtrlBotX} ${lCtrlBotY + leftDepth * 0.5} ${lOuterBotX + 1} ${lOuterBotY + leftDepth * 0.5}`}
                stroke="#BFA980"
                strokeWidth="1.05"
                fill="none"
              />

              {/* Right Bottom Page Thickness */}
              <path
                d={`M ${cx} ${spineBotY}
                    Q ${rCtrlBotX} ${rCtrlBotY} ${rOuterBotX} ${rOuterBotY}
                    L ${rOuterBotX} ${rOuterBotY + rightDepth}
                    Q ${rCtrlBotX} ${rCtrlBotY + rightDepth} ${cx} ${spineBotY + rightDepth} Z`}
                fill={`url(#${uid}-edge)`}
                stroke="#1A1429"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Right Striation Lines */}
              <path
                d={`M ${cx + 2} ${spineBotY + rightDepth * 0.38} Q ${rCtrlBotX} ${rCtrlBotY + rightDepth * 0.38} ${rOuterBotX - 1} ${rOuterBotY + rightDepth * 0.38}`}
                stroke="#BFA980"
                strokeWidth="1.05"
                fill="none"
              />
              <path
                d={`M ${cx + 2} ${spineBotY + rightDepth * 0.7} Q ${rCtrlBotX} ${rCtrlBotY + rightDepth * 0.7} ${rOuterBotX - 1} ${rOuterBotY + rightDepth * 0.7}`}
                stroke="#BFA980"
                strokeWidth="1.05"
                fill="none"
              />

              {/* 4. SYMMETRIC ARCHED LEFT & RIGHT OPEN PAGES (Crisp Double-Page Spread!) */}
              {/* Left Open Page */}
              <path
                d={`M ${cx} ${spineTopY}
                    Q ${lCtrlTopX} ${lCtrlTopY} ${lOuterTopX} ${lOuterTopY}
                    L ${lOuterBotX} ${lOuterBotY}
                    Q ${lCtrlBotX} ${lCtrlBotY} ${cx} ${spineBotY} Z`}
                fill={`url(#${uid}-page-l)`}
                stroke="#1A1429"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />

              {/* Right Open Page */}
              <path
                d={`M ${cx} ${spineTopY}
                    Q ${rCtrlTopX} ${rCtrlTopY} ${rOuterTopX} ${rOuterTopY}
                    L ${rOuterBotX} ${rOuterBotY}
                    Q ${rCtrlBotX} ${rCtrlBotY} ${cx} ${spineBotY} Z`}
                fill={`url(#${uid}-page-r)`}
                stroke="#1A1429"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />

              {/* 5. VIVID MINIATURE ARCANE SCRIPT & CONSTELLATION ON BOTH PAGES */}
              {/* Left Page Text Lines */}
              <path
                d={`M ${cx - halfW * 0.76} ${lOuterTopY + 11} Q ${cx - halfW * 0.45} ${lCtrlTopY + 11} ${cx - 8} ${spineTopY + 10}`}
                stroke={isComplete ? '#5227CC' : '#7C5AF0'}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d={`M ${cx - halfW * 0.72} ${lOuterTopY + 18} Q ${cx - halfW * 0.45} ${lCtrlTopY + 18} ${cx - 10} ${spineTopY + 17}`}
                stroke="#49A6F2"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d={`M ${cx - halfW * 0.66} ${lOuterTopY + 25} Q ${cx - halfW * 0.44} ${lCtrlTopY + 25} ${cx - 12} ${spineTopY + 24}`}
                stroke={isComplete ? '#E5B800' : '#C9B374'}
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Right Page Text Lines */}
              <path
                d={`M ${cx + 8} ${spineTopY + 10} Q ${cx + halfW * 0.45} ${rCtrlTopY + 11} ${cx + halfW * 0.76} ${rOuterTopY + 11}`}
                stroke={isComplete ? '#5227CC' : '#7C5AF0'}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d={`M ${cx + 10} ${spineTopY + 17} Q ${cx + halfW * 0.45} ${rCtrlTopY + 18} ${cx + halfW * 0.72} ${rOuterTopY + 18}`}
                stroke="#49A6F2"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d={`M ${cx + 12} ${spineTopY + 24} Q ${cx + halfW * 0.44} ${rCtrlTopY + 25} ${cx + halfW * 0.66} ${rOuterTopY + 25}`}
                stroke={isComplete ? '#E5B800' : '#C9B374'}
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* 6. SINGLE GRACEFUL TURNING PAGE MID-SCROLL (Settles Flat Before 100%) */}
              {showTurningLeaf && (
                <path
                  d={`M ${cx} ${spineTopY}
                      Q ${(cx + leafTipX) / 2} ${leafTipTopY - 4} ${leafTipX} ${leafTipTopY}
                      L ${leafTipX} ${leafTipBotY}
                      Q ${(cx + leafTipX) / 2} ${leafTipBotY - 3} ${cx} ${spineBotY} Z`}
                  fill="#FFFDF9"
                  stroke="#1A1429"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  opacity="0.96"
                />
              )}

              {/* 7. GLOWING CENTER SPINE CREASE & COMPLETE CITRINE CORE STAR */}
              <path
                d={`M ${cx} ${spineTopY} L ${cx} ${spineBotY}`}
                stroke={isComplete ? '#FFD426' : '#5227CC'}
                strokeWidth={isComplete ? '2.4' : '1.8'}
                strokeLinecap="round"
              />
              {isComplete && (
                <g>
                  <path
                    d="M 70 16 L 73 23.5 L 80.5 26.5 L 73 29.5 L 70 37 L 67 29.5 L 59.5 26.5 L 67 23.5 Z"
                    fill="#FFD426"
                    stroke="#1A1429"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="70" cy="26.5" r="2.5" fill="#FFFFFF" />
                </g>
              )}
            </g>
          )}
        </svg>

        {/* TOP LAYER (z-20): Crisp Rising Stardust Sparkles ABOVE Book at 100% */}
        {isComplete && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-2 bottom-4 overflow-visible z-20"
          >
            {GRIMOIRE_ENERGY_SPARKS.map((sp, i) => (
              <svg
                key={i}
                width={sp.size}
                height={sp.size}
                viewBox="0 0 16 16"
                fill="none"
                className="orias-grimoire-energy-spark absolute top-[32%]"
                style={
                  {
                    left: sp.left,
                    animationDelay: sp.delay,
                    '--gx': sp.gx,
                  } as CSSProperties
                }
              >
                <path
                  d="M8 0.5L9.95 6.05L15.5 8L9.95 9.95L8 15.5L6.05 9.95L0.5 8L6.05 6.05L8 0.5Z"
                  fill={sp.color}
                  stroke="#1A1429"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>
            ))}
          </div>
        )}
      </div>

      {/* Optional Permanent Percentage Pill (off by default for clean header) */}
      {showPercent && (
        <span
          data-testid={`${testId}-percent`}
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-extrabold tabular-nums transition-all duration-200 ${
            isComplete
              ? 'border-[#FFD426] bg-gradient-to-r from-[#FFF9DB] via-[#FFFFFF] to-[#EFEAFE] text-[#5227CC] shadow-[0_2px_0_rgba(229,184,0,0.45)]'
              : 'border-[#D4DBE6] bg-white/95 text-[#5227CC] shadow-[0_2px_0_rgba(212,219,230,0.65)]'
          }`}
        >
          {isComplete && <span className="text-[#E5B800]">✦</span>}
          <span>{roundedPct}%</span>
        </span>
      )}
    </WrapperTag>
  );

  if (showPercent) {
    return bookNode;
  }

  return (
    <OriasTooltip
      placement={tooltipPlacement}
      tone={isComplete ? 'citrine' : 'prism'}
      content={
        <span className="font-mono font-extrabold tabular-nums">
          {roundedPct}%
        </span>
      }
      maxWidthClass="max-w-[120px]"
      testId={`${testId}-tooltip`}
    >
      {bookNode}
    </OriasTooltip>
  );
}
