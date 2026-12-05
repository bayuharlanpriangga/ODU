import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import {
  calculateSlingshotBridge,
  computeTargetTabScrollLeft,
  getHorizontalSlideState,
  getTabDirection,
  resolveMagicWandActiveLabel,
  type HorizontalSlideState,
  type SlingshotBridge,
} from '../../lib/physics/Tabs/tabs';

export interface OriasMagicTabOption<T extends string> {
  id: T;
  label: string;
}

type MagicTabPhase = 'closed' | 'summoning' | 'open' | 'vanishing';

interface IndicatorBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface StarParticle {
  id: number;
  leftPct: number;
  topPct: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  delayMs: number;
  color: string;
  stroke: string;
}

const VANISH_STAR_PARTICLES: StarParticle[] = [
  { id: 1, leftPct: 5, topPct: 48, dx: -14, dy: -26, rot: 72, size: 12, delayMs: 0, color: '#FFD426', stroke: '#E5B800' },
  { id: 2, leftPct: 11, topPct: 24, dx: 6, dy: -32, rot: -84, size: 9, delayMs: 22, color: '#49A6F2', stroke: '#0A549E' },
  { id: 3, leftPct: 18, topPct: 72, dx: -10, dy: -20, rot: 95, size: 11, delayMs: 36, color: '#FFD426', stroke: '#E5B800' },
  { id: 4, leftPct: 24, topPct: 38, dx: 12, dy: -34, rot: 110, size: 14, delayMs: 18, color: '#7B57E8', stroke: '#5227CC' },
  { id: 5, leftPct: 31, topPct: 62, dx: -8, dy: -28, rot: -68, size: 10, delayMs: 48, color: '#93D2FF', stroke: '#49A6F2' },
  { id: 6, leftPct: 38, topPct: 28, dx: 10, dy: -36, rot: 88, size: 13, delayMs: 30, color: '#FFD426', stroke: '#E5B800' },
  { id: 7, leftPct: 44, topPct: 74, dx: -12, dy: -24, rot: -92, size: 9, delayMs: 56, color: '#FFFFFF', stroke: '#49A6F2' },
  { id: 8, leftPct: 50, topPct: 42, dx: 8, dy: -35, rot: 120, size: 15, delayMs: 40, color: '#FFD426', stroke: '#E5B800' },
  { id: 9, leftPct: 57, topPct: 22, dx: -9, dy: -30, rot: -75, size: 11, delayMs: 65, color: '#49A6F2', stroke: '#0A549E' },
  { id: 10, leftPct: 63, topPct: 68, dx: 14, dy: -26, rot: 82, size: 10, delayMs: 52, color: '#7B57E8', stroke: '#5227CC' },
  { id: 11, leftPct: 70, topPct: 36, dx: -7, dy: -34, rot: 104, size: 13, delayMs: 72, color: '#FFD426', stroke: '#E5B800' },
  { id: 12, leftPct: 76, topPct: 76, dx: 11, dy: -22, rot: -86, size: 9, delayMs: 60, color: '#93D2FF', stroke: '#49A6F2' },
  { id: 13, leftPct: 82, topPct: 30, dx: 16, dy: -32, rot: 98, size: 14, delayMs: 82, color: '#FFD426', stroke: '#E5B800' },
  { id: 14, leftPct: 88, topPct: 60, dx: -6, dy: -28, rot: -108, size: 11, delayMs: 74, color: '#49A6F2', stroke: '#0A549E' },
  { id: 15, leftPct: 93, topPct: 40, dx: 18, dy: -30, rot: 90, size: 12, delayMs: 92, color: '#7B57E8', stroke: '#5227CC' },
  { id: 16, leftPct: 97, topPct: 66, dx: 14, dy: -22, rot: -70, size: 9, delayMs: 98, color: '#FFD426', stroke: '#E5B800' },
];

export interface OriasMagicTabsProps<T extends string> {
  tabs: readonly OriasMagicTabOption<T>[];
  value: T;
  onChange: (nextId: T, direction: 1 | -1) => void;
  /** Apakah tab sihir terbuka saat pertama kali dirender (default true) */
  defaultOpen?: boolean;
  /** Default/base tab ID (e.g. "all" or "semua"). Defaults to resettableFilterValue or first tab. */
  defaultTabId?: T;
  /** When true (default), displays the active tab label inside the Magic Wand button whenever active tab !== defaultTabId. */
  showActiveLabelInWand?: boolean;
  speedMultiplier?: 1 | 2;
  ariaLabel?: string;
  wandAriaLabelOpen?: string;
  wandAriaLabelClosed?: string;
  collapsedHint?: string;
  /** @deprecated Prefer defaultTabId; still supported as fallback for defaultTabId. */
  resettableFilterValue?: T;
  /** @deprecated Kept for backwards compatibility. */
  onResetFilter?: () => void;
  onTelemetry?: (bridge: SlingshotBridge) => void;
  wandTestId?: string;
  tabsTestId?: string;
  className?: string;
}

/**
 * OriasMagicTabs — Trackless Magic Wand Summoner Tabs with Chromatic Prism Slingshot
 * - Zero outer capsule track wrapper: tabs float freely beside the Magic Wand button.
 * - Horizontal Slide: stays on a single row and smoothly slides (drag, touch, wheel, or edge arrows) when tabs overflow.
 * - Smart Wand Label: displays the active tab label inside the Magic Wand button whenever a non-default tab is active.
 * - Summon: flowing 4-color wind-energy ribbon + sequential pop-in.
 * - Switch: full 3-channel Chromatic Prism Slingshot highlight glide (Ungu · Biru Ice · Kuning).
 * - Vanish: 16-particle starlight poof dissipation.
 */
export function OriasMagicTabs<T extends string>({
  tabs,
  value,
  onChange,
  defaultOpen = true,
  defaultTabId,
  showActiveLabelInWand = true,
  speedMultiplier = 1,
  ariaLabel = 'Kategori tab sihir',
  wandAriaLabelOpen = 'Sembunyikan tab kategori',
  wandAriaLabelClosed = 'Tampilkan tab kategori dengan tongkat sihir',
  collapsedHint,
  resettableFilterValue,
  onTelemetry,
  wandTestId = 'magic-tabs-wand-btn',
  tabsTestId = 'magic-category-tabs',
  className = '',
}: OriasMagicTabsProps<T>) {
  const uid = useId().replace(/:/g, '');
  const [tabPhase, setTabPhase] = useState<MagicTabPhase>(defaultOpen ? 'open' : 'closed');
  const [wandCastTick, setWandCastTick] = useState(0);

  // Horizontal slide viewport & strip refs
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevBoxRef = useRef<IndicatorBox | null>(null);
  const prevValueRef = useRef<T>(value);
  const slingshotTimersRef = useRef<number[]>([]);
  const magicTimerRef = useRef<number | null>(null);

  // Pointer mouse-drag state (touch/pen uses native smooth horizontal pan)
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    hasDragged: boolean;
  }>({ active: false, startX: 0, startScrollLeft: 0, hasDragged: false });
  const suppressNextClickRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const [slideState, setSlideState] = useState<HorizontalSlideState>({
    isOverflowing: false,
    canScrollLeft: false,
    canScrollRight: false,
  });

  const [box, setBox] = useState<IndicatorBox | null>(null);
  const [trailBox, setTrailBox] = useState<IndicatorBox | null>(null);
  const [slingshotPhase, setSlingshotPhase] = useState<'idle' | 'stretching' | 'settling'>('idle');
  const [phaseDurationMs, setPhaseDurationMs] = useState(0);
  const [trailDir, setTrailDir] = useState<1 | -1>(1);
  const [snapTick, setSnapTick] = useState(0);

  const isTabsVisible = tabPhase !== 'closed';
  const isWandActive = tabPhase === 'summoning' || tabPhase === 'open';
  const activeWandLabel = resolveMagicWandActiveLabel({
    tabs,
    value,
    isTabsOpen: isWandActive,
    defaultTabId: defaultTabId ?? resettableFilterValue,
    showActiveLabelInWand,
  });
  const hasActiveWandLabel = activeWandLabel !== null;
  const isWandHighlighted = isWandActive || hasActiveWandLabel;

  const clearMagicTimer = () => {
    if (magicTimerRef.current !== null) {
      window.clearTimeout(magicTimerRef.current);
      magicTimerRef.current = null;
    }
  };

  const clearSlingshotTimers = () => {
    for (const timer of slingshotTimersRef.current) {
      window.clearTimeout(timer);
    }
    slingshotTimersRef.current = [];
  };

  const measureTab = (tabId: T): IndicatorBox | null => {
    const el = buttonRefs.current[tabId];
    if (!el) return null;
    return {
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    };
  };

  const syncSlideState = useCallback(() => {
    const viewport = scrollViewportRef.current;
    if (!viewport) {
      setSlideState((prev) =>
        prev.isOverflowing || prev.canScrollLeft || prev.canScrollRight
          ? { isOverflowing: false, canScrollLeft: false, canScrollRight: false }
          : prev
      );
      return;
    }
    const next = getHorizontalSlideState(
      viewport.scrollLeft,
      viewport.clientWidth,
      viewport.scrollWidth
    );
    setSlideState((prev) =>
      prev.isOverflowing === next.isOverflowing &&
      prev.canScrollLeft === next.canScrollLeft &&
      prev.canScrollRight === next.canScrollRight
        ? prev
        : next
    );
  }, []);

  useEffect(() => {
    return () => {
      clearMagicTimer();
      clearSlingshotTimers();
    };
  }, []);

  // Measure & animate Chromatic Prism Slingshot indicator whenever visible or active tab changes
  useLayoutEffect(() => {
    if (!isTabsVisible) {
      prevBoxRef.current = null;
      setBox(null);
      setTrailBox(null);
      setSlingshotPhase('idle');
      return;
    }

    const nextBox = measureTab(value);
    if (!nextBox) return;

    const prevBox = prevBoxRef.current;
    const prevValue = prevValueRef.current;

    if (!prevBox || prevValue === value) {
      prevBoxRef.current = nextBox;
      prevValueRef.current = value;
      setBox(nextBox);
      setTrailBox(nextBox);
      setSlingshotPhase('idle');
      return;
    }

    clearSlingshotTimers();

    const sameRow = Math.abs(prevBox.top - nextBox.top) < 8;
    const bridge = calculateSlingshotBridge(prevBox, nextBox, speedMultiplier);
    onTelemetry?.(bridge);
    setTrailDir(bridge.direction);

    if (!sameRow) {
      setSlingshotPhase('settling');
      setPhaseDurationMs(bridge.settleDurationMs);
      setBox(nextBox);
      setTrailBox(nextBox);
      setSnapTick((n) => n + 1);
      prevBoxRef.current = nextBox;
      prevValueRef.current = value;

      const tDone = window.setTimeout(
        () => setSlingshotPhase('idle'),
        bridge.settleDurationMs + 40
      );
      slingshotTimersRef.current.push(tDone);
      return;
    }

    // Phase 1: 3-Channel Optical Bridge Stretch across origin -> target
    const stretched: IndicatorBox = {
      left: bridge.bridgeLeft,
      top: nextBox.top,
      width: bridge.bridgeWidth,
      height: nextBox.height,
    };

    setSlingshotPhase('stretching');
    setPhaseDurationMs(bridge.stretchDurationMs);
    setBox(stretched);
    setTrailBox(stretched);

    // Phase 2: Precision Crystal Snap into target tab + shimmer & Citrine star
    const tSnap = window.setTimeout(() => {
      setSlingshotPhase('settling');
      setPhaseDurationMs(bridge.settleDurationMs);
      setBox(nextBox);
      setTrailBox(nextBox);
      setSnapTick((n) => n + 1);
    }, bridge.stretchDurationMs);

    const tIdle = window.setTimeout(() => {
      setSlingshotPhase('idle');
    }, bridge.stretchDurationMs + bridge.settleDurationMs + 40);

    slingshotTimersRef.current.push(tSnap, tIdle);
    prevBoxRef.current = nextBox;
    prevValueRef.current = value;
  }, [value, isTabsVisible, speedMultiplier]);

  // Keep indicator locked and horizontal slide state synced on resize & scroll
  useEffect(() => {
    const strip = stripRef.current;
    const viewport = scrollViewportRef.current;
    if (!isTabsVisible || !strip || !viewport) return;

    syncSlideState();

    const handleScroll = () => syncSlideState();
    viewport.addEventListener('scroll', handleScroll, { passive: true });

    // Non-passive wheel listener translates vertical wheel into horizontal slide when overflowing
    const handleWheel = (event: WheelEvent) => {
      if (viewport.scrollWidth <= viewport.clientWidth + 4) return;
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        const atStart = viewport.scrollLeft <= 1 && event.deltaY < 0;
        const atEnd =
          viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1 &&
          event.deltaY > 0;
        if (!atStart && !atEnd) {
          event.preventDefault();
          viewport.scrollLeft += event.deltaY;
          syncSlideState();
        }
      }
    };
    viewport.addEventListener('wheel', handleWheel, { passive: false });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        const measured = measureTab(prevValueRef.current);
        if (measured) {
          prevBoxRef.current = measured;
          setBox(measured);
          setTrailBox(measured);
        }
        syncSlideState();
      });
      observer.observe(strip);
      observer.observe(viewport);
    }

    return () => {
      viewport.removeEventListener('scroll', handleScroll);
      viewport.removeEventListener('wheel', handleWheel);
      observer?.disconnect();
    };
  }, [isTabsVisible, tabs.length, activeWandLabel, syncSlideState]);

  // Ensure active tab smoothly slides into the visible horizontal viewport when changed or opened
  useEffect(() => {
    if (!isTabsVisible) return;
    const viewport = scrollViewportRef.current;
    const activeEl = buttonRefs.current[value];
    if (!viewport || !activeEl) return;

    const frame = window.requestAnimationFrame(() => {
      syncSlideState();
      if (viewport.scrollWidth <= viewport.clientWidth + 4) return;
      const tabLeft = activeEl.offsetLeft;
      const tabRight = tabLeft + activeEl.offsetWidth;
      const viewLeft = viewport.scrollLeft;
      const viewRight = viewLeft + viewport.clientWidth;
      const edgeBuffer = 42;
      if (tabLeft < viewLeft + edgeBuffer || tabRight > viewRight - edgeBuffer) {
        const targetLeft = computeTargetTabScrollLeft(
          tabLeft,
          activeEl.offsetWidth,
          viewport.clientWidth,
          viewport.scrollWidth
        );
        viewport.scrollTo({ left: targetLeft, behavior: 'smooth' });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [value, isTabsVisible, syncSlideState]);

  const handleSlideBy = (direction: -1 | 1) => {
    const viewport = scrollViewportRef.current;
    if (!viewport) return;
    const step = Math.max(140, Math.round(viewport.clientWidth * 0.62));
    viewport.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleViewportPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const viewport = scrollViewportRef.current;
    if (!viewport || viewport.scrollWidth <= viewport.clientWidth + 4) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: viewport.scrollLeft,
      hasDragged: false,
    };

    const handleMove = (moveEvent: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = moveEvent.clientX - dragRef.current.startX;
      if (!dragRef.current.hasDragged && Math.abs(dx) > 6) {
        dragRef.current.hasDragged = true;
        setIsDragging(true);
      }
      if (dragRef.current.hasDragged) {
        viewport.scrollLeft = dragRef.current.startScrollLeft - dx;
      }
    };

    const handleUp = () => {
      if (dragRef.current.hasDragged) {
        suppressNextClickRef.current = true;
        window.setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 0);
      }
      dragRef.current.active = false;
      dragRef.current.hasDragged = false;
      setIsDragging(false);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const handleViewportClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (suppressNextClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressNextClickRef.current = false;
    }
  };

  const handleToggleMagicTabs = () => {
    clearMagicTimer();
    clearSlingshotTimers();
    setWandCastTick((n) => n + 1);

    if (tabPhase === 'closed' || tabPhase === 'vanishing') {
      setTabPhase('summoning');
      magicTimerRef.current = window.setTimeout(() => {
        setTabPhase('open');
        magicTimerRef.current = null;
      }, 650);
    } else {
      setTabPhase('vanishing');
      magicTimerRef.current = window.setTimeout(() => {
        setTabPhase('closed');
        magicTimerRef.current = null;
      }, 540);
    }
  };

  const handleSelect = (nextId: T) => {
    if (nextId === value) return;
    const fromIdx = tabs.findIndex((t) => t.id === value);
    const toIdx = tabs.findIndex((t) => t.id === nextId);
    const dir = getTabDirection(fromIdx, toIdx);
    onChange(nextId, dir);
  };

  const handleKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + delta + tabs.length) % tabs.length;
    const nextTab = tabs[nextIdx];
    if (nextTab) {
      handleSelect(nextTab.id);
      buttonRefs.current[nextTab.id]?.focus();
    }
  };

  const easing =
    slingshotPhase === 'stretching'
      ? 'cubic-bezier(0.32, 0, 0.2, 1)'
      : 'cubic-bezier(0.16, 1, 0.3, 1)';

  const showChromaticTrails =
    tabPhase === 'open' && slingshotPhase !== 'idle' && trailBox !== null;

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === value)
  );

  const indicatorPhaseAnimClass =
    tabPhase === 'summoning'
      ? 'orias-magic-tab-summon'
      : tabPhase === 'vanishing'
      ? 'orias-magic-tab-vanish'
      : '';

  const indicatorPhaseDelay =
    tabPhase === 'summoning'
      ? `${activeIndex * 68}ms`
      : tabPhase === 'vanishing'
      ? `${activeIndex * 26}ms`
      : undefined;

  const baseWandLabel = isWandActive ? wandAriaLabelOpen : wandAriaLabelClosed;
  const computedWandAriaLabel = hasActiveWandLabel
    ? `${baseWandLabel} (Aktif: ${activeWandLabel})`
    : baseWandLabel;

  // Soft background-agnostic fade mask when horizontal overflow is active
  const showLeftSlide = tabPhase === 'open' && slideState.canScrollLeft;
  const showRightSlide = tabPhase === 'open' && slideState.canScrollRight;
  const viewportMask =
    showLeftSlide && showRightSlide
      ? 'linear-gradient(to right, transparent 0px, black 34px, black calc(100% - 34px), transparent 100%)'
      : showLeftSlide
      ? 'linear-gradient(to right, transparent 0px, black 34px, black 100%)'
      : showRightSlide
      ? 'linear-gradient(to right, black 0px, black calc(100% - 34px), transparent 100%)'
      : undefined;

  return (
    <div className={`flex items-center gap-2.5 min-w-0 max-w-full ${className}`}>
      {/* Magic Wand Toggle Button — displays active non-default tab label inside */}
      <button
        type="button"
        data-testid={wandTestId}
        data-active-label={activeWandLabel ?? ''}
        aria-expanded={isWandActive}
        aria-controls={`magic-tabs-${uid}`}
        aria-label={computedWandAriaLabel}
        title={computedWandAriaLabel}
        onClick={handleToggleMagicTabs}
        className={`relative h-10 rounded-[12px] inline-flex items-center justify-center shrink-0 cursor-pointer transition-all duration-200 ${
          hasActiveWandLabel ? 'px-3 gap-2' : 'w-10'
        } ${isWandHighlighted ? 'orias-tab-active' : 'orias-dropdown-trigger'}`}
      >
        <span
          key={`wand-cast-${wandCastTick}`}
          className={`inline-flex items-center justify-center shrink-0 ${
            wandCastTick > 0 ? 'orias-wand-cast' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="wand"
            size={19}
            variant={isWandHighlighted ? 'duotone-purple' : 'duotone-ice'}
            compact
          />
        </span>

        {hasActiveWandLabel && (
          <span
            key={activeWandLabel}
            data-testid="magic-wand-active-label"
            className="orias-wand-label-pop text-xs font-semibold text-[#1A1429] whitespace-nowrap max-w-[132px] truncate"
          >
            {activeWandLabel}
          </span>
        )}

        {isWandHighlighted && (
          <span
            aria-hidden="true"
            className="orias-nav-star-land pointer-events-none absolute -top-1 -right-1 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]"
          >
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
                fill="#FFD426"
                stroke="#E5B800"
                strokeWidth="0.7"
              />
            </svg>
          </span>
        )}
      </button>

      {/* Optional collapsed hint (used on TabsPage playground) */}
      {!isTabsVisible && collapsedHint && (
        <span className="text-xs text-[#545A6E] truncate">{collapsedHint}</span>
      )}

      {/* Trackless Floating Magic Category Tabs with Horizontal Slide & Chromatic Prism Slingshot */}
      {isTabsVisible && (
        <div
          id={`magic-tabs-${uid}`}
          data-testid={tabsTestId}
          data-magic-phase={tabPhase}
          data-slingshot-phase={slingshotPhase}
          data-overflowing={slideState.isOverflowing}
          role="tablist"
          aria-label={ariaLabel}
          className="relative flex items-center min-w-0 max-w-full overflow-visible"
        >
          {/* Flowing Wind Energy Stream sweeping rightward on summon */}
          {tabPhase === 'summoning' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 -inset-y-2.5 z-30 overflow-visible"
            >
              <div
                className="orias-magic-wind-gust absolute inset-y-2 left-0 w-2/3 rounded-full blur-[6px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(82,39,204,0.04) 0%, rgba(73,166,242,0.34) 48%, rgba(255,212,38,0.42) 82%, rgba(255,212,38,0) 100%)',
                }}
              />
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 460 56"
                preserveAspectRatio="none"
                fill="none"
              >
                <defs>
                  <linearGradient id={`wind-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#5227CC" />
                    <stop offset="48%" stopColor="#49A6F2" />
                    <stop offset="84%" stopColor="#FFD426" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                  </linearGradient>
                  <linearGradient id={`wind-sub-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#93D2FF" />
                    <stop offset="55%" stopColor="#FFD426" />
                    <stop offset="100%" stopColor="#5227CC" />
                  </linearGradient>
                </defs>
                <path
                  d="M -6 30 C 48 8, 92 48, 152 24 C 212 4, 264 46, 330 22 C 378 6, 420 34, 468 20"
                  stroke={`url(#wind-grad-${uid})`}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  className="orias-magic-wind-path"
                  style={{
                    filter: 'drop-shadow(0 0 5px rgba(73, 166, 242, 0.72))',
                  }}
                />
                <path
                  d="M -2 38 C 58 24, 118 10, 178 36 C 238 52, 300 12, 368 34 C 408 44, 438 26, 466 30"
                  stroke={`url(#wind-sub-${uid})`}
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  className="orias-magic-wind-path-sub"
                  style={{
                    filter: 'drop-shadow(0 0 4px rgba(255, 212, 38, 0.78))',
                  }}
                />
              </svg>
            </div>
          )}

          {/* Left Slide Arrow Control (only visible when scrolled right) */}
          {showLeftSlide && (
            <button
              type="button"
              data-testid="magic-tabs-slide-left"
              aria-label="Geser tab ke kiri"
              onClick={() => handleSlideBy(-1)}
              className="absolute left-0 z-30 w-7 h-7 rounded-[9px] bg-white/95 backdrop-blur-xs border border-[#D4DBE6] text-[#1A1429] hover:border-[#49A6F2] hover:text-[#5227CC] shadow-[0_3px_10px_-3px_rgba(82,39,204,0.24)] inline-flex items-center justify-center cursor-pointer transition-all duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* Horizontal Scrollable Viewport (single row, generous vertical padding prevents Citrine star clipping) */}
          <div
            ref={scrollViewportRef}
            data-testid="magic-tabs-scroll-viewport"
            onPointerDown={handleViewportPointerDown}
            onClickCapture={handleViewportClickCapture}
            className={`orias-no-scrollbar w-full min-w-0 overflow-x-auto py-2 -my-2 px-1 select-none ${
              slideState.isOverflowing
                ? isDragging
                  ? 'cursor-grabbing'
                  : 'cursor-grab'
                : ''
            }`}
            style={{
              touchAction: 'pan-x',
              maskImage: viewportMask,
              WebkitMaskImage: viewportMask,
            }}
          >
            {/* Open Trackless Single-Row Strip (NO outer capsule box!) */}
            <div
              ref={stripRef}
              className="relative inline-flex flex-nowrap items-center gap-1.5 w-max"
            >
              {/* 3-Channel Chromatic Prism Trails (Ungu Royal · Biru Ice · Kuning Cerah) */}
              {showChromaticTrails && trailBox && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0 rounded-[11px]"
                    style={{
                      left: trailBox.left - trailDir * 4,
                      top: trailBox.top,
                      width: trailBox.width,
                      height: trailBox.height,
                      background: 'rgba(82, 39, 204, 0.18)',
                      border: '1px solid rgba(82, 39, 204, 0.48)',
                      opacity: slingshotPhase === 'stretching' ? 0.95 : 0,
                      transition: `left ${phaseDurationMs}ms ${easing} 0ms, width ${phaseDurationMs}ms ${easing} 0ms, opacity ${Math.round(
                        phaseDurationMs * 0.9
                      )}ms ease-out`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0 rounded-[11px]"
                    style={{
                      left: trailBox.left,
                      top: trailBox.top,
                      width: trailBox.width,
                      height: trailBox.height,
                      background: 'rgba(73, 166, 242, 0.22)',
                      border: '1px solid rgba(73, 166, 242, 0.58)',
                      opacity: slingshotPhase === 'stretching' ? 0.9 : 0,
                      transition: `left ${phaseDurationMs}ms ${easing} ${24 * speedMultiplier}ms, width ${phaseDurationMs}ms ${easing} ${24 * speedMultiplier}ms, opacity ${Math.round(
                        phaseDurationMs * 0.9
                      )}ms ease-out`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0 rounded-[11px]"
                    style={{
                      left: trailBox.left + trailDir * 4,
                      top: trailBox.top,
                      width: trailBox.width,
                      height: trailBox.height,
                      background: 'rgba(255, 212, 38, 0.26)',
                      border: '1px solid rgba(255, 212, 38, 0.72)',
                      opacity: slingshotPhase === 'stretching' ? 0.92 : 0,
                      transition: `left ${phaseDurationMs}ms ${easing} ${48 * speedMultiplier}ms, width ${phaseDurationMs}ms ${easing} ${48 * speedMultiplier}ms, opacity ${Math.round(
                        phaseDurationMs * 0.9
                      )}ms ease-out`,
                    }}
                  />
                </>
              )}

              {/* Primary Gliding Crystal Slingshot Highlight */}
              {box && (
                <div
                  aria-hidden="true"
                  data-testid="orias-magic-tab-indicator"
                  className={`orias-tab-active !absolute z-0 pointer-events-none overflow-visible rounded-[11px] ${indicatorPhaseAnimClass}`}
                  style={{
                    left: box.left,
                    top: box.top,
                    width: box.width,
                    height: box.height,
                    animationDelay: indicatorPhaseDelay,
                    transition:
                      slingshotPhase === 'idle'
                        ? 'none'
                        : `left ${phaseDurationMs}ms ${easing}, top ${phaseDurationMs}ms ${easing}, width ${phaseDurationMs}ms ${easing}, height ${phaseDurationMs}ms ${easing}`,
                  }}
                >
                  {/* Clipped diagonal prism shimmer sweep on landing */}
                  <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]">
                    {snapTick > 0 && (
                      <span
                        key={`magic-shimmer-${snapTick}`}
                        className="orias-nav-comet-shimmer absolute inset-y-0 left-0 w-1/2"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.88) 50%, rgba(255,255,255,0) 100%)',
                          animationDuration: `${380 * speedMultiplier}ms`,
                        }}
                      />
                    )}
                  </span>
                  {/* Twinkling 4-Point Citrine Star perched on top-right crystal corner */}
                  <span
                    key={`magic-star-${snapTick}`}
                    className="absolute -top-1 -right-1 z-20 inline-flex items-center justify-center drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]"
                    style={
                      snapTick > 0
                        ? {
                            animation: `orias-nav-star-land ${360 * speedMultiplier}ms cubic-bezier(0.34, 1.56, 0.64, 1) both`,
                          }
                        : undefined
                    }
                  >
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
                        fill="#FFD426"
                        stroke="#E5B800"
                        strokeWidth="0.7"
                      />
                    </svg>
                  </span>
                </div>
              )}

              {/* Open Floating Category Tab Buttons */}
              {tabs.map((tab, idx) => {
                const isActive = tab.id === value;
                const animClass =
                  tabPhase === 'summoning'
                    ? 'orias-magic-tab-summon'
                    : tabPhase === 'vanishing'
                    ? 'orias-magic-tab-vanish'
                    : '';
                const animStyle: CSSProperties | undefined =
                  tabPhase === 'summoning'
                    ? { animationDelay: `${idx * 68}ms` }
                    : tabPhase === 'vanishing'
                    ? { animationDelay: `${idx * 26}ms` }
                    : undefined;

                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      buttonRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleSelect(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    style={animStyle}
                    className={`relative z-10 shrink-0 px-3.5 py-2 rounded-[11px] text-xs font-semibold whitespace-nowrap cursor-pointer border border-transparent transition-colors duration-150 ${animClass} ${
                      isActive
                        ? 'text-[#1A1429]'
                        : 'text-[#545A6E] hover:text-[#1A1429] hover:bg-white/75'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Slide Arrow Control (only visible when overflowing to the right) */}
          {showRightSlide && (
            <button
              type="button"
              data-testid="magic-tabs-slide-right"
              aria-label="Geser tab ke kanan"
              onClick={() => handleSlideBy(1)}
              className="absolute right-0 z-30 w-7 h-7 rounded-[9px] bg-white/95 backdrop-blur-xs border border-[#D4DBE6] text-[#1A1429] hover:border-[#49A6F2] hover:text-[#5227CC] shadow-[0_3px_10px_-3px_rgba(82,39,204,0.24)] inline-flex items-center justify-center cursor-pointer transition-all duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* Starlight Particle Poof when tabs magically vanish */}
          {tabPhase === 'vanishing' && (
            <div
              aria-hidden="true"
              data-testid="magic-vanish-particles"
              className="pointer-events-none absolute inset-0 overflow-visible z-40"
            >
              {VANISH_STAR_PARTICLES.map((p) => (
                <span
                  key={p.id}
                  className="orias-magic-stardust inline-flex items-center justify-center"
                  style={
                    {
                      left: `${p.leftPct}%`,
                      top: `${p.topPct}%`,
                      animationDelay: `${p.delayMs}ms`,
                      '--dx': `${p.dx}px`,
                      '--dy': `${p.dy}px`,
                      '--rot': `${p.rot}deg`,
                    } as CSSProperties
                  }
                >
                  <svg
                    width={p.size}
                    height={p.size}
                    viewBox="0 0 16 16"
                    fill="none"
                    style={{
                      filter: 'drop-shadow(0 0 4px rgba(255, 212, 38, 0.55))',
                    }}
                  >
                    <path
                      d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
                      fill={p.color}
                      stroke={p.stroke}
                      strokeWidth="0.7"
                    />
                  </svg>
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

