import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import {
  calculateSlingshotBridge,
  computeTargetTabScrollLeft,
  getTabDirection,
  type SlingshotBridge,
} from '../../lib/physics/Tabs/tabs';

export interface OriasTabOption<T extends string> {
  id: T;
  label: string;
  /** Optional custom leading icon or element */
  icon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut (e.g. `'spark-prism'`, `'wand'`) */
  iconId?: string;
  /** Optional compact trailing counter or status tag */
  badge?: string | number;
  /** Disable individual tab option */
  disabled?: boolean;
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
  /** Gaya jalur pembungkus tab: `'enchanted'` (rel kaca kristal 3D, default) atau `'none'` (melayang tanpa jalur) */
  track?: OriasTabsTrackStyle;
  fullWidth?: boolean;
  wrap?: boolean;
  uppercase?: boolean;
  mono?: boolean;
  className?: string;
  onTelemetry?: (bridge: SlingshotBridge) => void;
}

/**
 * OriasTabs — 3D Full-HD Carved Crystal Tray & Sculpted Keycap Slingshot Tabs
 * Features a recessed lavender-silver optical glass tray, elevated 3D prism keycap
 * indicator, soft 3-channel chromatic prism refraction trails during slingshot jump,
 * and a magnetic gliding glass hover lens across inactive tabs.
 */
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
  const [hoverBox, setHoverBox] = useState<IndicatorBox | null>(null);
  const [hoveredId, setHoveredId] = useState<T | null>(null);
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

    // Phase 2: Precision Crystal Keycap Snap into target tab + Citrine lock glint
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

  // Keep magnetic hover lens locked to hovered inactive tab
  useLayoutEffect(() => {
    if (!hoveredId || hoveredId === value) {
      return;
    }
    const measured = measureTab(hoveredId);
    if (measured) {
      setHoverBox(measured);
    }
  }, [hoveredId, value]);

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

  const paddingClass =
    size === 'xs'
      ? 'px-3 py-1.5 text-xs'
      : size === 'md'
        ? 'px-4 py-2 text-xs'
        : 'px-3.5 py-1.5 text-xs';

  const iconSize = size === 'xs' ? 13 : size === 'md' ? 15 : 14;

  const easing =
    phase === 'stretching'
      ? 'cubic-bezier(0.32, 0, 0.2, 1)'
      : 'cubic-bezier(0.16, 1, 0.3, 1)';

  const showChromaticTrails = phase !== 'idle' && trailBox !== null;
  const showHoverLens = hoveredId !== null && hoveredId !== value && hoverBox !== null && phase === 'idle';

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
      onMouseLeave={() => setHoveredId(null)}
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

      {/* Soft 3-Channel Chromatic Prism Refraction Aura Trails (Ungu Royal · Biru Ice · Kuning Cerah) */}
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
              opacity: phase === 'stretching' ? 0.92 : 0,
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
              opacity: phase === 'stretching' ? 0.9 : 0,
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
              opacity: phase === 'stretching' ? 0.92 : 0,
              transition: `left ${phaseDurationMs}ms ${easing} ${44 * speedMultiplier}ms, width ${phaseDurationMs}ms ${easing} ${44 * speedMultiplier}ms, opacity ${Math.round(
                phaseDurationMs * 0.9
              )}ms ease-out`,
            }}
          />
        </>
      )}

      {/* Primary 3D Sculpted Crystal Keycap Slingshot Indicator */}
      {box && (
        <div
          aria-hidden="true"
          data-testid="orias-tab-indicator"
          className="orias-tab-active !absolute z-0 pointer-events-none overflow-visible rounded-[12px]"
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
          {/* Clipped diagonal crystal sheen sweep on landing */}
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[11px]">
            {snapTick > 0 && (
              <span
                key={`shimmer-${snapTick}`}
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
            key={`star-${snapTick}`}
            className="absolute -top-1 -right-1 z-20 inline-flex items-center justify-center drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.52)]"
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
            disabled={tab.disabled}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onMouseEnter={() => {
              if (!tab.disabled) setHoveredId(tab.id);
            }}
            onClick={() => handleSelect(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`orias-tab-item relative z-10 ${paddingClass} rounded-[11px] font-semibold whitespace-nowrap inline-flex items-center justify-center gap-1.5 border border-transparent ${
              tab.disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'
            } ${fullWidth ? 'w-full text-center' : 'shrink-0'} ${
              mono ? 'font-mono' : ''
            } ${uppercase ? 'uppercase' : ''} ${
              isActive ? 'text-[#1A1429]' : 'text-[#585F76]'
            }`}
          >
            {tab.icon ? (
              <span className="inline-flex items-center justify-center shrink-0">
                {tab.icon}
              </span>
            ) : tab.iconId ? (
              <OriasAnimatedIcon
                iconId={tab.iconId}
                size={iconSize}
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
                    ? 'bg-white/90 text-[#5227CC] border border-[#DDD4FC] shadow-[0_1px_2px_rgba(82,39,204,0.12)]'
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
