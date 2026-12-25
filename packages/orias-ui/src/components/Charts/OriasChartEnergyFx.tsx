import { useEffect, useRef } from 'react';

export interface ChartEnergyCurve {
  id: string;
  color: string;
  glow: string;
  points: readonly { x: number; y: number }[];
}

export interface ChartConstellationStar {
  x: number;
  y: number;
  color: string;
}

export interface OriasChartEnergyFxProps {
  mode: 'ribbon-flow' | 'constellation';
  vbWidth: number;
  vbHeight: number;
  /** Curves in SVG viewBox coordinates (for ribbon-flow mode) */
  curves?: readonly ChartEnergyCurve[];
  /** Active hover intersection points in viewBox coordinates to trigger spark bursts */
  burstPoints?: readonly { x: number; y: number; color: string }[];
  /** Unique tick/key incremented whenever a spark burst should fire */
  burstKey?: string | number;
  /** Constellation star coordinates in viewBox space (for constellation mode) */
  stars?: readonly ChartConstellationStar[];
  /** Focused star index or cursor focus in viewBox coords (for constellation mode) */
  focusPoint?: { x: number; y: number } | null;
  /** Regression / diagonal ray endpoints in viewBox coords (for constellation mode) */
  ray?: { x1: number; y1: number; x2: number; y2: number } | null;
  /** Newly added star point to fire golden shockwave burst */
  conjurePoint?: { x: number; y: number; key: number } | null;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
  isStar: boolean;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  color: string;
}

function drawFourStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = r * 0.26;
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function samplePolyline(
  pts: readonly { x: number; y: number }[],
  t: number
): { x: number; y: number } | null {
  if (pts.length === 0) return null;
  if (pts.length === 1) return pts[0];
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (pts.length - 1);
  const idx = Math.min(pts.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  const p0 = pts[idx];
  const p1 = pts[idx + 1];
  return {
    x: p0.x + (p1.x - p0.x) * frac,
    y: p0.y + (p1.y - p0.y) * frac,
  };
}

/**
 * OriasChartEnergyFx — 60fps High-DPI Living Energy & Constellation Overlay for Charts.
 * - `ribbon-flow`: glides luminous starlight comets along chart curves & sparks on crosshair hits.
 * - `constellation`: sends prism comet rays along regression/diagonal lines, draws magnetic
 *   constellation threads to nearest stars on hover, and triggers golden shockwave bursts on add.
 */
export function OriasChartEnergyFx({
  mode,
  vbWidth,
  vbHeight,
  curves = [],
  burstPoints = [],
  burstKey,
  stars = [],
  focusPoint = null,
  ray = null,
  conjurePoint = null,
}: OriasChartEnergyFxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const curvesRef = useRef(curves);
  const starsRef = useRef(stars);
  const focusRef = useRef(focusPoint);
  const rayRef = useRef(ray);
  const sparksRef = useRef<Spark[]>([]);
  const wavesRef = useRef<Shockwave[]>([]);

  curvesRef.current = curves;
  starsRef.current = stars;
  focusRef.current = focusPoint;
  rayRef.current = ray;

  // Fire subtle prism sparks whenever crosshair snaps to a new column/bin
  useEffect(() => {
    if (!burstPoints.length || burstKey === undefined || burstKey === null) return;
    const sparks = sparksRef.current;
    for (const bp of burstPoints) {
      for (let i = 0; i < 6; i++) {
        if (sparks.length > 90) break;
        const a = Math.random() * Math.PI * 2;
        const spd = 22 + Math.random() * 54;
        sparks.push({
          x: bp.x,
          y: bp.y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 14,
          r: i === 0 ? 4.4 : 1.7 + Math.random() * 1.8,
          life: 0,
          maxLife: 280 + Math.random() * 240,
          color: i % 2 === 0 ? '#FFD426' : bp.color,
          isStar: i === 0,
        });
      }
    }
  }, [burstKey]);

  // Fire golden star-conjure burst when a new point is added on Scatter
  useEffect(() => {
    if (!conjurePoint) return;
    wavesRef.current.push({
      x: conjurePoint.x,
      y: conjurePoint.y,
      r: 4,
      maxR: 38,
      life: 0,
      maxLife: 560,
      color: '#FFD426',
    });
    const sparks = sparksRef.current;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + Math.random() * 0.25;
      const spd = 34 + Math.random() * 76;
      sparks.push({
        x: conjurePoint.x,
        y: conjurePoint.y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: i % 3 === 0 ? 5.2 : 2 + Math.random() * 2.2,
        life: 0,
        maxLife: 380 + Math.random() * 320,
        color: i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#49A6F2' : '#7C5AF0',
        isStar: i % 3 === 0,
      });
    }
  }, [conjurePoint?.key]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cssW = canvas.clientWidth || vbWidth;
    let cssH = canvas.clientHeight || vbHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = Math.max(100, canvas.clientWidth || vbWidth);
      cssH = Math.max(60, canvas.clientHeight || vbHeight);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    };
    resize();

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    const tick = (now: number) => {
      const dt = Math.min(34, Math.max(8, now - lastTime));
      const dtSec = dt / 1000;
      lastTime = now;

      const sx = cssW / vbWidth;
      const sy = cssH / vbHeight;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      if (mode === 'ribbon-flow') {
        const activeCurves = curvesRef.current;
        for (let cIdx = 0; cIdx < activeCurves.length; cIdx++) {
          const curve = activeCurves[cIdx];
          if (curve.points.length < 2) continue;

          // 2 staggered luminous starlight comets gliding along each curve
          for (let bead = 0; bead < 2; bead++) {
            const speed = 0.00018 + cIdx * 0.000025;
            const t = (now * speed + bead * 0.5 + cIdx * 0.27) % 1;
            const head = samplePolyline(curve.points, t);
            if (!head) continue;

            // Soft luminous comet wake trailing behind
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let tail = 6; tail >= 1; tail--) {
              const tt = t - tail * 0.015;
              if (tt < 0) continue;
              const tp = samplePolyline(curve.points, tt);
              if (!tp) continue;
              const fade = (1 - tail / 7) * 0.42;
              const rad = (5.4 - tail * 0.55) * sx;
              ctx.fillStyle = curve.glow;
              ctx.globalAlpha = fade;
              ctx.beginPath();
              ctx.arc(tp.x * sx, tp.y * sy, Math.max(1.2, rad), 0, Math.PI * 2);
              ctx.fill();
            }

            // Radiant comet head orb + white core
            const hx = head.x * sx;
            const hy = head.y * sy;
            const haloR = Math.max(7, 10.5 * sx);
            const grad = ctx.createRadialGradient(hx, hy, 0.5, hx, hy, haloR);
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(0.35, curve.glow);
            grad.addColorStop(0.75, curve.color);
            grad.addColorStop(1, 'rgba(110, 66, 238, 0)');
            ctx.fillStyle = grad;
            ctx.globalAlpha = 0.92;
            ctx.beginPath();
            ctx.arc(hx, hy, haloR, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.globalAlpha = 0.98;
            ctx.beginPath();
            ctx.arc(hx, hy, Math.max(2, 2.6 * sx), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      } else if (mode === 'constellation') {
        // 1) Shimmering prism energy pulse gliding along the regression / Q-Q ray
        const activeRay = rayRef.current;
        if (activeRay) {
          const t = (now * 0.00032) % 1;
          const rx = activeRay.x1 + (activeRay.x2 - activeRay.x1) * t;
          const ry = activeRay.y1 + (activeRay.y2 - activeRay.y1) * t;
          const hx = rx * sx;
          const hy = ry * sy;

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const grad = ctx.createRadialGradient(hx, hy, 1, hx, hy, Math.max(10, 15 * sx));
          grad.addColorStop(0, '#FFFFFF');
          grad.addColorStop(0.32, '#FFD426');
          grad.addColorStop(0.68, '#49A6F2');
          grad.addColorStop(1, 'rgba(110, 66, 238, 0)');
          ctx.fillStyle = grad;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.arc(hx, hy, Math.max(10, 15 * sx), 0, Math.PI * 2);
          ctx.fill();
          drawFourStar(ctx, hx, hy, Math.max(4.5, 6 * sx), '#FFFFFF', 0.9);
          ctx.restore();
        }

        // 2) Magnetic constellation starlight tethers linking focused point to 4 nearest stars
        const fp = focusRef.current;
        const allStars = starsRef.current;
        if (fp && allStars.length > 0) {
          const nearest = allStars
            .map((s) => ({
              s,
              d: Math.hypot(s.x - fp.x, s.y - fp.y),
            }))
            .filter((item) => item.d > 2 && item.d < 175)
            .sort((a, b) => a.d - b.d)
            .slice(0, 4);

          ctx.save();
          for (const item of nearest) {
            const alpha = Math.max(0.12, (1 - item.d / 175) * 0.62);
            const x0 = fp.x * sx;
            const y0 = fp.y * sy;
            const x1 = item.s.x * sx;
            const y1 = item.s.y * sy;

            const lineGrad = ctx.createLinearGradient(x0, y0, x1, y1);
            lineGrad.addColorStop(0, '#FFD426');
            lineGrad.addColorStop(0.5, '#49A6F2');
            lineGrad.addColorStop(1, item.s.color);

            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = 1.5;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();

            // Midpoint starlight bead
            const mx = (x0 + x1) * 0.5;
            const my = (y0 + y1) * 0.5;
            ctx.fillStyle = '#FFFFFF';
            ctx.globalAlpha = alpha * 0.9;
            ctx.beginPath();
            ctx.arc(mx, my, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // Render active expanding shockwaves
      const waves = wavesRef.current;
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.life += dt;
        if (w.life >= w.maxLife) {
          waves.splice(i, 1);
          continue;
        }
        const p = w.life / w.maxLife;
        const rad = (w.r + (w.maxR - w.r) * (1 - Math.pow(1 - p, 3))) * sx;
        ctx.save();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = Math.max(1, 2.5 * (1 - p));
        ctx.globalAlpha = (1 - p) * 0.85;
        ctx.beginPath();
        ctx.arc(w.x * sx, w.y * sy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Render active sparks
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        const p = sp.life / sp.maxLife;
        sp.vx *= 0.94;
        sp.vy = sp.vy * 0.94 - 8 * dtSec;
        sp.x += sp.vx * dtSec;
        sp.y += sp.vy * dtSec;

        const alpha = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;
        const px = sp.x * sx;
        const py = sp.y * sy;
        if (sp.isStar) {
          drawFourStar(ctx, px, py, sp.r * sx * (1 - p * 0.35), sp.color, alpha);
        } else {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = sp.color;
          ctx.globalAlpha = alpha * 0.9;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(1, sp.r * sx * (1 - p * 0.4)), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [mode, vbWidth, vbHeight]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 w-full h-full"
    />
  );
}
