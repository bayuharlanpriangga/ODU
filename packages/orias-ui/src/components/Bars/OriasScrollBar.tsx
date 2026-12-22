import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  computeEnergyStreamMetrics,
  computeScrollOffsetFromDrag,
  computeScrollOffsetFromEdgeClick,
  type EnergyStreamMetrics,
} from '../../lib/utils/Bars/scrollbar';

export type OriasScrollBarSurface = 'light' | 'dark' | 'inset';
export type OriasScrollBarOrientation = 'vertical' | 'horizontal' | 'both';

export interface OriasEdgeEnergyOverlayProps {
  /** Ref to the scrollable element (styled with `.orias-scroll-hidden` for 0px layout shift) */
  scrollRef: RefObject<HTMLElement | null>;
  /** Axes to display flowing edge energy streams on (default `'vertical'`) */
  orientation?: OriasScrollBarOrientation;
  /** Surface theme (`'light'` | `'dark'` | `'inset'`) */
  surface?: OriasScrollBarSurface;
  /** Optional key to trigger re-measurement when route/tab content changes */
  depKey?: string | number;
  /** Callback reporting normalized vertical scroll progress [0..1] */
  onScrollProgressChange?: (progress: number) => void;
  /** Optional inset padding (px) from top/bottom or left/right edges */
  edgeInset?: number;
}

const EMPTY_METRICS: EnergyStreamMetrics = {
  scrollable: false,
  progress: 0,
  segmentSize: 0,
  segmentOffset: 0,
};

/**
 * OriasEdgeEnergyOverlay — Zero-Gutter Living Edge Energy Stream Scrollbar.
 * Floats flush along container edges without reserving layout space (0px content shift),
 * melting into the edge with feathered aurora glow + animated plasma filament,
 * while remaining fully draggable and click-to-jump accessible.
 */
export function OriasEdgeEnergyOverlay({
  scrollRef,
  orientation = 'vertical',
  surface = 'light',
  depKey,
  onScrollProgressChange,
  edgeInset = 0,
}: OriasEdgeEnergyOverlayProps) {
  const [metricsY, setMetricsY] = useState<EnergyStreamMetrics>(EMPTY_METRICS);
  const [metricsX, setMetricsX] = useState<EnergyStreamMetrics>(EMPTY_METRICS);
  const [scrollingY, setScrollingY] = useState(false);
  const [scrollingX, setScrollingX] = useState(false);
  const [draggingAxis, setDraggingAxis] = useState<'y' | 'x' | null>(null);

  const railYRef = useRef<HTMLDivElement | null>(null);
  const railXRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    axis: 'y' | 'x';
    pointerStart: number;
    scrollStart: number;
    trackSize: number;
    segmentSize: number;
  } | null>(null);
  const timerYRef = useRef<number | null>(null);
  const timerXRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const onProgressRef = useRef(onScrollProgressChange);
  onProgressRef.current = onScrollProgressChange;

  const enableY = orientation === 'vertical' || orientation === 'both';
  const enableX = orientation === 'horizontal' || orientation === 'both';

  const measure = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (enableY) {
      const rawY = computeEnergyStreamMetrics(
        el.scrollTop,
        el.scrollHeight,
        el.clientHeight
      );
      const trackY = Math.max(24, el.clientHeight - edgeInset * 2);
      const scaleY = el.clientHeight > 0 ? trackY / el.clientHeight : 1;
      const mY: EnergyStreamMetrics = rawY.scrollable
        ? {
            scrollable: true,
            progress: rawY.progress,
            segmentSize: Math.min(trackY, rawY.segmentSize * scaleY),
            segmentOffset: rawY.progress * Math.max(0, trackY - Math.min(trackY, rawY.segmentSize * scaleY)),
          }
        : rawY;
      setMetricsY((prev) =>
        prev.scrollable === mY.scrollable &&
        Math.abs(prev.progress - mY.progress) < 0.0005 &&
        Math.abs(prev.segmentSize - mY.segmentSize) < 0.5 &&
        Math.abs(prev.segmentOffset - mY.segmentOffset) < 0.5
          ? prev
          : mY
      );
      onProgressRef.current?.(mY.progress);
    }

    if (enableX) {
      const rawX = computeEnergyStreamMetrics(
        el.scrollLeft,
        el.scrollWidth,
        el.clientWidth
      );
      const trackX = Math.max(24, el.clientWidth - edgeInset * 2);
      const scaleX = el.clientWidth > 0 ? trackX / el.clientWidth : 1;
      const mX: EnergyStreamMetrics = rawX.scrollable
        ? {
            scrollable: true,
            progress: rawX.progress,
            segmentSize: Math.min(trackX, rawX.segmentSize * scaleX),
            segmentOffset: rawX.progress * Math.max(0, trackX - Math.min(trackX, rawX.segmentSize * scaleX)),
          }
        : rawX;
      setMetricsX((prev) =>
        prev.scrollable === mX.scrollable &&
        Math.abs(prev.progress - mX.progress) < 0.0005 &&
        Math.abs(prev.segmentSize - mX.segmentSize) < 0.5 &&
        Math.abs(prev.segmentOffset - mX.segmentOffset) < 0.5
          ? prev
          : mX
      );
    }
  }, [scrollRef, enableY, enableX, edgeInset]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const scheduleMeasure = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        measure();
      });
    };

    const handleScroll = () => {
      scheduleMeasure();
      if (enableY) {
        setScrollingY(true);
        if (timerYRef.current !== null) window.clearTimeout(timerYRef.current);
        timerYRef.current = window.setTimeout(() => setScrollingY(false), 680);
      }
      if (enableX) {
        setScrollingX(true);
        if (timerXRef.current !== null) window.clearTimeout(timerXRef.current);
        timerXRef.current = window.setTimeout(() => setScrollingX(false), 680);
      }
    };

    measure();
    el.addEventListener('scroll', handleScroll, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(scheduleMeasure);
      ro.observe(el);
      if (el.firstElementChild) {
        ro.observe(el.firstElementChild);
      }
    }

    let mo: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(scheduleMeasure);
      mo.observe(el, { childList: true, subtree: true });
    }

    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleMeasure);
      ro?.disconnect();
      mo?.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (timerYRef.current !== null) window.clearTimeout(timerYRef.current);
      if (timerXRef.current !== null) window.clearTimeout(timerXRef.current);
    };
  }, [scrollRef, enableY, enableX, measure, depKey]);

  const handlePointerDown = (
    axis: 'y' | 'x',
    e: ReactPointerEvent<HTMLDivElement>
  ) => {
    const el = scrollRef.current;
    const rail = axis === 'y' ? railYRef.current : railXRef.current;
    if (!el || !rail) return;

    const metrics = axis === 'y' ? metricsY : metricsX;
    if (!metrics.scrollable) return;

    e.preventDefault();
    e.stopPropagation();

    const rect = rail.getBoundingClientRect();
    const trackSize = axis === 'y' ? rect.height : rect.width;
    const pointerInTrack =
      axis === 'y' ? e.clientY - rect.top : e.clientX - rect.left;

    const inSegment =
      pointerInTrack >= metrics.segmentOffset &&
      pointerInTrack <= metrics.segmentOffset + metrics.segmentSize;

    if (!inSegment) {
      const target = computeScrollOffsetFromEdgeClick(
        pointerInTrack,
        trackSize,
        metrics.segmentSize,
        axis === 'y' ? el.scrollHeight : el.scrollWidth,
        axis === 'y' ? el.clientHeight : el.clientWidth
      );
      if (axis === 'y') {
        el.scrollTo({ top: target, behavior: 'smooth' });
      } else {
        el.scrollTo({ left: target, behavior: 'smooth' });
      }
    }

    rail.setPointerCapture(e.pointerId);
    setDraggingAxis(axis);
    dragStateRef.current = {
      axis,
      pointerStart: axis === 'y' ? e.clientY : e.clientX,
      scrollStart: axis === 'y' ? el.scrollTop : el.scrollLeft,
      trackSize,
      segmentSize: metrics.segmentSize,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const el = scrollRef.current;
    if (!drag || !el) return;

    const delta =
      (drag.axis === 'y' ? e.clientY : e.clientX) - drag.pointerStart;
    const nextScroll = computeScrollOffsetFromDrag(
      drag.scrollStart,
      delta,
      drag.trackSize,
      drag.segmentSize,
      drag.axis === 'y' ? el.scrollHeight : el.scrollWidth,
      drag.axis === 'y' ? el.clientHeight : el.clientWidth
    );

    if (drag.axis === 'y') {
      el.scrollTop = nextScroll;
    } else {
      el.scrollLeft = nextScroll;
    }
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    const rail = drag.axis === 'y' ? railYRef.current : railXRef.current;
    if (rail?.hasPointerCapture(e.pointerId)) {
      rail.releasePointerCapture(e.pointerId);
    }
    dragStateRef.current = null;
    setDraggingAxis(null);
  };

  const activeY = scrollingY || draggingAxis === 'y';
  const activeX = scrollingX || draggingAxis === 'x';

  return (
    <>
      {enableY && metricsY.scrollable && (
        <div
          ref={railYRef}
          aria-hidden="true"
          data-orias-energy-scrollbar="vertical"
          data-surface={surface}
          data-active={activeY ? 'true' : 'false'}
          onPointerDown={(e) => handlePointerDown('y', e)}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="orias-energy-rail orias-energy-rail-y cursor-ns-resize"
          style={
            edgeInset > 0
              ? { top: `${edgeInset}px`, bottom: `${edgeInset}px` }
              : undefined
          }
        >
          <span className="orias-energy-edge-mist-y" />
          <div
            className="orias-energy-stream-y"
            style={{
              height: `${metricsY.segmentSize}px`,
              transform: `translate3d(0, ${metricsY.segmentOffset}px, 0)`,
            }}
          >
            <span className="orias-energy-aura-y" />
            <span className="orias-energy-core-y" />
            <span className="orias-energy-spark-y" />
          </div>
        </div>
      )}

      {enableX && metricsX.scrollable && (
        <div
          ref={railXRef}
          aria-hidden="true"
          data-orias-energy-scrollbar="horizontal"
          data-surface={surface}
          data-active={activeX ? 'true' : 'false'}
          onPointerDown={(e) => handlePointerDown('x', e)}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="orias-energy-rail orias-energy-rail-x cursor-ew-resize"
          style={
            edgeInset > 0
              ? { left: `${edgeInset}px`, right: `${edgeInset}px` }
              : undefined
          }
        >
          <span className="orias-energy-edge-mist-x" />
          <div
            className="orias-energy-stream-x"
            style={{
              width: `${metricsX.segmentSize}px`,
              transform: `translate3d(${metricsX.segmentOffset}px, 0, 0)`,
            }}
          >
            <span className="orias-energy-aura-x" />
            <span className="orias-energy-core-x" />
            <span className="orias-energy-spark-x" />
          </div>
        </div>
      )}
    </>
  );
}

export interface OriasScrollBarProps {
  children: ReactNode;
  /** Surface theme matching Orias edge energy stream styles */
  surface?: OriasScrollBarSurface;
  /** Scroll axes enabled (default `'vertical'`) */
  orientation?: OriasScrollBarOrientation;
  /** Optional max-height CSS value (e.g. `'260px'`) */
  maxHeight?: string | number;
  /** Show subtle edge fade hints when content overflows (default `true`) */
  showEdgeFade?: boolean;
  /** Callback reporting normalized vertical scroll progress [0..1] */
  onScrollProgressChange?: (progress: number) => void;
  className?: string;
  viewportClassName?: string;
  style?: CSSProperties;
  testId?: string;
}

/**
 * OriasScrollBar — Official Rodless Edge Energy Stream Scrollbar Container.
 * Hides native browser scrollbars (0px gutter / zero content shift) and overlays
 * a living flowing Orias energy current that melts seamlessly along the edges.
 */
export function OriasScrollBar({
  children,
  surface = 'light',
  orientation = 'vertical',
  maxHeight,
  showEdgeFade = true,
  onScrollProgressChange,
  className = '',
  viewportClassName = '',
  style,
  testId = 'orias-scroll-bar',
}: OriasScrollBarProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [hasTopFade, setHasTopFade] = useState(false);
  const [hasBottomFade, setHasBottomFade] = useState(false);

  const updateEdgeFades = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const scrollableY = el.scrollHeight > el.clientHeight + 2;
    setHasTopFade(scrollableY && el.scrollTop > 6);
    setHasBottomFade(
      scrollableY && el.scrollTop + el.clientHeight < el.scrollHeight - 6
    );
  }, []);

  useEffect(() => {
    updateEdgeFades();
  }, [updateEdgeFades, children]);

  const overflowClass =
    orientation === 'horizontal'
      ? 'overflow-x-auto overflow-y-hidden'
      : orientation === 'both'
        ? 'overflow-auto'
        : 'overflow-y-auto overflow-x-hidden';

  const surfaceScrollClass =
    surface === 'dark'
      ? 'bg-gradient-to-br from-[#1C1436] via-[#161229] to-[#0F1E3A] text-[#F1F5FF] border-[#2E2656]'
      : surface === 'inset'
        ? 'bg-white/95 text-[#1A1429] border-[#DCE6F7]'
        : 'bg-white/95 text-[#1A1429] border-[#DCE6F7]';

  const maskStyle: CSSProperties | undefined =
    showEdgeFade && (hasTopFade || hasBottomFade)
      ? {
          WebkitMaskImage: `linear-gradient(180deg, ${
            hasTopFade ? 'transparent 0%, black 22px' : 'black 0%'
          }, ${
            hasBottomFade
              ? 'black calc(100% - 22px), transparent 100%'
              : 'black 100%'
          })`,
          maskImage: `linear-gradient(180deg, ${
            hasTopFade ? 'transparent 0%, black 22px' : 'black 0%'
          }, ${
            hasBottomFade
              ? 'black calc(100% - 22px), transparent 100%'
              : 'black 100%'
          })`,
        }
      : undefined;

  return (
    <div
      data-testid={testId}
      data-surface={surface}
      className={`relative rounded-[20px] border overflow-hidden ${surfaceScrollClass} ${className}`}
      style={style}
    >
      <div
        ref={viewportRef}
        onScroll={updateEdgeFades}
        className={`w-full orias-scroll-hidden ${overflowClass} ${viewportClassName}`}
        style={{
          ...(maxHeight !== undefined
            ? { maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight }
            : {}),
          ...maskStyle,
        }}
      >
        {children}
      </div>

      <OriasEdgeEnergyOverlay
        scrollRef={viewportRef}
        orientation={orientation}
        surface={surface}
        edgeInset={8}
        onScrollProgressChange={onScrollProgressChange}
      />
    </div>
  );
}

export interface OriasScrollAreaProps {
  children: ReactNode;
  /** Scroll axes enabled (default `'vertical'`) */
  orientation?: OriasScrollBarOrientation;
  /** Surface theme (`'light'` | `'dark'` | `'inset'`) */
  surface?: OriasScrollBarSurface;
  /** Optional inset padding (px) from container corners (default `6`) */
  edgeInset?: number;
  /** Optional key to trigger re-measurement when content changes */
  depKey?: string | number;
  /** Optional ref forwarded to the inner scrollable viewport */
  viewportRef?: RefObject<HTMLDivElement | null>;
  /** Classes applied to the outer relative wrapper */
  className?: string;
  /** Classes applied to the inner scrollable viewport */
  viewportClassName?: string;
  /** Inline styles applied to the outer wrapper */
  style?: CSSProperties;
  /** Inline styles applied to the inner scrollable viewport */
  viewportStyle?: CSSProperties;
  /** Optional ARIA role applied to the inner viewport */
  role?: string;
  ariaLabel?: string;
  tabIndex?: number;
  testId?: string;
  viewportTestId?: string;
  onScroll?: () => void;
}

/**
 * OriasScrollArea — Headless Drop-in Rodless Edge Energy Stream Container.
 * Zero border, zero gutter, zero content shift — designed for dropdowns, modals,
 * drawers, comboboxes, tables, chat feeds, code blocks, and custom panels.
 */
export function OriasScrollArea({
  children,
  orientation = 'vertical',
  surface = 'light',
  edgeInset = 6,
  depKey,
  viewportRef: externalRef,
  className = '',
  viewportClassName = '',
  style,
  viewportStyle,
  role,
  ariaLabel,
  tabIndex,
  testId,
  viewportTestId,
  onScroll,
}: OriasScrollAreaProps) {
  const internalRef = useRef<HTMLDivElement | null>(null);
  const activeRef = externalRef ?? internalRef;

  const overflowClass =
    orientation === 'horizontal'
      ? 'overflow-x-auto overflow-y-hidden'
      : orientation === 'both'
        ? 'overflow-auto'
        : 'overflow-y-auto overflow-x-hidden';

  return (
    <div
      data-testid={testId}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      <div
        ref={activeRef}
        role={role}
        aria-label={ariaLabel}
        tabIndex={tabIndex}
        data-testid={viewportTestId}
        onScroll={onScroll}
        style={viewportStyle}
        className={`w-full orias-scroll-hidden ${overflowClass} ${viewportClassName}`}
      >
        {children}
      </div>

      <OriasEdgeEnergyOverlay
        scrollRef={activeRef}
        orientation={orientation}
        surface={surface}
        edgeInset={edgeInset}
        depKey={depKey}
      />
    </div>
  );
}
