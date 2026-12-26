import { useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

export type OriasCheckboxVariant = 'inline' | 'card';
export type OriasCheckboxSize = 'sm' | 'md';

export interface OriasCheckboxProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state when uncontrolled */
  defaultChecked?: boolean;
  /** Mixed / partial selection state (shows sculpted prism ribbon bar) */
  indeterminate?: boolean;
  /** Fired whenever checked state toggles */
  onChange?: (checked: boolean) => void;
  /** Optional visible label next to the checkbox */
  label?: string;
  /** Optional supporting caption beneath the label */
  description?: string;
  /** `'inline'` (default) renders a clean seal row; `'card'` wraps in a folded-ribbon crystal tag */
  variant?: OriasCheckboxVariant;
  /** `'sm'` (22px, fits OriasTable cleanly) or `'md'` (26px) */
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
 * 8-Petal Scalloped Wax-Seal / Cookie-Stamp Crystal Path (Zero boring square!).
 */
const SCALLOP_SEAL_PATH =
  'M 18 2.2 C 20.6 2.2 22 4.4 24.2 5.2 C 26.5 6 28.8 5.2 30.6 7 C 32.4 8.8 31.6 11.1 32.4 13.4 C 33.2 15.6 35.4 17 35.4 19.6 C 35.4 22.2 33.2 23.6 32.4 25.8 C 31.6 28.1 32.4 30.4 30.6 32.2 C 28.8 34 26.5 33.2 24.2 34 C 22 34.8 20.6 37 18 37 C 15.4 37 14 34.8 11.8 34 C 9.5 33.2 7.2 34 5.4 32.2 C 3.6 30.4 4.4 28.1 3.6 25.8 C 2.8 23.6 0.6 22.2 0.6 19.6 C 0.6 17 2.8 15.6 3.6 13.4 C 4.4 11.1 3.6 8.8 5.4 7 C 7.2 5.2 9.5 6 11.8 5.2 C 14 4.4 15.4 2.2 18 2.2 Z';

/**
 * Non-conventional 3D Scalloped Crystal Wax-Seal Checkbox Indicator
 * - Unchecked: Concave porcelain-silver scalloped rosette mold
 * - Checked: 3D glossy Amethyst-Ice scalloped wax seal stamps down with embossed checkmark + star glint
 */
function ScallopedWaxSealCheckbox({
  isChecked,
  indeterminate,
  size,
  uid,
  checkTick,
}: {
  isChecked: boolean;
  indeterminate: boolean;
  size: OriasCheckboxSize;
  uid: string;
  checkTick: number;
}) {
  const isFilled = isChecked || indeterminate;
  const px = size === 'md' ? 27 : 22;

  return (
    <span
      aria-hidden="true"
      style={{ width: px, height: px }}
      className="relative inline-flex items-center justify-center shrink-0 overflow-visible"
    >
      {/* Expanding Scallop Stamp Resonance Ring */}
      {isFilled && checkTick > 0 && (
        <span
          key={`seal-halo-${checkTick}`}
          className="orias-radio-halo pointer-events-none absolute -inset-[2px] rounded-full border-2 border-[#49A6F2]/80 bg-[#E5F4FF]/35"
        />
      )}

      <svg
        viewBox="0 0 36 39"
        style={{ width: px, height: px }}
        className="overflow-visible block"
        fill="none"
      >
        <defs>
          <linearGradient id={`${uid}-seal-fill`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8F67FA" />
            <stop offset="52%" stopColor="#5C2FD8" />
            <stop offset="100%" stopColor="#49A6F2" />
          </linearGradient>
          <linearGradient id={`${uid}-seal-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D6C6FF" />
            <stop offset="55%" stopColor="#9FD6FF" />
            <stop offset="100%" stopColor="#FFE680" />
          </linearGradient>
          <linearGradient id={`${uid}-mold`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EAEEF8" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* Unchecked: Recessed Porcelain Scalloped Rosette Mold */}
        {!isFilled && (
          <g className="transition-transform duration-200 group-hover:scale-105 origin-center">
            <path
              d={SCALLOP_SEAL_PATH}
              fill={`url(#${uid}-mold)`}
              stroke="#BCC8E2"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle
              cx="18"
              cy="19.6"
              r="9.2"
              fill="#FFFFFF"
              stroke="#D5DFF2"
              strokeWidth="1.2"
              strokeDasharray="2.5 2.5"
            />
          </g>
        )}

        {/* Checked / Indeterminate: Stamped 3D Glossy Crystal Wax Seal */}
        {isFilled && (
          <g
            key={`stamp-${checkTick}`}
            className="orias-seal-stamp-in"
            style={{ transformOrigin: '18px 19.6px' }}
          >
            {/* 3D Wax Seal Under-Bevel Shadow */}
            <path
              d={SCALLOP_SEAL_PATH}
              fill="#31128A"
              transform="translate(0 2.2)"
            />
            {/* Main Glossy Scalloped Wax Seal Body */}
            <path
              d={SCALLOP_SEAL_PATH}
              fill={`url(#${uid}-seal-fill)`}
              stroke={`url(#${uid}-seal-rim)`}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Embossed Inner Seal Ring */}
            <circle
              cx="18"
              cy="19.6"
              r="11.2"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.34"
              strokeWidth="1.2"
            />
            {/* Specular Top Wax Glaze Highlight */}
            <path
              d="M 11 12.2 Q 18 8.4 25 12.2"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.58"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Progressive Light-Ink Embossed Checkmark */}
            {isChecked && !indeterminate && (
              <path
                d="M 11.8 19.8 L 16.2 24.2 L 24.4 14.8"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="orias-check-ink-draw"
              />
            )}

            {/* Luminous Prism Ribbon Bar when Indeterminate */}
            {indeterminate && (
              <line
                x1="12"
                y1="19.6"
                x2="24"
                y2="19.6"
                stroke="#FFF6C2"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            )}
          </g>
        )}
      </svg>

      {/* Tiny Golden Star Wax Glint Perched on Top-Right Scallop */}
      {isChecked && !indeterminate && (
        <span
          key={`seal-star-${checkTick}`}
          className="orias-check-tip-spark pointer-events-none absolute -top-[3px] -right-[3px]"
        >
          <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 0.5L10 6L15.5 8L10 10L8 15.5L6 10L0.5 8L6 6L8 0.5Z"
              fill="#FFD426"
              stroke="#FFFFFF"
              strokeWidth="0.9"
            />
          </svg>
        </span>
      )}
    </span>
  );
}

/**
 * OriasCheckbox — Non-Conventional 3D Scalloped Crystal Wax-Seal Stamp
 * Replaces plain rounded squares with a sculpted 8-petal wax-seal stamp that presses into
 * a porcelain mold, paired with a folded-ribbon crystal tag card variant.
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
  const uid = useId().replace(/:/g, '');
  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const [checkTick, setCheckTick] = useState(0);
  const cardBtnRef = useRef<HTMLButtonElement>(null);
  const autoId = useId();
  const controlId = id ?? autoId;

  const isChecked = isControlled ? checked : internalChecked;
  const isFilled = isChecked || indeterminate;

  const handleToggle = () => {
    if (disabled) return;
    const next = indeterminate ? true : !isChecked;
    if (!isControlled) setInternalChecked(next);
    setCheckTick((n) => n + 1);
    onChange?.(next);
  };

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (disabled || !cardBtnRef.current) return;
    const rect = cardBtnRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      cardBtnRef.current.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
      cardBtnRef.current.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
    }
  };

  const sealNode = (
    <ScallopedWaxSealCheckbox
      isChecked={isChecked}
      indeterminate={indeterminate}
      size={size}
      uid={uid}
      checkTick={checkTick}
    />
  );

  // Bare icon-only seal (used in table cells or custom layouts)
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
        className={`group inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] rounded-full disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {sealNode}
      </button>
    );
  }

  if (variant === 'card') {
    return (
      <button
        ref={cardBtnRef}
        id={controlId}
        type="button"
        role="checkbox"
        disabled={disabled}
        data-testid={testId}
        data-checked={isChecked ? 'true' : 'false'}
        aria-checked={indeterminate ? 'mixed' : isChecked}
        aria-label={ariaLabel}
        onClick={handleToggle}
        onPointerMove={handleCardPointerMove}
        className={`orias-checkbox-tag ${
          isFilled ? 'orias-checkbox-tag-active' : ''
        } group relative w-full p-3.5 text-left flex items-start gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden ${className}`}
      >
        {/* Sculpted Top-Right Folded Crystal Ribbon Corner Tab */}
        <span
          aria-hidden="true"
          className={`orias-checkbox-ribbon pointer-events-none absolute top-0 right-0 w-7 h-7 transition-all duration-300 ${
            isFilled ? 'orias-checkbox-ribbon-active' : 'orias-checkbox-ribbon-idle'
          }`}
        />

        <span className="mt-0.5">{sealNode}</span>
        <span className="min-w-0 flex-1 pr-4">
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
      className={`group inline-flex items-start gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] rounded-[10px] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <span className="mt-0.5">{sealNode}</span>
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
 * OriasCheckboxGroup — Multi-Select 3D Crystal Wax-Seal Collection (`inline` or `card` grid)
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
