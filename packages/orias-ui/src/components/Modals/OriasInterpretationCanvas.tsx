import { useEffect, useRef, type RefObject } from 'react';
import {
  INTERPRETATION_TONE_PALETTES,
  buildFractalLightningSegments,
  type OriasInterpretationPoint,
  type OriasInterpretationTone,
} from '../../lib/utils/Modals/interpretation';

export interface ActiveCanvasStrike {
  id: number;
  from: OriasInterpretationPoint;
  to: OriasInterpretationPoint;
  tone: OriasInterpretationTone;
  isHit: boolean;
  startedAt: number;
}

interface EdgeMote {
  /** Normalized position [0..4) around viewport perimeter: 0-1 top, 1-2 right, 2-3 bottom, 3-4 left */
  u: number;
  speed: number;
  inwardOffset: number;
  driftPhase: number;
  size: number;
  colorIdx: 0 | 1 | 2;
  alpha: number;
}

interface ImpactParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  isStar: boolean;
  rot: number;
  vrot: number;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  fill: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = fill;
  const ir = r * 0.28;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(ir, -ir);
  ctx.lineTo(r, 0);
  ctx.lineTo(ir, ir);
  ctx.lineTo(0, r);
  ctx.lineTo(-ir, ir);
  ctx.lineTo(-r, 0);
  ctx.lineTo(-ir, -ir);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawStrokePolyline(
  ctx: CanvasRenderingContext2D,
  pts: readonly OriasInterpretationPoint[]
) {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.stroke();
}

function drawHelicalRibbon(
  ctx: CanvasRenderingContext2D,
  from: OriasInterpretationPoint,
  to: OriasInterpretationPoint,
  timePhase: number,
  amp: number,
  turns: number,
  phaseOffset: number,
  progress: number
) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  const nx = -dy / len;
  const ny = dx / len;
  const steps = Math.min(64, Math.max(24, Math.round(len / 12)));

  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * progress;
    const env = Math.sin(t * Math.PI);
    const wave = Math.sin(t * Math.PI * 2 * turns - timePhase + phaseOffset) * amp * env;
    const x = from.x + dx * t + nx * wave;
    const y = from.y + dy * t + ny * wave;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function drawSacredImpactSeal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  accent: string,
  secondary: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

  // Outer engraved circle
  ctx.strokeStyle = '#FFD426';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Inner dashed arcane circle
  ctx.strokeStyle = secondary;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.78, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Interlocking Hexagram Star (2 triangles)
  const triR = radius * 0.94;
  ctx.lineWidth = 1.4;
  for (let tri = 0; tri < 2; tri++) {
    ctx.strokeStyle = tri === 0 ? accent : '#FFD426';
    ctx.beginPath();
    for (let v = 0; v < 3; v++) {
      const a = (v * 120 + tri * 60 - 90) * (Math.PI / 180);
      const px = Math.cos(a) * triR;
      const py = Math.sin(a) * triR;
      if (v === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }

  // 12 Radiant Compass Micro-Rays
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const r0 = i % 3 === 0 ? radius * 0.78 : radius * 0.86;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * (radius * 1.12), Math.sin(a) * (radius * 1.12));
    ctx.stroke();
  }

  ctx.restore();
}

function getEdgePoint(u: number, inward: number, w: number, h: number): OriasInterpretationPoint {
  const norm = ((u % 4) + 4) % 4;
  if (norm < 1) {
    return { x: norm * w, y: inward };
  }
  if (norm < 2) {
    return { x: w - inward, y: (norm - 1) * h };
  }
  if (norm < 3) {
    return { x: (1 - (norm - 2)) * w, y: h - inward };
  }
  return { x: inward, y: (1 - (norm - 3)) * h };
}

/**
 * 60fps Viewport Arcane Flow + Live Hover Ley-Tether Canvas
 * Renders braided liquid plasma currents along all 4 screen margins, 84 drifting
 * arcane motes, corner conduit vortices, and a live crackling targeting tether
 * whenever the user hovers an inspectable element.
 */
export function ArcaneViewportFlowCanvas({
  active,
  tone,
  lanternElRef,
}: {
  active: boolean;
  tone: OriasInterpretationTone;
  lanternElRef: RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoveredTargetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = INTERPRETATION_TONE_PALETTES[tone];
    const colors: readonly [string, string, string] = [palette.accent, palette.secondary, '#FFD426'];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(2, window.devicePixelRatio || 1);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const motes: EdgeMote[] = Array.from({ length: 84 }, (_, idx) => ({
      u: (idx / 84) * 4,
      speed: (0.045 + (idx % 7) * 0.011) * (idx % 3 === 0 ? -1 : 1),
      inwardOffset: 8 + ((idx * 17) % 34),
      driftPhase: idx * 0.9,
      size: 1.6 + (idx % 4) * 0.95,
      colorIdx: (idx % 3) as 0 | 1 | 2,
      alpha: 0.42 + (idx % 5) * 0.11,
    }));

    const handlePointerMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        '[data-orias-inspectable="true"]'
      ) as HTMLElement | null;
      hoveredTargetRef.current = el;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    let lastTs = performance.now();

    const drawEdgeWaveRibbon = (
      side: 'top' | 'bottom' | 'left' | 'right',
      timeSec: number,
      baseInset: number,
      amp: number,
      freq: number,
      speed: number,
      color: string,
      lineWidth: number,
      alpha: number
    ) => {
      const isHoriz = side === 'top' || side === 'bottom';
      const span = isHoriz ? width : height;
      const steps = Math.max(48, Math.round(span / 20));

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.beginPath();

      for (let i = 0; i <= steps; i++) {
        const ratio = i / steps;
        const pos = ratio * span;
        const edgeFade = Math.sin(ratio * Math.PI);
        const w1 = Math.sin(ratio * Math.PI * 2 * freq - timeSec * speed) * amp;
        const w2 = Math.cos(ratio * Math.PI * 2 * (freq * 1.7) + timeSec * speed * 1.35) * (amp * 0.45);
        const inset = baseInset + (w1 + w2) * (0.45 + edgeFade * 0.55);

        const x =
          side === 'left' ? inset : side === 'right' ? width - inset : pos;
        const y =
          side === 'top' ? inset : side === 'bottom' ? height - inset : pos;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const t = now * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Braided Harmonic Flowing Plasma Currents along all 4 Viewport Edges
      const sides: readonly ('top' | 'bottom' | 'left' | 'right')[] = [
        'top',
        'bottom',
        'left',
        'right',
      ];
      for (let sIdx = 0; sIdx < sides.length; sIdx++) {
        const side = sides[sIdx];
        const dir = sIdx % 2 === 0 ? 1 : -1;
        // Soft wide glow stream
        drawEdgeWaveRibbon(side, t, 14, 7.5, 2.5, 1.5 * dir, palette.secondary, 10, 0.14);
        drawEdgeWaveRibbon(side, t + 1.4, 18, 9, 2.0, -1.2 * dir, palette.accent, 8, 0.12);
        // Crisp luminous braided filaments
        drawEdgeWaveRibbon(side, t, 13, 6.5, 3.0, 1.8 * dir, palette.accent, 1.9, 0.48);
        drawEdgeWaveRibbon(side, t + 0.8, 16, 8.2, 2.2, -1.6 * dir, palette.secondary, 1.6, 0.52);
        drawEdgeWaveRibbon(side, t + 2.1, 11, 5.2, 3.8, 2.3 * dir, '#FFD426', 1.35, 0.58);
      }

      // 2. Corner Conduit Swirling Plasma Arcs
      const corners: readonly [number, number][] = [
        [24, 24],
        [width - 24, 24],
        [24, height - 24],
        [width - 24, height - 24],
      ];
      for (let cIdx = 0; cIdx < corners.length; cIdx++) {
        const [cx, cy] = corners[cIdx];
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (cIdx % 2 === 0 ? 1.1 : -1.1));
        for (let ring = 0; ring < 2; ring++) {
          ctx.strokeStyle = ring === 0 ? '#FFD426' : palette.secondary;
          ctx.globalAlpha = ring === 0 ? 0.45 : 0.35;
          ctx.lineWidth = ring === 0 ? 1.8 : 1.3;
          ctx.beginPath();
          ctx.arc(0, 0, 26 + ring * 13, 0, Math.PI * 1.15);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Drifting Arcane Perimeter Motes & Mini Stars
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.u = (m.u + m.speed * dt + 4) % 4;
        const inward = m.inwardOffset + Math.sin(t * 2.2 + m.driftPhase) * 9;
        const pt = getEdgePoint(m.u, inward, width, height);
        const col = colors[m.colorIdx];
        const pulse = 0.65 + 0.35 * Math.sin(t * 3.8 + m.driftPhase);

        if (i % 4 === 0) {
          drawFourPointStar(ctx, pt.x, pt.y, m.size * 2.3, t * 0.9 + m.driftPhase, col, m.alpha * pulse);
        } else {
          ctx.save();
          ctx.globalAlpha = m.alpha * pulse;
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, m.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 4. Live Hover Target-Lock Energy Tether (Crystal Ball -> Hovered Inspectable Element!)
      const hoveredEl = hoveredTargetRef.current;
      if (hoveredEl && document.body.contains(hoveredEl)) {
        const tRect = hoveredEl.getBoundingClientRect();
        const lRect = lanternElRef.current?.getBoundingClientRect();
        const fromPt: OriasInterpretationPoint = lRect
          ? { x: lRect.left + lRect.width / 2, y: lRect.top + lRect.height / 2 }
          : { x: width / 2, y: 36 };
        const toPt: OriasInterpretationPoint = {
          x: tRect.left + tRect.width / 2,
          y: tRect.top + tRect.height / 2,
        };

        // Pre-charge braided double-helix tether streaming into the hovered card
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = palette.secondary;
        ctx.lineWidth = 6;
        ctx.globalAlpha = 0.16;
        drawHelicalRibbon(ctx, fromPt, toPt, t * 8, 12, 2.5, 0, 1);

        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 1.65;
        ctx.globalAlpha = 0.58;
        drawHelicalRibbon(ctx, fromPt, toPt, t * 9, 10, 2.8, 0, 1);

        ctx.strokeStyle = '#FFD426';
        ctx.lineWidth = 1.35;
        ctx.globalAlpha = 0.68;
        drawHelicalRibbon(ctx, fromPt, toPt, t * 9, 10, 2.8, Math.PI, 1);

        // Occasional micro pre-charge crackle arc
        const crackleSeed = Math.floor(t * 14);
        const microSegs = buildFractalLightningSegments(fromPt, toPt, crackleSeed, {
          generations: 3,
          displaceRatio: 0.09,
          branchChance: 0.2,
        });
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.1;
        ctx.globalAlpha = 0.55;
        drawStrokePolyline(ctx, microSegs[0].points);

        // Glowing Target-Lock Orbiting Energy Spark Running Along Card Perimeter
        const perim = 2 * (tRect.width + tRect.height);
        for (let b = 0; b < 2; b++) {
          const d = ((t * 360 + b * (perim / 2)) % perim + perim) % perim;
          let bx = tRect.left;
          let by = tRect.top;
          if (d < tRect.width) {
            bx = tRect.left + d;
            by = tRect.top;
          } else if (d < tRect.width + tRect.height) {
            bx = tRect.right;
            by = tRect.top + (d - tRect.width);
          } else if (d < 2 * tRect.width + tRect.height) {
            bx = tRect.right - (d - tRect.width - tRect.height);
            by = tRect.bottom;
          } else {
            bx = tRect.left;
            by = tRect.bottom - (d - 2 * tRect.width - tRect.height);
          }
          drawFourPointStar(ctx, bx, by, 7.5, t * 4, b === 0 ? '#FFD426' : '#49A6F2', 0.92);
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      hoveredTargetRef.current = null;
    };
  }, [active, tone, lanternElRef]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}

/**
 * 60fps Brutal Fractal Lightning Storm + Impact Nova Canvas Engine
 * Renders multi-stage high-voltage spell strikes: muzzle flash on the 3D crystal ball,
 * live re-crackling fractal lightning trunks with recursive forks, helical plasma ribbons,
 * rotating arcane impact seals, concentric shockwaves, and 50+ physics particles!
 */
export function BrutalStrikeCanvas({
  strikes,
}: {
  strikes: readonly ActiveCanvasStrike[];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesByStrikeRef = useRef<Map<number, ImpactParticle[]>>(new Map());
  const strikesRef = useRef<readonly ActiveCanvasStrike[]>(strikes);
  strikesRef.current = strikes;

  useEffect(() => {
    // Seed physics burst particles for any newly added strike
    const activeIds = new Set(strikes.map((s) => s.id));
    for (const key of particlesByStrikeRef.current.keys()) {
      if (!activeIds.has(key)) particlesByStrikeRef.current.delete(key);
    }

    for (const strike of strikes) {
      if (particlesByStrikeRef.current.has(strike.id)) continue;
      const p = INTERPRETATION_TONE_PALETTES[strike.tone];
      const count = strike.isHit ? 54 : 20;
      const list: ImpactParticle[] = [];
      const dx = strike.to.x - strike.from.x;
      const dy = strike.to.y - strike.from.y;

      for (let i = 0; i < count; i++) {
        const alongBeam = strike.isHit && i < 14;
        const tBeam = alongBeam ? 0.12 + (i / 14) * 0.82 : 1;
        const originX = alongBeam ? strike.from.x + dx * tBeam : strike.to.x;
        const originY = alongBeam ? strike.from.y + dy * tBeam : strike.to.y;
        const angle = (i * 2.39996 + strike.id) % (Math.PI * 2);
        const speed = alongBeam
          ? 55 + (i % 5) * 28
          : strike.isHit
            ? 120 + ((i * 37) % 260)
            : 75 + ((i * 29) % 130);
        const paletteChoices = ['#FFD426', '#FFFFFF', p.secondary, p.accent];

        list.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: strike.isHit ? 2.6 + (i % 5) * 1.45 : 2 + (i % 3) * 1.1,
          color: paletteChoices[i % paletteChoices.length],
          life: 0,
          maxLife: strike.isHit ? 0.56 + (i % 4) * 0.08 : 0.36 + (i % 3) * 0.06,
          isStar: i % 3 === 0,
          rot: angle,
          vrot: (i % 2 === 0 ? 1 : -1) * (4 + (i % 4) * 2),
        });
      }
      particlesByStrikeRef.current.set(strike.id, list);
    }
  }, [strikes]);

  useEffect(() => {
    if (strikes.length === 0 || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(2, window.devicePixelRatio || 1);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTs = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const currentStrikes = strikesRef.current;
      for (let sIdx = 0; sIdx < currentStrikes.length; sIdx++) {
        const strike = currentStrikes[sIdx];
        const ageSec = (now - strike.startedAt) / 1000;
        const durationSec = strike.isHit ? 0.68 : 0.46;
        if (ageSec < 0 || ageSec > durationSec) continue;

        const p = INTERPRETATION_TONE_PALETTES[strike.tone];
        const boltLife = Math.max(0, 1 - ageSec / (strike.isHit ? 0.42 : 0.30));
        const reachProgress = Math.min(1, ageSec / 0.085);
        // Regenerate fractal seed every ~38ms for live crackling electricity!
        const crackleTick = Math.floor(ageSec * 26);

        // 1. Muzzle Charge Flare Directly on the 3D Crystal Ball
        if (ageSec < 0.28) {
          const muzzleAlpha = (1 - ageSec / 0.28) * (strike.isHit ? 0.95 : 0.65);
          const muzzleR = (strike.isHit ? 48 : 28) * (0.45 + ageSec * 3.2);
          const mGrad = ctx.createRadialGradient(
            strike.from.x,
            strike.from.y,
            2,
            strike.from.x,
            strike.from.y,
            muzzleR
          );
          mGrad.addColorStop(0, '#FFFFFF');
          mGrad.addColorStop(0.35, '#FFD426');
          mGrad.addColorStop(0.7, p.secondary);
          mGrad.addColorStop(1, 'rgba(82,39,204,0)');

          ctx.save();
          ctx.globalAlpha = muzzleAlpha;
          ctx.fillStyle = mGrad;
          ctx.beginPath();
          ctx.arc(strike.from.x, strike.from.y, muzzleR, 0, Math.PI * 2);
          ctx.fill();
          drawFourPointStar(
            ctx,
            strike.from.x,
            strike.from.y,
            strike.isHit ? 28 * muzzleAlpha : 16 * muzzleAlpha,
            ageSec * 12,
            '#FFFFFF',
            muzzleAlpha
          );
          ctx.restore();
        }

        // 2. Brutal Multi-Stranded Fractal Lightning Storm
        if (boltLife > 0) {
          const tip: OriasInterpretationPoint = {
            x: strike.from.x + (strike.to.x - strike.from.x) * reachProgress,
            y: strike.from.y + (strike.to.y - strike.from.y) * reachProgress,
          };

          const mainSegs = buildFractalLightningSegments(
            strike.from,
            tip,
            strike.id * 17 + crackleTick * 3.1,
            {
              generations: 4,
              displaceRatio: strike.isHit ? 0.22 : 0.16,
              branchChance: strike.isHit ? 0.72 : 0.42,
            }
          );

          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          // Helical Spiraling Plasma Ribbons Wrapping the Beam
          ctx.globalAlpha = boltLife * (strike.isHit ? 0.85 : 0.55);
          ctx.strokeStyle = p.secondary;
          ctx.lineWidth = strike.isHit ? 4.2 : 2.2;
          drawHelicalRibbon(ctx, strike.from, strike.to, ageSec * 36, strike.isHit ? 24 : 13, 3.2, 0, reachProgress);

          if (strike.isHit) {
            ctx.strokeStyle = '#FFD426';
            ctx.lineWidth = 3.2;
            drawHelicalRibbon(ctx, strike.from, strike.to, ageSec * 40, 20, 3.6, Math.PI, reachProgress);
          }

          // Render Primary + Recursive Branches (3 Glow Passes)
          for (let i = 0; i < mainSegs.length; i++) {
            const seg = mainSegs[i];
            const depthScale = seg.depth === 0 ? 1 : seg.depth === 1 ? 0.58 : 0.34;

            // Pass A: Wide luminous bloom
            ctx.globalAlpha = boltLife * (strike.isHit ? 0.34 : 0.24) * depthScale;
            ctx.strokeStyle = p.secondary;
            ctx.lineWidth = (strike.isHit ? 22 : 12) * depthScale;
            drawStrokePolyline(ctx, seg.points);

            // Pass B: High-voltage vibrant core
            ctx.globalAlpha = boltLife * 0.94 * (seg.depth === 2 ? 0.78 : 1);
            ctx.strokeStyle = seg.depth === 1 ? '#FFD426' : p.accent;
            ctx.lineWidth = (strike.isHit ? 6.2 : 3.6) * depthScale;
            drawStrokePolyline(ctx, seg.points);

            // Pass C: Incandescent white-gold filament
            ctx.globalAlpha = boltLife;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = (strike.isHit ? 2.6 : 1.5) * depthScale;
            drawStrokePolyline(ctx, seg.points);
          }

          // Extra Twin & Tertiary Chaotic Lightning Strands on True Interpretation Hits!
          if (strike.isHit) {
            const twinA = buildFractalLightningSegments(
              strike.from,
              tip,
              strike.id * 41 + crackleTick * 5.7 + 9,
              { generations: 4, displaceRatio: 0.28, branchChance: 0.45 }
            );
            const twinB = buildFractalLightningSegments(
              strike.from,
              tip,
              strike.id * 73 + crackleTick * 7.3 + 21,
              { generations: 3, displaceRatio: 0.32, branchChance: 0.3 }
            );

            for (const seg of twinA) {
              const s = seg.depth === 0 ? 1 : 0.5;
              ctx.globalAlpha = boltLife * 0.86 * s;
              ctx.strokeStyle = '#FFD426';
              ctx.lineWidth = 3.2 * s;
              drawStrokePolyline(ctx, seg.points);
              ctx.globalAlpha = boltLife * 0.9 * s;
              ctx.strokeStyle = '#FFFDF0';
              ctx.lineWidth = 1.2 * s;
              drawStrokePolyline(ctx, seg.points);
            }

            ctx.globalAlpha = boltLife * 0.75;
            ctx.strokeStyle = p.secondary;
            ctx.lineWidth = 2.4;
            drawStrokePolyline(ctx, twinB[0].points);
          }

          ctx.restore();
        }

        // 3. Impact Shockwave Nova + Rotating Sacred Arcane Seal (starts once bolt arrives!)
        if (ageSec >= 0.05) {
          const impactAge = ageSec - 0.05;
          const impactNorm = Math.min(1, impactAge / (strike.isHit ? 0.52 : 0.32));
          const easeOut = 1 - Math.pow(1 - impactNorm, 3);
          const fade = Math.max(0, 1 - impactNorm);

          // Blinding Core Impact Flash
          if (impactAge < 0.22) {
            const flashAlpha = (1 - impactAge / 0.22) * (strike.isHit ? 0.92 : 0.55);
            const flashR = (strike.isHit ? 92 : 38) * (0.3 + easeOut * 1.1);
            const fGrad = ctx.createRadialGradient(
              strike.to.x,
              strike.to.y,
              2,
              strike.to.x,
              strike.to.y,
              flashR
            );
            fGrad.addColorStop(0, '#FFFFFF');
            fGrad.addColorStop(0.32, '#FFD426');
            fGrad.addColorStop(0.68, p.secondary);
            fGrad.addColorStop(1, 'rgba(82,39,204,0)');

            ctx.save();
            ctx.globalAlpha = flashAlpha;
            ctx.fillStyle = fGrad;
            ctx.beginPath();
            ctx.arc(strike.to.x, strike.to.y, flashR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Expanding Sacred Hexagram Impact Seal on True Hits
          if (strike.isHit) {
            drawSacredImpactSeal(
              ctx,
              strike.to.x,
              strike.to.y,
              22 + easeOut * 84,
              impactAge * 2.4,
              p.accent,
              p.secondary,
              fade * 0.92
            );
          }

          // Concentric Shockwave Rings
          const ringSpecs = strike.isHit
            ? [
                { r: 16 + easeOut * 118, col: p.accent, w: 3.8 * fade + 0.8, a: fade * 0.88 },
                { r: 10 + easeOut * 88, col: '#FFD426', w: 3.0 * fade + 0.6, a: fade * 0.95 },
                { r: 6 + easeOut * 58, col: p.secondary, w: 2.2 * fade + 0.5, a: fade * 0.85 },
                { r: 4 + easeOut * 36, col: '#FFFFFF', w: 1.8 * fade, a: fade },
              ]
            : [
                { r: 8 + easeOut * 44, col: p.accent, w: 2.2 * fade + 0.4, a: fade * 0.78 },
                { r: 4 + easeOut * 28, col: '#FFD426', w: 1.5 * fade + 0.3, a: fade * 0.72 },
              ];

          for (const ring of ringSpecs) {
            ctx.save();
            ctx.globalAlpha = ring.a;
            ctx.strokeStyle = ring.col;
            ctx.lineWidth = ring.w;
            ctx.beginPath();
            ctx.arc(strike.to.x, strike.to.y, ring.r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }

        // 4. Physics Burst Sparks & Star Shards
        const particles = particlesByStrikeRef.current.get(strike.id);
        if (particles && ageSec >= 0.04) {
          for (let i = 0; i < particles.length; i++) {
            const pt = particles[i];
            pt.life += dt;
            if (pt.life >= pt.maxLife) continue;
            // Smooth aerodynamic drag
            const drag = Math.pow(0.06, dt);
            pt.vx *= drag;
            pt.vy *= drag;
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            pt.rot += pt.vrot * dt;

            const pAlpha = Math.max(0, 1 - pt.life / pt.maxLife);
            if (pt.isStar) {
              drawFourPointStar(ctx, pt.x, pt.y, pt.size * 1.9 * pAlpha + 1.5, pt.rot, pt.color, pAlpha);
            } else {
              ctx.save();
              ctx.globalAlpha = pAlpha;
              ctx.strokeStyle = pt.color;
              ctx.lineWidth = Math.max(1, pt.size * 0.72 * pAlpha);
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(pt.x, pt.y);
              ctx.lineTo(pt.x - pt.vx * 0.032, pt.y - pt.vy * 0.032);
              ctx.stroke();
              ctx.restore();
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [strikes.length > 0]);

  if (strikes.length === 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="orias-interpretation-bolt"
      className="pointer-events-none fixed inset-0 z-[110] h-full w-full"
    />
  );
}
