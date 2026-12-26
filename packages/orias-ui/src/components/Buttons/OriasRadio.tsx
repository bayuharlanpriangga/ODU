import {
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';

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
  /** Visual style: `'card'` (sculpted crystal ribbon plaque) or `'inline'` (compact row). */
  variant?: 'card' | 'inline';
  /** Internal or external counter that replays the egg glow-pop animation on change. */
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

/**
 * Full-HD 3D Glossy Cartoon Magical Egg Radio Indicator (Tamagotchi / Shugo Chara / Orias Vibe!)
 * - Unchecked: Plump, oval ultra-glossy 3D porcelain-pastel egg with specular shine, soft pastel
 *   speckles, and a delicate intact zigzag seam running across its middle (not broken open).
 * - Checked: The glossy 3D egg glows from within in Amethyst-Ice-Citrine starlight; the top
 *   zigzag shell cap gently bounces & tilts slightly ajar so radiant golden starlight spills
 *   through the jagged seam!
 */
function Glossy3DEggRadio({
  checked,
  uid,
  animTick,
}: {
  checked: boolean;
  uid: string;
  animTick: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex w-[26px] h-[31px] items-center justify-center shrink-0 overflow-visible"
    >
      {/* Radiant Starlight Aura Halo Behind Active Egg */}
      {checked && animTick > 0 && (
        <span
          key={`egg-halo-${animTick}`}
          className="orias-radio-halo pointer-events-none absolute inset-0 rounded-full border-2 border-[#FFD426]/85 bg-[#FFF4BA]/40"
        />
      )}

      <svg
        viewBox="0 0 36 44"
        className="w-[26px] h-[31px] overflow-visible block"
        fill="none"
      >
        <defs>
          {/* 3D Porcelain Glossy Shell (Unchecked) */}
          <radialGradient id={`${uid}-egg-idle`} cx="32%" cy="24%" r="74%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#F6F3FF" />
            <stop offset="82%" stopColor="#DDE4FA" />
            <stop offset="100%" stopColor="#C4D4F6" />
          </radialGradient>

          {/* 3D Iridescent Amethyst-Ice Glossy Shell (Checked) */}
          <radialGradient id={`${uid}-egg-active`} cx="30%" cy="22%" r="76%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="28%" stopColor="#D6C6FF" />
            <stop offset="68%" stopColor="#835DF5" />
            <stop offset="92%" stopColor="#5830D8" />
            <stop offset="100%" stopColor="#49A6F2" />
          </radialGradient>

          {/* Inner Golden-Ice Magical Glow Seeping Through Zigzag Crack */}
          <radialGradient id={`${uid}-egg-core`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFFDF0" />
            <stop offset="52%" stopColor="#FFE066" />
            <stop offset="100%" stopColor="#7ECBFF" />
          </radialGradient>

          <filter id={`${uid}-egg-glow`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>

        {/* Soft Ambient Ground Contact Shadow Underneath Egg */}
        <ellipse
          cx="18"
          cy="40.5"
          rx={checked ? 10.5 : 9}
          ry="2.6"
          fill={checked ? '#5227CC' : '#7B88B2'}
          fillOpacity={checked ? 0.34 : 0.22}
          className="transition-all duration-300"
        />

        {/* Radiant Inner Magic Core Glowing Inside the Zigzag Seam when Checked */}
        {checked && (
          <g>
            <ellipse
              cx="18"
              cy="22"
              rx="12.5"
              ry="7.5"
              fill="#FFE47A"
              fillOpacity="0.65"
              filter={`url(#${uid}-egg-glow)`}
            />
            <ellipse cx="18" cy="22.5" rx="11.2" ry="6.2" fill={`url(#${uid}-egg-core)`} />
          </g>
        )}

        {/* LOWER HALF OF THE 3D GLOSSY EGG (Cut Along Crisp Zigzag Teeth) */}
        <g>
          <path
            d="M 5.4 23.2 L 10.2 19.6 L 14.5 23.8 L 18.8 19.2 L 23.2 23.6 L 27.2 19.8 L 30.6 23.2 C 31.2 31.8 25.8 39.2 18 39.2 C 10.2 39.2 4.8 31.8 5.4 23.2 Z"
            fill={checked ? `url(#${uid}-egg-active)` : `url(#${uid}-egg-idle)`}
            stroke={checked ? '#6A42E8' : '#B7C4E0'}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Subtle Pastel Cartoon Egg Spots on Lower Shell */}
          <ellipse
            cx="12.4"
            cy="30.6"
            rx="2.6"
            ry="2.1"
            transform="rotate(-16 12.4 30.6)"
            fill={checked ? '#9FD6FF' : '#D5C7FF'}
            fillOpacity={checked ? 0.72 : 0.75}
          />
          <circle
            cx="24.2"
            cy="31.8"
            r="1.9"
            fill={checked ? '#FFE47A' : '#BCE2FF'}
            fillOpacity="0.82"
          />
          {/* Soft Bounced Rim Light Along Bottom-Right Curve */}
          <path
            d="M 22 36.2 Q 27.6 33.4 28.6 26.8"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={checked ? 0.45 : 0.72}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* TINY GLOWING 4-POINT CITRINE STAR PEEKING OUT OF THE ZIGZAG CRACK WHEN CHECKED */}
        {checked && (
          <path
            key={`egg-star-${animTick}`}
            d="M 18 14.2 L 19.4 18.2 L 23.4 19.6 L 19.4 21 L 18 25 L 16.6 21 L 12.6 19.6 L 16.6 18.2 Z"
            fill="#FFFDF0"
            stroke="#FFD426"
            strokeWidth="0.9"
            strokeLinejoin="round"
            className="orias-egg-star-peek"
            style={{ transformOrigin: '18px 19.6px' }}
          />
        )}

        {/* UPPER HALF OF THE 3D GLOSSY EGG (Intact Seam when OFF; Tilted Slightly Ajar on ON!) */}
        <g
          key={checked ? `egg-cap-on-${animTick}` : 'egg-cap-off'}
          className={`orias-egg-cap transition-transform duration-300 ${
            checked ? 'orias-egg-cap-open' : 'orias-egg-cap-closed'
          }`}
          style={{ transformOrigin: '28px 21px' }}
        >
          <path
            d="M 5.4 23.2 C 6.2 12.4 11.4 3.6 18 3.6 C 24.6 3.6 29.8 12.4 30.6 23.2 L 27.2 19.8 L 23.2 23.6 L 18.8 19.2 L 14.5 23.8 L 10.2 19.6 Z"
            fill={checked ? `url(#${uid}-egg-active)` : `url(#${uid}-egg-idle)`}
            stroke={checked ? '#6A42E8' : '#B7C4E0'}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />

          {/* Subtle Pastel Spot on Upper-Right Shell */}
          <ellipse
            cx="24.2"
            cy="12.6"
            rx="2.3"
            ry="1.7"
            transform="rotate(24 24.2 12.6)"
            fill={checked ? '#FFE47A' : '#E2D6FF'}
            fillOpacity="0.8"
          />

          {/* Signature High-Gloss 3D Cartoon Oval Specular Shine on Upper-Left */}
          <ellipse
            cx="12.8"
            cy="11.2"
            rx="2.9"
            ry="5.2"
            transform="rotate(24 12.8 11.2)"
            fill="#FFFFFF"
            fillOpacity={checked ? 0.85 : 0.96}
          />
          <circle cx="10.4" cy="17.2" r="1.25" fill="#FFFFFF" fillOpacity="0.88" />
        </g>

        {/* Crisp Zigzag Seam Accent Line When Closed (Subtle Intact Crack Texture) */}
        {!checked && (
          <path
            d="M 6 22.8 L 10.2 19.6 L 14.5 23.8 L 18.8 19.2 L 23.2 23.6 L 27.2 19.8 L 30 22.8"
            fill="none"
            stroke="#9484C8"
            strokeOpacity="0.58"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </span>
  );
}

/**
 * OriasRadio — Full-HD 3D Glossy Cartoon Magical Egg Radio & Sculpted Ribbon Plaque
 * - Unchecked: Intact 3D glossy porcelain egg with subtle zigzag seam across its middle
 * - Checked: Egg illuminates from inside in amethyst-gold starlight & pops its zigzag shell cap ajar!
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
  const uid = useId().replace(/:/g, '');
  const cardRef = useRef<HTMLLabelElement>(null);
  const isCard = variant === 'card';

  const handlePointerMove = (e: ReactPointerEvent<HTMLLabelElement>) => {
    if (!isCard || disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      cardRef.current.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
      cardRef.current.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
    }
  };

  return (
    <label
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`group relative select-none ${
        disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer'
      } ${
        isCard
          ? `orias-radio-plaque pl-5 pr-4 py-3 text-xs font-semibold flex items-center gap-3 ${
              checked
                ? 'orias-radio-plaque-active text-[#1A1429]'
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

      {/* Sculpted Glowing Vertical Crystal Bookmark Spine on Card Variant */}
      {isCard && (
        <span
          aria-hidden="true"
          className={`orias-radio-spine pointer-events-none absolute left-1.5 top-2 bottom-2 w-[4px] rounded-full transition-all duration-300 ${
            checked ? 'orias-radio-spine-active' : 'orias-radio-spine-idle'
          }`}
        />
      )}

      {/* Full-HD 3D Glossy Magical Egg Radio Indicator */}
      <Glossy3DEggRadio checked={checked} uid={uid} animTick={animTick} />

      <span className="min-w-0">
        <span className="block truncate">{label}</span>
        {description && (
          <span className="block text-[11px] font-normal text-[#545A6E] truncate mt-0.5">
            {description}
          </span>
        )}
      </span>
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
 * OriasRadioGroup — Accessible Radio Fieldset with Full-HD 3D Glossy Magical Egg Radios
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
