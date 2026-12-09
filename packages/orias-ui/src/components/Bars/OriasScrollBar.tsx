import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { calculateScrollProgress } from '../../lib/utils/Navigations/navigation';

export type OriasScrollBarSurface = 'light' | 'dark' | 'inset';
export type OriasScrollBarOrientation = 'vertical' | 'horizontal' | 'both';

export interface OriasScrollBarProps {
  children: ReactNode;
  /** Surface theme matching Orias floating prism scrollbar styles */
  surface?: OriasScrollBarSurface;
  /** Scroll axes enabled (default 'vertical') */
  orientation?: OriasScrollBarOrientation;
  /** Optional max-height CSS value (e.g. '260px') */
  maxHeight?: string | number;
  /** Show subtle edge fade hints when content overflows (default true) */
  showEdgeFade?: boolean;
  /** Callback reporting normalized vertical scroll progress [0..1] */
  onScrollProgressChange?: (progress: number) => void;
  className?: string;
  viewportClassName?: string;
  style?: CSSProperties;
  testId?: string;
}

/**
 * OriasScrollBar — Official Floating 4-Color Prism Scrollbar Container
 * Wraps scrollable content with Orias trackless gradient scrollbars (light, dark, or inset),
 * automatic crystal edge-fade indicators, and optional live scroll progress reporting.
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

  const updateScrollState = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const progress = calculateScrollProgress(
      el.scrollTop,
      el.scrollHeight,
      el.clientHeight
    );
    onScrollProgressChange?.(progress);
    const scrollableY = el.scrollHeight > el.clientHeight + 2;
    setHasTopFade(scrollableY && el.scrollTop > 6);
    setHasBottomFade(
      scrollableY && el.scrollTop + el.clientHeight < el.scrollHeight - 6
    );
  }, [onScrollProgressChange]);

  useEffect(() => {
    updateScrollState();
  }, [updateScrollState, children]);

  const overflowClass =
    orientation === 'horizontal'
      ? 'overflow-x-auto overflow-y-hidden'
      : orientation === 'both'
        ? 'overflow-auto'
        : 'overflow-y-auto overflow-x-hidden';

  const surfaceScrollClass =
    surface === 'dark'
      ? 'orias-scrollbar-dark bg-gradient-to-br from-[#1C1436] via-[#161229] to-[#0F1E3A] text-[#F1F5FF] border-[#2E2656]'
      : surface === 'inset'
        ? 'orias-dropdown-prism bg-white/95 text-[#1A1429] border-[#DCE6F7]'
        : 'bg-white/95 text-[#1A1429] border-[#DCE6F7]';

  const topFadeBg =
    surface === 'dark'
      ? 'from-[#17122D] to-transparent'
      : 'from-white to-transparent';

  return (
    <div
      data-testid={testId}
      data-surface={surface}
      className={`relative rounded-[20px] border overflow-hidden ${surfaceScrollClass} ${className}`}
      style={style}
    >
      {showEdgeFade && hasTopFade && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-7 z-10 bg-gradient-to-b ${topFadeBg}`}
        />
      )}

      <div
        ref={viewportRef}
        onScroll={updateScrollState}
        className={`w-full ${overflowClass} ${
          surface === 'dark'
            ? 'orias-scrollbar-dark'
            : surface === 'inset'
              ? 'orias-scrollbar-inset'
              : ''
        } ${viewportClassName}`}
        style={
          maxHeight !== undefined
            ? { maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight }
            : undefined
        }
      >
        {children}
      </div>

      {showEdgeFade && hasBottomFade && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-7 z-10 bg-gradient-to-t ${topFadeBg}`}
        />
      )}
    </div>
  );
}
