import type { OriasBaziElement } from '../../../../lib/catalogs/Metaphysics/bazi';
import { useOptionalOriasInterpretation } from '../../../../lib/context/OriasInterpretationContext';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';

export const BAZI_CARD_SHELL = {
  rim: 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 48%, #FFD426 100%)',
  surface:
    'linear-gradient(172deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 88%, #FFFDF5 100%)',
  shadow:
    '0 6px 0 rgba(196, 184, 240, 0.72), 0 18px 34px -22px rgba(64, 34, 152, 0.28)',
  subCardShadow: '0 3.5px 0 rgba(218, 208, 246, 0.68)',
} as const;

export interface BaziElementVisual {
  id: OriasBaziElement;
  hanzi: string;
  label: string;
  stroke: string;
  deep: string;
  softBg: string;
  midTint: string;
  border: string;
  grad: string;
}

export const BAZI_WU_XING_TONES: Record<OriasBaziElement, BaziElementVisual> = {
  wood: {
    id: 'wood',
    hanzi: '木',
    label: 'Wood',
    stroke: '#059669',
    deep: '#065F46',
    softBg: '#EFFDF7',
    midTint: '#A7F3D0',
    border: '#99E6C7',
    grad: 'linear-gradient(155deg, #E8FDF4 0%, #5BE3B6 52%, #059669 100%)',
  },
  fire: {
    id: 'fire',
    hanzi: '火',
    label: 'Fire',
    stroke: '#E11D48',
    deep: '#9F1239',
    softBg: '#FFF2F6',
    midTint: '#FECDD3',
    border: '#F7BDCB',
    grad: 'linear-gradient(155deg, #FFF1F4 0%, #FB7185 52%, #E11D48 100%)',
  },
  earth: {
    id: 'earth',
    hanzi: '土',
    label: 'Earth',
    stroke: '#D97706',
    deep: '#92400E',
    softBg: '#FFFBEB',
    midTint: '#FDE68A',
    border: '#F3D27A',
    grad: 'linear-gradient(155deg, #FFFBEB 0%, #FBBF24 52%, #D97706 100%)',
  },
  metal: {
    id: 'metal',
    hanzi: '金',
    label: 'Metal',
    stroke: '#475569',
    deep: '#1E293B',
    softBg: '#F4F6FB',
    midTint: '#CBD5E1',
    border: '#CBD5E1',
    grad: 'linear-gradient(155deg, #FFFFFF 0%, #CBD5E1 52%, #64748B 100%)',
  },
  water: {
    id: 'water',
    hanzi: '水',
    label: 'Water',
    stroke: '#0284C7',
    deep: '#075985',
    softBg: '#EFF8FF',
    midTint: '#BAE6FD',
    border: '#A7D8FA',
    grad: 'linear-gradient(155deg, #EFF8FF 0%, #60B8FA 52%, #0284C7 100%)',
  },
};

export function BaziSparkle({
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
 * Playful 3D Carved Chinese Hanko Seal Stamp Badge (e.g. 偏印 · 伤官 · 天乙)
 */
export function BaziHankoSeal({
  hanzi,
  element,
  crimson = false,
  sizeClass = 'w-11 h-11 rounded-[12px] text-sm',
}: {
  hanzi: string;
  element?: OriasBaziElement;
  crimson?: boolean;
  sizeClass?: string;
}) {
  const tone = element ? BAZI_WU_XING_TONES[element] : null;
  const bg = crimson
    ? 'linear-gradient(155deg, #FFF2F5 0%, #FFE0E8 100%)'
    : tone
      ? `linear-gradient(155deg, #FFFFFF 0%, ${tone.softBg} 100%)`
      : 'linear-gradient(155deg, #FFFFFF 0%, #F4F0FF 100%)';
  const border = crimson ? '#E11D48' : tone ? tone.stroke : '#5227CC';
  const color = crimson ? '#BE123C' : tone ? tone.deep : '#4A1FD1';
  const shadow = crimson
    ? '0 3.5px 0 rgba(225, 29, 72, 0.25), inset 0 1.5px 0 rgba(255,255,255,0.92)'
    : '0 3.5px 0 rgba(196, 182, 244, 0.72), inset 0 1.5px 0 rgba(255,255,255,0.92)';

  return (
    <span
      translate="no"
      className={`notranslate relative shrink-0 inline-flex items-center justify-center border-[1.8px] font-bold tracking-tight leading-none ${sizeClass}`}
      style={{ background: bg, borderColor: border, color, boxShadow: shadow }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2.5px] rounded-[8px] border border-current opacity-20"
      />
      <span>{hanzi}</span>
    </span>
  );
}

/**
 * Miniature Glossy 3D Yin-Yang Taiji Pearl Charm
 */
export function BaziTaijiCharm({
  x = 0,
  y = 0,
  scale = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="16" cy="18" r="13" fill="#C7B6F8" opacity="0.55" />
      <circle cx="16" cy="16" r="13" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" />
      <path
        d="M 16 3 A 13 13 0 0 1 16 29 A 6.5 6.5 0 0 1 16 16 A 6.5 6.5 0 0 0 16 3 Z"
        fill="#7C5AF0"
      />
      <circle cx="16" cy="9.5" r="2.2" fill="#7C5AF0" />
      <circle cx="16" cy="22.5" r="2.2" fill="#FFFFFF" />
    </g>
  );
}

export function useBaziInspectProps(item?: OriasInterpretationItem) {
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
