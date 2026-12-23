import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { type OriasGlobalSize } from '../../../lib/context/OriasProvider';

export type OriasBadgeShape =
  | 'cloud'
  | 'sprout'
  | 'shield'
  | 'bolt'
  | 'crown'
  | 'seal'
  | 'radar';

export type OriasBadgeTone =
  | 'prism'
  | 'amethyst'
  | 'ice'
  | 'citrine'
  | 'emerald'
  | 'rose'
  | 'glass';

export type OriasBadgeSize = 'sm' | 'md' | 'lg';

export interface OriasBadgeBaseProps {
  /** Semantic / visual color tone (default `'prism'`; use `'glass'` on dark surfaces) */
  tone?: OriasBadgeTone;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Animated live sonar indicator dot (great for `'Sinkron Live'`, `'Online'`) */
  live?: boolean;
  /** Decorative twinkling Citrine 4-point star */
  sparkle?: boolean;
  /** Optional leading OriasAnimatedIcon ID */
  iconId?: string;
  children: ReactNode;
  className?: string;
  testId?: string;
}

export interface OriasBadgeProps extends OriasBadgeBaseProps {
  /** Sculpted enchanted badge silhouette (default `'cloud'`) */
  shape?: OriasBadgeShape;
}

export interface OriasCounterBadgeProps {
  /** Numeric notification / item count (hidden when <= 0 unless `showZero` or `dot`) */
  count?: number;
  /** Cap display at `max+` (default 99 -> `'99+'`) */
  max?: number;
  /** Render a compact glowing dot instead of a number */
  dot?: boolean;
  /** Mini badge silhouette (default `'cloud'`) */
  shape?: 'cloud' | 'star' | 'seal';
  /** Counter color tone (default `'rose'`) */
  tone?: 'rose' | 'amethyst' | 'citrine' | 'emerald' | 'ice';
  /** Animate sonar pulse ring on the counter (default false) */
  pulse?: boolean;
  showZero?: boolean;
  /** Target element (icon, button, avatar) that the counter attaches to */
  children: ReactNode;
  className?: string;
  testId?: string;
}

export interface BadgeToneSpec {
  bg: string;
  topBg: string;
  midBg: string;
  plinth: string;
  border: string;
  text: string;
  dot: string;
  accent: string;
  energy: string;
  energyAlt: string;
  dropShadow: string;
  backdrop?: boolean;
}

export const BADGE_TONE_SPEC: Record<OriasBadgeTone, BadgeToneSpec> = {
  prism: {
    bg: '#EBE2FF',
    topBg: '#FFFFFF',
    midBg: '#F6F1FF',
    plinth: '#6D42E0',
    border: '#7C52E8',
    text: '#38158F',
    dot: '#5227CC',
    accent: '#C4B5FD',
    energy: '#8B5CF6',
    energyAlt: '#49A6F2',
    dropShadow: 'drop-shadow(0 6px 12px rgba(82, 39, 204, 0.28))',
  },
  amethyst: {
    bg: '#E4D8FE',
    topBg: '#FDFCFF',
    midBg: '#F3EBFF',
    plinth: '#5B34C7',
    border: '#7B54EB',
    text: '#3E167E',
    dot: '#6D4AFF',
    accent: '#DDD6FE',
    energy: '#8B5CF6',
    energyAlt: '#C084FC',
    dropShadow: 'drop-shadow(0 6px 12px rgba(109, 74, 255, 0.28))',
  },
  ice: {
    bg: '#D4EEFF',
    topBg: '#FFFFFF',
    midBg: '#ECF7FF',
    plinth: '#1D74C4',
    border: '#349AEF',
    text: '#084685',
    dot: '#1D8FE8',
    accent: '#BAE6FD',
    energy: '#2594E8',
    energyAlt: '#7DD3FC',
    dropShadow: 'drop-shadow(0 6px 12px rgba(37, 148, 232, 0.28))',
  },
  citrine: {
    bg: '#FFEBA1',
    topBg: '#FFFEF2',
    midBg: '#FFF7D1',
    plinth: '#C48A06',
    border: '#D99E08',
    text: '#684400',
    dot: '#D99B00',
    accent: '#FFE57A',
    energy: '#F59E0B',
    energyAlt: '#FFD426',
    dropShadow: 'drop-shadow(0 6px 12px rgba(217, 158, 8, 0.3))',
  },
  emerald: {
    bg: '#CCF7E4',
    topBg: '#FFFFFF',
    midBg: '#E9FDF4',
    plinth: '#08875B',
    border: '#19B57D',
    text: '#054E3A',
    dot: '#0EA56E',
    accent: '#A7F3D0',
    energy: '#10B981',
    energyAlt: '#6EE7B7',
    dropShadow: 'drop-shadow(0 6px 12px rgba(16, 185, 129, 0.28))',
  },
  rose: {
    bg: '#FFD4E1',
    topBg: '#FFF9FB',
    midBg: '#FFEAF0',
    plinth: '#C81E49',
    border: '#E9456E',
    text: '#880E31',
    dot: '#E11D48',
    accent: '#FECDD3',
    energy: '#F43F5E',
    energyAlt: '#FDA4AF',
    dropShadow: 'drop-shadow(0 6px 12px rgba(225, 29, 72, 0.3))',
  },
  glass: {
    bg: 'rgba(34, 22, 82, 0.88)',
    topBg: 'rgba(84, 58, 168, 0.94)',
    midBg: 'rgba(48, 32, 108, 0.9)',
    plinth: '#120A2E',
    border: 'rgba(186, 230, 253, 0.65)',
    text: '#F5F7FF',
    dot: '#7DD3FC',
    accent: '#E0F2FE',
    energy: '#7DD3FC',
    energyAlt: '#C4B5FD',
    dropShadow: 'drop-shadow(0 7px 14px rgba(10, 6, 30, 0.52))',
    backdrop: true,
  },
};

export interface BadgeSizeSpec {
  text: string;
  icon: number;
  defaultW: number;
  defaultH: number;
  cloudBox: string;
  sproutBox: string;
  crownBox: string;
  sealBox: string;
  boltBox: string;
  shieldBox: string;
  radarBox: string;
}

export const BADGE_SIZE_SPEC: Record<OriasBadgeSize, BadgeSizeSpec> = {
  sm: {
    text: 'text-[10.5px]',
    icon: 11,
    defaultW: 112,
    defaultH: 36,
    cloudBox: 'min-h-[32px] px-[17px] pt-[10px] pb-[6px]',
    sproutBox: 'min-h-[34px] pl-[22px] pr-[24px] py-[7px]',
    crownBox: 'min-h-[36px] px-[18px] pt-[13px] pb-[6px]',
    sealBox: 'min-h-[36px] px-[18px] py-[8px]',
    boltBox: 'min-h-[32px] pl-[22px] pr-[24px] py-[6px]',
    shieldBox: 'min-h-[36px] px-[18px] pt-[8px] pb-[12px]',
    radarBox: 'min-h-[32px] px-[24px] py-[6px]',
  },
  md: {
    text: 'text-[11.5px]',
    icon: 12,
    defaultW: 132,
    defaultH: 42,
    cloudBox: 'min-h-[38px] px-[20px] pt-[12px] pb-[7px]',
    sproutBox: 'min-h-[40px] pl-[26px] pr-[28px] py-[9px]',
    crownBox: 'min-h-[42px] px-[22px] pt-[15px] pb-[7px]',
    sealBox: 'min-h-[42px] px-[22px] py-[9px]',
    boltBox: 'min-h-[36px] pl-[26px] pr-[28px] py-[7px]',
    shieldBox: 'min-h-[42px] px-[22px] pt-[9px] pb-[14px]',
    radarBox: 'min-h-[36px] px-[28px] py-[7px]',
  },
  lg: {
    text: 'text-xs',
    icon: 14,
    defaultW: 156,
    defaultH: 48,
    cloudBox: 'min-h-[44px] px-[24px] pt-[14px] pb-[8px]',
    sproutBox: 'min-h-[46px] pl-[30px] pr-[34px] py-[10px]',
    crownBox: 'min-h-[48px] px-[26px] pt-[17px] pb-[8px]',
    sealBox: 'min-h-[48px] px-[26px] py-[10px]',
    boltBox: 'min-h-[42px] pl-[30px] pr-[34px] py-[8px]',
    shieldBox: 'min-h-[48px] px-[26px] pt-[10px] pb-[16px]',
    radarBox: 'min-h-[42px] px-[34px] py-[8px]',
  },
};

export function useBadgeMeasure(defaultW: number, defaultH: number) {
  const hostRef = useRef<HTMLSpanElement | null>(null);
  const [dims, setDims] = useState<{ w: number; h: number }>({
    w: defaultW,
    h: defaultH,
  });

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const measure = () => {
      const nextW = Math.round(el.offsetWidth);
      const nextH = Math.round(el.offsetHeight);
      if (nextW > 0 && nextH > 0) {
        setDims((prev) =>
          prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH },
        );
      }
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [defaultW, defaultH]);

  return { hostRef, dims };
}

export function BadgeInnerContent({
  tone,
  size,
  live,
  sparkle,
  iconId,
  children,
}: {
  tone: OriasBadgeTone;
  size: OriasBadgeSize;
  live: boolean;
  sparkle: boolean;
  iconId?: string;
  children: ReactNode;
}) {
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];

  return (
    <span className="relative z-10 inline-flex items-center gap-1.5 leading-none whitespace-nowrap">
      {live && (
        <span className="relative inline-flex w-2 h-2 shrink-0" aria-hidden="true">
          <span
            className="orias-badge-sonar absolute inset-0 rounded-full opacity-75"
            style={{ backgroundColor: t.dot }}
          />
          <span
            className="relative inline-flex w-2 h-2 rounded-full"
            style={{ backgroundColor: t.dot }}
          />
        </span>
      )}

      {iconId && (
        <OriasAnimatedIcon
          iconId={iconId}
          size={s.icon}
          variant={
            tone === 'glass'
              ? 'inverse'
              : tone === 'citrine'
                ? 'citrine-accent'
                : tone === 'ice'
                  ? 'duotone-ice'
                  : 'duotone-purple'
          }
          compact
        />
      )}

      <span>{children}</span>

      {sparkle && (
        <svg
          width="10"
          height="10"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="orias-bc-twinkle shrink-0"
        >
          <path
            d="M8 0.6L9.9 6.1L15.4 8L9.9 9.9L8 15.4L6.1 9.9L0.6 8L6.1 6.1L8 0.6Z"
            fill="#FFD426"
            stroke="#5227CC"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}
