import { useId, useState, type ReactNode } from 'react';

export interface OriasRadioOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface OriasRadioProps {
  name: string;
  value: string;
  label: ReactNode;
  description?: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  /** Visual style: `'card'` (default Orias crystal card) or `'inline'` (compact row). */
  variant?: 'card' | 'inline';
  /** Internal or external counter that replays the halo & orb star pop on change. */
  animTick?: number;
  className?: string;
}

export interface OriasRadioGroupProps<T extends string = string> {
  name?: string;
  legend?: string;
  value: T;
  options: readonly OriasRadioOption<T>[];
  onChange: (nextValue: T) => void;
  variant?: 'card' | 'inline';
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

function CitrineStar({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
      />
    </svg>
  );
}

/**
 * OriasRadio — Custom Magical Crystal Radio Button
 * Features Ungu Royal -> Biru Ice crystal orb, expanding Biru Ice halo ring,
 * popping inner Citrine 4-point star, and twinkling corner star when selected.
 */
export function OriasRadio({
  name,
  value,
  label,
  description,
  checked,
  onChange,
  disabled = false,
  variant = 'card',
  animTick = 0,
  className = '',
}: OriasRadioProps) {
  const isCard = variant === 'card';

  return (
    <label
      className={`group relative select-none ${
        disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer'
      } ${
        isCard
          ? `orias-radio-card px-3 py-3 text-xs font-semibold flex items-center gap-2.5 ${
              checked
                ? 'orias-radio-card-active text-[#1A1429]'
                : 'text-[#545A6E] hover:text-[#1A1429]'
            }`
          : `inline-flex items-center gap-2.5 text-sm font-medium ${
              checked ? 'text-[#1A1429] font-semibold' : 'text-[#545A6E] hover:text-[#1A1429]'
            }`
      } ${className}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="sr-only"
      />

      {/* Custom Magical Crystal Radio Orb */}
      <span
        aria-hidden="true"
        className={`relative inline-flex w-5 h-5 items-center justify-center rounded-full shrink-0 transition-all duration-200 ${
          checked
            ? 'border border-white/60 shadow-[0_2px_8px_rgba(82,39,204,0.42)]'
            : 'border-[1.75px] border-[#C4CEE0] bg-white shadow-[inset_0_1.5px_3px_rgba(26,20,41,0.08)]'
        }`}
        style={
          checked
            ? {
                background: 'linear-gradient(135deg, #5227CC 0%, #49A6F2 100%)',
              }
            : undefined
        }
      >
        {checked && animTick > 0 && (
          <span
            key={`halo-${value}-${animTick}`}
            className="orias-radio-halo pointer-events-none absolute inset-0 rounded-full border-2 border-[#49A6F2] bg-[#E5F4FF]/45"
          />
        )}
        {checked ? (
          <span
            key={`orb-${value}-${animTick}`}
            className="orias-radio-orb-pop inline-flex items-center justify-center"
          >
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
                fill="#FFD426"
              />
            </svg>
          </span>
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4DBE6] transition-transform duration-200 group-hover:scale-110" />
        )}
      </span>

      <span className="min-w-0">
        <span className="block truncate">{label}</span>
        {description && (
          <span className="block text-[11px] font-normal text-[#545A6E] truncate mt-0.5">
            {description}
          </span>
        )}
      </span>

      {/* Twinkling Corner Citrine Star on Selected Radio Card */}
      {isCard && checked && (
        <span
          key={`rstar-${value}-${animTick}`}
          aria-hidden="true"
          className="orias-nav-star-land pointer-events-none absolute -top-1 -right-1 inline-flex drop-shadow-[0_1px_2px_rgba(229,184,0,0.45)]"
        >
          <CitrineStar size={10} />
        </span>
      )}
    </label>
  );
}

const GRID_COL_CLASS: Record<1 | 2 | 3 | 4, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-4',
};

/**
 * OriasRadioGroup — Accessible Radio Fieldset with Crystal Cards & Halo Animation
 */
export function OriasRadioGroup<T extends string = string>({
  name,
  legend,
  value,
  options,
  onChange,
  variant = 'card',
  columns = 3,
  className = '',
}: OriasRadioGroupProps<T>) {
  const autoName = useId();
  const groupName = name ?? `orias-radio-${autoName}`;
  const [tick, setTick] = useState(0);

  return (
    <fieldset className={className}>
      {legend && (
        <legend className="text-xs font-semibold text-[#1A1429] mb-3">
          {legend}
        </legend>
      )}
      <div
        className={
          variant === 'card'
            ? `grid ${GRID_COL_CLASS[columns]} gap-2.5`
            : 'flex flex-wrap items-center gap-4'
        }
      >
        {options.map((opt) => (
          <OriasRadio
            key={opt.value}
            name={groupName}
            value={opt.value}
            label={opt.label}
            description={opt.description}
            disabled={opt.disabled}
            variant={variant}
            checked={value === opt.value}
            animTick={tick}
            onChange={() => {
              onChange(opt.value);
              setTick((n) => n + 1);
            }}
          />
        ))}
      </div>
    </fieldset>
  );
}
