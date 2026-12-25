import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasInputSize = 'sm' | 'md' | 'lg';
export type OriasInputStatus = 'default' | 'success' | 'error';

export interface OriasInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  /** Visual validation status. Automatically becomes `'error'` when `error` is set. */
  status?: OriasInputStatus;
  /** Optional custom leading icon or element inside the left edge of the crystal well */
  leadingIcon?: ReactNode;
  /** Built-in Orias animated icon ID shortcut rendered on the left (e.g. `'search'`, `'mail'`) */
  iconId?: string;
  /** Optional trailing element rendered on the right side inside the input */
  trailingElement?: ReactNode;
  /** Show a crisp crystal clear (`×`) button whenever the input has a value */
  clearable?: boolean;
  /** Optional callback triggered when the crystal clear button is clicked */
  onClear?: () => void;
  /** Show the popping Citrine corner star when focused (default `true`) */
  showFocusStar?: boolean;
  /** Size preset: 'sm' (default, h-9), 'md' (h-11), 'lg' (h-12), or 'auto' */
  size?: OriasGlobalSize;
  /** Native HTML `size` attribute (character width) */
  htmlSize?: number;
  containerClassName?: string;
}

export interface OriasTextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  /** Visual validation status. Automatically becomes `'error'` when `error` is set. */
  status?: OriasInputStatus;
  /** Show the popping Citrine corner star when focused (default `true`) */
  showFocusStar?: boolean;
  /** Size preset: 'sm' (default), 'md', 'lg', or 'auto' */
  size?: OriasGlobalSize;
  containerClassName?: string;
}

const INPUT_SIZE_CONFIG: Record<
  OriasInputSize,
  {
    height: string;
    text: string;
    padLeft: string;
    padLeftWithIcon: string;
    padRight: string;
    padRightWithSlot: string;
    padRightDouble: string;
    iconSize: number;
    iconLeft: string;
  }
> = {
  sm: {
    height: 'h-9',
    text: 'text-xs',
    padLeft: 'pl-3',
    padLeftWithIcon: 'pl-9',
    padRight: 'pr-3',
    padRightWithSlot: 'pr-9',
    padRightDouble: 'pr-15',
    iconSize: 15,
    iconLeft: 'left-2.5',
  },
  md: {
    height: 'h-11',
    text: 'text-sm',
    padLeft: 'pl-3.5',
    padLeftWithIcon: 'pl-10',
    padRight: 'pr-3.5',
    padRightWithSlot: 'pr-10',
    padRightDouble: 'pr-16',
    iconSize: 16,
    iconLeft: 'left-3',
  },
  lg: {
    height: 'h-12',
    text: 'text-base',
    padLeft: 'pl-4',
    padLeftWithIcon: 'pl-11',
    padRight: 'pr-4',
    padRightWithSlot: 'pr-11',
    padRightDouble: 'pr-18',
    iconSize: 18,
    iconLeft: 'left-3.5',
  },
};

const TEXTAREA_SIZE_CLASS: Record<OriasInputSize, string> = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-3.5 py-2.5 text-sm',
  lg: 'px-4 py-3 text-base',
};

function InputFocusStar({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RequiredSpark({ size = 8 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1L9.9 6.1L15 8L9.9 9.9L8 15L6.1 9.9L1 8L6.1 6.1L8 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CrystalCheckIcon() {
  return (
    <span
      aria-hidden="true"
      className="w-5 h-5 rounded-full inline-flex items-center justify-center bg-gradient-to-br from-[#ECFDF5] via-[#E0F2FE] to-[#F3EEFF] border border-[#34D399]/45 text-[#059669] shadow-[0_1.5px_0_rgba(52,211,153,0.3),inset_0_1px_0_rgba(255,255,255,1)]"
    >
      <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
        <path
          d="M3.5 8.3L6.6 11.4L12.7 4.8"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function CrystalClearIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.2 4.2L11.8 11.8M11.8 4.2L4.2 11.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * OriasInput — Reusable 3D Full-HD Sculpted Crystal Well Text Input
 * Features carved lavender-silver optical recess at rest, elevated 4-color prism
 * glass bevel on focus, optical glass sheen sweep, kinetic typing star twinkle,
 * integrated leading icons, tactile crystal clear button, and spring-shake errors.
 */
export function OriasInput({
  id,
  label,
  helperText,
  error,
  status = 'default',
  leadingIcon,
  iconId,
  trailingElement,
  clearable = false,
  onClear,
  showFocusStar = true,
  size,
  htmlSize,
  required,
  disabled,
  readOnly,
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur,
  containerClassName = '',
  className = '',
  ...rest
}: OriasInputProps) {
  const resolvedSize = useOriasSize(size);
  const sz = INPUT_SIZE_CONFIG[resolvedSize];
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  const inputRef = useRef<HTMLInputElement>(null);
  const prevErrorRef = useRef<string | undefined>(error);

  const [focused, setFocused] = useState(false);
  const [focusBurst, setFocusBurst] = useState(0);
  const [typingTick, setTypingTick] = useState(0);
  const [shakeTick, setShakeTick] = useState(0);
  const [uncontrolledHasValue, setUncontrolledHasValue] = useState(() =>
    defaultValue !== undefined && String(defaultValue).length > 0
  );

  useEffect(() => {
    if (error && error !== prevErrorRef.current) {
      setShakeTick((n) => n + 1);
    }
    prevErrorRef.current = error;
  }, [error]);

  const resolvedStatus: OriasInputStatus = error ? 'error' : status;
  const isControlled = value !== undefined;
  const hasValue = isControlled ? String(value).length > 0 : uncontrolledHasValue;
  const showClear = clearable && hasValue && !disabled && !readOnly;
  const showSuccessIcon = resolvedStatus === 'success' && !trailingElement;
  const hasLeading = Boolean(leadingIcon || iconId);

  const rightSlotCount =
    (showClear ? 1 : 0) + (trailingElement ? 1 : showSuccessIcon ? 1 : 0);

  const padRightClass =
    rightSlotCount >= 2
      ? sz.padRightDouble
      : rightSlotCount === 1
        ? sz.padRightWithSlot
        : sz.padRight;

  const stateClass =
    resolvedStatus === 'error'
      ? 'orias-input-prism-error'
      : resolvedStatus === 'success'
        ? 'orias-input-prism-success'
        : '';

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    setFocusBurst((n) => n + 1);
    onFocus?.(e);
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    onBlur?.(e);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setUncontrolledHasValue(e.target.value.length > 0);
    }
    setTypingTick((n) => n + 1);
    onChange?.(e);
  };

  const handleClear = () => {
    if (disabled || readOnly) return;
    if (onClear) {
      onClear();
    } else if (inputRef.current) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      )?.set;
      nativeSetter?.call(inputRef.current, '');
      inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      if (!isControlled) setUncontrolledHasValue(false);
    }
    inputRef.current?.focus();
  };

  const labelAlreadyHasAsterisk = Boolean(label && label.trimEnd().endsWith('*'));

  return (
    <div className={`orias-field-group space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="orias-field-label inline-flex items-center gap-1 text-xs font-semibold text-[#1A1429]"
        >
          <span>{label}</span>
          {required && !labelAlreadyHasAsterisk && (
            <span className="orias-field-required" aria-hidden="true">
              <RequiredSpark size={8} />
            </span>
          )}
        </label>
      )}

      <div
        key={shakeTick > 0 ? `shake-${shakeTick}` : 'static'}
        className={`orias-input-wrap relative ${shakeTick > 0 && error ? 'orias-input-shake' : ''}`}
      >
        {hasLeading && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute ${sz.iconLeft} top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center transition-transform duration-200 ${
              focused ? 'scale-105' : ''
            }`}
          >
            {leadingIcon ?? (
              <OriasAnimatedIcon
                iconId={iconId!}
                size={sz.iconSize}
                variant={focused ? 'duotone-purple' : 'duotone-ice'}
                burstKey={focusBurst}
                compact
              />
            )}
          </span>
        )}

        <input
          ref={inputRef}
          id={inputId}
          size={htmlSize}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          defaultValue={defaultValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={descId}
          className={`orias-input-prism w-full ${sz.height} ${sz.text} ${
            hasLeading ? sz.padLeftWithIcon : sz.padLeft
          } ${padRightClass} text-[#1A1429] placeholder:text-[#8E95AC] disabled:opacity-60 disabled:cursor-not-allowed ${stateClass} ${className}`}
          {...rest}
        />

        {/* Clipped Optical Glass Focus Sheen */}
        <span aria-hidden="true" className="orias-input-sheen" />

        {/* Right Slot: Clear Button + Success Check / Trailing Element */}
        {rightSlotCount > 0 && (
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1.5">
            {showClear && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Hapus isi kolom"
                className="orias-input-clear-btn w-5.5 h-5.5 rounded-full inline-flex items-center justify-center cursor-pointer"
              >
                <CrystalClearIcon />
              </button>
            )}
            {trailingElement ?? (showSuccessIcon ? <CrystalCheckIcon /> : null)}
          </div>
        )}

        {showFocusStar && (
          <span
            aria-hidden="true"
            className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.52)]"
          >
            <span
              key={typingTick}
              className={typingTick > 0 ? 'orias-star-typing-twinkle' : 'inline-flex'}
            >
              <InputFocusStar size={12} />
            </span>
          </span>
        )}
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

/**
 * OriasTextarea — Reusable 3D Full-HD Sculpted Crystal Well Multi-Line Input
 * Shares the exact carved crystal well, elevated 4-color Orias Prism bevel,
 * optical focus sheen, and kinetic typing Citrine corner star with OriasInput.
 */
export function OriasTextarea({
  id,
  label,
  helperText,
  error,
  status = 'default',
  showFocusStar = true,
  size,
  required,
  onChange,
  containerClassName = '',
  className = '',
  rows = 3,
  ...rest
}: OriasTextareaProps) {
  const resolvedSize = useOriasSize(size);
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  const prevErrorRef = useRef<string | undefined>(error);
  const [typingTick, setTypingTick] = useState(0);
  const [shakeTick, setShakeTick] = useState(0);

  useEffect(() => {
    if (error && error !== prevErrorRef.current) {
      setShakeTick((n) => n + 1);
    }
    prevErrorRef.current = error;
  }, [error]);

  const resolvedStatus: OriasInputStatus = error ? 'error' : status;
  const stateClass =
    resolvedStatus === 'error'
      ? 'orias-input-prism-error'
      : resolvedStatus === 'success'
        ? 'orias-input-prism-success'
        : '';

  const labelAlreadyHasAsterisk = Boolean(label && label.trimEnd().endsWith('*'));

  return (
    <div className={`orias-field-group space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="orias-field-label inline-flex items-center gap-1 text-xs font-semibold text-[#1A1429]"
        >
          <span>{label}</span>
          {required && !labelAlreadyHasAsterisk && (
            <span className="orias-field-required" aria-hidden="true">
              <RequiredSpark size={8} />
            </span>
          )}
        </label>
      )}

      <div
        key={shakeTick > 0 ? `shake-${shakeTick}` : 'static'}
        className={`orias-input-wrap relative ${shakeTick > 0 && error ? 'orias-input-shake' : ''}`}
      >
        <textarea
          id={inputId}
          rows={rows}
          required={required}
          onChange={(e) => {
            setTypingTick((n) => n + 1);
            onChange?.(e);
          }}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={descId}
          className={`orias-input-prism w-full ${TEXTAREA_SIZE_CLASS[resolvedSize]} text-[#1A1429] placeholder:text-[#8E95AC] resize-none ${stateClass} ${className}`}
          {...rest}
        />

        <span aria-hidden="true" className="orias-input-sheen" />

        {showFocusStar && (
          <span
            aria-hidden="true"
            className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1.5px_3px_rgba(229,184,0,0.52)]"
          >
            <span
              key={typingTick}
              className={typingTick > 0 ? 'orias-star-typing-twinkle' : 'inline-flex'}
            >
              <InputFocusStar size={12} />
            </span>
          </span>
        )}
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
