import {
  useEffect,
  useId,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {
  resolveBackgroundOpacityScale,
  type OriasBackgroundIntensity,
  type OriasBackgroundStyle,
  type OriasBackgroundSurface,
} from '../../lib/utils/Backgrounds/background';
import type { BackgroundPointerState, BackgroundPulse } from './shared';
import { ArcaneRuneSnowBg } from './ArcaneRuneSnow';
import { AstrolabeRingsBg } from './AstrolabeRings';
import { AuroraPrismBg } from './AuroraPrism';
import { CelestialRibbonsBg } from './CelestialRibbons';
import { ConstellationGridBg } from './ConstellationGrid';
import { CrystalCausticsBg } from './CrystalCaustics';
import { FireflyCloudscapeBg } from './FireflyCloudscape';
import { GravityStarWebBg } from './GravityStarWeb';
import { MeteorShowerBg } from './MeteorShower';
import { PrismBokehBg } from './PrismBokeh';
import { SpellBloomBg } from './SpellBloom';
import { StarlightDriftBg } from './StarlightDrift';

export interface OriasBackgroundProps {
  /** Which of the 12 interactive Orias background styles to render */
  variant?: OriasBackgroundStyle;
  /** Visual strength: `'subtle'` (ideal for dashboards/tables), `'medium'` (default), or `'vivid'` (heroes) */
  intensity?: OriasBackgroundIntensity;
  /** Surface mode (`'light'` default, `'twilight'` optional for external usage) */
  surface?: OriasBackgroundSurface;
  /** Enable gentle ambient animation (default true; automatically respects prefers-reduced-motion) */
  animated?: boolean;
  /** Enable real cursor & mobile touch physics interaction (default true) */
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
 * Normalize persisted legacy style names cleanly so older localStorage values
 * map seamlessly onto the upgraded interactive replacements.
 */
function normalizeBackgroundVariant(variant: string): OriasBackgroundStyle {
  if (variant === 'levitation-shards') return 'celestial-ribbons';
  if (variant === 'prism-mandala') return 'spell-bloom';
  return variant as OriasBackgroundStyle;
}

/**
 * OriasBackground — Signature 12-Style Interactive 60fps Magical Background Suite
 * Every single style features real cursor hover/swipe physics AND mobile touch/tap/hold
 * reactions — zero generic static spotlight overlays!
 */
export function OriasBackground({
  variant = 'aurora-prism',
  intensity = 'medium',
  surface = 'light',
  animated = true,
  interactive = true,
  fixed = false,
  children,
  className = '',
  contentClassName = '',
  testId = `orias-bg-${variant}`,
}: OriasBackgroundProps) {
  const uid = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<BackgroundPointerState>({
    x: 50,
    y: 45,
    vx: 0,
    vy: 0,
    active: false,
    down: false,
  });
  const rippleQueueRef = useRef<BackgroundPulse[]>([]);
  const touchDecayTimerRef = useRef<number | null>(null);

  const resolvedVariant = normalizeBackgroundVariant(variant);
  const opacityScale = resolveBackgroundOpacityScale(intensity);
  const isTwilight = surface === 'twilight';

  useEffect(() => {
    return () => {
      if (touchDecayTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(touchDecayTimerRef.current);
      }
    };
  }, []);

  // Global window pointer + touch listeners when rendered as fixed full-page background
  useEffect(() => {
    if (!fixed || !interactive || typeof window === 'undefined') return;

    const updatePointer = (clientX: number, clientY: number, isDown?: boolean) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (clientX / w) * 100;
      const ny = (clientY / h) * 100;
      const prev = pointerRef.current;
      pointerRef.current = {
        x: nx,
        y: ny,
        vx: prev.active ? Math.max(-12, Math.min(12, nx - prev.x)) : 0,
        vy: prev.active ? Math.max(-12, Math.min(12, ny - prev.y)) : 0,
        active: true,
        down: isDown !== undefined ? isDown : prev.down,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (touchDecayTimerRef.current !== null) {
        window.clearTimeout(touchDecayTimerRef.current);
        touchDecayTimerRef.current = null;
      }
      updatePointer(e.clientX, e.clientY, true);
      rippleQueueRef.current.push({
        x: e.clientX,
        y: e.clientY,
        r: 8,
        alpha: 1,
        seed: (e.clientX * 0.013 + e.clientY * 0.017) % (Math.PI * 2),
      });
      if (rippleQueueRef.current.length > 10) {
        rippleQueueRef.current.shift();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      pointerRef.current.down = false;
      pointerRef.current.vx = 0;
      pointerRef.current.vy = 0;
      // On touch devices, keep the interaction field alive briefly after lift so tap physics shine!
      if (e.pointerType === 'touch') {
        if (touchDecayTimerRef.current !== null) {
          window.clearTimeout(touchDecayTimerRef.current);
        }
        touchDecayTimerRef.current = window.setTimeout(() => {
          pointerRef.current.active = false;
        }, 700);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [fixed, interactive]);

  // Inline container pointer + touch handlers (works on both desktop mouse & mobile touch!)
  const updateLocalPointer = (
    e: ReactPointerEvent<HTMLDivElement>,
    isDown?: boolean
  ) => {
    if (!interactive || !containerRef.current) return null;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    const nx = (localX / rect.width) * 100;
    const ny = (localY / rect.height) * 100;
    const prev = pointerRef.current;
    pointerRef.current = {
      x: nx,
      y: ny,
      vx: prev.active ? Math.max(-12, Math.min(12, nx - prev.x)) : 0,
      vy: prev.active ? Math.max(-12, Math.min(12, ny - prev.y)) : 0,
      active: true,
      down: isDown !== undefined ? isDown : prev.down,
    };
    return { localX, localY };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    updateLocalPointer(e);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (touchDecayTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(touchDecayTimerRef.current);
      touchDecayTimerRef.current = null;
    }
    const pos = updateLocalPointer(e, true);
    if (!pos) return;
    rippleQueueRef.current.push({
      x: pos.localX,
      y: pos.localY,
      r: 8,
      alpha: 1,
      seed: (pos.localX * 0.013 + pos.localY * 0.017) % (Math.PI * 2),
    });
    if (rippleQueueRef.current.length > 10) {
      rippleQueueRef.current.shift();
    }
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointerRef.current.down = false;
    pointerRef.current.vx = 0;
    pointerRef.current.vy = 0;
    if (e.pointerType === 'touch' && typeof window !== 'undefined') {
      if (touchDecayTimerRef.current !== null) {
        window.clearTimeout(touchDecayTimerRef.current);
      }
      touchDecayTimerRef.current = window.setTimeout(() => {
        pointerRef.current.active = false;
      }, 700);
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.down = false;
    pointerRef.current.vx = 0;
    pointerRef.current.vy = 0;
  };

  const baseSurfaceClass = isTwilight
    ? 'bg-gradient-to-br from-[#16102E] via-[#1C1542] to-[#112447] text-white'
    : 'bg-[#F4F5F8] text-[#1A1429]';

  const wrapperPositionClass = fixed
    ? 'fixed inset-0 z-0 overflow-hidden pointer-events-none'
    : 'relative overflow-hidden';

  const sharedLayerProps = {
    uid,
    isTwilight,
    animated,
    interactive,
    pointerRef,
    rippleQueueRef,
  };

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-bg-variant={resolvedVariant}
      data-bg-intensity={intensity}
      data-bg-surface={surface}
      onPointerMove={interactive && !fixed ? handlePointerMove : undefined}
      onPointerDown={interactive && !fixed ? handlePointerDown : undefined}
      onPointerUp={interactive && !fixed ? handlePointerUp : undefined}
      onPointerCancel={interactive && !fixed ? handlePointerUp : undefined}
      onPointerLeave={interactive && !fixed ? handlePointerLeave : undefined}
      className={`${wrapperPositionClass} ${baseSurfaceClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ opacity: Math.min(1, opacityScale) }}
      >
        {resolvedVariant === 'aurora-prism' && <AuroraPrismBg {...sharedLayerProps} />}
        {resolvedVariant === 'constellation-grid' && <ConstellationGridBg {...sharedLayerProps} />}
        {resolvedVariant === 'starlight-drift' && <StarlightDriftBg {...sharedLayerProps} />}
        {resolvedVariant === 'meteor-shower' && <MeteorShowerBg {...sharedLayerProps} />}
        {resolvedVariant === 'astrolabe-rings' && <AstrolabeRingsBg {...sharedLayerProps} />}
        {resolvedVariant === 'prism-bokeh' && <PrismBokehBg {...sharedLayerProps} />}
        {resolvedVariant === 'crystal-caustics' && <CrystalCausticsBg {...sharedLayerProps} />}
        {resolvedVariant === 'arcane-rune-snow' && <ArcaneRuneSnowBg {...sharedLayerProps} />}
        {resolvedVariant === 'gravity-star-web' && <GravityStarWebBg {...sharedLayerProps} />}
        {resolvedVariant === 'celestial-ribbons' && <CelestialRibbonsBg {...sharedLayerProps} />}
        {resolvedVariant === 'firefly-cloudscape' && <FireflyCloudscapeBg {...sharedLayerProps} />}
        {resolvedVariant === 'spell-bloom' && <SpellBloomBg {...sharedLayerProps} />}
      </div>

      {children && (
        <div className={`relative z-10 ${contentClassName}`}>{children}</div>
      )}
    </div>
  );
}
