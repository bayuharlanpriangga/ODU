import {
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { OriasAnimatedIcon, type IconStyleVariant } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasButtonVariant = 'primary' | 'ice' | 'citrine' | 'outline';
export type OriasButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface OriasButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: OriasButtonVariant;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasButtonSize | 'auto';
  iconId?: string;
  iconVariant?: IconStyleVariant;
  loading?: boolean;
  sparkleOnClick?: boolean;
  children?: ReactNode;
}

const SIZE_CLASS: Record<OriasButtonSize, string> = {
  sm: 'min-w-[104px] h-[48px] px-6 pt-[15px] pb-[4px] text-xs gap-1.5',
  md: 'min-w-[126px] h-[54px] px-7 pt-[17px] pb-[5px] text-sm gap-2',
  lg: 'min-w-[148px] h-[62px] px-8 pt-[20px] pb-[6px] text-sm gap-2',
  icon: 'w-[52px] h-[54px] pt-[16px] pb-[4px] px-0 justify-center',
};

const TEXT_CLASS: Record<OriasButtonVariant, string> = {
  primary: 'text-white drop-shadow-[0_1px_2px_rgba(38,14,104,0.45)]',
  ice: 'text-[#0E4380]',
  citrine: 'text-[#311F52]',
  outline: 'text-[#2C1E56]',
};

const SPARK_VECTORS = [
  { top: '-2px', left: '16%', sx: '-16px', sy: '-20px', color: '#FFD426', size: 12, delay: '0ms' },
  { top: '-4px', right: '14%', sx: '18px', sy: '-22px', color: '#49A6F2', size: 11, delay: '25ms' },
  { bottom: '-2px', left: '22%', sx: '-16px', sy: '14px', color: '#93D2FF', size: 9, delay: '40ms' },
  { bottom: '-2px', right: '18%', sx: '18px', sy: '15px', color: '#FFD426', size: 10, delay: '15ms' },
] as const;

interface CakePalette {
  cupLeft: string;
  cupMid: string;
  cupRight: string;
  cupBase: string;
  cupRim: string;
  pleatLight: string;
  pleatDark: string;
  frostTop: string;
  frostMid: string;
  frostLow: string;
  frostEdge: string;
  frostShadow: string;
  starFill: string;
  sprinkles: readonly [string, string, string];
}

const CAKE_PALETTES: Record<OriasButtonVariant, CakePalette> = {
  primary: {
    cupLeft: '#845EF7',
    cupMid: '#6438E6',
    cupRight: '#4B22C4',
    cupBase: '#31128A',
    cupRim: 'rgba(196, 181, 253, 0.55)',
    pleatLight: 'rgba(255, 255, 255, 0.14)',
    pleatDark: 'rgba(34, 10, 102, 0.16)',
    frostTop: '#FFFFFF',
    frostMid: '#F4EEFF',
    frostLow: '#CDBBFF',
    frostEdge: 'rgba(110, 72, 224, 0.24)',
    frostShadow: 'rgba(36, 12, 108, 0.28)',
    starFill: '#FFE066',
    sprinkles: ['#FFD426', '#64B5F6', '#F5A6E0'],
  },
  ice: {
    cupLeft: '#E6F5FF',
    cupMid: '#C2E4FF',
    cupRight: '#96CEFC',
    cupBase: '#519CE8',
    cupRim: 'rgba(96, 174, 245, 0.48)',
    pleatLight: 'rgba(255, 255, 255, 0.5)',
    pleatDark: 'rgba(62, 134, 214, 0.16)',
    frostTop: '#FFFFFF',
    frostMid: '#F5FAFF',
    frostLow: '#D3ECFF',
    frostEdge: 'rgba(73, 166, 242, 0.24)',
    frostShadow: 'rgba(56, 118, 198, 0.2)',
    starFill: '#8E6EF7',
    sprinkles: ['#7C5AF0', '#FFD426', '#F5A6E0'],
  },
  citrine: {
    cupLeft: '#FFF5BE',
    cupMid: '#FFE169',
    cupRight: '#F2BC24',
    cupBase: '#C49208',
    cupRim: 'rgba(214, 164, 16, 0.48)',
    pleatLight: 'rgba(255, 255, 255, 0.45)',
    pleatDark: 'rgba(168, 116, 0, 0.16)',
    frostTop: '#FFFFFF',
    frostMid: '#FFFCEB',
    frostLow: '#F5E4FF',
    frostEdge: 'rgba(148, 112, 224, 0.22)',
    frostShadow: 'rgba(156, 110, 0, 0.2)',
    starFill: '#8E6EF7',
    sprinkles: ['#8E6EF7', '#49A6F2', '#F5A6E0'],
  },
  outline: {
    cupLeft: '#FFFFFF',
    cupMid: '#F5F2FF',
    cupRight: '#E3ECFF',
    cupBase: '#B6C4E8',
    cupRim: 'rgba(124, 90, 240, 0.34)',
    pleatLight: 'rgba(255, 255, 255, 0.72)',
    pleatDark: 'rgba(116, 102, 194, 0.1)',
    frostTop: '#FFFFFF',
    frostMid: '#FAF7FF',
    frostLow: '#DFD6FC',
    frostEdge: 'rgba(124, 90, 240, 0.22)',
    frostShadow: 'rgba(102, 82, 184, 0.14)',
    starFill: '#FFD426',
    sprinkles: ['#8E6EF7', '#64B5F6', '#FFD426'],
  },
};

function StarFourPoint({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Full-HD Painterly 3D Cake Silhouette SVG — forms the ENTIRE physical shape of OriasButton:
 * - Bottom: True tapered fluted cupcake wrapper (narrower bottom, wider top rim, vertical pleats, 3D depth rim)
 * - Top: Billowing multi-mound whipped-cream frosting dome overhanging both sides of the wrapper
 * - Specular cream highlights, colorful Orias sprinkles, soft cast shadow onto cup, and perched star topper
 */
function SculptedCakeShape({
  variant,
  compact,
  uid,
}: {
  variant: OriasButtonVariant;
  compact: boolean;
  uid: string;
}) {
  const pal = CAKE_PALETTES[variant];

  if (compact) {
    // Classic Plump 3D Mini Cupcake Silhouette for Icon Buttons
    return (
      <svg
        viewBox="0 0 80 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="orias-cake-svg pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={`${uid}-cup`} x1="0" y1="0" x2="1" y2="0.1">
            <stop offset="0%" stopColor={pal.cupLeft} />
            <stop offset="52%" stopColor={pal.cupMid} />
            <stop offset="100%" stopColor={pal.cupRight} />
          </linearGradient>
          <radialGradient id={`${uid}-frost`} cx="36%" cy="24%" r="76%">
            <stop offset="0%" stopColor={pal.frostTop} />
            <stop offset="52%" stopColor={pal.frostMid} />
            <stop offset="100%" stopColor={pal.frostLow} />
          </radialGradient>
        </defs>

        {/* 3D Tactile Cup Pedestal Depth Rim */}
        <path
          d="M 13 38 L 21 76 Q 40 83 59 76 L 67 38 Z"
          fill={pal.cupBase}
          transform="translate(0 3.5)"
        />
        {/* Tapered Fluted Cupcake Wrapper Base */}
        <path
          d="M 13 36 L 20.5 74 Q 40 81 59.5 74 L 67 36 Z"
          fill={`url(#${uid}-cup)`}
          stroke={pal.cupRim}
          strokeWidth="1.2"
        />
        {/* Vertical Fluted Wrapper Pleats */}
        <g strokeLinecap="round">
          <line x1="25" y1="40" x2="29" y2="75" stroke={pal.pleatDark} strokeWidth="2.2" />
          <line x1="27.5" y1="40" x2="31" y2="75" stroke={pal.pleatLight} strokeWidth="1.4" />
          <line x1="40" y1="40" x2="40" y2="77" stroke={pal.pleatDark} strokeWidth="2.2" />
          <line x1="42.2" y1="40" x2="42.2" y2="77" stroke={pal.pleatLight} strokeWidth="1.4" />
          <line x1="55" y1="40" x2="51" y2="75" stroke={pal.pleatDark} strokeWidth="2.2" />
          <line x1="52.5" y1="40" x2="49" y2="75" stroke={pal.pleatLight} strokeWidth="1.4" />
        </g>

        {/* Soft Cast Shadow Under Overhanging Frosting */}
        <path
          d="M 13 38 Q 27 46 40 39 Q 53 46 67 38 L 66 44 Q 40 50 14 44 Z"
          fill={pal.frostShadow}
        />

        {/* Billowing 3D Whipped-Cream Frosting Dome Overhanging Left & Right */}
        <g className="orias-cake-frosting-layer">
          <path
            d="M 4 36 C 2 22 14 14 23 15 C 25 4 34 0 42 1 C 50 2 56 8 58 15 C 68 14 78 22 76 36 C 72 42 62 42 54 37 C 46 43 34 43 26 37 C 18 42 8 42 4 36 Z"
            fill={`url(#${uid}-frost)`}
            stroke={pal.frostEdge}
            strokeWidth="1.15"
          />
          {/* Glossy Cream Specular Swirl Highlight */}
          <path d="M 27 11 Q 38 4 49 10" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.92" />
          <path d="M 11 26 Q 16 20 22 22" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
          {/* Cute Colorful Prism Sprinkles */}
          <rect x="20" y="24" width="6.5" height="2.6" rx="1.3" transform="rotate(-22 20 24)" fill={pal.sprinkles[0]} />
          <rect x="44" y="18" width="6.5" height="2.6" rx="1.3" transform="rotate(24 44 18)" fill={pal.sprinkles[1]} />
          <rect x="55" y="27" width="6" height="2.4" rx="1.2" transform="rotate(-16 55 27)" fill={pal.sprinkles[2]} />
          {/* Perched 4-Point Star Topper */}
          <path
            d="M 40 -7 L 42.8 0 L 49.5 2.5 L 42.8 5 L 40 12 L 37.2 5 L 30.5 2.5 L 37.2 0 Z"
            fill={pal.starFill}
            stroke="rgba(110, 72, 224, 0.28)"
            strokeWidth="0.9"
          />
        </g>
      </svg>
    );
  }

  // Wide Sculpted Patisserie Cake Silhouette for sm / md / lg Text Buttons
  return (
    <svg
      viewBox="0 0 240 84"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="orias-cake-svg pointer-events-none absolute inset-0 w-full h-full overflow-visible"
    >
      <defs>
        <linearGradient id={`${uid}-cup`} x1="0" y1="0" x2="1" y2="0.08">
          <stop offset="0%" stopColor={pal.cupLeft} />
          <stop offset="50%" stopColor={pal.cupMid} />
          <stop offset="100%" stopColor={pal.cupRight} />
        </linearGradient>
        <radialGradient id={`${uid}-frost`} cx="38%" cy="18%" r="78%">
          <stop offset="0%" stopColor={pal.frostTop} />
          <stop offset="52%" stopColor={pal.frostMid} />
          <stop offset="100%" stopColor={pal.frostLow} />
        </radialGradient>
      </defs>

      {/* 3D Tactile Tapered Cup Depth Base */}
      <path
        d="M 14 34 L 24 75 Q 120 82 216 75 L 226 34 Z"
        fill={pal.cupBase}
        transform="translate(0 4)"
      />

      {/* True Tapered Fluted Cupcake / Cake Wrapper (Wider Top -> Tapered Rounded Bottom) */}
      <path
        d="M 14 32 L 24 73 Q 120 80 216 73 L 226 32 Z"
        fill={`url(#${uid}-cup)`}
        stroke={pal.cupRim}
        strokeWidth="1.25"
      />

      {/* Crisp Fluted Vertical Pleat Ridges Tapering Downward */}
      <g strokeLinecap="round">
        {[40, 66, 93, 120, 147, 174, 200].map((tx, idx) => {
          const bx = 46 + idx * 24.6;
          return (
            <g key={tx}>
              <line x1={tx} y1="36" x2={bx} y2="75" stroke={pal.pleatDark} strokeWidth="2.2" />
              <line x1={tx + 2.4} y1="36" x2={bx + 2} y2="75" stroke={pal.pleatLight} strokeWidth="1.3" />
            </g>
          );
        })}
      </g>

      {/* Soft Ambient Shadow Cast by Overhanging Scalloped Frosting onto Cup */}
      <path
        d="M 14 33 Q 38 43 62 35 Q 91 44 120 35 Q 149 44 178 35 Q 202 43 226 33 L 224 41 Q 120 49 16 41 Z"
        fill={pal.frostShadow}
      />

      {/* Plump Overhanging Multi-Mound Whipped-Cream Frosting Dome */}
      <g className="orias-cake-frosting-layer">
        <path
          d="M 4 31 C 2 17 16 10 30 11 C 38 2 56 0 74 5 C 88 -1 152 -1 166 5 C 184 0 202 2 210 11 C 224 10 238 17 236 31 C 231 38 214 39 200 32 C 188 40 166 40 152 32 C 138 40 102 40 88 32 C 74 40 52 40 40 32 C 26 39 9 38 4 31 Z"
          fill={`url(#${uid}-frost)`}
          stroke={pal.frostEdge}
          strokeWidth="1.2"
        />

        {/* Glossy 3D Cream Specular Swirl Highlights Along Each Mound */}
        <path d="M 16 20 Q 28 13 42 16" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.88" />
        <path d="M 86 9 Q 120 2 154 9" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.94" />
        <path d="M 196 16 Q 210 13 222 20" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.88" />

        {/* Colorful Orias Pastel Sprinkles Scattered on Cream Dome */}
        <rect x="34" y="19" width="8.5" height="2.8" rx="1.4" transform="rotate(-20 34 19)" fill={pal.sprinkles[0]} />
        <rect x="76" y="16" width="8.5" height="2.8" rx="1.4" transform="rotate(18 76 16)" fill={pal.sprinkles[1]} />
        <rect x="116" y="18" width="9" height="2.8" rx="1.4" transform="rotate(-12 116 18)" fill={pal.sprinkles[2]} />
        <rect x="158" y="15" width="8.5" height="2.8" rx="1.4" transform="rotate(22 158 15)" fill={pal.sprinkles[0]} />
        <rect x="198" y="20" width="8" height="2.6" rx="1.3" transform="rotate(-18 198 20)" fill={pal.sprinkles[1]} />

        {/* Cute Perched 4-Point Star Cake Topper on Peak */}
        <path
          d="M 120 -8 L 123 0 L 131 2.8 L 123 5.6 L 120 13.6 L 117 5.6 L 109 2.8 L 117 0 Z"
          fill={pal.starFill}
          stroke="rgba(110, 72, 224, 0.25)"
          strokeWidth="0.9"
        />
      </g>
    </svg>
  );
}

/**
 * OriasButton — Authentic 3D Painterly Cupcake / Cake Silhouette Button
 * - The entire button silhouette IS a sculpted tapered fluted cupcake cup topped with a
 *   billowing overhanging whipped-cream frosting dome, sprinkles, and star topper.
 * - Zero rectangular box frame; tactile squishy pastry press & starburst click particles.
 */
export function OriasButton({
  variant = 'primary',
  size,
  iconId,
  iconVariant,
  loading = false,
  disabled = false,
  sparkleOnClick = true,
  className = '',
  onClick,
  onPointerMove,
  children,
  ...rest
}: OriasButtonProps) {
  const uid = useId().replace(/:/g, '');
  const btnRef = useRef<HTMLButtonElement>(null);
  const baseSize = useOriasSize(
    size === 'icon' ? undefined : (size as OriasGlobalSize | undefined)
  );
  const resolvedSize: OriasButtonSize = size === 'icon' ? 'icon' : baseSize;
  const [popTick, setPopTick] = useState(0);
  const isDisabled = disabled || loading;

  const resolvedIconVariant: IconStyleVariant =
    iconVariant ??
    (variant === 'primary'
      ? 'inverse'
      : variant === 'ice'
      ? 'duotone-ice'
      : variant === 'citrine'
      ? 'mono'
      : 'duotone-purple');

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!isDisabled && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        btnRef.current.style.setProperty('--orias-mx', `${px.toFixed(1)}%`);
        btnRef.current.style.setProperty('--orias-my', `${py.toFixed(1)}%`);
      }
    }
    onPointerMove?.(e);
  };

  const handleClick: ButtonHTMLAttributes<HTMLButtonElement>['onClick'] = (e) => {
    if (isDisabled) return;
    if (sparkleOnClick) {
      setPopTick((n) => n + 1);
    }
    onClick?.(e);
  };

  return (
    <button
      ref={btnRef}
      type="button"
      disabled={isDisabled}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      data-orias-button={variant}
      data-size={resolvedSize}
      data-pop-count={popTick}
      className={`orias-cake-btn orias-cake-btn-${variant} inline-flex items-center justify-center font-bold leading-none whitespace-nowrap select-none bg-transparent border-0 ${
        SIZE_CLASS[resolvedSize]
      } ${TEXT_CLASS[variant]} ${
        isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${loading ? 'orias-cake-btn-loading' : ''} ${className}`}
      {...rest}
    >
      {/* True 3D Sculpted Cake Silhouette (Tapered Fluted Cup + Billowing Frosted Dome) */}
      <SculptedCakeShape
        variant={variant}
        compact={resolvedSize === 'icon'}
        uid={uid}
      />

      {/* 4-Point Starlight Sprinkle Pop Burst on Click */}
      {sparkleOnClick && popTick > 0 && (
        <span
          key={`sparks-${popTick}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-visible z-[12]"
        >
          {SPARK_VECTORS.map((spark, idx) => (
            <span
              key={idx}
              className="orias-spark-particle"
              style={
                {
                  top: 'top' in spark ? spark.top : undefined,
                  bottom: 'bottom' in spark ? spark.bottom : undefined,
                  left: 'left' in spark ? spark.left : undefined,
                  right: 'right' in spark ? spark.right : undefined,
                  animationDelay: spark.delay,
                  '--sx': spark.sx,
                  '--sy': spark.sy,
                } as CSSProperties
              }
            >
              <StarFourPoint size={spark.size} color={spark.color} />
            </span>
          ))}
        </span>
      )}

      {/* Label & Icon Centered Cleanly Inside the Fluted Cupcake Cup */}
      <span
        key={popTick > 0 ? `body-${popTick}` : 'body-idle'}
        className={`relative z-10 inline-flex items-center justify-center ${
          resolvedSize === 'sm' ? 'gap-1.5' : 'gap-2'
        } ${popTick > 0 ? 'orias-btn-pop' : ''}`}
      >
        {loading ? (
          <>
            <OriasAnimatedIcon
              iconId="spinner"
              size={resolvedSize === 'sm' ? 14 : 16}
              variant={resolvedIconVariant}
              compact
            />
            {children && <span>{children}</span>}
          </>
        ) : (
          <>
            {iconId && (
              <OriasAnimatedIcon
                iconId={iconId}
                size={resolvedSize === 'sm' ? 14 : resolvedSize === 'icon' ? 17 : 15}
                variant={resolvedIconVariant}
                burstKey={popTick}
                compact
              />
            )}
            {children}
          </>
        )}
      </span>
    </button>
  );
}
