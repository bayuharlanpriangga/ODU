import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  appendPinDigit,
  buildKeypadDigits,
  isPinComplete,
  removeLastPinDigit,
  type OriasPinStatus,
} from '../../lib/utils/SecurityScan/securityScan';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

const PINPAD_SIZE_CFG: Record<
  OriasScaleSize,
  {
    shell: string;
    slot6: string;
    slot4: string;
    keypadGap: string;
    keyText: string;
  }
> = {
  sm: {
    shell: 'max-w-[324px] px-4 pb-4 pt-3.5',
    slot6: 'h-[40px] w-[36px]',
    slot4: 'h-[44px] w-[42px]',
    keypadGap: 'mt-3 gap-2',
    keyText: 'text-[18px]',
  },
  md: {
    shell: 'max-w-[368px] px-5 pb-5 pt-4',
    slot6: 'h-[45px] w-[40px]',
    slot4: 'h-[49px] w-[47px]',
    keypadGap: 'mt-3.5 gap-2.5',
    keyText: 'text-[20px]',
  },
  lg: {
    shell: 'max-w-[396px] px-6 pb-6 pt-5',
    slot6: 'h-[48px] w-[42px]',
    slot4: 'h-[52px] w-[50px]',
    keypadGap: 'mt-4 gap-3',
    keyText: 'text-[21px]',
  },
};

export interface OriasPinPadProps {
  /** Number of PIN digits (4 or 6) */
  length?: 4 | 6;
  /** Controlled PIN string */
  value?: string;
  /** Initial uncontrolled PIN string */
  defaultValue?: string;
  /** Called whenever digits change */
  onChange?: (pin: string) => void;
  /** Called once PIN reaches `length` digits */
  onComplete?: (pin: string) => void;
  /** Verification / feedback state */
  status?: OriasPinStatus;
  /** Heading displayed above the PIN crystal dots */
  title?: string;
  /** Subtitle / helper copy */
  subtitle?: string;
  /** Security encryption badge label */
  badgeLabel?: string;
  /** Error message shown when `status === 'error'` */
  errorMessage?: string;
  /** Success message shown when `status === 'success'` */
  successMessage?: string;
  /** Anti-shoulder-surfing shuffled digit layout */
  scrambleKeypad?: boolean;
  /** Controlled digit visibility */
  showDigits?: boolean;
  /** Render a toggle pill allowing user to peek/hide PIN digits */
  allowShowToggle?: boolean;
  /** Listen to physical keyboard 0-9, Backspace, Escape */
  enableKeyboard?: boolean;
  /** Render inline vault card or full-screen portal lock screen */
  surface?: 'card' | 'fullscreen';
  /** Controls visibility when `surface === 'fullscreen'` */
  open?: boolean;
  /** Optional cancel/close callback (shows close button when provided) */
  onCancel?: () => void;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Optional custom footer content (e.g. "Lupa PIN?" link) */
  footerSlot?: React.ReactNode;
  className?: string;
  testId?: string;
}

function CrystalFourPointStar({
  size = 18,
  tone = 'prism',
}: {
  size?: number;
  tone?: 'prism' | 'success' | 'error';
}) {
  const gradId = useId();
  const fill =
    tone === 'success'
      ? '#27C47D'
      : tone === 'error'
        ? '#FF5A5F'
        : `url(#${gradId})`;

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22">
          <stop offset="0%" stopColor="#6B42E8" />
          <stop offset="52%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.8L14.9 9.1L22.2 12L14.9 14.9L12 22.2L9.1 14.9L1.8 12L9.1 9.1L12 1.8Z"
        fill={fill}
      />
      <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
}

export function OriasPinPad({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  status = 'idle',
  title = 'Masukkan PIN Brankas',
  subtitle = 'PIN terenkripsi melindungi transaksi & saldo keuangan Anda.',
  badgeLabel = 'Enkripsi AES-256',
  errorMessage = 'PIN tidak cocok. Coba lagi dengan hati-hati.',
  successMessage = 'Akses brankas terbuka!',
  scrambleKeypad = false,
  showDigits,
  allowShowToggle = true,
  enableKeyboard = true,
  surface = 'card',
  open = true,
  size: rawSize,
  onCancel,
  footerSlot,
  className = '',
  testId,
}: OriasPinPadProps) {
  const resolvedSize = useOriasSize(rawSize);
  const pinSz = PINPAD_SIZE_CFG[resolvedSize];
  const isControlled = value !== undefined;
  const [internalPin, setInternalPin] = useState(defaultValue.slice(0, length));
  const pin = isControlled ? value.slice(0, length) : internalPin;

  const [internalShowDigits, setInternalShowDigits] = useState(false);
  const digitsVisible = showDigits ?? internalShowDigits;

  const [shuffleNonce, setShuffleNonce] = useState(0);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const pressTimerRef = useRef<number | null>(null);

  const keypadDigits = useMemo(
    () => buildKeypadDigits(scrambleKeypad),
    // shuffleNonce intentionally refreshes scramble layout on demand
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [scrambleKeypad, shuffleNonce]
  );

  const isDisabled = status === 'verifying' || status === 'success';

  const triggerKeyFeedback = useCallback((keyId: string) => {
    setPressedKey(keyId);
    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current);
    }
    pressTimerRef.current = window.setTimeout(() => {
      setPressedKey(null);
    }, 220);
  }, []);

  useEffect(() => {
    return () => {
      if (pressTimerRef.current !== null) {
        window.clearTimeout(pressTimerRef.current);
      }
    };
  }, []);

  const updatePin = useCallback(
    (next: string) => {
      if (!isControlled) {
        setInternalPin(next);
      }
      onChange?.(next);
      if (isPinComplete(next, length)) {
        onComplete?.(next);
      }
    },
    [isControlled, length, onChange, onComplete]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (isDisabled) return;
      triggerKeyFeedback(digit);
      const next = appendPinDigit(pin, digit, length);
      if (next !== pin) {
        updatePin(next);
      }
    },
    [isDisabled, length, pin, triggerKeyFeedback, updatePin]
  );

  const handleBackspace = useCallback(() => {
    if (isDisabled) return;
    triggerKeyFeedback('backspace');
    const next = removeLastPinDigit(pin);
    if (next !== pin) {
      updatePin(next);
    }
  }, [isDisabled, pin, triggerKeyFeedback, updatePin]);

  const handleClearOrShuffle = useCallback(() => {
    if (isDisabled) return;
    if (scrambleKeypad && pin.length === 0) {
      triggerKeyFeedback('shuffle');
      setShuffleNonce((n) => n + 1);
      return;
    }
    triggerKeyFeedback('clear');
    if (pin.length > 0) {
      updatePin('');
    }
  }, [isDisabled, pin.length, scrambleKeypad, triggerKeyFeedback, updatePin]);

  useEffect(() => {
    if (!enableKeyboard) return;
    if (surface === 'fullscreen' && !open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        handleDigit(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
      } else if (event.key === 'Escape' && onCancel) {
        event.preventDefault();
        onCancel();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableKeyboard, handleBackspace, handleDigit, onCancel, open, surface]);

  if (surface === 'fullscreen' && !open) {
    return null;
  }

  const firstNine = keypadDigits.slice(0, 9);
  const lastDigit = keypadDigits[9];

  const cardNode = (
    <div
      data-testid={testId}
      data-pin-status={status}
      data-pin-length={length}
      data-size={resolvedSize}
      className={`orias-pin-shell w-full ${pinSz.shell} ${className}`}
    >
      {/* Top Security Pill & Optional Cancel Button */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E2F7] bg-white/85 px-3 py-1 text-[11px] font-bold tracking-wide text-[#5227CC] shadow-sm">
          <span
            className={`h-2 w-2 rounded-full ${
              status === 'success'
                ? 'bg-[#27C47D]'
                : status === 'error'
                  ? 'bg-[#FF5A5F]'
                  : 'bg-[#49A6F2]'
            }`}
          />
          {badgeLabel}
        </span>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup layar PIN"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE5F4] bg-white/90 text-[#64748B] transition-all hover:border-[#7C5AF0] hover:text-[#5227CC]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Floating Crystal Vault Crest */}
      <div className="mt-4 flex flex-col items-center text-center">
        <div
          className={`orias-pin-crest relative flex h-16 w-16 items-center justify-center rounded-[22px] border-2 transition-all duration-300 ${
            status === 'success'
              ? 'orias-pin-crest-success border-[#A7F3D0] bg-gradient-to-br from-[#27C47D] via-[#34D399] to-[#FFD426] text-white shadow-[0_14px_28px_-10px_rgba(39,196,125,0.55)]'
              : status === 'error'
                ? 'border-[#FECACA] bg-gradient-to-br from-[#FF5A5F] to-[#FF8A65] text-white shadow-[0_14px_28px_-10px_rgba(255,90,95,0.5)]'
                : 'border-[#DDD2FF] bg-gradient-to-br from-[#5227CC] via-[#7B5AF0] to-[#49A6F2] text-white shadow-[0_16px_30px_-12px_rgba(82,39,204,0.55)]'
          }`}
        >
          {status === 'success' ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 11V7.8C7 5.15 9.15 3 11.8 3C14.1 3 16 4.6 16.5 6.8"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect
                x="5"
                y="11"
                width="14"
                height="10"
                rx="3.5"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <path
                d="M9.5 16L11.2 17.7L14.8 14.2"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8 11V8C8 5.79086 9.79086 4 12 4C14.2091 4 16 5.79086 16 8V11"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect
                x="5"
                y="11"
                width="14"
                height="10"
                rx="3.5"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <circle cx="12" cy="15.8" r="1.6" fill="#FFD426" />
            </svg>
          )}

          {/* Orbiting Mini Golden Stars */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="absolute -right-2 -top-2 drop-shadow-sm"
          >
            <path
              d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
              fill="#FFD426"
            />
          </svg>
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="absolute -bottom-1.5 -left-1.5"
          >
            <path
              d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
              fill="#49A6F2"
            />
          </svg>
        </div>

        <h3 className="mt-3.5 text-[18px] font-extrabold tracking-tight text-[#1A1635]">
          {title}
        </h3>
        <p className="mt-1 max-w-[290px] text-[12.5px] leading-relaxed text-[#64748B]">
          {subtitle}
        </p>
      </div>

      {/* Crystal Star PIN Sockets */}
      <div
        role="status"
        aria-live="polite"
        aria-label={`PIN terisi ${pin.length} dari ${length} digit`}
        className={`mt-5 flex items-center justify-center ${
          length === 6 ? 'gap-2.5' : 'gap-3.5'
        } ${status === 'error' ? 'orias-pin-dots-shake' : ''}`}
      >
        {Array.from({ length }).map((_, index) => {
          const char = pin[index];
          const isFilled = Boolean(char);
          const isCurrent = index === pin.length && !isDisabled;
          const slotSizeClass =
            length === 6 ? pinSz.slot6 : pinSz.slot4;

          const slotStateClass =
            status === 'success'
              ? 'orias-pin-dot-slot-success'
              : status === 'error'
                ? 'orias-pin-dot-slot-error'
                : isFilled
                  ? 'orias-pin-dot-slot-filled'
                  : isCurrent
                    ? 'orias-pin-dot-slot-active'
                    : '';

          return (
            <div
              key={index}
              className={`orias-pin-dot-slot ${slotSizeClass} ${slotStateClass}`}
            >
              {isFilled ? (
                digitsVisible ? (
                  <span className="orias-pin-star-pop font-mono text-[19px] font-extrabold text-[#3B1DB0]">
                    {char}
                  </span>
                ) : (
                  <span className="orias-pin-star-pop">
                    <CrystalFourPointStar
                      size={length === 6 ? 19 : 22}
                      tone={
                        status === 'success'
                          ? 'success'
                          : status === 'error'
                            ? 'error'
                            : 'prism'
                      }
                    />
                  </span>
                )
              ) : (
                <span
                  className={`h-2 w-2 rounded-full transition-all ${
                    isCurrent ? 'scale-125 bg-[#7C5AF0]/60' : 'bg-[#CBD5E1]'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Status Message & Peek Toggle */}
      <div className="mt-3.5 flex min-h-[26px] flex-col items-center justify-center gap-1.5">
        {status === 'error' && (
          <p className="text-center text-[12px] font-semibold text-[#E53E49]">
            {errorMessage}
          </p>
        )}
        {status === 'success' && (
          <p className="text-center text-[12px] font-bold text-[#149A5E]">
            {successMessage}
          </p>
        )}
        {status === 'verifying' && (
          <p className="animate-pulse text-center text-[12px] font-semibold text-[#5227CC]">
            Memverifikasi kunci enkripsi...
          </p>
        )}

        {allowShowToggle && status !== 'success' && (
          <button
            type="button"
            onClick={() => setInternalShowDigits((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold text-[#64748B] transition-colors hover:bg-[#F3EEFF] hover:text-[#5227CC]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {digitsVisible ? (
                <>
                  <path
                    d="M3 3L21 21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10.6 10.6A2.5 2.5 0 0 0 13.4 13.4M9.9 5.2A9.8 9.8 0 0 1 12 5C17 5 20.5 9.2 21.5 12C21 13.3 20 14.9 18.6 16.2M6.4 6.6C4.4 8 3.1 10.1 2.5 12C3.5 14.8 7 19 12 19C13.5 19 14.9 18.6 16.1 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              ) : (
                <>
                  <path
                    d="M2.5 12C3.5 9.2 7 5 12 5C17 5 20.5 9.2 21.5 12C20.5 14.8 17 19 12 19C7 19 3.5 14.8 2.5 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="2" />
                </>
              )}
            </svg>
            <span>{digitsVisible ? 'Sembunyikan angka' : 'Intip digit PIN'}</span>
          </button>
        )}
      </div>

      {/* Tactile 3D Crystal Numpad */}
      <div
        role="group"
        aria-label="Tombol angka PIN"
        className={`grid grid-cols-3 ${pinSz.keypadGap}`}
      >
        {firstNine.map((digit) => {
          const isPressed = pressedKey === digit;
          return (
            <button
              key={digit}
              type="button"
              disabled={isDisabled}
              onClick={() => handleDigit(digit)}
              aria-label={`Angka ${digit}`}
              className={`orias-pin-key ${pinSz.keyText} ${
                isPressed ? 'orias-pin-key-pressed' : ''
              }`}
            >
              {isPressed && <span aria-hidden="true" className="orias-pin-key-spark" />}
              <span>{digit}</span>
            </button>
          );
        })}

        {/* Bottom-Left: Clear or Reshuffle (when scrambled and empty) */}
        <button
          type="button"
          disabled={isDisabled}
          onClick={handleClearOrShuffle}
          aria-label={
            scrambleKeypad && pin.length === 0 ? 'Acak ulang keypad' : 'Hapus semua PIN'
          }
          className={`orias-pin-key orias-pin-key-action text-[12px] ${
            pressedKey === 'clear' || pressedKey === 'shuffle'
              ? 'orias-pin-key-pressed'
              : ''
          }`}
        >
          {scrambleKeypad && pin.length === 0 ? (
            <span className="inline-flex items-center gap-1 font-bold">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M17 3L21 7L17 11M3 7H11C13 7 14 8.5 15 10.5L16.5 13.5C17.5 15.5 18.5 17 21 17M17 13L21 17L17 21M3 17H11C12.2 17 13.1 16.4 13.8 15.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Acak</span>
            </span>
          ) : (
            <span className="font-bold">Bersih</span>
          )}
        </button>

        {/* Bottom-Center: Last Digit */}
        <button
          type="button"
          disabled={isDisabled}
          onClick={() => handleDigit(lastDigit)}
          aria-label={`Angka ${lastDigit}`}
          className={`orias-pin-key ${pinSz.keyText} ${
            pressedKey === lastDigit ? 'orias-pin-key-pressed' : ''
          }`}
        >
          {pressedKey === lastDigit && (
            <span aria-hidden="true" className="orias-pin-key-spark" />
          )}
          <span>{lastDigit}</span>
        </button>

        {/* Bottom-Right: Backspace */}
        <button
          type="button"
          disabled={isDisabled || pin.length === 0}
          onClick={handleBackspace}
          aria-label="Hapus satu digit"
          className={`orias-pin-key orias-pin-key-action ${
            pressedKey === 'backspace' ? 'orias-pin-key-pressed' : ''
          }`}
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9.5 6H18.5C19.8807 6 21 7.11929 21 8.5V15.5C21 16.8807 19.8807 18 18.5 18H9.5L4 12L9.5 6Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 9.8L16.7 14M16.7 9.8L12.5 14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Optional Footer Slot */}
      {footerSlot && <div className="mt-4">{footerSlot}</div>}
    </div>
  );

  if (surface === 'fullscreen') {
    if (typeof document === 'undefined') return null;
    return createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="orias-pin-fullscreen-backdrop"
      >
        {cardNode}
      </div>,
      document.body
    );
  }

  return cardNode;
}
