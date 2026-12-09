import { useEffect, useRef } from 'react';
import {
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  type BackgroundLayerProps,
} from './shared';

interface BokehBubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseR: number;
  color: string;
  alpha: number;
  squish: number;
}

interface MiniBubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
}

/**
 * PrismBokehBg — Interactive 60fps Bouncy Frosted-Glass Crystal Bubbles
 * Buoyant translucent crystal orbs that physically squish and bounce away from
 * your cursor or finger, and pop into showers of micro-bubbles when tapped.
 */
export function PrismBokehBg({
  isTwilight,
  animated,
  interactive,
  pointerRef,
  rippleQueueRef,
}: BackgroundLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = getOriasBgPalette(isTwilight);
    const shouldAnimate = shouldRunBgAnimation(animated);
    let { width, height } = setupHiDpiCanvas(canvas, ctx);

    const bubbles: BokehBubble[] = Array.from({ length: 14 }, (_, i) => {
      const baseR = 24 + (i % 5) * 14;
      return {
        x: (((i * 71 + 11) % 92) / 100) * width + 20,
        y: (((i * 43 + 19) % 86) / 100) * height + 20,
        vx: ((i % 2 === 0 ? 1 : -1) * (0.22 + (i % 3) * 0.12)),
        vy: -0.15 - (i % 4) * 0.08,
        r: baseR,
        baseR,
        color: palette[i % palette.length],
        alpha: isTwilight ? 0.34 : 0.28,
        squish: 0,
      };
    });

    const minis: MiniBubble[] = [];
    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      // Tap/click bounces nearby bubbles & pops micro-bubbles
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          for (const b of bubbles) {
            const dx = b.x - p.x;
            const dy = b.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < b.r + 120) {
              const push = (1 - dist / (b.r + 120)) * 5.2;
              const nx = dist > 1 ? dx / dist : 1;
              const ny = dist > 1 ? dy / dist : -1;
              b.vx += nx * push;
              b.vy += ny * push;
              b.squish = 0.28;
            }
          }
          for (let k = 0; k < 10; k += 1) {
            const ang = (k / 10) * Math.PI * 2 + p.seed;
            const spd = 1.4 + (k % 3) * 1.1;
            minis.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 0.5,
              r: 4 + (k % 4) * 2.2,
              color: palette[k % palette.length],
              alpha: 0.85,
            });
          }
        }
        p.r += 4;
        p.alpha *= 0.9;
        if (p.alpha < 0.04) pulses.splice(i, 1);
      }

      for (const b of bubbles) {
        if (shouldAnimate) {
          if (interactive && ptr.active) {
            const dx = b.x - ptrX;
            const dy = b.y - ptrY;
            const dist = Math.hypot(dx, dy);
            const hitRadius = b.r + (ptr.down ? 95 : 65);
            if (dist > 1 && dist < hitRadius) {
              const push = (1 - dist / hitRadius) * (ptr.down ? 0.9 : 0.48);
              b.vx += (dx / dist) * push;
              b.vy += (dy / dist) * push;
              b.squish = Math.min(0.24, b.squish + 0.05);
            }
          }

          b.vx *= 0.985;
          b.vy = b.vy * 0.985 - 0.004;
          const speed = Math.hypot(b.vx, b.vy);
          if (speed > 4.2) {
            b.vx *= 0.92;
            b.vy *= 0.92;
          }
          b.x += b.vx;
          b.y += b.vy;
          b.squish *= 0.88;

          // Soft wrap-around
          if (b.x < -b.r - 12) b.x = width + b.r + 12;
          if (b.x > width + b.r + 12) b.x = -b.r - 12;
          if (b.y < -b.r - 12) b.y = height + b.r + 12;
          if (b.y > height + b.r + 12) b.y = -b.r - 12;
        }

        const rx = b.r * (1 + b.squish * 0.55);
        const ry = b.r * (1 - b.squish * 0.4);

        ctx.save();
        ctx.translate(b.x, b.y);
        const grad = ctx.createRadialGradient(-rx * 0.3, -ry * 0.3, rx * 0.1, 0, 0, rx);
        grad.addColorStop(0, 'rgba(255,255,255,0.65)');
        grad.addColorStop(0.55, `${b.color}38`);
        grad.addColorStop(1, `${b.color}12`);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = isTwilight ? `${b.color}70` : `${b.color}55`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Glossy glass highlight crescent
        ctx.beginPath();
        ctx.arc(-rx * 0.28, -ry * 0.28, rx * 0.34, Math.PI * 1.05, Math.PI * 1.65);
        ctx.strokeStyle = 'rgba(255,255,255,0.72)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }

      // Micro-bubbles from taps
      for (let i = minis.length - 1; i >= 0; i -= 1) {
        const m = minis[i];
        m.x += m.vx;
        m.y += m.vy;
        m.vy -= 0.03;
        m.vx *= 0.96;
        m.alpha *= 0.955;
        if (m.alpha < 0.04) {
          minis.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = m.alpha;
        ctx.fillStyle = `${m.color}44`;
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (shouldAnimate) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onResize = () => {
      ({ width, height } = setupHiDpiCanvas(canvas, ctx));
    };

    renderFrame();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isTwilight, animated, interactive, pointerRef, rippleQueueRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
