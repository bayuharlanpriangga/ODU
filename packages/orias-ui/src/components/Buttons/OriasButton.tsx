import { useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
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

const VARIANT_CLASS: Record<OriasButtonVariant, string> = {
  primary: 'orias-btn-primary',
  ice: 'orias-btn-ice',
  citrine: 'orias-btn-citrine',
  outline: 'orias-btn-outline',
};

const SIZE_CLASS: Record<OriasButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5',
  md: 'h-10 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-sm gap-2',
  icon: 'w-10 h-10 p-0 justify-center',
};

const SPARK_VECTORS = [
  { top: '-4px', left: '12%', sx: '-14px', sy: '-18px', color: '#FFD426', size: 12, delay: '0ms' },
  { top: '-6px', right: '10%', sx: '16px', sy: '-20px', color: '#49A6F2', size: 11, delay: '25ms' },
  { bottom: '-4px', left: '18%', sx: '-16px', sy: '14px', color: '#93D2FF', size: 9, delay: '40ms' },
  { bottom: '-4px', right: '14%', sx: '18px', sy: '15px', color: '#FFD426', size: 10, delay: '15ms' },
] as const;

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
  children,
  ...rest
}: OriasButtonProps) {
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

  const handleClick: ButtonHTMLAttributes<HTMLButtonElement>['onClick'] = (e) => {
    if (isDisabled) return;
    if (sparkleOnClick) {
      setPopTick((n) => n + 1);
    }
    onClick?.(e);
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={handleClick}
      data-orias-button={variant}
      data-size={resolvedSize}
      data-pop-count={popTick}
      className={`orias-btn-arcane inline-flex items-center justify-center font-semibold leading-none whitespace-nowrap select-none ${
        VARIANT_CLASS[variant]
      } ${SIZE_CLASS[resolvedSize]} ${
        isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      {...rest}
    >
      {/* 4-Point Starlight Pop Burst Particles on Click */}
      {sparkleOnClick && popTick > 0 && (
        <span
          key={`sparks-${popTick}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-visible"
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

      {/* Subtle corner star glint on Primary & Citrine */}
      {(variant === 'primary' || variant === 'ice') && !isDisabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 right-1.5 z-10 opacity-85"
        >
          <StarFourPoint
            size={8}
            color={variant === 'primary' ? '#FFD426' : '#5227CC'}
          />
        </span>
      )}

      {/* Content wrapper with subtle click pop bounce */}
      <span
        key={popTick > 0 ? `body-${popTick}` : 'body-idle'}
        className={`relative z-10 inline-flex items-center justify-center gap-inherit ${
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
                size={resolvedSize === 'sm' ? 14 : resolvedSize === 'icon' ? 18 : 16}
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
