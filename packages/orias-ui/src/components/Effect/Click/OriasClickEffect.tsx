import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {
  getAmbientDpr,
  isReducedMotion,
} from '../../../lib/utils/canvasRuntime';
import {
  resolveClickEffectScale,
  type OriasClickEffectIntensity,
  type OriasClickEffectSelection,
  type OriasClickEffectStyle,
} from '../../../lib/utils/Effect/clickEffect';
import {
  playOriasClickSound,
  type OriasClickSoundStyle,
} from '../../../lib/utils/Effect/sound';
import { ArcaneRuneEffect } from './ArcaneRune';
import { AuroraBloomEffect } from './AuroraBloom';
import { CometSparksEffect } from './CometSparks';
import { CrystalShardsEffect } from './CrystalShards';
import { PrismRippleEffect } from './PrismRipple';
import { StarlightBurstEffect } from './StarlightBurst';
import type { ActiveClickParticle, ClickEffectStyleModule } from './shared';

export interface OriasClickEffectProps {
  /** Which of the 6 magical click effect styles to render (or `'none'` to disable) */
  variant?: OriasClickEffectSelection;
  /** Particle density & size strength: `'subtle'`, `'medium'` (default), or `'vivid'` */
  intensity?: OriasClickEffectIntensity;
  /** Optional synthesized Web Audio click sound (`'none'`, `'crystal-chime'`, `'bubble-pop'`, `'magic-spark'`, `'soft-tick'`) */
  sound?: OriasClickSoundStyle;
  /** Synthesized click sound volume in [0, 1] (default 0.45) */
  soundVolume?: number;
  /** `'window'` for global page-wide click FX (default), or `'container'` for a scoped playground box */
  scope?: 'window' | 'container';
  /** Enable or pause click particle spawning (default true) */
  enabled?: boolean;
  /** Optional callback fired whenever a click effect spawns */
  onBurst?: (coords: { x: number; y: number; variant: OriasClickEffectStyle }) => void;
  /** Children rendered inside the container when `scope="container"` */
  children?: ReactNode;
  className?: string;
  testId?: string;
}

const CLICK_STYLE_MODULES: Record<OriasClickEffectStyle, ClickEffectStyleModule> = {
  'starlight-burst': StarlightBurstEffect,
  'prism-ripple': PrismRippleEffect,
  'arcane-rune': ArcaneRuneEffect,
  'crystal-shards': CrystalShardsEffect,
  'comet-sparks': CometSparksEffect,
  'aurora-bloom': AuroraBloomEffect,
};

/**
 * OriasClickEffect — 60fps Zero-Idle-Cost Magical Click Particle Engine
 * Cached ctx & viewport size (zero click reflows), in-place array compaction,
 * smart HiDPI cap, and zero-shadowBlur sprite-blitted particles.
 */
export function OriasClickEffect({
  variant = 'starlight-burst',
  intensity = 'medium',
  sound = 'none',
  soundVolume = 0.45,
  scope = 'window',
  enabled = true,
  onBurst,
  children,
  className = '',
  testId = `orias-click-effect-${variant}`,
}: OriasClickEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const sizeRef = useRef<{ w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<ActiveClickParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number>(0);

  const variantRef = useRef(variant);
  variantRef.current = variant;
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const soundVolumeRef = useRef(soundVolume);
  soundVolumeRef.current = soundVolume;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const onBurstRef = useRef(onBurst);
  onBurstRef.current = onBurst;

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = getAmbientDpr(1.5);
    const width =
      scope === 'window'
        ? window.innerWidth
        : containerRef.current?.clientWidth || 480;
    const height =
      scope === 'window'
        ? window.innerHeight
        : containerRef.current?.clientHeight || 280;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    sizeRef.current.w = width;
    sizeRef.current.h = height;
    sizeRef.current.dpr = dpr;
    const ctx = ctxRef.current ?? canvas.getContext('2d', { alpha: true });
    ctxRef.current = ctx;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, [scope]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const ctx = ctxRef.current;
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const deltaMs = now - lastTsRef.current;
      if (deltaMs < 14.5) {
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.045, Math.max(0.008, deltaMs / 1000));
      lastTsRef.current = now;

      const { w: cssW, h: cssH } = sizeRef.current;
      ctx.clearRect(0, 0, cssW, cssH);

      // In-place compaction (zero array allocation per frame!)
      const list = particlesRef.current;
      let writeIdx = 0;

      for (let i = 0; i < list.length; i += 1) {
        const p = list[i];
        p.age += dt;
        if (p.age < p.delay) {
          list[writeIdx++] = p;
          continue;
        }
        const elapsed = p.age - p.delay;
        const t = elapsed / p.life;
        if (t >= 1) continue;

        const alpha =
          t < 0.16 ? t / 0.16 : Math.pow(1 - (t - 0.16) / 0.84, 1.35);

        if (p.curve !== 0) {
          const rotDelta = p.curve * dt;
          const cos = Math.cos(rotDelta);
          const sin = Math.sin(rotDelta);
          const nvx = p.vx * cos - p.vy * sin;
          const nvy = p.vx * sin + p.vy * cos;
          p.vx = nvx;
          p.vy = nvy;
        }

        const dragFactor = Math.pow(p.drag, dt * 60);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        const mod = CLICK_STYLE_MODULES[p.style];
        mod.update?.(p, dt, elapsed);

        if (p.trail) {
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 10) p.trail.shift();
        }

        ctx.save();
        ctx.globalAlpha = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha;
        mod.draw(ctx, p, t, elapsed, alpha);
        ctx.restore();

        list[writeIdx++] = p;
      }
      list.length = writeIdx;

      if (writeIdx > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cssW, cssH);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const triggerBurst = useCallback(
    (x: number, y: number) => {
      if (!enabledRef.current) return;
      if (soundRef.current !== 'none') {
        playOriasClickSound(soundRef.current, soundVolumeRef.current);
      }
      if (variantRef.current === 'none') return;
      if (isReducedMotion()) return;
      if (sizeRef.current.w === 0) syncCanvasSize();

      const activeStyle = variantRef.current;
      const { countMultiplier, sizeMultiplier } = resolveClickEffectScale(
        intensityRef.current
      );
      const scaleCount = (base: number) =>
        Math.max(3, Math.round(base * countMultiplier));
      const batch = CLICK_STYLE_MODULES[activeStyle].spawn({
        x,
        y,
        sizeMultiplier,
        scaleCount,
      });

      if (particlesRef.current.length > 220) {
        particlesRef.current.splice(0, particlesRef.current.length - 160);
      }
      particlesRef.current.push(...batch);
      onBurstRef.current?.({ x, y, variant: activeStyle });
      startLoop();
    },
    [syncCanvasSize, startLoop]
  );

  useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize, { passive: true });

    let ro: ResizeObserver | null = null;
    if (scope === 'container' && containerRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncCanvasSize);
      ro.observe(containerRef.current);
    }

    if (scope !== 'window') {
      return () => {
        ro?.disconnect();
        window.removeEventListener('resize', syncCanvasSize);
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }

    const handleWindowPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      triggerBurst(e.clientX, e.clientY);
    };

    window.addEventListener('pointerdown', handleWindowPointerDown, {
      passive: true,
    });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncCanvasSize);
      window.removeEventListener('pointerdown', handleWindowPointerDown);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [scope, syncCanvasSize, triggerBurst]);

  if (scope === 'window') {
    if (!enabled || (variant === 'none' && sound === 'none')) return null;
    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-testid={testId}
        data-click-effect={variant}
        className={`pointer-events-none fixed inset-0 z-[9999] w-full h-full ${className}`}
      />
    );
  }

  const handleContainerPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    triggerBurst(e.clientX - rect.left, e.clientY - rect.top);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handleContainerPointerDown}
      data-testid={testId}
      data-click-effect={variant}
      className={`relative overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 w-full h-full"
      />
      {children}
    </div>
  );
}
