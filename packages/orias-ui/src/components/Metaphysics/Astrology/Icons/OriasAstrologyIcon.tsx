import {
  getAstrologyIconById,
  getAstrologyKineticProfile,
  ORIAS_ASTROLOGY_PLANETS,
  type OriasAstrologyIconId,
  type OriasAstrologyPlanetId,
  type OriasAstrologySignId,
} from '../../../../lib/catalogs/Metaphysics/astrology';
import type { IconKineticProfile } from '../../../../lib/tokens/Icons/kinetics';
import { OriasIconBurstStage } from '../../../Icons/UIIcons/OriasIcon';
import { renderPlanetGlyph } from './Planet';
import { renderSignGlyph } from './Tanda';

export interface OriasAstrologyIconProps {
  /** Astrology icon ID (planet/point or zodiac sign) */
  id: OriasAstrologyIconId;
  /** Icon pixel size (default 24) */
  size?: number;
  /** Stroke thickness (default 1.75) */
  strokeWidth?: number;
  /** Override stroke color (defaults to planet or zodiac element color) */
  color?: string;
  /** Fill enclosed shapes cleanly only when active (default false = pure clean linework) */
  active?: boolean;
  /** Show delicate Orias 4-point sparkle accent (default true) */
  showSpark?: boolean;
  className?: string;
  'aria-hidden'?: boolean;
}

export interface OriasAnimatedAstrologyIconProps extends OriasAstrologyIconProps {
  /** Incrementing key to replay unified Orias kinetic click-burst animation */
  burstKey?: number;
  speedMultiplier?: 1 | 2;
  profile?: IconKineticProfile;
  compact?: boolean;
}

/**
 * OriasAstrologyIcon — Pure Clean Magical-Playful Orias Line Icons for Astrology.
 * Delegates rendering across Planet & Tanda sub-tab modules.
 */
export function OriasAstrologyIcon({
  id,
  size = 24,
  strokeWidth = 1.75,
  color,
  active = false,
  showSpark = true,
  className = '',
  'aria-hidden': ariaHidden = true,
}: OriasAstrologyIconProps) {
  const meta = getAstrologyIconById(id) ?? ORIAS_ASTROLOGY_PLANETS[0];
  const stroke = color ?? meta.palette.stroke;
  const fill = meta.palette.fill;
  const spark = meta.palette.spark;

  const glyphProps = {
    stroke,
    fill,
    spark,
    strokeWidth,
    active,
    showSpark,
    activeFill: active ? fill : 'none',
    activeFillOpacity: active ? 0.42 : undefined,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      data-orias-astrology-icon={id}
      data-orias-active={active ? 'true' : 'false'}
      className={`shrink-0 ${className}`}
    >
      {meta.group === 'planet'
        ? renderPlanetGlyph(id as OriasAstrologyPlanetId, glyphProps)
        : renderSignGlyph(id as OriasAstrologySignId, glyphProps)}
    </svg>
  );
}

/**
 * OriasAnimatedAstrologyIcon — Uses the EXACT SAME Orias Kinetic Burst Engine
 * (Astral Halo Ring + 4-Starlight Orbit Burst + Kinetic Keyframe Profile) as OriasAnimatedIcon.
 */
export function OriasAnimatedAstrologyIcon({
  id,
  size = 24,
  strokeWidth = 1.75,
  color,
  active = false,
  showSpark = true,
  burstKey = 0,
  speedMultiplier = 1,
  profile,
  compact = false,
  className = '',
}: OriasAnimatedAstrologyIconProps) {
  const activeProfile = profile ?? getAstrologyKineticProfile(id);

  return (
    <OriasIconBurstStage
      size={size}
      burstKey={burstKey}
      speedMultiplier={speedMultiplier}
      profile={activeProfile}
      compact={compact}
    >
      <OriasAstrologyIcon
        id={id}
        size={size}
        strokeWidth={strokeWidth}
        color={color}
        active={active}
        showSpark={showSpark}
        className={className}
      />
    </OriasIconBurstStage>
  );
}
