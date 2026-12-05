import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  resolveBackgroundOpacityScale,
  type OriasBackgroundIntensity,
  type OriasBackgroundStyle,
  type OriasBackgroundSurface,
} from '../../lib/utils/Backgrounds/background';
import { ArcaneRuneSnowBg } from './ArcaneRuneSnow';
import { AstrolabeRingsBg } from './AstrolabeRings';
import { AuroraPrismBg } from './AuroraPrism';
import { ConstellationGridBg } from './ConstellationGrid';
import { CrystalCausticsBg } from './CrystalCaustics';
import { FireflyCloudscapeBg } from './FireflyCloudscape';
import { GravityStarWebBg } from './GravityStarWeb';
import { LevitationShardsBg } from './LevitationShards';
import { MeteorShowerBg } from './MeteorShower';
import { PrismBokehBg } from './PrismBokeh';
import { PrismMandalaBg } from './PrismMandala';
import { StarlightDriftBg } from './StarlightDrift';

export interface OriasBackgroundProps {
  /** Which of the 12 iconic Orias background styles to render */
  variant?: OriasBackgroundStyle;
  /** Visual strength: `'subtle'` (ideal for dashboards/tables), `'medium'` (default), or `'vivid'` (heroes) */
  intensity?: OriasBackgroundIntensity;
  /** Surface mode (`'light'` default, `'twilight'` optional for external usage) */
  surface?: OriasBackgroundSurface;
  /** Enable gentle ambient animation (default true; automatically respects prefers-reduced-motion) */
  animated?: boolean;
  /** Enable interactive cursor effects (spotlight / gravity star pull / click ripples, default true) */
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
 * OriasBackground — Signature 12-Style Magical Crystal Background System
 * Modular dispatcher mirroring all 12 web UI Background tabs 1:1.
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
  const pointerRef = useRef({ x: 50, y: 45, active: false });
  const rippleQueueRef = useRef<{ x: number; y: number; r: number; alpha: number }[]>([]);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 42,
    active: false,
  });

  const opacityScale = resolveBackgroundOpacityScale(intensity);
  const isTwilight = surface === 'twilight';

  useEffect(() => {
    if (!fixed || !interactive || typeof window === 'undefined') return;
    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const x = (e.clientX / w) * 100;
      const y = (e.clientY / h) * 100;
      pointerRef.current = { x, y, active: true };
      if (variant === 'levitation-shards' || variant !== 'gravity-star-web') {
        setPointer({ x, y, active: true });
      }
    };
    const onDown = (e: PointerEvent) => {
      if (variant !== 'gravity-star-web') return;
      rippleQueueRef.current.push({
        x: e.clientX,
        y: e.clientY,
        r: 8,
        alpha: 1,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [fixed, interactive, variant]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    pointerRef.current = { x, y, active: true };
    setPointer({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    pointerRef.current = { ...pointerRef.current, active: false };
    setPointer((p) => ({ ...p, active: false }));
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive || variant !== 'gravity-star-web' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    rippleQueueRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      r: 8,
      alpha: 1,
    });
  };

  const baseSurfaceClass = isTwilight
    ? 'bg-gradient-to-br from-[#16102E] via-[#1C1542] to-[#112447] text-white'
    : 'bg-[#F4F5F8] text-[#1A1429]';

  const wrapperPositionClass = fixed
    ? 'fixed inset-0 z-0 overflow-hidden pointer-events-none'
    : 'relative overflow-hidden';

  const parallaxX = interactive && pointer.active ? (pointer.x - 50) * 0.22 : 0;
  const parallaxY = interactive && pointer.active ? (pointer.y - 50) * 0.22 : 0;

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-bg-variant={variant}
      data-bg-intensity={intensity}
      data-bg-surface={surface}
      onMouseMove={interactive && !fixed ? handleMouseMove : undefined}
      onMouseLeave={interactive && !fixed ? handleMouseLeave : undefined}
      onClick={interactive && !fixed && variant === 'gravity-star-web' ? handleClick : undefined}
      className={`${wrapperPositionClass} ${baseSurfaceClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ opacity: Math.min(1, opacityScale) }}
      >
        {variant === 'aurora-prism' && <AuroraPrismBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'constellation-grid' && <ConstellationGridBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'starlight-drift' && <StarlightDriftBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'meteor-shower' && <MeteorShowerBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'astrolabe-rings' && <AstrolabeRingsBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'prism-bokeh' && <PrismBokehBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'crystal-caustics' && <CrystalCausticsBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'arcane-rune-snow' && <ArcaneRuneSnowBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'gravity-star-web' && (
          <GravityStarWebBg
            isTwilight={isTwilight}
            animated={animated}
            interactive={interactive}
            pointerRef={pointerRef}
            rippleQueueRef={rippleQueueRef}
          />
        )}
        {variant === 'levitation-shards' && (
          <LevitationShardsBg
            uid={uid}
            isTwilight={isTwilight}
            animated={animated}
            parallaxX={parallaxX}
            parallaxY={parallaxY}
          />
        )}
        {variant === 'firefly-cloudscape' && <FireflyCloudscapeBg uid={uid} isTwilight={isTwilight} animated={animated} />}
        {variant === 'prism-mandala' && <PrismMandalaBg uid={uid} isTwilight={isTwilight} animated={animated} />}

        {interactive && variant !== 'gravity-star-web' && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: pointer.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${pointer.x}% ${pointer.y}%, rgba(147,210,255,0.28), rgba(124,90,240,0.14) 48%, transparent 74%)`,
            }}
          />
        )}
      </div>

      {children && (
        <div className={`relative z-10 ${contentClassName}`}>{children}</div>
      )}
    </div>
  );
}
