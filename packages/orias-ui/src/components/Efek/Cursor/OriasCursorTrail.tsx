import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {
  resolveClickEffectScale,
  type OriasClickEffectIntensity,
  type OriasCursorTrailSelection,
} from '../../../tokens/clickEffectUtils';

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

const TRAIL_COLORS = ['#5227CC', '#49A6F2', '#93D2FF', '#FFD426', '#7C5AF0'] as const;
const RUNE_GLYPHS = ['✦', '☾', '✧', '◈', '☉'] as const;

interface TrailMote {
  kind: 'star' | 'bubble' | 'triangle' | 'rune';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  swayPhase: number;
  color: string;
  glyph?: string;
  age: number;
  life: number;
}

interface RibbonPoint {
  x: number;
  y: number;
  age: number;
}

interface ConstellationNode {
  x: number;
  y: number;
  r: number;
  color: string;
  age: number;
  life: number;
}

function drawMiniStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  fill: string
) {
  const inner = r * 0.36;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

/**
 * OriasCursorTrail — 60fps Weightless Trailing-Only Cursor Particle Engine (6 Styles)
 * Purely spawns behind pointer movement (never clings to or obscures the pointer!)
 * across Comet Ribbon, Stardust Sprinkle, Bubble Beads, Constellation Thread,
 * Prism Triangles, and Arcane Runes Trail — automatically sleeping at 0% CPU when idle.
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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef(0);
  const lastSpawnRef = useRef({ x: -999, y: -999, ts: 0 });

  const ribbonRef = useRef<RibbonPoint[]>([]);
  const constellationRef = useRef<ConstellationNode[]>([]);
  const motesRef = useRef<TrailMote[]>([]);

  const variantRef = useRef(variant);
  variantRef.current = variant;
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width =
      scope === 'window'
        ? window.innerWidth
        : containerRef.current?.clientWidth || 480;
    const height =
      scope === 'window'
        ? window.innerHeight
        : containerRef.current?.clientHeight || 280;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, [scope]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        rafRef.current = null;
        return;
      }

      const dt = Math.min(0.045, Math.max(0.008, (now - lastTsRef.current) / 1000));
      lastTsRef.current = now;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssW = canvas.width / dpr;
      const cssH = canvas.height / dpr;
      ctx.clearRect(0, 0, cssW, cssH);

      const style = variantRef.current;
      const { sizeMultiplier } = resolveClickEffectScale(intensityRef.current);

      // 1. Comet Ribbon — sleek tapering 4-color ribbon behind pointer
      if (style === 'comet-ribbon') {
        const ribbon = ribbonRef.current;
        const alive: RibbonPoint[] = [];
        for (let i = 0; i < ribbon.length; i += 1) {
          ribbon[i].age += dt;
          if (ribbon[i].age < 0.34) alive.push(ribbon[i]);
        }
        ribbonRef.current = alive;

        if (alive.length > 1) {
          for (let i = 1; i < alive.length; i += 1) {
            const p0 = alive[i - 1];
            const p1 = alive[i];
            const frac = i / alive.length;
            const lifeFade = 1 - p1.age / 0.34;
            const col =
              frac < 0.35 ? '#5227CC' : frac < 0.72 ? '#49A6F2' : '#FFD426';
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = col;
            ctx.globalAlpha = Math.max(0, frac * lifeFade * 0.82);
            ctx.lineWidth = Math.max(1.1, frac * 6.5 * sizeMultiplier);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }

      // 2. Constellation Thread — trailing star nodes linked by delicate prism threads
      if (style === 'constellation-thread') {
        const nodes = constellationRef.current;
        const aliveNodes: ConstellationNode[] = [];
        for (let i = 0; i < nodes.length; i += 1) {
          nodes[i].age += dt;
          if (nodes[i].age < nodes[i].life) aliveNodes.push(nodes[i]);
        }
        constellationRef.current = aliveNodes;

        if (aliveNodes.length > 1) {
          for (let i = 1; i < aliveNodes.length; i += 1) {
            const a = aliveNodes[i - 1];
            const b = aliveNodes[i];
            const dist = Math.hypot(b.x - a.x, b.y - a.y);
            if (dist > 140) continue;
            const fade = Math.min(1 - a.age / a.life, 1 - b.age / b.life);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = i % 2 === 0 ? '#49A6F2' : '#7C5AF0';
            ctx.globalAlpha = Math.max(0, fade * 0.65);
            ctx.lineWidth = 1.35 * sizeMultiplier;
            ctx.stroke();
          }

          // Subtle cross-links between nearby nodes for authentic star-map web feel
          for (let i = 2; i < aliveNodes.length; i += 1) {
            const a = aliveNodes[i - 2];
            const b = aliveNodes[i];
            const dist = Math.hypot(b.x - a.x, b.y - a.y);
            if (dist < 85) {
              const fade = Math.min(1 - a.age / a.life, 1 - b.age / b.life);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = '#FFD426';
              ctx.globalAlpha = Math.max(0, fade * 0.38);
              ctx.lineWidth = 0.95;
              ctx.stroke();
            }
          }
        }

        for (let i = 0; i < aliveNodes.length; i += 1) {
          const n = aliveNodes[i];
          const fade = 1 - n.age / n.life;
          ctx.globalAlpha = Math.max(0, fade);
          drawMiniStar(ctx, n.x, n.y, n.r * (0.65 + fade * 0.45), n.age * 2.4, n.color);
        }
        ctx.globalAlpha = 1;
      }

      // 3. Individual trailing motes (stardust, crystal bubbles, prism triangles, runes)
      const list = motesRef.current;
      const survivors: TrailMote[] = [];
      for (let i = 0; i < list.length; i += 1) {
        const m = list[i];
        m.age += dt;
        const t = m.age / m.life;
        if (t >= 1) continue;

        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.rot += m.vrot * dt;

        if (m.kind === 'bubble') {
          m.x += Math.sin(m.age * 7 + m.swayPhase) * 18 * dt;
        }

        const alpha = t < 0.14 ? t / 0.14 : 1 - (t - 0.14) / 0.86;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

        if (m.kind === 'star') {
          drawMiniStar(ctx, m.x, m.y, Math.max(1.5, m.size * (1 - t * 0.45)), m.rot, m.color);
        } else if (m.kind === 'bubble') {
          const r = m.size * (0.78 + Math.sin(t * Math.PI * 0.7) * 0.35);
          // Translucent crystal bubble body
          ctx.beginPath();
          ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `${m.color}22`;
          ctx.fill();
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = m.color;
          ctx.stroke();

          // Glossy white highlight crescent
          ctx.beginPath();
          ctx.arc(m.x - r * 0.32, m.y - r * 0.32, Math.max(1, r * 0.24), 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        } else if (m.kind === 'triangle') {
          const s = Math.max(2, m.size * (1 - t * 0.4));
          ctx.translate(m.x, m.y);
          ctx.rotate(m.rot);
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.86, s * 0.65);
          ctx.lineTo(-s * 0.86, s * 0.65);
          ctx.closePath();
          ctx.fillStyle = m.color;
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (m.kind === 'rune' && m.glyph) {
          ctx.translate(m.x, m.y);
          ctx.rotate(m.rot);
          ctx.font = `800 ${Math.round(m.size)}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = m.color;
          ctx.shadowBlur = 8;
          ctx.fillStyle = m.color;
          ctx.fillText(m.glyph, 0, 0);
        }

        ctx.restore();
        survivors.push(m);
      }
      motesRef.current = survivors;

      if (
        survivors.length > 0 ||
        ribbonRef.current.length > 0 ||
        constellationRef.current.length > 0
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
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      syncCanvasSize();
      const now = performance.now();
      const style = variantRef.current;
      const { countMultiplier, sizeMultiplier } = resolveClickEffectScale(intensityRef.current);

      if (style === 'comet-ribbon') {
        ribbonRef.current.push({ x, y, age: 0 });
        if (ribbonRef.current.length > 32) ribbonRef.current.shift();
        startLoop();
        return;
      }

      const dx = x - lastSpawnRef.current.x;
      const dy = y - lastSpawnRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (style === 'constellation-thread') {
        const stepDist = Math.max(16, 26 / countMultiplier);
        if (dist >= stepDist) {
          lastSpawnRef.current = { x, y, ts: now };
          constellationRef.current.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            r: (3.6 + Math.random() * 2.4) * sizeMultiplier,
            color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
            age: 0,
            life: 0.72,
          });
          if (constellationRef.current.length > 28) {
            constellationRef.current.shift();
          }
          startLoop();
        }
        return;
      }

      const minSpacing = Math.max(7, 16 / countMultiplier);
      if (dist >= minSpacing) {
        lastSpawnRef.current = { x, y, ts: now };
        const color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];

        if (style === 'stardust-sprinkle') {
          const count = Math.max(1, Math.round(1.5 * countMultiplier));
          for (let i = 0; i < count; i += 1) {
            motesRef.current.push({
              kind: 'star',
              x: x + (Math.random() - 0.5) * 14,
              y: y + (Math.random() - 0.5) * 14,
              vx: (Math.random() - 0.5) * 26,
              vy: 18 + Math.random() * 32,
              size: (4 + Math.random() * 3.8) * sizeMultiplier,
              rot: Math.random() * Math.PI,
              vrot: (Math.random() - 0.5) * 6,
              swayPhase: 0,
              color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
              age: 0,
              life: 0.54 + Math.random() * 0.28,
            });
          }
        } else if (style === 'bubble-beads') {
          motesRef.current.push({
            kind: 'bubble',
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 16,
            vy: -(24 + Math.random() * 30),
            size: (4.4 + Math.random() * 4.4) * sizeMultiplier,
            rot: 0,
            vrot: 0,
            swayPhase: Math.random() * Math.PI * 2,
            color,
            age: 0,
            life: 0.68 + Math.random() * 0.32,
          });
        } else if (style === 'prism-triangles') {
          motesRef.current.push({
            kind: 'triangle',
            x: x + (Math.random() - 0.5) * 12,
            y: y + (Math.random() - 0.5) * 12,
            vx: (Math.random() - 0.5) * 32,
            vy: (Math.random() - 0.5) * 32,
            size: (5 + Math.random() * 4) * sizeMultiplier,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 8,
            swayPhase: 0,
            color,
            age: 0,
            life: 0.5 + Math.random() * 0.26,
          });
        } else if (style === 'arcane-runes-trail') {
          if (dist >= Math.max(14, 24 / countMultiplier)) {
            motesRef.current.push({
              kind: 'rune',
              x: x + (Math.random() - 0.5) * 12,
              y: y + (Math.random() - 0.5) * 8,
              vx: (Math.random() - 0.5) * 16,
              vy: -(24 + Math.random() * 26),
              size: (11 + Math.random() * 4.5) * sizeMultiplier,
              rot: (Math.random() - 0.5) * 0.4,
              vrot: (Math.random() - 0.5) * 1.8,
              swayPhase: 0,
              color,
              glyph: RUNE_GLYPHS[Math.floor(Math.random() * RUNE_GLYPHS.length)],
              age: 0,
              life: 0.72 + Math.random() * 0.24,
            });
          }
        }

        if (motesRef.current.length > 140) {
          motesRef.current.splice(0, motesRef.current.length - 100);
        }
        startLoop();
      }
    },
    [syncCanvasSize, startLoop]
  );

  useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);

    if (scope !== 'window') {
      return () => {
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
