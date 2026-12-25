import type { OriasZiWeiSiHuaId } from '../../../../lib/catalogs/Metaphysics/ziWei';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { useOptionalOriasInterpretation } from '../../../Modals/Interpretation/OriasInterpretationModal';

/**
 * Shared Orias Prism Light tokens & Imperial Purple Star Observatory helpers
 * for all playful static 3D Zi Wei Dou Shu components.
 */
export const ZIWEI_CARD_SHELL = {
  rim: 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 48%, #FFD426 100%)',
  softRim: 'linear-gradient(150deg, #CBB9FA 0%, #8FD1FC 52%, #F6DC84 100%)',
  triadRim: 'linear-gradient(145deg, #9B7FF6 0%, #60B8FA 55%, #F6DC84 100%)',
  surface:
    'linear-gradient(172deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 88%, #FFFDF5 100%)',
  shadow:
    '0 6px 0 rgba(196, 184, 240, 0.72), 0 18px 34px -22px rgba(64, 34, 152, 0.28)',
  innerShadow:
    '0 4px 0 rgba(202, 190, 240, 0.68), 0 12px 24px -18px rgba(64, 34, 152, 0.2)',
  heroShadow:
    '0 5px 0 rgba(124, 90, 240, 0.48), 0 16px 30px -16px rgba(82, 39, 204, 0.34)',
} as const;

export const ZIWEI_SI_HUA_TONES: Record<
  OriasZiWeiSiHuaId,
  { label: string; hanzi: string; color: string; bg: string; border: string }
> = {
  'hua-lu': {
    label: 'Hua Lu',
    hanzi: '化禄',
    color: '#047857',
    bg: '#ECFDF5',
    border: '#A7E8D0',
  },
  'hua-quan': {
    label: 'Hua Quan',
    hanzi: '化权',
    color: '#B45309',
    bg: '#FFFBEB',
    border: '#F6DC84',
  },
  'hua-ke': {
    label: 'Hua Ke',
    hanzi: '化科',
    color: '#1D4ED8',
    bg: '#EFF6FF',
    border: '#B6DEFC',
  },
  'hua-ji': {
    label: 'Hua Ji',
    hanzi: '化忌',
    color: '#BE123C',
    bg: '#FFF1F5',
    border: '#FDA4AF',
  },
};

export function resolveSiHuaTone(nameOrId: string) {
  const key = nameOrId.trim().toLowerCase().replace(/\s+/g, '-');
  if (key === 'hua-lu' || key === 'hualu' || key === '化禄') return ZIWEI_SI_HUA_TONES['hua-lu'];
  if (key === 'hua-quan' || key === 'huaquan' || key === '化权') return ZIWEI_SI_HUA_TONES['hua-quan'];
  if (key === 'hua-ke' || key === 'huake' || key === '化科') return ZIWEI_SI_HUA_TONES['hua-ke'];
  return ZIWEI_SI_HUA_TONES['hua-ji'];
}

/** Static 4-point Imperial Starlight Gem */
export function ZiWeiSparkle({
  cx,
  cy,
  r = 5.5,
  fill = '#FFD426',
  stroke = '#B45309',
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const k = r * 0.28;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + k * 0.5} ${cy - k * 0.5} ${cx + r} ${cy}`,
    `Q ${cx + k * 0.5} ${cy + k * 0.5} ${cx} ${cy + r}`,
    `Q ${cx - k * 0.5} ${cy + k * 0.5} ${cx - r} ${cy}`,
    `Q ${cx - k * 0.5} ${cy - k * 0.5} ${cx} ${cy - r} Z`,
  ].join(' ');
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />;
}

/** Helper hook wiring any Zi Wei card/palace into Magic Inspection */
export function useZiWeiInspectProps(item?: OriasInterpretationItem) {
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
