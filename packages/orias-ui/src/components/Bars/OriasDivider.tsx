import type { ReactNode } from 'react';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';

export type OriasDividerVariant = 'constellation' | 'prism' | 'rune' | 'dashed';
export type OriasDividerAlign = 'center' | 'left' | 'right';
export type OriasDividerOrientation = 'horizontal' | 'vertical';

export interface OriasDividerProps {
  /** Visual ornament style (default `'constellation'`) */
  variant?: OriasDividerVariant;
  /** Orientation of the divider (default `'horizontal'`) */
  orientation?: OriasDividerOrientation;
  /** Optional text/element label embedded along the divider */
  label?: ReactNode;
  /** Label alignment for horizontal dividers (default `'center'`) */
  align?: OriasDividerAlign;
  /** Optional OriasAnimatedIcon beside the label */
  iconId?: string;
  /** Decorative twinkling Citrine star flanking the center (default `true`) */
  sparkle?: boolean;
  className?: string;
  testId?: string;
}

function CitrineDiamondStar({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_1px_3px_rgba(82,39,204,0.22)]"
    >
      <path
        d="M9 1L11.2 6.8L17 9L11.2 11.2L9 17L6.8 11.2L1 9L6.8 6.8L9 1Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrescentRuneCrest() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 24 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M 11.5 2.4 C 8.4 2.8, 6.4 5.3, 6.4 8 C 6.4 10.7, 8.4 13.2, 11.5 13.6 C 9.7 12.1, 9.1 10.1, 9.1 8 C 9.1 5.9, 9.7 3.9, 11.5 2.4 Z"
        fill="#5227CC"
        stroke="#1A1429"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M 16 3.5 L 17.1 6.7 L 20.3 7.8 L 17.1 8.9 L 16 12.1 L 14.9 8.9 L 11.7 7.8 L 14.9 6.7 Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasDivider — Celestial Filigree & Enchanted Section Separator
 * Supports horizontal & vertical orientations with 4 magical styles:
 * Constellation (`constellation`), Orias Prism Beam (`prism`), Arcane Rune (`rune`), and Starlight Dashed (`dashed`).
 */
export function OriasDivider({
  variant = 'constellation',
  orientation = 'horizontal',
  label,
  align = 'center',
  iconId,
  sparkle = true,
  className = '',
  testId = 'orias-divider',
}: OriasDividerProps) {
  if (orientation === 'vertical') {
    const verticalBg =
      variant === 'prism'
        ? 'linear-gradient(180deg, rgba(82,39,204,0.12) 0%, #5227CC 28%, #49A6F2 65%, #FFD426 90%, rgba(255,212,38,0.1) 100%)'
        : 'linear-gradient(180deg, rgba(82,39,204,0.08) 0%, #B4A2F6 50%, rgba(73,166,242,0.12) 100%)';

    return (
      <span
        role="separator"
        aria-orientation="vertical"
        data-testid={testId}
        data-variant={variant}
        className={`relative inline-flex flex-col items-center justify-center self-stretch min-h-[28px] mx-2 ${className}`}
      >
        <span
          aria-hidden="true"
          className={
            variant === 'dashed'
              ? 'w-0 flex-1 border-l-[1.5px] border-dashed border-[#A78BFA]'
              : 'w-[2px] flex-1 rounded-full'
          }
          style={variant === 'dashed' ? undefined : { background: verticalBg }}
        />
        {sparkle && (
          <span className="my-1">
            <CitrineDiamondStar size={9} />
          </span>
        )}
        <span
          aria-hidden="true"
          className={
            variant === 'dashed'
              ? 'w-0 flex-1 border-l-[1.5px] border-dashed border-[#63BDFC]'
              : 'w-[2px] flex-1 rounded-full'
          }
          style={variant === 'dashed' ? undefined : { background: verticalBg }}
        />
      </span>
    );
  }

  const lineStyle = (side: 'left' | 'right') => {
    if (variant === 'prism') {
      return {
        background:
          side === 'left'
            ? 'linear-gradient(90deg, rgba(82,39,204,0.06) 0%, #5227CC 45%, #49A6F2 82%, #FFD426 100%)'
            : 'linear-gradient(90deg, #FFD426 0%, #49A6F2 18%, #5227CC 55%, rgba(82,39,204,0.06) 100%)',
      };
    }
    if (variant === 'rune') {
      return {
        background:
          side === 'left'
            ? 'linear-gradient(90deg, rgba(82,39,204,0.05) 0%, #7C5AF0 60%, #1A1429 100%)'
            : 'linear-gradient(90deg, #1A1429 0%, #7C5AF0 40%, rgba(82,39,204,0.05) 100%)',
      };
    }
    return {
      background:
        side === 'left'
          ? 'linear-gradient(90deg, rgba(147,210,255,0.08) 0%, #93D2FF 45%, #7C5AF0 100%)'
          : 'linear-gradient(90deg, #7C5AF0 0%, #49A6F2 55%, rgba(147,210,255,0.08) 100%)',
    };
  };

  const renderBeam = (side: 'left' | 'right', growClass: string) => (
    <span className={`flex items-center ${growClass}`}>
      {variant === 'constellation' && side === 'right' && (
        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#49A6F2] mr-1.5 shrink-0" />
      )}
      {variant === 'dashed' ? (
        <span
          aria-hidden="true"
          className="w-full h-0 border-t-[1.75px] border-dashed border-[#B7A6F2]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="w-full h-[2px] rounded-full"
          style={lineStyle(side)}
        />
      )}
      {variant === 'constellation' && side === 'left' && (
        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#49A6F2] ml-1.5 shrink-0" />
      )}
    </span>
  );

  const leftGrow = align === 'left' ? 'w-7 shrink-0' : 'flex-1';
  const rightGrow = align === 'right' ? 'w-7 shrink-0' : 'flex-1';

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      data-testid={testId}
      data-variant={variant}
      className={`w-full flex items-center gap-3 my-1 select-none ${className}`}
    >
      {renderBeam('left', leftGrow)}

      {label ? (
        <span className="inline-flex items-center gap-1.5 px-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#431BA8] whitespace-nowrap">
          {variant === 'rune' ? (
            <CrescentRuneCrest />
          ) : (
            sparkle && <CitrineDiamondStar size={11} />
          )}
          {iconId && <OriasAnimatedIcon iconId={iconId} size={13} variant="duotone-purple" compact />}
          <span>{label}</span>
          {sparkle && variant !== 'rune' && <CitrineDiamondStar size={11} />}
        </span>
      ) : variant === 'rune' ? (
        <CrescentRuneCrest />
      ) : sparkle ? (
        <CitrineDiamondStar size={13} />
      ) : (
        <span aria-hidden="true" className="w-2 h-2 rotate-45 bg-[#5227CC] shrink-0" />
      )}

      {renderBeam('right', rightGrow)}
    </div>
  );
}
