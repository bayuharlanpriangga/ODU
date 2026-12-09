import { useState, type CSSProperties, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../../lib/context/OriasProvider';

export { useOriasSize };

export type OriasTagVariant = 'prism' | 'soft' | 'outline' | 'solid';
export type OriasTagStatus = 'default' | 'info' | 'success' | 'warning' | 'danger';
export type OriasTagSize = 'sm' | 'md' | 'lg';
export type OriasTagShape = 'charm' | 'bookmark' | 'stamp' | 'jelly';

export interface OriasTagBaseProps {
  children: ReactNode;
  /** Visual framing style within the Orias Prism system (default `'prism'`) */
  variant?: OriasTagVariant;
  /** Optional semantic status for state badges (default `'default'`) */
  status?: OriasTagStatus;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Optional official Orias icon ID */
  iconId?: string;
  /** Optional glowing crystal jewel indicator inside the eyelet / leading edge */
  dot?: boolean;
  /** Optional iconic perched 4-point Citrine crystal star */
  sparkle?: boolean;
  /** Interactive selected state (turns into a toggleable enchanted filter chip) */
  selected?: boolean;
  /** Click handler for interactive filter/selectable tags */
  onClick?: () => void;
  /** Show tactile remove (`×`) crystal button */
  removable?: boolean;
  /** Called when remove button is clicked */
  onRemove?: () => void;
  className?: string;
  testId?: string;
}

export interface OriasTagProps extends OriasTagBaseProps {
  /** Playful sculpted Orias tag silhouette (default `'charm'` — enchanted hang-tag with eyelet) */
  shape?: OriasTagShape;
}

export interface TagPalette {
  borderBg: string;
  fillBg: string;
  text: string;
  plinth: string;
  glow: string;
  dot: string;
  eyeletHoleBg: string;
  eyeletRing: string;
  dashColor: string;
  isDark: boolean;
}

export interface TagSizeSpec {
  height: string;
  text: string;
  icon: number;
  dot: string;
  eyelet: string;
  charmPad: string;
  bookmarkPad: string;
  stampPad: string;
  jellyPad: string;
  charmClip: string;
  bookmarkClip: string;
  starSize: number;
  removeBtn: string;
}

export const TAG_SIZE_SPECS: Record<OriasTagSize, TagSizeSpec> = {
  sm: {
    height: 'h-[26px]',
    text: 'text-[10.5px]',
    icon: 11,
    dot: 'w-1.5 h-1.5',
    eyelet: 'w-[8px] h-[8px]',
    charmPad: 'pl-[13px] pr-2.5 gap-1.5',
    bookmarkPad: 'pl-2.5 pr-[15px] gap-1.5',
    stampPad: 'px-2.5 gap-1.5',
    jellyPad: 'px-2.5 gap-1.5',
    charmClip:
      'polygon(10px 0%, calc(100% - 5px) 0%, 100% 5px, 100% calc(100% - 5px), calc(100% - 5px) 100%, 10px 100%, 1.5px calc(50% + 2px), 0% 50%, 1.5px calc(50% - 2px))',
    bookmarkClip:
      'polygon(0% 0%, 100% 0%, calc(100% - 7px) 50%, 100% 100%, 0% 100%)',
    starSize: 11,
    removeBtn: 'w-3.5 h-3.5 text-[10px]',
  },
  md: {
    height: 'h-[32px]',
    text: 'text-xs',
    icon: 13,
    dot: 'w-2 h-2',
    eyelet: 'w-[10px] h-[10px]',
    charmPad: 'pl-[16px] pr-3 gap-1.5',
    bookmarkPad: 'pl-3 pr-[19px] gap-1.5',
    stampPad: 'px-3 gap-1.5',
    jellyPad: 'px-3.5 gap-1.5',
    charmClip:
      'polygon(12px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 12px 100%, 1.5px calc(50% + 2.5px), 0% 50%, 1.5px calc(50% - 2.5px))',
    bookmarkClip:
      'polygon(0% 0%, 100% 0%, calc(100% - 9px) 50%, 100% 100%, 0% 100%)',
    starSize: 13,
    removeBtn: 'w-[18px] h-[18px] text-[11px]',
  },
  lg: {
    height: 'h-[38px]',
    text: 'text-[13px]',
    icon: 15,
    dot: 'w-2 h-2',
    eyelet: 'w-[11px] h-[11px]',
    charmPad: 'pl-[19px] pr-4 gap-2',
    bookmarkPad: 'pl-3.5 pr-[22px] gap-2',
    stampPad: 'px-3.5 gap-2',
    jellyPad: 'px-4 gap-2',
    charmClip:
      'polygon(14px 0%, calc(100% - 7px) 0%, 100% 7px, 100% calc(100% - 7px), calc(100% - 7px) 100%, 14px 100%, 2px calc(50% + 3px), 0% 50%, 2px calc(50% - 3px))',
    bookmarkClip:
      'polygon(0% 0%, 100% 0%, calc(100% - 10px) 50%, 100% 100%, 0% 100%)',
    starSize: 15,
    removeBtn: 'w-5 h-5 text-xs',
  },
};

const STATUS_PALETTES: Record<Exclude<OriasTagStatus, 'default'>, TagPalette> = {
  info: {
    borderBg: 'linear-gradient(135deg, #49A6F2 0%, #93D2FF 55%, #5227CC 100%)',
    fillBg: 'linear-gradient(180deg, #F5FBFF 0%, #E2F3FF 100%)',
    text: '#0A4B8F',
    plinth: 'rgba(73, 166, 242, 0.45)',
    glow: 'rgba(73, 166, 242, 0.18)',
    dot: '#2196F3',
    eyeletHoleBg: '#FFFFFF',
    eyeletRing: '#49A6F2',
    dashColor: 'rgba(73, 166, 242, 0.55)',
    isDark: false,
  },
  success: {
    borderBg: 'linear-gradient(135deg, #10B981 0%, #34D399 58%, #49A6F2 100%)',
    fillBg: 'linear-gradient(180deg, #F3FFF9 0%, #DCFCEB 100%)',
    text: '#065F46',
    plinth: 'rgba(16, 185, 129, 0.42)',
    glow: 'rgba(16, 185, 129, 0.18)',
    dot: '#10B981',
    eyeletHoleBg: '#FFFFFF',
    eyeletRing: '#10B981',
    dashColor: 'rgba(16, 185, 129, 0.52)',
    isDark: false,
  },
  warning: {
    borderBg: 'linear-gradient(135deg, #E5A800 0%, #FFD426 55%, #F59E0B 100%)',
    fillBg: 'linear-gradient(180deg, #FFFDF0 0%, #FFF3C4 100%)',
    text: '#7A4900',
    plinth: 'rgba(217, 154, 0, 0.45)',
    glow: 'rgba(255, 212, 38, 0.24)',
    dot: '#F59E0B',
    eyeletHoleBg: '#FFFFFF',
    eyeletRing: '#E5A800',
    dashColor: 'rgba(217, 154, 0, 0.55)',
    isDark: false,
  },
  danger: {
    borderBg: 'linear-gradient(135deg, #E11D48 0%, #FB7185 58%, #F43F5E 100%)',
    fillBg: 'linear-gradient(180deg, #FFF6F8 0%, #FFE4EC 100%)',
    text: '#9F1239',
    plinth: 'rgba(225, 29, 72, 0.4)',
    glow: 'rgba(244, 63, 94, 0.18)',
    dot: '#E11D48',
    eyeletHoleBg: '#FFFFFF',
    eyeletRing: '#F43F5E',
    dashColor: 'rgba(225, 29, 72, 0.5)',
    isDark: false,
  },
};

export function resolveTagPalette(
  variant: OriasTagVariant,
  status: OriasTagStatus,
  selected: boolean
): TagPalette {
  if (selected) {
    return {
      borderBg: 'linear-gradient(125deg, #3B169E 0%, #6D42EC 46%, #49A6F2 78%, #FFD426 100%)',
      fillBg: 'linear-gradient(118deg, #5227CC 0%, #5F3AE2 48%, #49A6F2 100%)',
      text: '#FFFFFF',
      plinth: 'rgba(49, 18, 138, 0.72)',
      glow: 'rgba(82, 39, 204, 0.28)',
      dot: '#FFD426',
      eyeletHoleBg: '#FFD426',
      eyeletRing: '#FFF3A8',
      dashColor: 'rgba(255, 255, 255, 0.4)',
      isDark: true,
    };
  }

  if (status !== 'default') {
    return STATUS_PALETTES[status];
  }

  if (variant === 'solid') {
    return {
      borderBg: 'linear-gradient(135deg, #3B179E 0%, #6D42EC 55%, #FFD426 100%)',
      fillBg: 'linear-gradient(135deg, #5227CC 0%, #431BA8 100%)',
      text: '#FFFFFF',
      plinth: 'rgba(38, 13, 107, 0.75)',
      glow: 'rgba(82, 39, 204, 0.26)',
      dot: '#FFD426',
      eyeletHoleBg: '#FFD426',
      eyeletRing: '#FFF2A6',
      dashColor: 'rgba(255, 255, 255, 0.36)',
      isDark: true,
    };
  }

  if (variant === 'soft') {
    return {
      borderBg: 'linear-gradient(135deg, #9C7CF8 0%, #C4B5FD 55%, #93D2FF 100%)',
      fillBg: 'linear-gradient(180deg, #F8F5FF 0%, #EDE6FE 100%)',
      text: '#4C1D95',
      plinth: 'rgba(139, 92, 246, 0.36)',
      glow: 'rgba(124, 90, 240, 0.16)',
      dot: '#6D42EC',
      eyeletHoleBg: '#FFFFFF',
      eyeletRing: '#8B5CF6',
      dashColor: 'rgba(124, 90, 240, 0.42)',
      isDark: false,
    };
  }

  if (variant === 'outline') {
    return {
      borderBg: 'linear-gradient(135deg, #C7D4EA 0%, #93D2FF 52%, #C4B5FD 100%)',
      fillBg: 'linear-gradient(180deg, #FFFFFF 0%, #F7FAFF 100%)',
      text: '#1A1429',
      plinth: 'rgba(164, 182, 214, 0.55)',
      glow: 'rgba(82, 39, 204, 0.1)',
      dot: '#49A6F2',
      eyeletHoleBg: '#F1F5FC',
      eyeletRing: '#93A6C7',
      dashColor: 'rgba(148, 163, 184, 0.52)',
      isDark: false,
    };
  }

  // 'prism' default — signature 4-color Orias crystal frame
  return {
    borderBg: 'linear-gradient(130deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%)',
    fillBg: 'linear-gradient(125deg, #FAF7FF 0%, #F0F8FF 56%, #FFFDF0 100%)',
    text: '#1A1429',
    plinth: 'rgba(125, 190, 250, 0.58)',
    glow: 'rgba(82, 39, 204, 0.16)',
    dot: '#5227CC',
    eyeletHoleBg: '#FFFFFF',
    eyeletRing: '#7C5AF0',
    dashColor: 'rgba(124, 90, 240, 0.38)',
    isDark: false,
  };
}

function PerchedStar({
  size = 13,
  animateKey,
}: {
  size?: number;
  animateKey?: number;
}) {
  return (
    <span
      key={animateKey}
      aria-hidden="true"
      className="orias-tag-star-pop pointer-events-none absolute -top-1.5 -right-1.5 z-20 inline-flex drop-shadow-[0_1.5px_2px_rgba(26,20,41,0.28)]"
    >
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
        <path
          d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="8" r="1.6" fill="#FFFFFF" />
      </svg>
    </span>
  );
}

export function TagInlineContent({
  children,
  leading,
  dot,
  iconId,
  removable,
  onRemove,
  sz,
  palette,
  testId,
}: {
  children: ReactNode;
  leading?: ReactNode;
  dot?: boolean;
  iconId?: string;
  removable?: boolean;
  onRemove?: () => void;
  sz: TagSizeSpec;
  palette: TagPalette;
  testId: string;
}) {
  return (
    <span className="relative z-10 inline-flex items-center gap-[inherit] min-w-0">
      {leading}
      {dot && !leading && (
        <span
          aria-hidden="true"
          className={`relative shrink-0 rounded-full ${sz.dot}`}
          style={{
            backgroundColor: palette.dot,
            boxShadow: `0 0 0 2px ${palette.dot}2E`,
          }}
        />
      )}
      {iconId && (
        <OriasAnimatedIcon
          iconId={iconId}
          size={sz.icon + 1}
          variant={palette.isDark ? 'citrine-accent' : 'duotone-purple'}
          compact
        />
      )}
      <span className="truncate font-display font-bold tracking-[-0.01em] leading-none">
        {children}
      </span>
      {removable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          aria-label="Hapus tag"
          data-testid={`${testId}-remove`}
          className={`ml-0.5 shrink-0 ${sz.removeBtn} rounded-full inline-flex items-center justify-center font-bold leading-none transition-all duration-200 hover:rotate-90 hover:scale-110 cursor-pointer ${
            palette.isDark
              ? 'bg-white/15 hover:bg-[#FFD426] text-white hover:text-[#1A1429]'
              : 'bg-[#1A1429]/[0.06] hover:bg-[#FFE4EC] text-[#545A6E] hover:text-[#E11D48]'
          }`}
        >
          ×
        </button>
      )}
    </span>
  );
}

export function TagInteractiveShell({
  shape,
  palette,
  sz,
  selected,
  sparkle,
  onClick,
  removable,
  className,
  testId,
  children,
}: {
  shape: OriasTagShape;
  palette: TagPalette;
  sz: TagSizeSpec;
  selected: boolean;
  sparkle: boolean;
  onClick?: () => void;
  removable: boolean;
  className: string;
  testId: string;
  children: ReactNode;
}) {
  const [popTick, setPopTick] = useState(0);
  const showPerchedStar = sparkle || selected;
  const isInteractive = Boolean(onClick);

  const handleClick = () => {
    if (!onClick) return;
    setPopTick((n) => n + 1);
    onClick();
  };

  const wrapperDropShadow: CSSProperties = {
    filter: `drop-shadow(0 3px 0 ${palette.plinth}) drop-shadow(0 6px 10px ${palette.glow})`,
  };

  const rootClasses = `orias-tag-root relative inline-flex items-center overflow-visible select-none ${
    isInteractive
      ? 'orias-tag-interactive cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC] rounded-xl'
      : ''
  } ${className}`;

  if (onClick && !removable) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={selected}
        data-testid={testId}
        data-shape={shape}
        data-selected={selected ? 'true' : 'false'}
        style={wrapperDropShadow}
        className={rootClasses}
      >
        {children}
        {showPerchedStar && <PerchedStar size={sz.starSize} animateKey={popTick} />}
      </button>
    );
  }

  return (
    <span
      data-testid={testId}
      data-shape={shape}
      data-selected={selected ? 'true' : 'false'}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={wrapperDropShadow}
      className={rootClasses}
      onClick={onClick ? handleClick : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick();
              }
            }
          : undefined
      }
    >
      {children}
      {showPerchedStar && <PerchedStar size={sz.starSize} animateKey={popTick} />}
    </span>
  );
}
