import { useId, type ReactNode } from 'react';
import {
  normalizeOriasBackgroundStyle,
  resolveBackgroundOpacityScale,
  type OriasBackgroundIntensity,
  type OriasBackgroundStyle,
  type OriasBackgroundSurface,
} from '../../lib/utils/Backgrounds/background';
import { StarlightKingdom } from './StarlightKingdom';
import { WitchCatVillage } from './WitchCatVillage';
import { SleepyCloudHarbor } from './SleepyCloudHarbor';
import { SweetPotionBakery } from './SweetPotionBakery';
import { CrystalGardenMeadow } from './CrystalGardenMeadow';
import { CozyMagicLibrary } from './CozyMagicLibrary';
import { ChibiPetPicnic } from './ChibiPetPicnic';
import { CelestialToyland } from './CelestialToyland';

export interface OriasBackgroundProps {
  /** Which of the 8 Full-HD static storybook scenic worlds to render */
  variant?: OriasBackgroundStyle;
  /** Visual strength: `'subtle'` (ideal for dashboards/tables), `'medium'` (default), or `'vivid'` */
  intensity?: OriasBackgroundIntensity;
  /** Surface mode (`'light'` default, `'twilight'` optional for external usage) */
  surface?: OriasBackgroundSurface;
  /** @deprecated Backgrounds are now 100% static Full-HD illustrations; kept optional for compatibility */
  animated?: boolean;
  /** @deprecated Backgrounds are now 100% static Full-HD illustrations; kept optional for compatibility */
  interactive?: boolean;
  /** Render as a fixed full-viewport background layer behind the page (default false) */
  fixed?: boolean;
  /** Optional foreground content rendered cleanly above the background (`relative z-10`) */
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  testId?: string;
}

/**
 * OriasBackground — 8-World Full-HD Static Storybook Scenery Suite
 * Each variant lives in its own dedicated 1920x1080 vector illustration file with
 * unique sky, architecture, depth horizons, and cute characters in Orias pastel harmony.
 */
export function OriasBackground({
  variant = 'starlight-mix',
  intensity = 'medium',
  surface = 'light',
  fixed = false,
  children,
  className = '',
  contentClassName = '',
  testId = `orias-bg-${variant}`,
}: OriasBackgroundProps) {
  const uid = useId().replace(/:/g, '');
  const resolvedVariant = normalizeOriasBackgroundStyle(variant);
  const opacityScale = resolveBackgroundOpacityScale(intensity);
  const isTwilight = surface === 'twilight';

  const baseSurfaceClass = isTwilight
    ? 'bg-[#191335] text-white'
    : 'bg-[#F7F6FC] text-[#1A1429]';

  const wrapperPositionClass = fixed
    ? 'fixed inset-0 z-0 overflow-hidden pointer-events-none'
    : 'relative overflow-hidden';

  const sceneProps = { uid, isTwilight };

  return (
    <div
      data-testid={testId}
      data-bg-variant={resolvedVariant}
      data-bg-intensity={intensity}
      data-bg-surface={surface}
      className={`${wrapperPositionClass} ${baseSurfaceClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ opacity: Math.min(1, opacityScale) }}
      >
        {resolvedVariant === 'starlight-mix' && <StarlightKingdom {...sceneProps} />}
        {resolvedVariant === 'witch-cats' && <WitchCatVillage {...sceneProps} />}
        {resolvedVariant === 'sleepy-clouds' && <SleepyCloudHarbor {...sceneProps} />}
        {resolvedVariant === 'sweet-bakery' && <SweetPotionBakery {...sceneProps} />}
        {resolvedVariant === 'crystal-garden' && <CrystalGardenMeadow {...sceneProps} />}
        {resolvedVariant === 'cozy-desk' && <CozyMagicLibrary {...sceneProps} />}
        {resolvedVariant === 'chibi-pets' && <ChibiPetPicnic {...sceneProps} />}
        {resolvedVariant === 'celestial-toys' && <CelestialToyland {...sceneProps} />}
      </div>

      {children && (
        <div className={`relative z-10 ${contentClassName}`}>{children}</div>
      )}
    </div>
  );
}
