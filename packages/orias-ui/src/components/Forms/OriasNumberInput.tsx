import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';
import {
  clampOriasNumber,
  formatOriasNumberDisplay,
} from '../../lib/utils/Forms/forms';

export interface OriasNumberInputProps {
  id?: string;
  label?: string;
  helperText?: string;
  error?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Number of decimal places (default 0) */
  precision?: number;
  /** Display format mode: `'decimal'` (default), `'currency'` (e.g. `Rp 150.000`), or `'percent'` */
  format?: 'decimal' | 'currency' | 'percent';
  /** Currency prefix when `format="currency"` (default `'Rp'`) */
  currencySymbol?: string;
  /** Locale for number formatting (default `'id-ID'`) */
  locale?: string;
  /** Optional custom unit badge displayed beside the value (e.g. `'Pcs'`, `'Mana'`) */
  suffix?: string;
  disabled?: boolean;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  containerClassName?: string;
  className?: string;
  testId?: string;
}

const NUMBER_SIZE: Record<
  OriasScaleSize,
  { h: string; btn: string; text: string; pad: string }
> = {
  sm: { h: 'h-10', btn: 'w-7.5 h-7.5 text-sm', text: 'text-xs', pad: 'px-1.5' },
  md: { h: 'h-11', btn: 'w-8.5 h-8.5 text-base', text: 'text-sm', pad: 'px-1.5' },
  lg: { h: 'h-12', btn: 'w-9.5 h-9.5 text-lg', text: 'text-base', pad: 'px-2' },
};

function MiniRuneStar({ size = 10, color = '#FFD426' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.9 6.1L15.4 8L9.9 9.9L8 15.4L6.1 9.9L0.6 8L6.1 6.1L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * OriasNumberInput — Enchanted Archmage Rune Dial & Tactile Crystal Stepper
 * Features sculpted 3D spell-orb `-` / `+` buttons with press-and-hold acceleration,
 * silky upward/downward odometer number roll transitions, floating Citrine/Ice sparkle
 * bursts on every step, and automatic currency (`Rp`) / percent formatting.
 */
export function OriasNumberInput({
  id,
  label,
  helperText,
  error,
  value: controlledValue,
  defaultValue = 0,
  onChange,
  min,
  max,
  step = 1,
  precision = 0,
  format = 'decimal',
  currencySymbol = 'Rp',
  locale = 'id-ID',
  suffix,
  disabled = false,
  size,
  containerClassName = '',
  className = '',
  testId = 'orias-number-input',
}: OriasNumberInputProps) {
  const resolvedSize = useOriasSize(size);
  const sz = NUMBER_SIZE[resolvedSize];
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  const isControlled = controlledValue !== undefined;
  const [internalVal, setInternalVal] = useState(() =>
    clampOriasNumber(defaultValue, min, max, precision)
  );
  const [editing, setEditing] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [rollMeta, setRollMeta] = useState<{ tick: number; dir: 'up' | 'down' }>({
    tick: 0,
    dir: 'up',
  });

  const holdTimeoutRef = useRef<number | null>(null);
  const holdIntervalRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentVal = clampOriasNumber(
    isControlled ? controlledValue : internalVal,
    min,
    max,
    precision
  );
  const currentValRef = useRef(currentVal);
  const prevValRef = useRef(currentVal);
  currentValRef.current = currentVal;

  // Detect external controlled changes as well so odometer rolls smoothly
  useEffect(() => {
    if (prevValRef.current !== currentVal) {
      const dir = currentVal >= prevValRef.current ? 'up' : 'down';
      prevValRef.current = currentVal;
      setRollMeta((m) => ({ tick: m.tick + 1, dir }));
    }
  }, [currentVal]);

  const stopHold = () => {
    if (holdTimeoutRef.current !== null) {
      window.clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (holdIntervalRef.current !== null) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopHold();
  }, []);

  const commitValue = (rawNext: number) => {
    const prev = currentValRef.current;
    const next = clampOriasNumber(rawNext, min, max, precision);
    if (next !== prev) {
      prevValRef.current = next;
      setRollMeta((m) => ({ tick: m.tick + 1, dir: next > prev ? 'up' : 'down' }));
    }
    if (!isControlled) setInternalVal(next);
    onChange?.(next);
  };

  const stepBy = (direction: 1 | -1) => {
    if (disabled) return;
    commitValue(currentValRef.current + direction * step);
  };

  const startHold = (direction: 1 | -1) => {
    if (disabled) return;
    setEditing(false);
    stepBy(direction);
    stopHold();
    holdTimeoutRef.current = window.setTimeout(() => {
      holdIntervalRef.current = window.setInterval(() => {
        stepBy(direction);
      }, 80);
    }, 340);
  };

  const atMin = min !== undefined && currentVal <= min;
  const atMax = max !== undefined && currentVal >= max;

  const formattedDisplay = formatOriasNumberDisplay(currentVal, {
    format,
    currencySymbol,
    locale,
    precision,
  });

  const commitDraft = () => {
    const normalized = draftText.replace(/[^\d.,-]/g, '').replace(',', '.');
    const parsed = Number.parseFloat(normalized);
    if (Number.isFinite(parsed)) {
      commitValue(parsed);
    }
    setEditing(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'Enter') {
      commitDraft();
    } else if (e.key === 'Home' && min !== undefined) {
      e.preventDefault();
      commitValue(min);
    } else if (e.key === 'End' && max !== undefined) {
      e.preventDefault();
      commitValue(max);
    }
  };

  const enterEditMode = () => {
    if (disabled) return;
    setEditing(true);
    setDraftText(String(currentVal));
    window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  };

  return (
    <div className={`space-y-1.5 ${containerClassName}`} data-testid={testId}>
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[#1A1429]">
          {label}
        </label>
      )}

      <div className="orias-input-wrap relative">
        {/* Enchanted Archmage Rune Dial Vessel */}
        <div
          className={`relative flex items-center justify-between gap-1.5 w-full ${sz.h} ${sz.pad} rounded-[15px] border-[1.75px] transition-all duration-200 ${
            error
              ? 'border-[#E11D48] bg-[#FFF5F7] shadow-[0_3px_0_rgba(225,29,72,0.2)]'
              : editing
                ? 'border-[#5227CC] bg-white shadow-[0_3px_0_rgba(82,39,204,0.28),0_0_0_3.5px_rgba(147,210,255,0.42)]'
                : 'border-[#C9BAF5] bg-gradient-to-b from-[#FAF7FF] via-[#FFFFFF] to-[#EFF7FF] hover:border-[#7C5AF0] shadow-[0_3px_0_rgba(82,39,204,0.18),inset_0_1px_0_rgba(255,255,255,0.95)]'
          } ${disabled ? 'opacity-60' : ''} ${className}`}
        >
          {/* Decorative Miniature Golden Rune Notches at Top & Bottom Center */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 rounded-[1.5px] bg-[#FFD426] border border-[#5227CC]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[3.5px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 rounded-[1px] bg-[#93D2FF] border border-[#5227CC]/45"
          />

          {/* Floating Magic Sparkles Bursting on Every Value Change */}
          {rollMeta.tick > 0 && (
            <div
              key={`sparks-${rollMeta.tick}`}
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center"
            >
              <span
                className="orias-num-spark-pop absolute"
                style={{ '--nx': '-14px' } as CSSProperties}
              >
                <MiniRuneStar size={9} color={rollMeta.dir === 'up' ? '#FFD426' : '#49A6F2'} />
              </span>
              <span
                className="orias-num-spark-pop absolute"
                style={{ '--nx': '0px', animationDelay: '35ms' } as CSSProperties}
              >
                <MiniRuneStar size={11} color="#FFD426" />
              </span>
              <span
                className="orias-num-spark-pop absolute"
                style={{ '--nx': '14px', animationDelay: '60ms' } as CSSProperties}
              >
                <MiniRuneStar size={8} color="#7C5AF0" />
              </span>
            </div>
          )}

          {/* Left Frost-Crystal Spell Orb Minus Button */}
          <button
            type="button"
            disabled={disabled || atMin}
            onPointerDown={(e) => {
              e.preventDefault();
              startHold(-1);
            }}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onPointerCancel={stopHold}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                stepBy(-1);
              }
            }}
            aria-label="Kurangi angka"
            data-testid={`${testId}-dec`}
            className={`${sz.btn} relative rounded-[10px] border-[1.5px] border-[#5227CC]/30 bg-gradient-to-b from-[#FFFFFF] via-[#F4F0FF] to-[#E6F4FF] hover:border-[#5227CC] hover:from-[#5227CC] hover:to-[#49A6F2] text-[#5227CC] hover:text-white font-extrabold inline-flex items-center justify-center transition-all shadow-[0_2.5px_0_rgba(82,39,204,0.24)] active:translate-y-[1.5px] active:shadow-none disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0 select-none`}
          >
            −
          </button>

          {/* Center Animated Arcane Odometer Chamber */}
          <div
            onClick={() => {
              if (!editing) enterEditMode();
            }}
            className="relative flex-1 min-w-0 h-full flex items-center justify-center gap-1.5 px-1.5 overflow-hidden cursor-text"
          >
            {format === 'currency' && (
              <span
                aria-hidden="true"
                className="w-4.5 h-4.5 rounded-full bg-gradient-to-br from-[#FFF3A8] via-[#FFD426] to-[#E5A800] border-[1.3px] border-[#1A1429]/75 text-[#1A1429] text-[9px] font-extrabold inline-flex items-center justify-center shrink-0 shadow-[0_1.5px_0_rgba(26,20,41,0.22)]"
              >
                ✦
              </span>
            )}

            {editing ? (
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                inputMode="decimal"
                role="spinbutton"
                aria-valuenow={currentVal}
                aria-valuemin={min}
                aria-valuemax={max}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={descId}
                disabled={disabled}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                onBlur={commitDraft}
                onKeyDown={handleKeyDown}
                data-testid={`${testId}-field`}
                className={`w-full min-w-0 bg-transparent text-center font-mono font-extrabold ${sz.text} text-[#5227CC] focus:outline-none tabular-nums`}
              />
            ) : (
              <button
                id={inputId}
                type="button"
                role="spinbutton"
                aria-valuenow={currentVal}
                aria-valuemin={min}
                aria-valuemax={max}
                aria-label={`${label ?? 'Angka'}: ${formattedDisplay}${suffix ? ` ${suffix}` : ''}`}
                disabled={disabled}
                onFocus={enterEditMode}
                data-testid={`${testId}-field`}
                className="relative flex-1 min-w-0 h-full flex items-center justify-center bg-transparent border-0 p-0 focus:outline-none cursor-text overflow-hidden"
              >
                <span
                  key={`${currentVal}-${rollMeta.tick}`}
                  className={`inline-block font-mono font-extrabold ${sz.text} tabular-nums truncate ${
                    rollMeta.tick > 0
                      ? rollMeta.dir === 'up'
                        ? 'orias-num-roll-up text-[#5227CC]'
                        : 'orias-num-roll-down text-[#1E6FD9]'
                      : 'text-[#1A1429]'
                  }`}
                >
                  {formattedDisplay}
                </span>
              </button>
            )}

            {suffix && (
              <span className="rounded-full bg-[#F3EEFF] border border-[#DDD4FC] px-1.5 py-0.5 font-mono text-[9.5px] font-extrabold text-[#5227CC] shrink-0">
                {suffix}
              </span>
            )}
          </div>

          {/* Right Royal Archmage Prism Gem Plus Button */}
          <button
            type="button"
            disabled={disabled || atMax}
            onPointerDown={(e) => {
              e.preventDefault();
              startHold(1);
            }}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onPointerCancel={stopHold}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                stepBy(1);
              }
            }}
            aria-label="Tambah angka"
            data-testid={`${testId}-inc`}
            className={`${sz.btn} relative rounded-[10px] border-[1.5px] border-[#1A1429]/25 bg-gradient-to-br from-[#5227CC] via-[#4C42EB] to-[#49A6F2] hover:brightness-110 text-white font-extrabold inline-flex items-center justify-center transition-all shadow-[0_2.5px_0_rgba(45,16,120,0.48)] active:translate-y-[1.5px] active:shadow-none disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0 select-none`}
          >
            <span>+</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 right-1 w-1 h-1 rounded-full bg-[#FFD426]"
            />
          </button>
        </div>

        {/* Popping Corner Citrine Focus Star */}
        <span
          aria-hidden="true"
          className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.55)]"
        >
          <MiniRuneStar size={12} color="#FFD426" />
        </span>
      </div>

      {error ? (
        <p id={descId} role="alert" className="text-[11px] font-medium text-[#BE123C]">
          {error}
        </p>
      ) : helperText ? (
        <p id={descId} className="text-[11px] text-[#545A6E]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
