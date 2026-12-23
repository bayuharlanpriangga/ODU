import type { ReactNode } from 'react';
import { useOptionalOriasInterpretation } from '../../../../lib/context/OriasInterpretationContext';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';

export const HD_CARD_SHELL = {
  rim: 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 48%, #FFD426 100%)',
  surface:
    'linear-gradient(172deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 88%, #FFFDF5 100%)',
  shadow:
    '0 6px 0 rgba(196, 184, 240, 0.72), 0 18px 34px -22px rgba(64, 34, 152, 0.28)',
  subCardShadow: '0 3.5px 0 rgba(218, 208, 246, 0.68)',
  medallionBg: 'linear-gradient(155deg, #FFFFFF 0%, #F2ECFF 100%)',
  medallionBorder: '#CFC0F8',
  medallionShadow:
    '0 4px 0 rgba(196, 182, 244, 0.75), inset 0 2px 0 rgba(255,255,255,0.96)',
  dualStripe:
    'repeating-linear-gradient(135deg, #E11D48 0px, #E11D48 6px, #5227CC 6px, #5227CC 12px)',
  designFill: 'linear-gradient(90deg, #F43F5E 0%, #E11D48 100%)',
  personalityFill: 'linear-gradient(90deg, #7C5AF0 0%, #5227CC 100%)',
} as const;

export type OriasHumanDesignStream = 'design' | 'personality' | 'both';

export type OriasHumanDesignCenterShape =
  | 'head'
  | 'ajna'
  | 'throat'
  | 'g'
  | 'ego'
  | 'sacral'
  | 'spleen'
  | 'solar'
  | 'root';

export function HdSparkle({
  cx = 8,
  cy = 8,
  r = 5.5,
  fill = '#FFD426',
  stroke = '#D99B00',
}: {
  cx?: number;
  cy?: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const k = r * 0.34;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + k * 0.6} ${cy - k * 0.6} ${cx + r} ${cy}`,
    `Q ${cx + k * 0.6} ${cy + k * 0.6} ${cx} ${cy + r}`,
    `Q ${cx - k * 0.6} ${cy + k * 0.6} ${cx - r} ${cy}`,
    `Q ${cx - k * 0.6} ${cy - k * 0.6} ${cx} ${cy - r} Z`,
  ].join(' ');
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth="0.85"
      strokeLinejoin="round"
    />
  );
}

/**
 * Playful Miniature 3D Geometric Center Badge (Triangle / Diamond / Square)
 * Reflects the authentic geometry of the 9 Human Design Energy Centers.
 */
export function HdCenterShapeGlyph({
  center,
  size = 18,
  defined = true,
}: {
  center: string;
  size?: number;
  defined?: boolean;
}) {
  const key = center.toLowerCase();
  const fill = defined ? '#F3EEFF' : '#FFFFFF';
  const stroke = defined ? '#5227CC' : '#94A3B8';

  if (key.includes('head') || key.includes('crown')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 4 L21 19.5 H3 Z" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('ajna')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 5.5 H21 L12 20 Z" fill="#DDF9EE" stroke="#059669" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('g-center') || key.includes('identity') || key === 'g') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3 L21 12 L12 21 L3 12 Z" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('heart') || key.includes('ego') || key.includes('will')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 5 L20.5 19 H3.5 Z" fill="#FFE4EC" stroke="#E11D48" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('spleen')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 4.5 L20 12 L5 19.5 Z" fill="#F3EEFF" stroke="#6D3AE6" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('solar') || key.includes('plexus') || key.includes('emotion')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19 4.5 L4 12 L19 19.5 Z" fill="#E6F4FF" stroke="#2563EB" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes('sacral')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" fill="#FFE4EC" stroke="#E11D48" strokeWidth="1.9" />
      </svg>
    );
  }
  if (key.includes('throat')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" fill="#E8F5FF" stroke="#0284C7" strokeWidth="1.9" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" fill={fill} stroke={stroke} strokeWidth="1.9" />
    </svg>
  );
}

export function HdClayMedallion({
  sizeClass = 'w-10 h-10 rounded-[14px]',
  children,
}: {
  sizeClass?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`relative shrink-0 inline-flex items-center justify-center border-[1.75px] ${sizeClass}`}
      style={{
        background: HD_CARD_SHELL.medallionBg,
        borderColor: HD_CARD_SHELL.medallionBorder,
        boxShadow: HD_CARD_SHELL.medallionShadow,
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-2 h-1.5 w-3.5 rounded-full bg-white/90"
      />
      {children}
    </span>
  );
}

export function useHdInspectProps(item?: OriasInterpretationItem) {
  const ctx = useOptionalOriasInterpretation();
  if (!ctx || !item) {
    return {
      inspecting: false,
      props: {} as Record<string, unknown>,
    };
  }
  return {
    inspecting: ctx.inspecting,
    props: ctx.getTargetProps(item),
  };
}
