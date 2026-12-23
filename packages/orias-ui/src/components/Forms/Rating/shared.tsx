import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { OriasBadge } from '../../AvatarTag/Badge/OriasBadge';
import { useOriasSize, type OriasGlobalSize } from '../../../lib/context/OriasProvider';

export type OriasRatingStyle = 'stars' | 'crystal' | 'potion';
/** Backwards-compatible alias accepting both `'stars'` and `'star'` */
export type OriasRatingGlyph = OriasRatingStyle | 'star';

export interface OriasRatingGlyphRenderProps {
  fillRatio: 0 | 0.5 | 1;
  px: number;
  hovered: boolean;
  bursting: boolean;
}

export interface OriasBaseRatingProps {
  /** Controlled rating value (`0..max`) */
  value?: number;
  /** Uncontrolled initial rating value */
  defaultValue?: number;
  /** Callback when rating changes */
  onChange?: (value: number) => void;
  /** Total icons (default `5`) */
  max?: number;
  /** Enable half-step selection (0.5 increments) */
  allowHalf?: boolean;
  /** Clicking the current active value resets to `0` (default `true`) */
  allowClear?: boolean;
  /** Display-only mode (for product cards & review summaries) */
  readOnly?: boolean;
  disabled?: boolean;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Optional form field label */
  label?: string;
  /** Show numeric score beside glyphs (e.g. `4.5`) */
  showValue?: boolean;
  /** Optional review count (e.g. `128` -> `128 ulasan`) */
  reviewCount?: number;
  /** Optional mood captions per star index (1..max) */
  captions?: readonly string[];
  className?: string;
  testId?: string;
}

export const RATING_SIZE_PX: Record<'sm' | 'md' | 'lg', number> = {
  sm: 28,
  md: 34,
  lg: 42,
};

/** Playful radiating starlight burst around a clicked rating glyph */
export function RatingMagicBurst({ px }: { px: number }) {
  return (
    <svg
      width={px * 1.9}
      height={px * 1.9}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -inset-[45%] animate-ping opacity-80"
    >
      <path d="M28 2 L29.6 7.4 L35 9 L29.6 10.6 L28 16 L26.4 10.6 L21 9 L26.4 7.4 Z" fill="#FFD426" />
      <path d="M47 22 L48.2 25.4 L51.6 26.6 L48.2 27.8 L47 31.2 L45.8 27.8 L42.4 26.6 L45.8 25.4 Z" fill="#93D2FF" />
      <path d="M9 22 L10.2 25.4 L13.6 26.6 L10.2 27.8 L9 31.2 L7.8 27.8 L4.4 26.6 L7.8 25.4 Z" fill="#A78BFA" />
      <circle cx="15" cy="44" r="2.3" fill="#FFD426" />
      <circle cx="41" cy="44" r="2.3" fill="#49A6F2" />
    </svg>
  );
}

/** Shared interactive Rating shell used by Stars, Crystal, and Potion styles */
export function OriasRatingEngine({
  value,
  defaultValue = 0,
  onChange,
  max = 5,
  allowHalf = false,
  allowClear = true,
  readOnly = false,
  disabled = false,
  size: rawSize,
  label,
  showValue = false,
  reviewCount,
  captions,
  badgeTone,
  renderGlyph,
  className = '',
  testId = 'orias-rating',
}: OriasBaseRatingProps & {
  badgeTone: 'citrine' | 'prism' | 'emerald';
  renderGlyph: (props: OriasRatingGlyphRenderProps) => ReactNode;
}) {
  const size = useOriasSize(rawSize);
  const px = RATING_SIZE_PX[size];
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const [burstIdx, setBurstIdx] = useState<number | null>(null);

  const currentValue = Math.max(0, Math.min(max, isControlled ? value! : internalValue));
  const displayValue = hoverValue !== null ? hoverValue : currentValue;
  const interactive = !readOnly && !disabled;

  const commit = (next: number, triggerIndex?: number) => {
    const clamped = Math.max(0, Math.min(max, next));
    const finalVal = allowClear && clamped === currentValue ? 0 : clamped;
    if (!isControlled) setInternalValue(finalVal);
    onChange?.(finalVal);
    if (finalVal > 0 && triggerIndex !== undefined) {
      setBurstIdx(triggerIndex);
      window.setTimeout(() => setBurstIdx((prev) => (prev === triggerIndex ? null : prev)), 380);
    }
  };

  const resolveStepValue = (index: number, e: MouseEvent<HTMLButtonElement>): number => {
    if (!allowHalf) return index + 1;
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeftHalf = e.clientX - rect.left < rect.width / 2;
    return isLeftHalf ? index + 0.5 : index + 1;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const step = allowHalf ? 0.5 : 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      commit(currentValue + step);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      commit(currentValue - step);
    } else if (e.key === 'Home') {
      e.preventDefault();
      commit(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      commit(max);
    }
  };

  const captionIndex = Math.ceil(displayValue) - 1;
  const activeCaption =
    captions && captionIndex >= 0 && captionIndex < captions.length
      ? captions[captionIndex]
      : null;

  return (
    <div
      data-testid={testId}
      className={`inline-flex flex-col gap-2 ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}
    >
      {label && (
        <span className="font-display text-xs font-extrabold text-[#1A1429]">
          {label}
        </span>
      )}

      <div className="inline-flex flex-wrap items-center gap-3">
        <div
          role={interactive ? 'slider' : 'img'}
          tabIndex={interactive ? 0 : undefined}
          aria-label={label ?? `Rating ${currentValue} dari ${max}`}
          aria-valuemin={interactive ? 0 : undefined}
          aria-valuemax={interactive ? max : undefined}
          aria-valuenow={interactive ? currentValue : undefined}
          onKeyDown={handleKeyDown}
          onMouseLeave={() => setHoverValue(null)}
          className="inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/40 rounded-xl p-0.5"
        >
          {Array.from({ length: max }, (_, idx) => {
            const fillRatio: 0 | 0.5 | 1 =
              displayValue >= idx + 1 ? 1 : displayValue >= idx + 0.5 ? 0.5 : 0;
            const isHovered = hoverValue !== null && Math.ceil(hoverValue) === idx + 1;

            if (!interactive) {
              return (
                <span key={idx} className="inline-flex items-center justify-center">
                  {renderGlyph({ fillRatio, px, hovered: false, bursting: false })}
                </span>
              );
            }

            return (
              <button
                key={idx}
                type="button"
                aria-label={`Beri nilai ${idx + 1} dari ${max}`}
                onMouseMove={(e) => setHoverValue(resolveStepValue(idx, e))}
                onClick={(e) => commit(resolveStepValue(idx, e), idx)}
                className="inline-flex items-center justify-center cursor-pointer focus:outline-none select-none"
              >
                {renderGlyph({
                  fillRatio,
                  px,
                  hovered: isHovered,
                  bursting: burstIdx === idx,
                })}
              </button>
            );
          })}
        </div>

        {(showValue || reviewCount !== undefined) && (
          <div className="inline-flex items-baseline gap-1.5 font-mono">
            {showValue && (
              <span className="text-sm font-extrabold tabular-nums text-[#1A1429]">
                {displayValue.toFixed(allowHalf ? 1 : 0)}
                <span className="text-[11px] font-semibold text-[#6F7894]">/{max}</span>
              </span>
            )}
            {reviewCount !== undefined && (
              <span className="text-[11px] font-semibold text-[#6F7894] tabular-nums">
                · {reviewCount.toLocaleString('id-ID')} ulasan
              </span>
            )}
          </div>
        )}

        {activeCaption && (
          <OriasBadge shape="cloud" tone={badgeTone} size="sm" sparkle>
            {activeCaption}
          </OriasBadge>
        )}
      </div>
    </div>
  );
}
