import { useEffect, useRef } from 'react';
import {
  drawOriasStar4,
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  type BackgroundLayerProps,
} from './shared';

/**
 * StarlightDriftBg — Interactive 60fps Swirling Starlight Sea
 * Lush multi-depth 4-point Orias stars that gracefully part and swirl around
 * your cursor/finger with luminous flare, bursting with supernova sparks on tap.
 */
export function StarlightDriftBg({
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

    const stars = Array.from({ length: 48 }, (_, i) => ({
      x: (((i * 61 + 17) % 100) / 100) * width,
      y: (((i * 37 + 23) % 100) / 100) * height,
      vx: ((i % 5) - 2) * 0.08,
      vy: -0.18 - (i % 4) * 0.09,
      baseR: i % 3 === 0 ? 5.2 + (i % 4) * 1.6 : 2.1 + (i % 3) * 0.9,
      phase: i * 0.72,
      isStar: i % 3 === 0,
      color: palette[i % palette.length],
      flare: 0,
    }));

    const burstSparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      color: string;
    }[] = [];

    let t = 0;
    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      if (shouldAnimate) {
        t += 0.045;
      }

      // Tap/click triggers a radiant supernova star burst
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          for (let k = 0; k < 12; k += 1) {
            const ang = (k / 12) * Math.PI * 2 + p.seed;
            const spd = 1.8 + (k % 3) * 1.1;
            burstSparks.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              r: 3.5 + (k % 3) * 1.8,
              alpha: 1,
              color: palette[k % palette.length],
            });
          }
        }
        p.r += 4.2;
        p.alpha *= 0.92;
        if (p.alpha < 0.03) pulses.splice(i, 1);
      }

      for (const s of stars) {
        if (shouldAnimate) {
          let targetFlare = 0;

          if (interactive && ptr.active) {
            const dx = s.x - ptrX;
            const dy = s.y - ptrY;
            const dist = Math.hypot(dx, dy);
            const radius = ptr.down ? 195 : 145;
            if (dist > 4 && dist < radius) {
              const inf = 1 - dist / radius;
              const swirl = ptr.down ? -0.35 : 0.24;
              // Swirl tangentially + gently part outward
              s.vx += (-dy / dist) * inf * swirl + (dx / dist) * inf * 0.26;
              s.vy += (dx / dist) * inf * swirl + (dy / dist) * inf * 0.26;
              targetFlare = inf;
            }
          }

          for (const p of pulses) {
            const dx = s.x - p.x;
            const dy = s.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 2 && Math.abs(dist - p.r) < 35) {
              s.vx += (dx / dist) * p.alpha * 1.2;
              s.vy += (dy / dist) * p.alpha * 1.2;
              targetFlare = Math.max(targetFlare, p.alpha);
            }
          }

          s.vx = s.vx * 0.96;
          s.vy = s.vy * 0.96 - 0.012;
          s.x += s.vx;
          s.y += s.vy;
          s.flare += (targetFlare - s.flare) * 0.14;

          if (s.x < -16) s.x = width + 16;
          if (s.x > width + 16) s.x = -16;
          if (s.y < -16) s.y = height + 16;
          if (s.y > height + 16) s.y = -16;
        }

        const twinkle = 0.58 + Math.sin(t + s.phase) * 0.32;
        const r = s.baseR * (0.85 + twinkle * 0.25 + s.flare * 0.75);
        const alpha = Math.min(1, twinkle + s.flare * 0.45);

        if (s.isStar || s.flare > 0.35) {
          drawOriasStar4(ctx, s.x, s.y, r, s.flare > 0.5 ? '#FFD426' : s.color, alpha);
        } else {
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.82;
          ctx.beginPath();
          ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      for (let i = burstSparks.length - 1; i >= 0; i -= 1) {
        const sp = burstSparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.95;
        sp.vy *= 0.95;
        sp.alpha *= 0.94;
        if (sp.alpha < 0.04) {
          burstSparks.splice(i, 1);
          continue;
        }
        drawOriasStar4(ctx, sp.x, sp.y, sp.r, sp.color, sp.alpha);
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
