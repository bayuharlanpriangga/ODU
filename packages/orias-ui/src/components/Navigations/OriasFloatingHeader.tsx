import { forwardRef, useEffect, useState, type ReactNode } from 'react';
import {
  OriasGrimoireProgress,
  type OriasGrimoireProgressSize,
} from '../Bars/OriasReadingProgressBar';
import type { OriasTooltipPlacement } from '../Modals/OriasTooltip';

export type OriasFloatingHeaderPosition = 'absolute' | 'fixed' | 'sticky';

export interface OriasFloatingHeaderProps {
  /** Left-side floating controls (e.g. OriasSwitchMenu, OriasLiveSection, mobile drawer trigger, brand pill) */
  left?: ReactNode;
  /** Optional center floating slot (e.g. OriasSearchBar or OriasTabs) */
  center?: ReactNode;
  /** Optional custom right-side floating actions (rendered alongside or instead of Grimoire progress) */
  right?: ReactNode;
  /**
   * Normalized reading/scroll progress (`0..1`) for the built-in 3D Grimoire indicator.
   * Passing this automatically enables `OriasGrimoireProgress` unless `showGrimoireProgress={false}`.
   */
  scrollProgress?: number;
  /**
   * Show the signature Orias 3D Grimoire reading progress indicator in the top-right corner.
   * When `true` and `scrollProgress` is omitted, automatically tracks `window` scroll progress.
   */
  showGrimoireProgress?: boolean;
  /** Size of the built-in 3D Grimoire indicator (default `'sm'`) */
  grimoireSize?: OriasGrimoireProgressSize;
  /** Tooltip placement for the built-in Grimoire indicator (default `'left'`) */
  grimoireTooltipPlacement?: OriasTooltipPlacement;
  /** Click handler for the Grimoire indicator (defaults to smooth scroll to top on `window`) */
  onGrimoireClick?: () => void;
  /**
   * Positioning strategy for the borderless floating header (default `'absolute'`).
   * - `'absolute'`: floats inside a `relative` app shell beside `OriasSideNavigation`
   * - `'fixed'`: floats over the full browser viewport
   * - `'sticky'`: stays pinned at top of a scroll container without background or divider
   */
  position?: OriasFloatingHeaderPosition;
  /** Optional className for the inner flex wrapper (e.g. `'max-w-[1200px] mx-auto'`) */
  innerClassName?: string;
  /** Additional classes on the `<header>` element */
  className?: string;
  /** Optional ARIA label for the header landmark */
  ariaLabel?: string;
  /** Optional test ID */
  testId?: string;
}

const POSITION_CLASSES: Record<OriasFloatingHeaderPosition, string> = {
  absolute: 'absolute top-0 left-0 right-0',
  fixed: 'fixed top-0 left-0 right-0',
  sticky: 'sticky top-0 left-0 right-0',
};

/**
 * OriasFloatingHeader — Borderless floating page header without solid background bar
 * or bottom divider. Floating controls sit directly over the canvas (`pointer-events-none`
 * container with `pointer-events-auto` slots) and optionally pair with the 3D Grimoire
 * reading progress indicator on the top-right.
 */
export const OriasFloatingHeader = forwardRef<HTMLElement, OriasFloatingHeaderProps>(
  function OriasFloatingHeader(
    {
      left,
      center,
      right,
      scrollProgress,
      showGrimoireProgress,
      grimoireSize = 'sm',
      grimoireTooltipPlacement = 'left',
      onGrimoireClick,
      position = 'absolute',
      innerClassName = '',
      className = '',
      ariaLabel,
      testId = 'orias-floating-header',
    },
    ref
  ) {
    const grimoireVisible = showGrimoireProgress ?? scrollProgress !== undefined;
    const autoTrackWindow = grimoireVisible && scrollProgress === undefined;
    const [windowProgress, setWindowProgress] = useState(0);

    useEffect(() => {
      if (!autoTrackWindow || typeof window === 'undefined') return;

      const updateProgress = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
        if (maxScroll <= 0) {
          setWindowProgress(0);
          return;
        }
        setWindowProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      };

      updateProgress();
      window.addEventListener('scroll', updateProgress, { passive: true });
      window.addEventListener('resize', updateProgress, { passive: true });
      return () => {
        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', updateProgress);
      };
    }, [autoTrackWindow]);

    const effectiveProgress = scrollProgress ?? windowProgress;

    const handleGrimoireClick =
      onGrimoireClick ??
      (autoTrackWindow
        ? () => {
            if (typeof window !== 'undefined') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }
        : undefined);

    const hasRightContent = Boolean(right) || grimoireVisible;

    return (
      <header
        ref={ref}
        aria-label={ariaLabel}
        data-testid={testId}
        data-orias-floating-header="true"
        className={`pointer-events-none ${POSITION_CLASSES[position]} z-30 h-16 px-4 sm:px-6 lg:px-8 flex items-center ${className}`}
      >
        <div
          className={`w-full flex items-center justify-between gap-3 min-w-0 ${innerClassName}`}
        >
          {/* Left Floating Slot */}
          <div className="pointer-events-auto flex items-center gap-2 min-w-0">
            {left}
          </div>

          {/* Optional Center Floating Slot */}
          {center && (
            <div className="pointer-events-auto flex items-center justify-center min-w-0">
              {center}
            </div>
          )}

          {/* Right Floating Slot (Custom Actions + Optional 3D Grimoire Progress) */}
          {hasRightContent && (
            <div className="pointer-events-auto flex items-center gap-2.5 shrink-0">
              {right}
              {grimoireVisible && (
                <OriasGrimoireProgress
                  scrollProgress={effectiveProgress}
                  size={grimoireSize}
                  showPercent={false}
                  tooltipPlacement={grimoireTooltipPlacement}
                  onClick={handleGrimoireClick}
                  testId={`${testId}-grimoire`}
                />
              )}
            </div>
          )}
        </div>
      </header>
    );
  }
);
