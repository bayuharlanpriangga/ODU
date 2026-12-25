import type { OriasNumerologyId } from '../../../../lib/catalogs/Metaphysics/numerology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { useOptionalOriasInterpretation } from '../../../Modals/Interpretation/OriasInterpretationModal';

/**
 * Shared Orias Prism Light palette & Pythagorean Sacred Geometry helpers
 * for all playful static 3D Numerology components.
 */
export const NUMEROLOGY_CARD_SHELL = {
  rim: 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 48%, #FFD426 100%)',
  softRim: 'linear-gradient(150deg, #CBB9FA 0%, #8FD1FC 52%, #F6DC84 100%)',
  surface:
    'linear-gradient(172deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 88%, #FFFDF5 100%)',
  shadow:
    '0 6px 0 rgba(196, 184, 240, 0.72), 0 18px 34px -22px rgba(64, 34, 152, 0.28)',
  innerShadow:
    '0 4px 0 rgba(202, 190, 240, 0.68), 0 12px 24px -18px rgba(64, 34, 152, 0.2)',
  heroShadow:
    '0 5px 0 rgba(124, 90, 240, 0.48), 0 16px 30px -16px rgba(82, 39, 204, 0.32)',
} as const;

export type NumerologyPlaneKind = 'physical' | 'mental' | 'emotional' | 'intuitive';

export const NUMEROLOGY_PLANE_TONES: Record<
  NumerologyPlaneKind,
  {
    label: string;
    subtitle: string;
    bg: string;
    border: string;
    deep: string;
    chipBg: string;
    chipBorder: string;
    accent: string;
  }
> = {
  physical: {
    label: 'Physical',
    subtitle: 'Aksi nyata, tubuh & materi',
    bg: '#FFFBF2',
    border: '#F7DC94',
    deep: '#B45309',
    chipBg: '#FEF3C7',
    chipBorder: '#FCD34D',
    accent: '#D97706',
  },
  mental: {
    label: 'Mental',
    subtitle: 'Logika, struktur & analisa',
    bg: '#F3F9FF',
    border: '#B9DCFC',
    deep: '#1D4ED8',
    chipBg: '#E0F2FE',
    chipBorder: '#7DD3FC',
    accent: '#0284C7',
  },
  emotional: {
    label: 'Emotional',
    subtitle: 'Rasa, empati & ekspresi batin',
    bg: '#FFF5F8',
    border: '#F7C2D5',
    deep: '#BE123C',
    chipBg: '#FFE4EC',
    chipBorder: '#FDA4AF',
    accent: '#E11D48',
  },
  intuitive: {
    label: 'Intuitive',
    subtitle: 'Ilham, visi & ketajaman ruhani',
    bg: '#F7F4FF',
    border: '#D5C6FA',
    deep: '#5227CC',
    chipBg: '#EDE9FE',
    chipBorder: '#C4B5FD',
    accent: '#7C3AED',
  },
};

/**
 * Extracts a valid `OriasNumerologyId` (`'1'`–`'9'`, `'11'`, `'22'`, `'33'`)
 * from compound notations like `'20/2'`, `'14/5'`, `'47/11/2'`, or numeric values.
 */
export function resolveNumerologyArtworkId(
  value: string | number | undefined,
): OriasNumerologyId | null {
  if (value === undefined || value === null) return null;
  const raw = String(value).trim();
  if (!raw || raw === '0') return null;

  const valid = new Set<string>([
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '11',
    '22',
    '33',
  ]);

  if (valid.has(raw)) return raw as OriasNumerologyId;

  const parts = raw
    .split('/')
    .map((part) => part.trim())
    .filter(Boolean);

  // Prefer master number if explicitly present in reduction chain (e.g. 29/11/2 -> 11)
  for (const part of parts) {
    if (part === '11' || part === '22' || part === '33') {
      return part as OriasNumerologyId;
    }
  }

  for (let i = parts.length - 1; i >= 0; i -= 1) {
    if (valid.has(parts[i])) return parts[i] as OriasNumerologyId;
  }

  return null;
}

/** Crisp static 4-point Pythagorean starlight gem */
export function NumerologySparkle({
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
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="1.25" strokeLinejoin="round" />;
}

/** Authentic Pythagorean Tetraktys (1+2+3+4 = 10 sacred triangular dots) */
export function PythagoreanTetraktys({
  x = 0,
  y = 0,
  gap = 9,
  color = '#C7B4FA',
}: {
  x?: number;
  y?: number;
  gap?: number;
  color?: string;
}) {
  const rows = [1, 2, 3, 4];
  return (
    <g transform={`translate(${x}, ${y})`} fill={color}>
      {rows.map((count, rowIdx) =>
        Array.from({ length: count }).map((_, colIdx) => {
          const cx = (colIdx - (count - 1) / 2) * gap;
          const cy = rowIdx * (gap * 0.86);
          return <circle key={`${rowIdx}-${colIdx}`} cx={cx} cy={cy} r={2.2} />;
        }),
      )}
    </g>
  );
}

/** Helper hook wiring any Numerology card/item into Magic Inspection */
export function useNumerologyInspectProps(item?: OriasInterpretationItem) {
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
