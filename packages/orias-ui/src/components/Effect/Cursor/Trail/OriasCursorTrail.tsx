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
} from '../../../../lib/utils/canvasRuntime';
import {
  resolveClickEffectScale,
  type OriasClickEffectIntensity,
  type OriasCursorTrailSelection,
  type OriasCursorTrailStyle,
} from '../../../../lib/utils/Effect/clickEffect';
import { ArcaneRunesTrailEffect } from './ArcaneRunes';
import { BubbleBeadsTrail } from './BubbleBeads';
import { CometRibbonTrail } from './CometRibbon';
import { ConstellationThreadTrail } from './ConstellationThread';
import { PrismTrianglesTrail } from './PrismTriangles';
import { StardustSprinkleTrail } from './StardustSprinkle';
import type {
  CursorTrailBuffers,
  CursorTrailStyleModule,
  TrailMote,
} from './shared';

export interface OriasCursorTrailProps {
  /** Which of the 6 weightless trailing Orias cursor styles to render (or `'none'`) */
  variant?: OriasCursorTrailSelection;
  /** Trail density & scale: `'subtle'`, `'medium'` (default), or `'vivid'` */
  intensity?: OriasClickEffectIntensity;
  /** `'window'` for global site-wide trail (default), or `'container'` for playground boxes */
  scope?: 'window' | 'container';
  /** Enable or pause rendering (default true) */
  enabled?: boolean;
  children?: ReactNode;
  className?: string;
  testId?: string;
}

const CURSOR_STYLE_MODULES: Record<OriasCursorTrailStyle, CursorTrailStyleModule> = {
  'comet-ribbon': CometRibbonTrail,
  'stardust-sprinkle': StardustSprinkleTrail,
  'bubble-beads': BubbleBeadsTrail,
  'constellation-thread': ConstellationThreadTrail,
  'prism-triangles': PrismTrianglesTrail,
  'arcane-runes-trail': ArcaneRunesTrailEffect,
};

const MOTE_KIND_TO_STYLE: Record<TrailMote['kind'], OriasCursorTrailStyle> = {
  star: 'stardust-sprinkle',
  bubble: 'bubble-beads',
  triangle: 'prism-triangles',
  rune: 'arcane-runes-trail',
};

/**
 * OriasCursorTrail — Zero-Idle-Cost 60fps Weightless Cursor Particle Engine (6 Styles)
 * Cached ctx & canvas size (zero pointermove reflows), in-place array compaction
 * (zero per-frame GC), smart HiDPI cap, and automatic 0%-CPU idle shutdown.
 */
export function OriasCursorTrail({
  variant = 'comet-ribbon',
  intensity = 'medium',
  scope = 'window',
  enabled = true,
  children,
  className = '',
  testId = `orias-cursor-trail-${variant}`,
}: OriasCursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const sizeRef = useRef<{ w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef(0);

  const buffersRef = useRef<CursorTrailBuffers>({
    ribbon: [],
    constellation: [],
    motes: [],
    lastSpawn: { x: -999, y: -999, ts: 0 },
  });

  const variantRef = useRef(variant);
  variantRef.current = variant;
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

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

      // Cap high-refresh 120/144/240Hz displays smoothly at ~60fps
      const deltaMs = now - lastTsRef.current;
      if (deltaMs < 14.5) {
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.045, Math.max(0.008, deltaMs / 1000));
      lastTsRef.current = now;

      const { w: cssW, h: cssH } = sizeRef.current;
      ctx.clearRect(0, 0, cssW, cssH);

      const style = variantRef.current;
      const { sizeMultiplier } = resolveClickEffectScale(intensityRef.current);
      const buffers = buffersRef.current;

      if (style !== 'none') {
        CURSOR_STYLE_MODULES[style].renderLayer?.(ctx, dt, sizeMultiplier, buffers);
      }

      // In-place array compaction (zero GC array allocation per frame!)
      const list = buffers.motes;
      let writeIdx = 0;
      for (let i = 0; i < list.length; i += 1) {
        const m = list[i];
        m.age += dt;
        const t = m.age / m.life;
        if (t >= 1) continue;

        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.rot += m.vrot * dt;

        const mod = CURSOR_STYLE_MODULES[MOTE_KIND_TO_STYLE[m.kind]];
        mod.updateMote?.(m, dt);

        const alpha = t < 0.14 ? t / 0.14 : 1 - (t - 0.14) / 0.86;
        ctx.save();
        ctx.globalAlpha = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha;
        mod.drawMote?.(ctx, m, t);
        ctx.restore();

        list[writeIdx++] = m;
      }
      list.length = writeIdx;

      if (
        writeIdx > 0 ||
        buffers.ribbon.length > 0 ||
        buffers.constellation.length > 0
      ) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cssW, cssH);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const handlePointerPosition = useCallback(
    (x: number, y: number) => {
      if (!enabledRef.current || variantRef.current === 'none') return;
      if (isReducedMotion()) return;
      if (sizeRef.current.w === 0) syncCanvasSize();

      const now = performance.now();
      const style = variantRef.current;
      const { countMultiplier, sizeMultiplier } = resolveClickEffectScale(
        intensityRef.current
      );
      const buffers = buffersRef.current;

      const spawned = CURSOR_STYLE_MODULES[style].onMove({
        x,
        y,
        now,
        countMultiplier,
        sizeMultiplier,
        buffers,
      });

      if (buffers.motes.length > 140) {
        buffers.motes.splice(0, buffers.motes.length - 100);
      }

      if (spawned) {
        startLoop();
      }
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

    const onMove = (e: PointerEvent) => {
      handlePointerPosition(e.clientX, e.clientY);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncCanvasSize);
      window.removeEventListener('pointermove', onMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [scope, syncCanvasSize, handlePointerPosition]);

  if (scope === 'window') {
    if (!enabled || variant === 'none') return null;
    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-testid={testId}
        data-cursor-trail={variant}
        className={`pointer-events-none fixed inset-0 z-[9998] w-full h-full ${className}`}
      />
    );
  }

  const handleContainerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    handlePointerPosition(e.clientX - rect.left, e.clientY - rect.top);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleContainerMove}
      data-testid={testId}
      data-cursor-trail={variant}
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
