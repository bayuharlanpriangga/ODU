import {
  useId,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasInputSize = 'sm' | 'md' | 'lg';

export interface OriasInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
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
  /** Size preset: 'sm' (default), 'md', 'lg', or 'auto' */
  size?: OriasGlobalSize;
  containerClassName?: string;
}

const INPUT_SIZE_CLASS: Record<OriasInputSize, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-3.5 text-sm',
  lg: 'h-12 px-4 text-base',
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

/**
 * OriasInput — Reusable Magical Crystal Text Input
 * Features 4-color gradient focus frame, popping Citrine corner star,
 * optional label, helper text, and accessible inline error state.
 */
export function OriasInput({
  id,
  label,
  helperText,
  error,
  size,
  htmlSize,
  containerClassName = '',
  className = '',
  ...rest
}: OriasInputProps) {
  const resolvedSize = useOriasSize(size);
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  return (
    <div className={`space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[#1A1429]"
        >
          {label}
        </label>
      )}

      <div className="orias-input-wrap relative">
        <input
          id={inputId}
          size={htmlSize}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={descId}
          className={`orias-input-prism w-full ${INPUT_SIZE_CLASS[resolvedSize]} text-[#1A1429] placeholder:text-[#8A94AC] ${
            error ? 'border-[#FB7185] focus:border-[#E11D48]' : ''
          } ${className}`}
          {...rest}
        />
        <span
          aria-hidden="true"
          className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.5)]"
        >
          <InputFocusStar size={12} />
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

/**
 * OriasTextarea — Reusable Magical Crystal Multi-Line Text Input
 * Shares the exact 4-color Orias Prism focus frame and popping Citrine corner star with OriasInput.
 */
export function OriasTextarea({
  id,
  label,
  helperText,
  error,
  size,
  containerClassName = '',
  className = '',
  rows = 3,
  ...rest
}: OriasTextareaProps) {
  const resolvedSize = useOriasSize(size);
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error || helperText ? `${inputId}-desc` : undefined;

  return (
    <div className={`space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[#1A1429]"
        >
          {label}
        </label>
      )}

      <div className="orias-input-wrap relative">
        <textarea
          id={inputId}
          rows={rows}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={descId}
          className={`orias-input-prism w-full ${TEXTAREA_SIZE_CLASS[resolvedSize]} text-[#1A1429] placeholder:text-[#8A94AC] resize-none ${
            error ? 'border-[#FB7185] focus:border-[#E11D48]' : ''
          } ${className}`}
          {...rest}
        />
        <span
          aria-hidden="true"
          className="orias-input-focus-star pointer-events-none absolute -top-1.5 -right-1.5 z-10 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.5)]"
        >
          <InputFocusStar size={12} />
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
