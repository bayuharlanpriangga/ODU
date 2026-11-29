import { useId, useState } from 'react';

export type OriasCheckboxVariant = 'inline' | 'card';
export type OriasCheckboxSize = 'sm' | 'md';

export interface OriasCheckboxProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state when uncontrolled */
  defaultChecked?: boolean;
  /** Mixed / partial selection state (shows crisp horizontal bar) */
  indeterminate?: boolean;
  /** Fired whenever checked state toggles */
  onChange?: (checked: boolean) => void;
  /** Optional visible label next to the checkbox */
  label?: string;
  /** Optional supporting caption beneath the label */
  description?: string;
  /** `'inline'` (default) renders a clean checkbox row; `'card'` wraps in a crystal selection card */
  variant?: OriasCheckboxVariant;
  /** `'sm'` (18px, matches OriasTable) or `'md'` (20px) */
  size?: OriasCheckboxSize;
  disabled?: boolean;
  ariaLabel?: string;
  id?: string;
  className?: string;
  testId?: string;
}

export interface OriasCheckboxOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface OriasCheckboxGroupProps<T extends string = string> {
  legend?: string;
  options: readonly OriasCheckboxOption<T>[];
  values: readonly T[];
  onChange: (nextValues: T[]) => void;
  variant?: OriasCheckboxVariant;
  columns?: 1 | 2 | 3;
  size?: OriasCheckboxSize;
  disabled?: boolean;
  className?: string;
  testId?: string;
}

/**
 * OriasCheckbox — Signature Orias Crystal Checkbox (Shared with OriasTable)
 * Supports unchecked, checked, and indeterminate states in both `'inline'` and `'card'` variants.
 */
export function OriasCheckbox({
  checked,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  variant = 'inline',
  size = 'sm',
  disabled = false,
  ariaLabel,
  id,
  className = '',
  testId = 'orias-checkbox',
}: OriasCheckboxProps) {
  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const autoId = useId();
  const controlId = id ?? autoId;

  const isChecked = isControlled ? checked : internalChecked;
  const isFilled = isChecked || indeterminate;

  const handleToggle = () => {
    if (disabled) return;
    const next = indeterminate ? true : !isChecked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  const boxSizeStyle =
    size === 'md' ? { width: 20, height: 20, borderRadius: 7 } : undefined;

  const checkboxBox = (
    <span
      aria-hidden="true"
      style={boxSizeStyle}
      className={`orias-table-checkbox shrink-0 ${
        isFilled ? 'orias-table-checkbox-checked' : ''
      }`}
    >
      {isChecked && !indeterminate && (
        <svg
          width={size === 'md' ? 12 : 11}
          height={size === 'md' ? 12 : 11}
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M2.5 6.2L5 8.7L9.6 3.5"
            stroke="#FFFFFF"
            strokeWidth="1.95"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {indeterminate && (
        <span className="w-2.5 h-0.5 rounded-full bg-white" />
      )}
    </span>
  );

  // Bare icon-only checkbox (used in table cells or custom layouts)
  if (!label && !description) {
    return (
      <button
        id={controlId}
        type="button"
        role="checkbox"
        disabled={disabled}
        data-testid={testId}
        aria-checked={indeterminate ? 'mixed' : isChecked}
        aria-label={ariaLabel ?? 'Pilih opsi'}
        onClick={handleToggle}
        className={`inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] rounded-[7px] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {checkboxBox}
      </button>
    );
  }

  if (variant === 'card') {
    return (
      <button
        id={controlId}
        type="button"
        role="checkbox"
        disabled={disabled}
        data-testid={testId}
        data-checked={isChecked ? 'true' : 'false'}
        aria-checked={indeterminate ? 'mixed' : isChecked}
        aria-label={ariaLabel}
        onClick={handleToggle}
        className={`orias-radio-card ${
          isFilled ? 'orias-radio-card-active' : ''
        } w-full p-3.5 text-left flex items-start gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        <span className="mt-0.5">{checkboxBox}</span>
        <span className="min-w-0 flex-1">
          {label && (
            <span className="block text-sm font-semibold text-[#1A1429] leading-snug">
              {label}
            </span>
          )}
          {description && (
            <span className="block text-xs text-[#545A6E] mt-0.5 leading-relaxed">
              {description}
            </span>
          )}
        </span>
      </button>
    );
  }

  return (
    <button
      id={controlId}
      type="button"
      role="checkbox"
      disabled={disabled}
      data-testid={testId}
      data-checked={isChecked ? 'true' : 'false'}
      aria-checked={indeterminate ? 'mixed' : isChecked}
      aria-label={ariaLabel}
      onClick={handleToggle}
      className={`group inline-flex items-start gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] rounded-[8px] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <span className="mt-0.5">{checkboxBox}</span>
      <span className="min-w-0">
        {label && (
          <span className="block text-sm font-semibold text-[#1A1429] group-hover:text-[#5227CC] transition-colors leading-snug">
            {label}
          </span>
        )}
        {description && (
          <span className="block text-xs text-[#545A6E] mt-0.5 leading-relaxed">
            {description}
          </span>
        )}
      </span>
    </button>
  );
}

const GRID_COLS: Record<1 | 2 | 3, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
};

/**
 * OriasCheckboxGroup — Multi-Select Checkbox Collection (`inline` or `card` grid)
 */
export function OriasCheckboxGroup<T extends string = string>({
  legend,
  options,
  values,
  onChange,
  variant = 'card',
  columns = 3,
  size = 'md',
  disabled = false,
  className = '',
  testId = 'orias-checkbox-group',
}: OriasCheckboxGroupProps<T>) {
  const handleToggleOption = (val: T) => {
    const exists = values.includes(val);
    const next = exists ? values.filter((v) => v !== val) : [...values, val];
    onChange(next);
  };

  return (
    <fieldset data-testid={testId} className={`space-y-3 ${className}`}>
      {legend && (
        <legend className="text-xs font-semibold text-[#1A1429] mb-2">
          {legend}
        </legend>
      )}
      <div className={`grid ${GRID_COLS[columns]} gap-3`}>
        {options.map((opt) => (
          <OriasCheckbox
            key={opt.value}
            checked={values.includes(opt.value)}
            onChange={() => handleToggleOption(opt.value)}
            label={opt.label}
            description={opt.description}
            variant={variant}
            size={size}
            disabled={disabled || opt.disabled}
            testId={`${testId}-${opt.value}`}
          />
        ))}
      </div>
    </fieldset>
  );
}
