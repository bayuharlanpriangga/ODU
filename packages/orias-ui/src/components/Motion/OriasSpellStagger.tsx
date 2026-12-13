import {
  Children,
  isValidElement,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  computeSpellStaggerDelay,
  type OriasStaggerPattern,
} from '../../lib/utils/Motion/motionPrimitives';

export interface OriasSpellStaggerProps {
  /** Child elements to cascade in along the selected magical wave pattern. */
  children: ReactNode;
  /** Number of columns in the grid (used to calculate radial/diagonal wave distances). Default 3. */
  columns?: number;
  /** Propagation geometry: radial from origin, diagonal sweep, wave ripple, or linear. Default 'radial'. */
  pattern?: OriasStaggerPattern;
  /** Index of the card where the spell wave originates (default 0). */
  originIndex?: number;
  /** Stagger step duration per distance unit in ms (default 68). */
  stepMs?: number;
  /** Maximum stagger delay cap in ms (default 640). */
  maxDelayMs?: number;
  /** Individual item entrance duration in ms (default 460). */
  durationMs?: number;
  /** Show a brief Citrine 4-point star glint when each item arrives (default true). */
  showSparks?: boolean;
  /** Change this value to replay the wave choreography cleanly. */
  replayKey?: string | number;
  className?: string;
  itemClassName?: string;
  testId?: string;
}

/**
 * OriasSpellStagger — Radial, Diagonal & Wave Spell-Cast Stagger Container.
 * Cascades grid or list children from any origin card with elastic levitation and optional
 * Citrine star glints hopping across cards in sequence.
 */
export function OriasSpellStagger({
  children,
  columns = 3,
  pattern = 'radial',
  originIndex = 0,
  stepMs = 68,
  maxDelayMs = 640,
  durationMs = 460,
  showSparks = true,
  replayKey = 0,
  className = '',
  itemClassName = '',
  testId = 'orias-spell-stagger',
}: OriasSpellStaggerProps) {
  const items = Children.toArray(children);

  return (
    <div
      data-testid={testId}
      data-pattern={pattern}
      data-origin={originIndex}
      className={className}
    >
      {items.map((child, idx) => {
        const delay = computeSpellStaggerDelay(
          idx,
          columns,
          originIndex,
          stepMs,
          maxDelayMs,
          pattern
        );
        const childKey =
          isValidElement(child) && child.key !== null ? String(child.key) : String(idx);

        const style = {
          '--orias-stagger-delay': `${delay}ms`,
          '--orias-stagger-dur': `${durationMs}ms`,
        } as CSSProperties;

        return (
          <div
            key={`${String(replayKey)}-${childKey}`}
            className={`relative orias-stagger-item ${itemClassName}`}
            style={style}
          >
            {child}

            {showSparks && (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute -top-2 -right-2 w-4 h-4 orias-stagger-spark z-10"
                style={{ '--orias-stagger-delay': `${delay + 90}ms` } as CSSProperties}
              >
                <path
                  d="M12 1.5 Q13.3 10.7 22.5 12 Q13.3 13.3 12 22.5 Q10.7 13.3 1.5 12 Q10.7 10.7 12 1.5 Z"
                  fill="#FFD426"
                  stroke="#5227CC"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
