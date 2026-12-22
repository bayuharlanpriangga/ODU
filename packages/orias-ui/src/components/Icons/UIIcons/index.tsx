import { useId, useState } from 'react';
import type { IconStyleVariant } from './OriasIcon';
import type { OriasIconAppearance } from './types';
import { ClayActiveAura, ClayDefs, ClayShadow, ClaySpark, type ClayIconFn } from './clayShared';
import { NAVIGATION_CLAY_ICONS } from './Navigation';
import { ACTION_CLAY_ICONS } from './Action';
import { MAGIC_CLAY_ICONS } from './Magic';
import { SOCIAL_CLAY_ICONS } from './Social';
import { FINANCE_CLAY_ICONS } from './Finance';
import { PRODUCTIVITY_CLAY_ICONS } from './Productivity';
import { MEDIA_CLAY_ICONS } from './Media';
import { SYSTEM_CLAY_ICONS } from './System';
import { SECURITY_CLAY_ICONS } from './Security';

export { type OriasIconAppearance } from './types';

/**
 * Unified Orias 3.5 Tactile Clay + Frosted Glass 3D Icon Registry (all 166 UI icons + aliases).
 * Mirrored 1:1 with the 9 English UI icon domain modules:
 * Navigation, Action, Magic, Social, Finance, Productivity, Media, System, Security.
 */
export const ORIAS_CLAY_ICON_MAP: Record<string, ClayIconFn> = {
  ...NAVIGATION_CLAY_ICONS,
  ...ACTION_CLAY_ICONS,
  ...MAGIC_CLAY_ICONS,
  ...SOCIAL_CLAY_ICONS,
  ...FINANCE_CLAY_ICONS,
  ...PRODUCTIVITY_CLAY_ICONS,
  ...MEDIA_CLAY_ICONS,
  ...SYSTEM_CLAY_ICONS,
  ...SECURITY_CLAY_ICONS,
  // Shorthand & legacy compatibility aliases
  'arrow-up-right': NAVIGATION_CLAY_ICONS['arrow-chamfer'],
  plus: ACTION_CLAY_ICONS['plus-chamfer'],
  reset: ACTION_CLAY_ICONS['refresh'],
  'close-x': ACTION_CLAY_ICONS['close'],
  'spark-magic': MAGIC_CLAY_ICONS['spark-prism'],
  'palette-prism': MEDIA_CLAY_ICONS['palette'],
  spinner: SYSTEM_CLAY_ICONS['loader'],
  humandesign: MAGIC_CLAY_ICONS['human-design'],
  ziweidoushu: MAGIC_CLAY_ICONS['zi-wei-dou-shu'],
  ziwei: MAGIC_CLAY_ICONS['zi-wei-dou-shu'],
};

/** Backwards-compatible alias for ORIAS_CLAY_ICON_MAP */
export const ORIAS_ICON_V2_MAP = ORIAS_CLAY_ICON_MAP;

export function hasOriasClayIcon(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(ORIAS_CLAY_ICON_MAP, id);
}

export function hasOriasV2Icon(id: string): boolean {
  return hasOriasClayIcon(id);
}

const FALLBACK_CLAY_ICON: ClayIconFn = ({ uid, active, animKey }) => (
  <g>
    <ClayActiveAura uid={uid} active={active} />
    <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />
    <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
      <rect x="10" y="12.5" width="44" height="44" rx="14" fill={`url(#${uid}-amethyst-base)`} />
      <rect x="10" y="9.8" width="44" height="44" rx="14" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <ClaySpark uid={uid} cx={32} cy={31.8} r={9.2} />
    </g>
  </g>
);

export interface OriasIconV2SvgProps {
  id: string;
  size: number;
  strokeWidth?: number;
  variant: IconStyleVariant;
  appearance?: OriasIconAppearance;
  active: boolean;
  playKey?: number;
  className?: string;
}

/**
 * Unified Orias Tactile Clay 3D SVG Renderer (64x64):
 * - Idle (`active={false}`): Orias Amethyst Purple clay + idle-only hover-bloom storytelling.
 * - Active (`active={true}`): Luminous Glacial Ice + Gold bloom; hover locks off so bloomed
 *   micro-elements smoothly converge back into the focused active icon.
 */
export function OriasIconV2Svg({
  id,
  size,
  variant,
  active,
  playKey = 0,
  className = '',
}: OriasIconV2SvgProps) {
  const uid = useId().replace(/:/g, '');
  const clayFn = ORIAS_CLAY_ICON_MAP[id] ?? FALLBACK_CLAY_ICON;

  const [motionState, setMotionState] = useState<{
    prevActive: boolean;
    seq: number;
  }>({
    prevActive: active,
    seq: 0,
  });

  if (motionState.prevActive !== active) {
    setMotionState({
      prevActive: active,
      seq: motionState.seq + 1,
    });
  }

  const clayUid = `oc-${uid}`;
  const animKey = `clay-${active ? 'on' : 'idle'}-${motionState.seq}-${playKey}`;
  const isBurstOnly = !active && playKey > 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`orias-clay-svg inline-block shrink-0 select-none overflow-visible ${className}`}
      style={
        variant === 'inverse'
          ? { filter: 'drop-shadow(0 1.5px 3px rgba(18, 9, 46, 0.36))' }
          : undefined
      }
      aria-hidden="true"
      data-orias-icon={id}
      data-orias-appearance="tactile-clay"
      data-orias-active={active ? 'true' : 'false'}
    >
      <ClayDefs uid={clayUid} variant={variant} active={active} />
      {isBurstOnly ? (
        <g key={`burst-${playKey}`} className="orias-clay-pop">
          {clayFn({
            uid: clayUid,
            active: false,
            variant,
            animKey: `idle-${id}`,
          })}
        </g>
      ) : (
        clayFn({
          uid: clayUid,
          active,
          variant,
          animKey,
        })
      )}
    </svg>
  );
}
