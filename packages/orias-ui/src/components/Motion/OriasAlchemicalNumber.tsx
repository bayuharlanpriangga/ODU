import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { tokenizeAlchemicalNumber } from '../../lib/utils/Motion/motionPrimitives';

export interface OriasAlchemicalNumberProps {
  /** Target numeric value to display with spring digit odometer reels. */
  value: number;
  /** Number of decimal digits to display (default 0). */
  decimals?: number;
  /** BCP-47 locale for thousand/decimal separators (default 'id-ID'). */
  locale?: string;
  /** Enable thousand grouping separators (default true). */
  useGrouping?: boolean;
  /** Optional prefix rendered before the rolling digits (e.g. "Rp " or "+"). */
  prefix?: ReactNode;
  /** Optional suffix rendered after the rolling digits (e.g. " Bloop" or " EXP"). */
  suffix?: ReactNode;
  /** Reel roll transition duration in ms (default 520). */
  durationMs?: number;
  /** Show a subtle Citrine star glint whenever the value increases (default true). */
  sparkOnIncrease?: boolean;
  className?: string;
  testId?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

/**
 * OriasAlchemicalNumber — Tactile Spring Odometer Counter.
 * Rolls each numeric digit vertically along a 0–9 crystal reel with subtle elastic overshoot,
 * ideal for EXP, Bloop currency balances, levels, compatibility scores, and KPI metrics.
 */
export function OriasAlchemicalNumber({
  value,
  decimals = 0,
  locale = 'id-ID',
  useGrouping = true,
  prefix,
  suffix,
  durationMs = 520,
  sparkOnIncrease = true,
  className = '',
  testId = 'orias-alchemical-number',
}: OriasAlchemicalNumberProps) {
  const prevValueRef = useRef(value);
  const [sparkPulse, setSparkPulse] = useState(0);

  useEffect(() => {
    if (sparkOnIncrease && value > prevValueRef.current) {
      setSparkPulse((p) => p + 1);
    }
    prevValueRef.current = value;
  }, [value, sparkOnIncrease]);

  const tokens = useMemo(
    () => tokenizeAlchemicalNumber(value, { decimals, locale, useGrouping }),
    [value, decimals, locale, useGrouping]
  );

  const digitCount = tokens.length;

  return (
    <span
      data-testid={testId}
      aria-label={`${typeof prefix === 'string' ? prefix : ''}${tokens
        .map((t) => t.char)
        .join('')}${typeof suffix === 'string' ? suffix : ''}`}
      className={`relative inline-flex items-baseline tabular-nums leading-none ${className}`}
    >
      {prefix ? <span className="inline-flex items-baseline">{prefix}</span> : null}

      <span aria-hidden="true" className="inline-flex items-baseline">
        {tokens.map((token, idx) => {
          if (token.kind === 'static') {
            return (
              <span key={token.key} className="inline-block select-none">
                {token.char}
              </span>
            );
          }

          // Subtle rightward cascade so ones-digit finishes slightly after higher places
          const staggerDelay = Math.min(idx * 24, digitCount * 24);
          const digit = token.digit ?? 0;

          return (
            <span
              key={token.key}
              className="relative inline-block overflow-hidden align-baseline"
              style={{ height: '1.14em', lineHeight: '1.14em' }}
            >
              <span
                className="flex flex-col will-change-transform"
                style={{
                  transform: `translate3d(0, ${-digit * 10}%, 0)`,
                  transition: `transform ${durationMs}ms cubic-bezier(0.22, 1.18, 0.36, 1) ${staggerDelay}ms`,
                }}
              >
                {DIGITS.map((d) => (
                  <span
                    key={d}
                    className="block text-center"
                    style={{ height: '1.14em', lineHeight: '1.14em' }}
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>

      {suffix ? <span className="inline-flex items-baseline">{suffix}</span> : null}

      {sparkOnIncrease && sparkPulse > 0 && (
        <svg
          key={`glint-${sparkPulse}`}
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute -top-2.5 -right-3.5 w-3.5 h-3.5 orias-alchemical-glint"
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
    </span>
  );
}
