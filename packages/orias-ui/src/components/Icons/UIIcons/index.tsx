import { useId, useState } from 'react';
import type { IconStyleVariant } from './OriasIcon';
import {
  ORIAS_ICON_PALETTES,
  type IconGlyphFn,
  type OriasIconAppearance,
} from './types';
import { NAVIGASI_ICONS } from './Navigasi';
import { AKSI_ICONS } from './Aksi';
import { MAGIS_ICONS } from './Magis';
import { SOSIAL_ICONS } from './Sosial';
import { KEUANGAN_ICONS } from './Keuangan';
import { PRODUKTIVITAS_ICONS } from './Produktivitas';
import { MEDIA_ICONS } from './Media';
import { SISTEM_ICONS } from './Sistem';
import { KEAMANAN_ICONS } from './Keamanan';

export { type OriasIconAppearance } from './types';

/** Unified registry of all Orias 2.0 UI icons organized 1:1 with the 9 UI subtab categories */
export const ORIAS_ICON_V2_MAP: Record<string, IconGlyphFn> = {
  ...NAVIGASI_ICONS,
  ...AKSI_ICONS,
  ...MAGIS_ICONS,
  ...SOSIAL_ICONS,
  ...KEUANGAN_ICONS,
  ...PRODUKTIVITAS_ICONS,
  ...MEDIA_ICONS,
  ...SISTEM_ICONS,
  ...KEAMANAN_ICONS,
  // Convenient shorthand aliases
  plus: AKSI_ICONS['plus-chamfer'],
  'spark-magic': MAGIS_ICONS['spark-prism'],
  'palette-prism': MEDIA_ICONS['palette'],
  reset: AKSI_ICONS['refresh'],
  'arrow-up-right': NAVIGASI_ICONS['arrow-chamfer'],
  humandesign: MAGIS_ICONS['human-design'],
  ziweidoushu: MAGIS_ICONS['zi-wei-dou-shu'],
  ziwei: MAGIS_ICONS['zi-wei-dou-shu'],
};

export function hasOriasV2Icon(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(ORIAS_ICON_V2_MAP, id);
}

export interface OriasIconV2SvgProps {
  id: string;
  size: number;
  strokeWidth: number;
  variant: IconStyleVariant;
  appearance: OriasIconAppearance;
  active: boolean;
  playKey?: number;
  className?: string;
}

/**
 * Unified Orias 2.0 SVG Icon Renderer with Bidirectional Choreography:
 * - Idle -> Active: Broken-Line morphs into Solid Cutout with bespoke physical animation
 * - Active -> Idle: Solid Cutout unwinds & redraws smoothly back into Broken-Line (zero mount jitter)
 */
export function OriasIconV2Svg({
  id,
  size,
  strokeWidth,
  variant,
  appearance,
  active,
  playKey = 0,
  className = '',
}: OriasIconV2SvgProps) {
  const uid = useId().replace(/:/g, '');
  const glyphFn = ORIAS_ICON_V2_MAP[id];

  const showSolid =
    appearance === 'solid-cutout' || (appearance === 'morph' && active);

  // Track bidirectional transitions cleanly (without animating on initial idle mount)
  const [motionState, setMotionState] = useState<{
    prevSolid: boolean;
    releasing: boolean;
    seq: number;
  }>({
    prevSolid: showSolid,
    releasing: false,
    seq: 0,
  });

  if (motionState.prevSolid !== showSolid) {
    setMotionState({
      prevSolid: showSolid,
      releasing: !showSolid,
      seq: motionState.seq + 1,
    });
  }

  if (!glyphFn) return null;

  const p = ORIAS_ICON_PALETTES[variant] ?? ORIAS_ICON_PALETTES['duotone-purple'];
  const sw = Math.max(1.75, strokeWidth + 0.1);
  const gradSolidId = `orias-sg-${uid}`;
  const maskId = `orias-mk-${uid}`;

  const animKey = `${showSolid ? 'solid' : 'line'}-${motionState.seq}-${playKey}`;

  const { maskCutouts, content } = glyphFn({
    p,
    sw,
    gradSolidId,
    maskId,
    showSolid,
    animKey,
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
      data-orias-icon={id}
      data-orias-appearance={showSolid ? 'solid-cutout' : 'broken-line'}
      data-orias-active={active ? 'true' : 'false'}
      data-orias-releasing={motionState.releasing ? 'true' : 'false'}
    >
      <defs>
        <linearGradient id={gradSolidId} x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.solidStart} />
          <stop offset="100%" stopColor={p.solidEnd} />
        </linearGradient>
        {maskCutouts && <mask id={maskId}>{maskCutouts}</mask>}
      </defs>
      {motionState.releasing ? (
        <g key={`release-${motionState.seq}`} className="orias-ico-release-unwind">
          {content}
        </g>
      ) : (
        content
      )}
    </svg>
  );
}
