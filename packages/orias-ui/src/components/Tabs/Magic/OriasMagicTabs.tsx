import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import {
  calculateSlingshotBridge,
  computeTargetTabScrollLeft,
  getHorizontalSlideState,
  getTabDirection,
  resolveMagicWandActiveLabel,
  type HorizontalSlideState,
  type SlingshotBridge,
} from '../../../lib/physics/Tabs/tabs';
import { OriasMagicTabsFx, type MagicTabSpawnTarget } from './OriasMagicTabsFx';

export interface OriasMagicTabOption<T extends string> {
  id: T;
  label: string;
  /** Optional custom leading icon or element */
  icon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut */
  iconId?: string;
  /** Optional compact trailing counter */
  badge?: string | number;
  /** Disable individual tab */
  disabled?: boolean;
}

type MagicTabPhase = 'closed' | 'summoning' | 'open' | 'vanishing';

interface IndicatorBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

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
 * OriasMagicTabs — 3D Full-HD Arcane Relic Magic Wand Tabs with 60fps Canvas Spell FX
 * - Hero 3D Arcane Relic wand trigger with prism shockwave burst & recall absorption pulse.
 * - Summon: 60fps double-helix prism comet wave sweeping the exact strip width + mist materialization.
 * - Switch: 3D sculpted crystal keycap with soft 3-channel chromatic prism refraction slingshot + magnetic hover lens.
 * - Vanish: exact-position starlight vortex recall spiraling smoothly back into the Magic Wand.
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
  const [wandAbsorbTick, setWandAbsorbTick] = useState(0);

  // Horizontal slide viewport & strip refs
  const tabsRegionRef = useRef<HTMLDivElement>(null);
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevBoxRef = useRef<IndicatorBox | null>(null);
  const prevValueRef = useRef<T>(value);
  const slingshotTimersRef = useRef<number[]>([]);
  const magicTimerRef = useRef<number | null>(null);

  // FX canvas metrics captured at exact summon/vanish trigger
  const [fxMetrics, setFxMetrics] = useState<{
    width: number;
    height: number;
    targets: MagicTabSpawnTarget[];
  }>({ width: 420, height: 44, targets: [] });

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
  const [hoverBox, setHoverBox] = useState<IndicatorBox | null>(null);
  const [hoveredId, setHoveredId] = useState<T | null>(null);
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

  const captureFxMetrics = useCallback((): {
    width: number;
    height: number;
    targets: MagicTabSpawnTarget[];
  } => {
    const region = tabsRegionRef.current;
    const viewport = scrollViewportRef.current;
    const regionRect = region?.getBoundingClientRect();
    const width = Math.max(160, Math.round(regionRect?.width ?? viewport?.clientWidth ?? 420));
    const height = Math.max(40, Math.round(regionRect?.height ?? 44));

    const targets: MagicTabSpawnTarget[] = [];
    if (regionRect) {
      for (const tab of tabs) {
        const el = buttonRefs.current[tab.id];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const cx = r.left - regionRect.left + r.width / 2;
        const cy = r.top - regionRect.top + r.height / 2;
        if (cx >= -12 && cx <= width + 18) {
          targets.push({ x: cx, y: cy, width: r.width });
        }
      }
    }
    return { width, height, targets };
  }, [tabs]);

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

  // Measure real strip dimensions immediately on summon mount so 60fps Canvas matches exact strip width
  useLayoutEffect(() => {
    if (tabPhase === 'summoning') {
      setFxMetrics(captureFxMetrics());
    }
  }, [tabPhase, captureFxMetrics]);

  // Measure & animate Chromatic Prism Slingshot indicator whenever visible or active tab changes
  useLayoutEffect(() => {
    if (!isTabsVisible) {
      prevBoxRef.current = null;
      setBox(null);
      setTrailBox(null);
      setHoveredId(null);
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

    // Phase 1: Soft 3-Channel Optical Refraction Stretch across origin -> target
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

    // Phase 2: Precision 3D Crystal Keycap Snap into target tab + shimmer & Citrine star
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

  // Keep magnetic hover lens locked to hovered inactive tab
  useLayoutEffect(() => {
    if (!hoveredId || hoveredId === value || tabPhase !== 'open') return;
    const measured = measureTab(hoveredId);
    if (measured) {
      setHoverBox(measured);
    }
  }, [hoveredId, value, tabPhase]);

  // Keep indicator locked and horizontal slide state synced on resize & scroll
  useEffect(() => {
    const strip = stripRef.current;
    const viewport = scrollViewportRef.current;
    if (!isTabsVisible || !strip || !viewport) return;

    syncSlideState();

    const handleScroll = () => syncSlideState();
    viewport.addEventListener('scroll', handleScroll, { passive: true });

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
    setHoveredId(null);
    setWandCastTick((n) => n + 1);

    const mult = Math.max(0.5, speedMultiplier);

    if (tabPhase === 'closed' || tabPhase === 'vanishing') {
      setTabPhase('summoning');
      magicTimerRef.current = window.setTimeout(() => {
        setTabPhase('open');
        magicTimerRef.current = null;
      }, Math.round(640 * mult));
    } else {
      setFxMetrics(captureFxMetrics());
      setTabPhase('vanishing');
      magicTimerRef.current = window.setTimeout(() => {
        setTabPhase('closed');
        setWandAbsorbTick((n) => n + 1);
        magicTimerRef.current = null;
      }, Math.round(520 * mult));
    }
  };

  const handleSelect = (nextId: T) => {
    const target = tabs.find((t) => t.id === nextId);
    if (target?.disabled || nextId === value) return;
    const fromIdx = tabs.findIndex((t) => t.id === value);
    const toIdx = tabs.findIndex((t) => t.id === nextId);
    const dir = getTabDirection(fromIdx, toIdx);
    onChange(nextId, dir);
  };

  const handleKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    for (let step = 1; step <= tabs.length; step++) {
      const nextIdx = (idx + delta * step + tabs.length) % tabs.length;
      const nextTab = tabs[nextIdx];
      if (nextTab && !nextTab.disabled) {
        handleSelect(nextTab.id);
        buttonRefs.current[nextTab.id]?.focus();
        break;
      }
    }
  };

  const easing =
    slingshotPhase === 'stretching'
      ? 'cubic-bezier(0.32, 0, 0.2, 1)'
      : 'cubic-bezier(0.16, 1, 0.3, 1)';

  const showChromaticTrails =
    tabPhase === 'open' && slingshotPhase !== 'idle' && trailBox !== null;

  const showHoverLens =
    tabPhase === 'open' &&
    slingshotPhase === 'idle' &&
    hoveredId !== null &&
    hoveredId !== value &&
    hoverBox !== null;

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
      ? `${Math.min(activeIndex, 8) * 48 * speedMultiplier}ms`
      : tabPhase === 'vanishing'
        ? `${Math.min(activeIndex, 8) * 20 * speedMultiplier}ms`
        : undefined;

  const baseWandLabel = isWandActive ? wandAriaLabelOpen : wandAriaLabelClosed;
  const computedWandAriaLabel = hasActiveWandLabel
    ? `${baseWandLabel} (Aktif: ${activeWandLabel})`
    : baseWandLabel;

  const showLeftSlide = tabPhase === 'open' && slideState.canScrollLeft;
  const showRightSlide = tabPhase === 'open' && slideState.canScrollRight;
  const viewportMask =
    showLeftSlide && showRightSlide
      ? 'linear-gradient(to right, transparent 0px, black 38px, black calc(100% - 38px), transparent 100%)'
      : showLeftSlide
        ? 'linear-gradient(to right, transparent 0px, black 38px, black 100%)'
        : showRightSlide
          ? 'linear-gradient(to right, black 0px, black calc(100% - 38px), transparent 100%)'
          : undefined;

  return (
    <div className={`flex items-center gap-2.5 min-w-0 max-w-full ${className}`}>
      {/* Hero 3D Arcane Relic Magic Wand Button */}
      <button
        type="button"
        data-testid={wandTestId}
        data-active-label={activeWandLabel ?? ''}
        aria-expanded={isWandActive}
        aria-controls={`magic-tabs-${uid}`}
        aria-label={computedWandAriaLabel}
        title={computedWandAriaLabel}
        onClick={handleToggleMagicTabs}
        className={`orias-wand-relic-btn h-10 inline-flex items-center justify-center shrink-0 cursor-pointer ${
          hasActiveWandLabel ? 'px-3 gap-2' : 'w-10'
        } ${isWandHighlighted ? 'orias-wand-relic-active' : ''} ${
          wandAbsorbTick > 0 && !isTabsVisible ? 'orias-wand-absorb-pulse' : ''
        }`}
      >
        {/* Expanding Prism Shockwave Ring on Every Wand Cast */}
        {wandCastTick > 0 && (
          <span
            key={`shockwave-${wandCastTick}`}
            aria-hidden="true"
            className="orias-wand-shockwave"
          />
        )}

        <span
          key={`wand-cast-${wandCastTick}`}
          className={`inline-flex items-center justify-center shrink-0 ${
            wandCastTick > 0 ? 'orias-wand-cast' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="wand"
            size={19}
            variant={isWandHighlighted ? 'duotone-ice' : 'duotone-purple'}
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
            className="orias-nav-star-land pointer-events-none absolute -top-1 -right-1 inline-flex drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.52)]"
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

      {/* Trackless Floating Magic Category Tabs with 60fps Canvas Spell FX & 3D Slingshot */}
      {isTabsVisible && (
        <div
          ref={tabsRegionRef}
          id={`magic-tabs-${uid}`}
          data-testid={tabsTestId}
          data-magic-phase={tabPhase}
          data-slingshot-phase={slingshotPhase}
          data-overflowing={slideState.isOverflowing}
          role="tablist"
          aria-label={ariaLabel}
          className="relative flex items-center min-w-0 max-w-full overflow-visible"
        >
          {/* 60fps High-DPI Arcane Spell Canvas: Summon Prism Wave OR Vanish Starlight Recall */}
          {tabPhase === 'summoning' && (
            <OriasMagicTabsFx
              key={`fx-summon-${wandCastTick}`}
              mode="summon"
              stageWidth={fxMetrics.width}
              stageHeight={fxMetrics.height}
              targets={fxMetrics.targets}
              speedMultiplier={speedMultiplier}
            />
          )}

          {tabPhase === 'vanishing' && (
            <OriasMagicTabsFx
              key={`fx-vanish-${wandCastTick}`}
              mode="vanish"
              stageWidth={fxMetrics.width}
              stageHeight={fxMetrics.height}
              targets={fxMetrics.targets}
              speedMultiplier={speedMultiplier}
              testId="magic-vanish-particles"
            />
          )}

          {/* Left 3D Floating Crystal Chevron Control */}
          {showLeftSlide && (
            <button
              type="button"
              data-testid="magic-tabs-slide-left"
              aria-label="Geser tab ke kiri"
              onClick={() => handleSlideBy(-1)}
              className="orias-magic-slide-btn absolute left-0 z-30 w-7.5 h-7.5 text-[#3B2680] inline-flex items-center justify-center cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* Horizontal Scrollable Viewport */}
          <div
            ref={scrollViewportRef}
            data-testid="magic-tabs-scroll-viewport"
            onPointerDown={handleViewportPointerDown}
            onClickCapture={handleViewportClickCapture}
            className={`orias-no-scrollbar w-full min-w-0 overflow-x-auto py-2.5 -my-2.5 px-1 select-none ${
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
            {/* Open Trackless Single-Row Strip */}
            <div
              ref={stripRef}
              onMouseLeave={() => setHoveredId(null)}
              className="relative inline-flex flex-nowrap items-center gap-1.5 w-max"
            >
              {/* Magnetic Gliding Optical Glass Hover Lens */}
              <span
                aria-hidden="true"
                className="orias-tab-hover-lens"
                style={{
                  opacity: showHoverLens ? 1 : 0,
                  width: hoverBox?.width ?? 0,
                  height: hoverBox?.height ?? 0,
                  transform: hoverBox
                    ? `translate3d(${hoverBox.left}px, ${hoverBox.top}px, 0)`
                    : 'translate3d(0, 0, 0)',
                }}
              />

              {/* Soft 3-Channel Chromatic Prism Refraction Aura Trails */}
              {showChromaticTrails && trailBox && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0 rounded-[12px]"
                    style={{
                      left: trailBox.left - trailDir * 5,
                      top: trailBox.top,
                      width: trailBox.width,
                      height: trailBox.height,
                      background:
                        'linear-gradient(108deg, rgba(106, 62, 230, 0.34) 0%, rgba(124, 90, 240, 0.14) 100%)',
                      filter: 'blur(2.5px)',
                      opacity: slingshotPhase === 'stretching' ? 0.92 : 0,
                      transition: `left ${phaseDurationMs}ms ${easing} 0ms, width ${phaseDurationMs}ms ${easing} 0ms, opacity ${Math.round(
                        phaseDurationMs * 0.9
                      )}ms ease-out`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0 rounded-[12px]"
                    style={{
                      left: trailBox.left,
                      top: trailBox.top,
                      width: trailBox.width,
                      height: trailBox.height,
                      background:
                        'linear-gradient(108deg, rgba(73, 166, 242, 0.36) 0%, rgba(147, 210, 255, 0.22) 100%)',
                      filter: 'blur(2px)',
                      opacity: slingshotPhase === 'stretching' ? 0.9 : 0,
                      transition: `left ${phaseDurationMs}ms ${easing} ${22 * speedMultiplier}ms, width ${phaseDurationMs}ms ${easing} ${22 * speedMultiplier}ms, opacity ${Math.round(
                        phaseDurationMs * 0.9
                      )}ms ease-out`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0 rounded-[12px]"
                    style={{
                      left: trailBox.left + trailDir * 5,
                      top: trailBox.top,
                      width: trailBox.width,
                      height: trailBox.height,
                      background:
                        'linear-gradient(108deg, rgba(255, 212, 38, 0.28) 0%, rgba(255, 232, 128, 0.42) 100%)',
                      filter: 'blur(2.5px)',
                      opacity: slingshotPhase === 'stretching' ? 0.92 : 0,
                      transition: `left ${phaseDurationMs}ms ${easing} ${44 * speedMultiplier}ms, width ${phaseDurationMs}ms ${easing} ${44 * speedMultiplier}ms, opacity ${Math.round(
                        phaseDurationMs * 0.9
                      )}ms ease-out`,
                    }}
                  />
                </>
              )}

              {/* Primary 3D Sculpted Crystal Keycap Slingshot Highlight */}
              {box && (
                <div
                  aria-hidden="true"
                  data-testid="orias-magic-tab-indicator"
                  className={`orias-tab-active !absolute z-0 pointer-events-none overflow-visible rounded-[12px] ${indicatorPhaseAnimClass}`}
                  style={{
                    left: box.left,
                    top: box.top,
                    width: box.width,
                    height: box.height,
                    animationDelay: indicatorPhaseDelay,
                    animationDuration:
                      tabPhase === 'summoning'
                        ? `${360 * speedMultiplier}ms`
                        : tabPhase === 'vanishing'
                          ? `${320 * speedMultiplier}ms`
                          : undefined,
                    transition:
                      slingshotPhase === 'idle'
                        ? 'none'
                        : `left ${phaseDurationMs}ms ${easing}, top ${phaseDurationMs}ms ${easing}, width ${phaseDurationMs}ms ${easing}, height ${phaseDurationMs}ms ${easing}`,
                  }}
                >
                  {/* Clipped diagonal prism sheen sweep on landing */}
                  <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[11px]">
                    {snapTick > 0 && (
                      <span
                        key={`magic-shimmer-${snapTick}`}
                        className="orias-nav-comet-shimmer absolute inset-y-0 left-0 w-1/2"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0) 100%)',
                          animationDuration: `${380 * speedMultiplier}ms`,
                        }}
                      />
                    )}
                  </span>
                  {/* Twinkling 4-Point Citrine Star perched on top-right crystal corner */}
                  <span
                    key={`magic-star-${snapTick}`}
                    className="absolute -top-1 -right-1 z-20 inline-flex items-center justify-center drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.52)]"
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
                    ? {
                        animationDelay: `${Math.min(idx, 10) * 44 * speedMultiplier}ms`,
                        animationDuration: `${360 * speedMultiplier}ms`,
                      }
                    : tabPhase === 'vanishing'
                      ? {
                          animationDelay: `${Math.min(idx, 10) * 18 * speedMultiplier}ms`,
                          animationDuration: `${320 * speedMultiplier}ms`,
                        }
                      : undefined;

                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      buttonRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    disabled={tab.disabled}
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onMouseEnter={() => {
                      if (!tab.disabled) setHoveredId(tab.id);
                    }}
                    onClick={() => handleSelect(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    style={animStyle}
                    className={`orias-tab-item relative z-10 shrink-0 px-3.5 py-2 rounded-[11px] text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 border border-transparent ${animClass} ${
                      tab.disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'
                    } ${isActive ? 'text-[#1A1429]' : 'text-[#585F76]'}`}
                  >
                    {tab.icon ? (
                      <span className="inline-flex items-center justify-center shrink-0">
                        {tab.icon}
                      </span>
                    ) : tab.iconId ? (
                      <OriasAnimatedIcon
                        iconId={tab.iconId}
                        size={14}
                        variant={isActive ? 'duotone-purple' : 'duotone-ice'}
                        burstKey={isActive ? snapTick : 0}
                        compact
                      />
                    ) : null}
                    <span>{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.2 rounded-full font-mono text-[10px] font-bold leading-4 transition-colors ${
                          isActive
                            ? 'bg-white/90 text-[#5227CC] border border-[#DDD4FC]'
                            : 'bg-[#EFEAFE]/75 text-[#6659A8] border border-[#E2DAF8]'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 3D Floating Crystal Chevron Control */}
          {showRightSlide && (
            <button
              type="button"
              data-testid="magic-tabs-slide-right"
              aria-label="Geser tab ke kanan"
              onClick={() => handleSlideBy(1)}
              className="orias-magic-slide-btn absolute right-0 z-30 w-7.5 h-7.5 text-[#3B2680] inline-flex items-center justify-center cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
