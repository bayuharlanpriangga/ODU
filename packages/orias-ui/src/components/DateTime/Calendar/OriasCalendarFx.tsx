import { useEffect, useRef } from 'react';

export interface OriasCalendarFxProps {
  /** Increments on month/year transition to launch directional 60fps starlight prism sweep */
  sweepTick: number;
  sweepDir: 'next' | 'prev' | null;
  /** Fires localized crystal spark burst when a date cell is selected */
  selectBurst: { xPct: number; yPct: number; key: number } | null;
}

interface CalSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  color: string;
  isStar: boolean;
}

function drawStar4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = r * 0.25;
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

const COLORS = ['#FFD426', '#7C5AF0', '#49A6F2', '#93D2FF', '#FFFFFF'] as const;

/**
 * OriasCalendarFx — 60fps High-DPI Starlight Prism Sweep & Date-Select Crystal Spark Engine.
 * Zero DOM sticker clutter: renders smooth directional stardust waves on month/year turn
 * and crisp radial sparklets when a date crystal tile is clicked.
 */
export function OriasCalendarFx({
  sweepTick,
  sweepDir,
  selectBurst,
}: OriasCalendarFxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<CalSpark[]>([]);
  const sweepRef = useRef<{ progress: number; dir: 1 | -1 } | null>(null);
  const rafRef = useRef<number>(0);

  const ensureLoop = () => {
    if (rafRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      sparksRef.current = [];
      sweepRef.current = null;
      return;
    }

    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(34, Math.max(8, now - last));
      const dtSec = dt / 1000;
      last = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(120, canvas.clientWidth || 280);
      const h = Math.max(120, canvas.clientHeight || 240);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 1) Translucent directional prism wind veil on month/year page turn
      const sw = sweepRef.current;
      if (sw) {
        sw.progress += dt / 420;
        if (sw.progress >= 1) {
          sweepRef.current = null;
        } else {
          const p = sw.progress;
          const xCenter = sw.dir === 1 ? w * (1.15 - p * 1.35) : w * (-0.15 + p * 1.35);
          const bandW = w * 0.44;
          const grad = ctx.createLinearGradient(xCenter - bandW / 2, 0, xCenter + bandW / 2, 0);
          grad.addColorStop(0, 'rgba(124, 90, 240, 0)');
          grad.addColorStop(0.32, 'rgba(124, 90, 240, 0.14)');
          grad.addColorStop(0.55, 'rgba(73, 166, 242, 0.2)');
          grad.addColorStop(0.76, 'rgba(255, 212, 38, 0.18)');
          grad.addColorStop(1, 'rgba(255, 212, 38, 0)');
          ctx.save();
          ctx.globalAlpha = Math.sin(p * Math.PI);
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }
      }

      // 2) Update & draw 4-point Orias stars & luminous orbs
      const list = sparksRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const s = list[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          list.splice(i, 1);
          continue;
        }
        const p = s.life / s.maxLife;
        s.vx *= 0.94;
        s.vy = s.vy * 0.94 - 14 * dtSec;
        s.x += s.vx * dtSec;
        s.y += s.vy * dtSec;
        s.rot += s.vRot * dtSec;

        const alpha = p < 0.18 ? p / 0.18 : Math.pow(1 - (p - 0.18) / 0.82, 1.3);
        if (s.isStar) {
          drawStar4(ctx, s.x, s.y, s.size * (0.65 + 0.55 * Math.sin(p * Math.PI)), s.rot, s.color, alpha);
        } else {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const g = ctx.createRadialGradient(s.x, s.y, 0.2, s.x, s.y, s.size * 2.4);
          g.addColorStop(0, '#FFFFFF');
          g.addColorStop(0.45, s.color);
          g.addColorStop(1, 'rgba(124, 90, 240, 0)');
          ctx.fillStyle = g;
          ctx.globalAlpha = alpha * 0.9;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (sweepRef.current || list.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (sweepTick <= 0 || !sweepDir) return;
    const canvas = canvasRef.current;
    const w = canvas?.clientWidth || 280;
    const h = canvas?.clientHeight || 240;
    const dir = sweepDir === 'next' ? 1 : -1;
    sweepRef.current = { progress: 0, dir };

    for (let i = 0; i < 20; i++) {
      sparksRef.current.push({
        x: dir === 1 ? w * (0.35 + Math.random() * 0.6) : w * (0.05 + Math.random() * 0.6),
        y: h * (0.08 + Math.random() * 0.84),
        vx: -dir * (48 + Math.random() * 88),
        vy: -14 - Math.random() * 30,
        size: i % 3 === 0 ? 4.8 + Math.random() * 3.4 : 1.9 + Math.random() * 2,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 5,
        life: 0,
        maxLife: 360 + Math.random() * 280,
        color: COLORS[i % COLORS.length],
        isStar: i % 3 === 0,
      });
    }
    ensureLoop();
  }, [sweepTick, sweepDir]);

  useEffect(() => {
    if (!selectBurst) return;
    const canvas = canvasRef.current;
    const w = canvas?.clientWidth || 280;
    const h = canvas?.clientHeight || 240;
    const bx = (selectBurst.xPct / 100) * w;
    const by = (selectBurst.yPct / 100) * h;

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + Math.random() * 0.25;
      const spd = 28 + Math.random() * 64;
      sparksRef.current.push({
        x: bx,
        y: by,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 10,
        size: i % 3 === 0 ? 5.4 : 2 + Math.random() * 1.8,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 6,
        life: 0,
        maxLife: 320 + Math.random() * 220,
        color: i % 2 === 0 ? '#FFD426' : i % 3 === 0 ? '#49A6F2' : '#7C5AF0',
        isStar: i % 3 === 0,
      });
    }
    ensureLoop();
  }, [selectBurst?.key]);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 w-full h-full"
    />
  );
}
