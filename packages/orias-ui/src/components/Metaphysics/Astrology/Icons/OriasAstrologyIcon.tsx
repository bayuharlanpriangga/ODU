import { useId } from 'react';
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
import { EnamelDefs, resolveEnamelTheme } from './shared';
import { renderPlanetGlyph } from './Planet';
import { renderSignGlyph } from './Signs';

export interface OriasAstrologyIconProps {
  /** Astrology icon ID (planet/point or zodiac sign) */
  id: OriasAstrologyIconId;
  /** Icon pixel size (default 24) */
  size?: number;
  /** Legacy stroke prop retained for API compatibility */
  strokeWidth?: number;
  /** Optional rim accent tint override */
  color?: string;
  /** Active glow & amplified starlight accent */
  active?: boolean;
  /** Show delicate Orias 4-point starlight accent (default true) */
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
 * OriasAstrologyIcon — HD 64×64 Plump Glossy Enamel 3D Astrology Icon System.
 * Delegates rendering across Planet (15) & Signs (12) modules with crisp 3D extrude lips,
 * luminous multi-stop enamel gradients, and specular jelly highlights.
 */
export function OriasAstrologyIcon({
  id,
  size = 24,
  color,
  active = false,
  showSpark = true,
  className = '',
  'aria-hidden': ariaHidden = true,
}: OriasAstrologyIconProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const meta = getAstrologyIconById(id) ?? ORIAS_ASTROLOGY_PLANETS[0];
  const baseTheme = resolveEnamelTheme(meta.id, meta.element);
  const theme = color
    ? { ...baseTheme, rimTop: color, rimBot: color, shadow: color }
    : baseTheme;

  const glyphProps = {
    uid,
    theme,
    active,
    showSpark,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden={ariaHidden}
      data-orias-astrology-icon={id}
      data-orias-active={active ? 'true' : 'false'}
      className={`shrink-0 ${className}`}
    >
      <EnamelDefs uid={uid} theme={theme} />
      {active && <circle cx="32" cy="32" r="29" fill={`url(#eg-${uid})`} stroke="none" />}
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
