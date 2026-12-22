import { useState, type ReactNode } from 'react';
import type { IconKineticProfile } from '../../../lib/tokens/Icons/kinetics';
import { OriasIconV2Svg, type OriasIconAppearance } from './index';

export { type OriasIconAppearance } from './index';

export type IconStyleVariant =
  | 'mono'
  | 'duotone-ice'
  | 'duotone-purple'
  | 'citrine-accent'
  | 'inverse';

export interface IconVariantColors {
  stroke: string;
  fill: string;
  fillOpacity: number;
  accent: string;
  spark: string;
}

const ICON_COLORS: Record<IconStyleVariant, IconVariantColors> = {
  'duotone-ice': {
    stroke: '#1A1429',
    fill: '#93D2FF',
    fillOpacity: 0.36,
    accent: '#0A549E',
    spark: '#FFD426',
  },
  'duotone-purple': {
    stroke: '#1A1429',
    fill: '#C7B4FA',
    fillOpacity: 0.42,
    accent: '#5227CC',
    spark: '#FFD426',
  },
  'citrine-accent': {
    stroke: '#1A1429',
    fill: '#FFE066',
    fillOpacity: 0.46,
    accent: '#5227CC',
    spark: '#49A6F2',
  },
  inverse: {
    stroke: '#FFFFFF',
    fill: '#93D2FF',
    fillOpacity: 0.28,
    accent: '#FFD426',
    spark: '#FFD426',
  },
  mono: {
    stroke: '#1A1429',
    fill: '#D4DBE6',
    fillOpacity: 0.45,
    accent: '#1A1429',
    spark: '#5227CC',
  },
};

export function getIconVariantColors(variant: IconStyleVariant): IconVariantColors {
  return ICON_COLORS[variant] ?? ICON_COLORS['duotone-purple'];
}

export interface OriasSvgIconProps {
  id: string;
  size?: number;
  strokeWidth?: number;
  variant?: IconStyleVariant;
  /** Icon visual appearance (defaults to `'tactile-clay'` volumetric 3D clay) */
  appearance?: OriasIconAppearance;
  /** Active state: morphs Orias Amethyst Purple -> Luminous Glacial Ice & locks hover */
  active?: boolean;
  /** Optional counter to replay the icon's bespoke physical micro-animation */
  playKey?: number;
  className?: string;
}

/**
 * OriasSvgIcon — Official Orias Tactile Clay + Frosted Glass 3D Icon System (166 UI Icons).
 * - Idle: Sculpted 64x64 Orias Amethyst Purple clay with idle-only hover-bloom micro-storytelling.
 * - Active: Morphs cleanly to Luminous Glacial Ice + Gold aura and locks hover for crisp focus.
 */
export function OriasSvgIcon({
  id,
  size = 18,
  strokeWidth = 1.75,
  variant = 'duotone-purple',
  appearance = 'tactile-clay',
  active = false,
  playKey = 0,
  className = '',
}: OriasSvgIconProps) {
  return (
    <OriasIconV2Svg
      id={id}
      size={size}
      strokeWidth={strokeWidth}
      variant={variant}
      appearance={appearance}
      active={active}
      playKey={playKey}
      className={className}
    />
  );
}

/* ============================================================================
   SHARED KINETIC ICON STAGE & ANIMATED ICON WRAPPER
   ============================================================================ */

export interface OriasIconBurstStageProps {
  size?: number;
  burstKey?: number;
  speedMultiplier?: 1 | 2;
  profile: IconKineticProfile;
  compact?: boolean;
  children: ReactNode;
}

export function OriasIconBurstStage({
  burstKey = 0,
  children,
}: OriasIconBurstStageProps) {
  return (
    <span
      className="relative inline-flex items-center justify-center shrink-0"
      data-burst-count={burstKey}
    >
      <span className="relative z-10 inline-flex items-center justify-center">
        {children}
      </span>
    </span>
  );
}

export interface OriasAnimatedIconProps {
  iconId: string;
  size?: number;
  strokeWidth?: number;
  variant?: IconStyleVariant;
  appearance?: OriasIconAppearance;
  active?: boolean;
  burstKey?: number;
  speedMultiplier?: 1 | 2;
  profile?: IconKineticProfile;
  compact?: boolean;
}

export function OriasAnimatedIcon({
  iconId,
  size = 18,
  strokeWidth = 1.75,
  variant = 'duotone-purple',
  appearance = 'tactile-clay',
  active = false,
  burstKey = 0,
}: OriasAnimatedIconProps) {
  return (
    <span
      className="relative inline-flex items-center justify-center shrink-0"
      data-burst-count={burstKey}
    >
      <OriasSvgIcon
        id={iconId}
        size={size}
        strokeWidth={strokeWidth}
        variant={variant}
        appearance={appearance}
        active={active}
        playKey={burstKey}
      />
    </span>
  );
}

/** Small helper hook for firing signature Orias icon click bursts keyed by action ID */
export function useIconBursts() {
  const [bursts, setBursts] = useState<Record<string, number>>({});
  const triggerBurst = (key: string) => {
    setBursts((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  };
  return { bursts, triggerBurst };
}
