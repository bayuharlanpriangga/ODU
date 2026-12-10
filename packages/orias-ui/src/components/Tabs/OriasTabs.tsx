import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  calculateSlingshotBridge,
  computeTargetTabScrollLeft,
  getTabDirection,
  type SlingshotBridge,
} from '../../lib/physics/Tabs/tabs';

export interface OriasTabOption<T extends string> {
  id: T;
  label: string;
}

export type OriasTabsTrackStyle = 'enchanted' | 'none';

interface IndicatorBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface OriasTabsProps<T extends string> {
  tabs: readonly OriasTabOption<T>[];
  value: T;
  onChange: (nextId: T, direction: 1 | -1) => void;
  ariaLabel?: string;
  speedMultiplier?: 1 | 2;
  size?: 'xs' | 'sm' | 'md';
  /** Gaya jalur pembungkus tab: `'enchanted'` (jalur prisma sihir, default) atau `'none'` (melayang tanpa jalur) */
  track?: OriasTabsTrackStyle;
  fullWidth?: boolean;
  wrap?: boolean;
  uppercase?: boolean;
  mono?: boolean;
  className?: string;
  onTelemetry?: (bridge: SlingshotBridge) => void;
}

export function OriasTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel = 'Navigasi tab',
  speedMultiplier = 1,
  size = 'sm',
  track = 'enchanted',
  fullWidth = false,
  wrap = false,
  uppercase = false,
  mono = false,
  className = '',
  onTelemetry,
}: OriasTabsProps<T>) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevBoxRef = useRef<IndicatorBox | null>(null);
  const prevValueRef = useRef<T>(value);
  const timersRef = useRef<number[]>([]);

  const [box, setBox] = useState<IndicatorBox | null>(null);
  const [phase, setPhase] = useState<'idle' | 'stretching' | 'settling'>('idle');
  const [phaseDurationMs, setPhaseDurationMs] = useState(0);
  const [trailDir, setTrailDir] = useState<1 | -1>(1);
  const [snapTick, setSnapTick] = useState(0);
  const [trailBox, setTrailBox] = useState<IndicatorBox | null>(null);

  const clearTimers = () => {
    for (const timer of timersRef.current) {
      window.clearTimeout(timer);
    }
    timersRef.current = [];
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

  useLayoutEffect(() => {
    const nextBox = measureTab(value);
    if (!nextBox) return;

    const prevBox = prevBoxRef.current;
    const prevValue = prevValueRef.current;

    if (!prevBox || prevValue === value) {
      prevBoxRef.current = nextBox;
      prevValueRef.current = value;
      setBox(nextBox);
      setTrailBox(nextBox);
      setPhase('idle');
      return;
    }

    clearTimers();

    const sameRow = Math.abs(prevBox.top - nextBox.top) < 8;
    const bridge = calculateSlingshotBridge(prevBox, nextBox, speedMultiplier);
    onTelemetry?.(bridge);
    setTrailDir(bridge.direction);

    if (!sameRow) {
      // Multi-row wrapped tab jump: crisp direct snap with chromatic pulse
      setPhase('settling');
      setPhaseDurationMs(bridge.settleDurationMs);
      setBox(nextBox);
      setTrailBox(nextBox);
      setSnapTick((n) => n + 1);
      prevBoxRef.current = nextBox;
      prevValueRef.current = value;

      const tDone = window.setTimeout(() => setPhase('idle'), bridge.settleDurationMs + 40);
      timersRef.current.push(tDone);
      return;
    }

    // Phase 1: Optical Bridge Stretch across origin + target
    const stretched: IndicatorBox = {
      left: bridge.bridgeLeft,
      top: nextBox.top,
      width: bridge.bridgeWidth,
      height: nextBox.height,
    };

    setPhase('stretching');
    setPhaseDurationMs(bridge.stretchDurationMs);
    setBox(stretched);
    setTrailBox(stretched);

    // Phase 2: Precision Chamfer Snap into target tab + Citrine lock flash
    const tSnap = window.setTimeout(() => {
      setPhase('settling');
      setPhaseDurationMs(bridge.settleDurationMs);
      setBox(nextBox);
      setTrailBox(nextBox);
      setSnapTick((n) => n + 1);
    }, bridge.stretchDurationMs);

    const tIdle = window.setTimeout(() => {
      setPhase('idle');
    }, bridge.stretchDurationMs + bridge.settleDurationMs + 40);

    timersRef.current.push(tSnap, tIdle);
    prevBoxRef.current = nextBox;
    prevValueRef.current = value;
  }, [value, speedMultiplier]);

  useEffect(() => {
    const scrollEl = scrollContainerRef.current;
    const activeBtn = buttonRefs.current[value];
    if (!scrollEl || !activeBtn || fullWidth || wrap) return;
    if (scrollEl.scrollWidth <= scrollEl.clientWidth + 1) return;

    const targetLeft = computeTargetTabScrollLeft(
      activeBtn.offsetLeft,
      activeBtn.offsetWidth,
      scrollEl.clientWidth,
      scrollEl.scrollWidth
    );
    scrollEl.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, [value, fullWidth, wrap]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      const measured = measureTab(prevValueRef.current);
      if (measured) {
        prevBoxRef.current = measured;
        setBox(measured);
        setTrailBox(measured);
      }
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, []);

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

  const paddingClass =
    size === 'xs'
      ? 'px-3 py-1.5 text-xs'
      : size === 'md'
      ? 'px-4 py-2 text-xs'
      : 'px-3.5 py-1.5 text-xs';

  const easing =
    phase === 'stretching'
      ? 'cubic-bezier(0.32, 0, 0.2, 1)'
      : 'cubic-bezier(0.16, 1, 0.3, 1)';

  const showChromaticTrails = phase !== 'idle' && trailBox !== null;

  const isScrollableRow = !fullWidth && !wrap;
  const isTrackless = track === 'none';
  const trackSurfaceClass = isTrackless
    ? 'orias-tabs-track-none'
    : 'orias-tabs-track-enchanted';

  const trackContent = (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      data-slingshot-phase={phase}
      data-track={track}
      className={
        isScrollableRow
          ? `relative ${isTrackless ? 'p-1' : 'p-1.5'} gap-1 inline-flex items-center shrink-0`
          : `relative ${isTrackless ? 'p-1' : 'p-1.5'} ${trackSurfaceClass} gap-1 max-w-full ${
              fullWidth ? 'grid w-full' : 'inline-flex flex-wrap items-center'
            } ${className}`
      }
      style={
        fullWidth
          ? { gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }
          : undefined
      }
    >
      {/* Subtle Archmage Starlight Corner Filigree inside Enchanted Track */}
      {!isTrackless && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1.5 z-0 text-[7px] leading-none text-[#7B57E8]/55 select-none"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 right-1.5 z-0 text-[7px] leading-none text-[#E5A800]/65 select-none"
          >
            ✦
          </span>
        </>
      )}
      {/* 3-Channel Chromatic Prism Trails (Ungu Royal · Biru Ice · Kuning Cerah) */}
      {showChromaticTrails && trailBox && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-0 rounded-[10px]"
            style={{
              left: trailBox.left - trailDir * 4,
              top: trailBox.top,
              width: trailBox.width,
              height: trailBox.height,
              background: 'rgba(82, 39, 204, 0.18)',
              border: '1px solid rgba(82, 39, 204, 0.48)',
              opacity: phase === 'stretching' ? 0.95 : 0,
              transition: `left ${phaseDurationMs}ms ${easing} 0ms, width ${phaseDurationMs}ms ${easing} 0ms, opacity ${Math.round(
                phaseDurationMs * 0.9
              )}ms ease-out`,
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-0 rounded-[10px]"
            style={{
              left: trailBox.left,
              top: trailBox.top,
              width: trailBox.width,
              height: trailBox.height,
              background: 'rgba(73, 166, 242, 0.22)',
              border: '1px solid rgba(73, 166, 242, 0.58)',
              opacity: phase === 'stretching' ? 0.9 : 0,
              transition: `left ${phaseDurationMs}ms ${easing} ${24 * speedMultiplier}ms, width ${phaseDurationMs}ms ${easing} ${24 * speedMultiplier}ms, opacity ${Math.round(
                phaseDurationMs * 0.9
              )}ms ease-out`,
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-0 rounded-[10px]"
            style={{
              left: trailBox.left + trailDir * 4,
              top: trailBox.top,
              width: trailBox.width,
              height: trailBox.height,
              background: 'rgba(255, 212, 38, 0.26)',
              border: '1px solid rgba(255, 212, 38, 0.72)',
              opacity: phase === 'stretching' ? 0.92 : 0,
              transition: `left ${phaseDurationMs}ms ${easing} ${48 * speedMultiplier}ms, width ${phaseDurationMs}ms ${easing} ${48 * speedMultiplier}ms, opacity ${Math.round(
                phaseDurationMs * 0.9
              )}ms ease-out`,
            }}
          />
        </>
      )}

      {/* Primary Gradient Slingshot Crystal Indicator */}
      {box && (
        <div
          aria-hidden="true"
          data-testid="orias-tab-indicator"
          className="orias-tab-active !absolute z-0 pointer-events-none overflow-visible rounded-[11px]"
          style={{
            left: box.left,
            top: box.top,
            width: box.width,
            height: box.height,
            transition:
              phase === 'idle'
                ? 'none'
                : `left ${phaseDurationMs}ms ${easing}, top ${phaseDurationMs}ms ${easing}, width ${phaseDurationMs}ms ${easing}, height ${phaseDurationMs}ms ${easing}`,
          }}
        >
          {/* Clipped diagonal prism shimmer sweep on landing */}
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]">
            {snapTick > 0 && (
              <span
                key={`shimmer-${snapTick}`}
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
            key={`star-${snapTick}`}
            className="absolute -top-1 -right-1 z-20 inline-flex items-center justify-center drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]"
            style={
              snapTick > 0
                ? {
                    animation: `orias-nav-star-land ${360 * speedMultiplier}ms cubic-bezier(0.34, 1.56, 0.64, 1) both`,
                  }
                : undefined
            }
          >
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

      {/* Interactive Tab Buttons */}
      {tabs.map((tab, idx) => {
        const isActive = tab.id === value;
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
            className={`orias-tab-item relative z-10 ${paddingClass} rounded-[10px] font-semibold whitespace-nowrap cursor-pointer border border-transparent ${
              fullWidth ? 'w-full text-center' : 'shrink-0'
            } ${mono ? 'font-mono' : ''} ${uppercase ? 'uppercase' : ''} ${
              isActive ? 'text-[#1A1429]' : 'text-[#545A6E]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );

  if (isScrollableRow) {
    return (
      <div
        data-track={track}
        className={`inline-flex max-w-full ${trackSurfaceClass} ${className}`}
      >
        <div
          ref={scrollContainerRef}
          className="inline-flex max-w-full overflow-x-auto orias-no-scrollbar"
        >
          {trackContent}
        </div>
      </div>
    );
  }

  return trackContent;
}

interface OriasTabPanelProps {
  panelKey: string | number;
  direction: 1 | -1;
  speedMultiplier?: 1 | 2;
  className?: string;
  children: ReactNode;
}

export function OriasTabPanel({
  panelKey,
  direction,
  speedMultiplier = 1,
  className = '',
  children,
}: OriasTabPanelProps) {
  return (
    <div
      key={panelKey}
      data-direction={direction}
      className={`${
        direction >= 0 ? 'orias-aperture-forward' : 'orias-aperture-backward'
      } ${className}`}
      style={
        speedMultiplier > 1
          ? { animationDuration: `${240 * speedMultiplier}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
