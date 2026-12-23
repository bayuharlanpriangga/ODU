import { useOptionalOriasInterpretation } from '../../../../lib/context/OriasInterpretationContext';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';

export const TZOLKIN_CARD_SHELL = {
  rim: 'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 48%, #FFD426 100%)',
  surface:
    'linear-gradient(172deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 88%, #FFFDF5 100%)',
  shadow:
    '0 6px 0 rgba(196, 184, 240, 0.72), 0 18px 34px -22px rgba(64, 34, 152, 0.28)',
  subCardShadow: '0 3.5px 0 rgba(218, 208, 246, 0.68)',
} as const;

export const TZOLKIN_TONE_NAMES: Record<number, string> = {
  1: 'Magnetic',
  2: 'Lunar',
  3: 'Electric',
  4: 'Self-Existing',
  5: 'Overtone',
  6: 'Rhythmic',
  7: 'Resonant',
  8: 'Galactic',
  9: 'Solar',
  10: 'Planetary',
  11: 'Spectral',
  12: 'Crystal',
  13: 'Cosmic',
};

export function TzolkinSparkle({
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
 * Authentic Tactile 3D Mayan Dot-and-Bar Numeral Glyph for Galactic Tones 1–13
 * Each dot = 1, each horizontal bar = 5.
 */
export function MayanToneGlyph({
  tone,
  size = 'md',
  inverted = false,
}: {
  tone: number;
  size?: 'sm' | 'md';
  inverted?: boolean;
}) {
  const clamped = Math.max(1, Math.min(13, Math.round(tone)));
  const bars = Math.floor(clamped / 5);
  const dots = clamped % 5;
  const color = inverted ? '#FFFFFF' : '#5227CC';
  const dotSize = size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2';
  const barSize = size === 'sm' ? 'h-1.5 w-6' : 'h-2 w-8';

  return (
    <span
      aria-hidden="true"
      className="inline-flex flex-col items-center justify-center gap-1"
    >
      {dots > 0 && (
        <span className="inline-flex items-center gap-1">
          {Array.from({ length: dots }, (_, i) => (
            <span
              key={i}
              className={`${dotSize} rounded-full`}
              style={{ backgroundColor: color }}
            />
          ))}
        </span>
      )}
      {bars > 0 &&
        Array.from({ length: bars }, (_, i) => (
          <span
            key={i}
            className={`${barSize} rounded-full`}
            style={{ backgroundColor: color }}
          />
        ))}
    </span>
  );
}

export function useTzolkinInspectProps(item?: OriasInterpretationItem) {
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
