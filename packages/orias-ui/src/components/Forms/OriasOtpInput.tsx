import {
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type KeyboardEvent,
} from 'react';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';
import { applyOtpChunk, sanitizeOtpCode } from '../../lib/utils/Forms/forms';

export interface OriasOtpInputProps {
  id?: string;
  label?: string;
  helperText?: string;
  error?: string;
  /** Number of rune slots (default 6; commonly 4 or 6) */
  length?: number;
  /** Controlled OTP string */
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  /** Fires automatically as soon as all `length` slots are filled */
  onComplete?: (code: string) => void;
  /** Allow letters as well as numbers (default false -> numeric only) */
  alphanumeric?: boolean;
  /** Mask filled slots with playful purple crystal stars `✦` (default false) */
  masked?: boolean;
  /** Show a decorative Citrine star separator at the midpoint for 6+ digit codes (default true) */
  showSeparator?: boolean;
  disabled?: boolean;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  containerClassName?: string;
  className?: string;
  testId?: string;
}

const OTP_SIZE: Record<OriasScaleSize, { box: string; text: string; gap: string }> = {
  sm: { box: 'w-9 h-10 sm:w-10 sm:h-11 rounded-[12px]', text: 'text-sm', gap: 'gap-1.5 sm:gap-2' },
  md: { box: 'w-11 h-12 sm:w-12 sm:h-13 rounded-[14px]', text: 'text-base', gap: 'gap-2 sm:gap-2.5' },
  lg: { box: 'w-12 h-14 sm:w-14 sm:h-15 rounded-[16px]', text: 'text-lg', gap: 'gap-2.5' },
};

/**
 * OriasOtpInput — Playful Arcane Seal Rune Verification Input
 * 3D tactile crystal digit slots with auto-advance, full-code paste support,
 * SMS one-time-code autofill, popping Citrine focus star, and completion glow.
 */
export function OriasOtpInput({
  id,
  label,
  helperText,
  error,
  length = 6,
  value: controlledValue,
  defaultValue = '',
  onChange,
  onComplete,
  alphanumeric = false,
  masked = false,
  showSeparator = true,
  disabled = false,
  size,
  containerClassName = '',
  className = '',
  testId = 'orias-otp-input',
}: OriasOtpInputProps) {
  const resolvedSize = useOriasSize(size);
  const sz = OTP_SIZE[resolvedSize];
  const autoId = useId();
  const baseId = id ?? autoId;
  const safeLength = Math.max(2, Math.min(8, Math.round(length)));

  const isControlled = controlledValue !== undefined;
  const [internalVal, setInternalVal] = useState(() =>
    sanitizeOtpCode(defaultValue, safeLength, alphanumeric)
  );
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const code = sanitizeOtpCode(
    isControlled ? controlledValue ?? '' : internalVal,
    safeLength,
    alphanumeric
  );
  const isComplete = code.length === safeLength;
  const splitAfter =
    showSeparator && safeLength >= 6 && safeLength % 2 === 0
      ? safeLength / 2 - 1
      : -1;

  const commitCode = (next: string, nextFocusIdx?: number) => {
    const clean = sanitizeOtpCode(next, safeLength, alphanumeric);
    if (!isControlled) setInternalVal(clean);
    onChange?.(clean);
    if (clean.length === safeLength && clean !== code) {
      onComplete?.(clean);
    }
    if (nextFocusIdx !== undefined) {
      const clamped = Math.max(0, Math.min(safeLength - 1, nextFocusIdx));
      inputRefs.current[clamped]?.focus();
    }
  };

  const handleSlotChange = (idx: number, e: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const raw = e.target.value;
    if (!raw) {
      const chars = Array.from({ length: safeLength }, (_, i) => code[i] ?? '');
      chars[idx] = '';
      commitCode(chars.join(''));
      return;
    }
    const cleanChunk = sanitizeOtpCode(raw, safeLength, alphanumeric);
    if (!cleanChunk) return;

    const next = applyOtpChunk(code, idx, cleanChunk, safeLength, alphanumeric);
    commitCode(next, idx + cleanChunk.length);
  };

  const handleSlotKeyDown = (idx: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      const chars = Array.from({ length: safeLength }, (_, i) => code[i] ?? '');
      if (chars[idx]) {
        chars[idx] = '';
        commitCode(chars.join(''), idx);
      } else if (idx > 0) {
        chars[idx - 1] = '';
        commitCode(chars.join(''), idx - 1);
      }
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      inputRefs.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowRight' && idx < safeLength - 1) {
      e.preventDefault();
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handlePaste = (idx: number, e: ClipboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    const clean = sanitizeOtpCode(pasted, safeLength, alphanumeric);
    if (!clean) return;
    const next = applyOtpChunk(code, idx, clean, safeLength, alphanumeric);
    commitCode(next, Math.min(safeLength - 1, idx + clean.length));
  };

  return (
    <div className={`space-y-2 ${containerClassName}`} data-testid={testId}>
      {label && (
        <label
          htmlFor={`${baseId}-slot-0`}
          className="block text-xs font-semibold text-[#1A1429]"
        >
          {label}
        </label>
      )}

      <div
        role="group"
        aria-label={label ?? 'Kode verifikasi OTP'}
        className={`inline-flex flex-wrap items-center ${sz.gap} ${className}`}
      >
        {Array.from({ length: safeLength }, (_, idx) => {
          const char = code[idx] ?? '';
          const isFocused = focusedIdx === idx;
          const isFilled = Boolean(char);

          return (
            <div key={idx} className="inline-flex items-center gap-1.5 sm:gap-2">
              <div className="relative">
                <input
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  id={`${baseId}-slot-${idx}`}
                  type="text"
                  inputMode={alphanumeric ? 'text' : 'numeric'}
                  autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                  maxLength={safeLength}
                  disabled={disabled}
                  value={masked && isFilled ? '✦' : char}
                  aria-label={`Digit ${idx + 1} dari ${safeLength}`}
                  aria-invalid={error ? 'true' : undefined}
                  data-testid={`${testId}-slot-${idx}`}
                  onFocus={(e) => {
                    setFocusedIdx(idx);
                    e.currentTarget.select();
                  }}
                  onBlur={() => setFocusedIdx((prev) => (prev === idx ? null : prev))}
                  onChange={(e) => handleSlotChange(idx, e)}
                  onKeyDown={(e) => handleSlotKeyDown(idx, e)}
                  onPaste={(e) => handlePaste(idx, e)}
                  className={`${sz.box} ${sz.text} font-mono font-extrabold text-center transition-all duration-150 focus:outline-none ${
                    error
                      ? 'border-2 border-[#E11D48] bg-[#FFF5F7] text-[#BE123C] shadow-[0_3px_0_rgba(225,29,72,0.22)]'
                      : isFocused
                        ? '-translate-y-0.5 border-2 border-[#5227CC] bg-white text-[#5227CC] shadow-[0_4px_0_rgba(82,39,204,0.32),0_0_0_3.5px_rgba(147,210,255,0.45)]'
                        : isComplete
                          ? 'border-2 border-[#10B981] bg-gradient-to-b from-[#ECFDF5] to-[#FFFFFF] text-[#065F46] shadow-[0_3px_0_rgba(16,185,129,0.28)]'
                          : isFilled
                            ? 'border-[1.8px] border-[#5227CC]/65 bg-gradient-to-b from-[#F8F5FF] to-[#EFF7FF] text-[#1A1429] shadow-[0_3px_0_rgba(82,39,204,0.22)]'
                            : 'border-[1.5px] border-[#D4DBE8] bg-gradient-to-b from-[#FFFFFF] to-[#F8FAFF] text-[#1A1429] shadow-[0_3px_0_rgba(148,163,184,0.2)] hover:border-[#93D2FF]'
                  } ${disabled ? 'opacity-55 cursor-not-allowed' : 'cursor-text'}`}
                />

                {/* Faint Starlight Dot Inside Empty Unfocused Rune Slot */}
                {!isFilled && !isFocused && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center text-[10px] text-[#C4CCE0]"
                  >
                    •
                  </span>
                )}

                {/* Popping Citrine Star on Active Focused Slot */}
                {isFocused && !error && (
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1.5 -right-1.5 drop-shadow-[0_1px_2px_rgba(229,184,0,0.55)]"
                  >
                    <path
                      d="M8 0.6L9.9 6.1L15.4 8L9.9 9.9L8 15.4L6.1 9.9L0.6 8L6.1 6.1L8 0.6Z"
                      fill="#FFD426"
                      stroke="#1A1429"
                      strokeWidth="0.9"
                    />
                  </svg>
                )}
              </div>

              {/* Midpoint Enchanted Citrine Diamond Separator */}
              {idx === splitAfter && (
                <span
                  aria-hidden="true"
                  className="text-[#FFD426] drop-shadow-[0_1px_2px_rgba(82,39,204,0.3)] text-xs select-none"
                >
                  ✦
                </span>
              )}
            </div>
          );
        })}
      </div>

      {error ? (
        <p role="alert" className="text-[11px] font-medium text-[#BE123C]">
          {error}
        </p>
      ) : isComplete && !helperText ? (
        <p className="text-[11px] font-semibold text-[#059669]">
          ✦ Segel kode lengkap &amp; siap diverifikasi
        </p>
      ) : helperText ? (
        <p className="text-[11px] text-[#545A6E]">{helperText}</p>
      ) : null}
    </div>
  );
}
