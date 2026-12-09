import { useEffect, useRef } from 'react';
import {
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  type BackgroundLayerProps,
} from './shared';

const RUNES = ['✦', '✧', '☾', '☉', '◈', '❖', '⚹', '⊹'] as const;

/**
 * ArcaneRuneSnowBg — Interactive 60fps Wind-Swept Enchanted Rune Flakes
 * Glowing astronomical runes drift down like magical snow, catching real directional
 * wind gusts from your cursor/finger swipe velocity and swirling upward on tap.
 */
export function ArcaneRuneSnowBg({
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

    const flakes = Array.from({ length: 30 }, (_, i) => ({
      x: (((i * 67 + 15) % 96) / 100) * width + 10,
      y: (((i * 31 + 11) % 96) / 100) * height,
      vx: ((i % 3) - 1) * 0.18,
      vy: 0.42 + (i % 4) * 0.18,
      rot: (i * 0.6) % (Math.PI * 2),
      vRot: (i % 2 === 0 ? 1 : -1) * 0.012,
      size: 13 + (i % 5) * 3,
      glyph: RUNES[i % RUNES.length],
      color: palette[i % palette.length],
      phase: i * 0.85,
      glow: 0,
    }));

    let t = 0;
    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      if (shouldAnimate) {
        t += 0.03;
      }

      // Tap/click triggers an upward magical snow whirlwind!
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          for (const f of flakes) {
            const dx = f.x - p.x;
            const dy = f.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220) {
              const inf = 1 - dist / 220;
              f.vx += (dx / (dist || 1)) * inf * 4.5;
              f.vy -= 2.8 + inf * 3.5;
              f.vRot += (f.vRot >= 0 ? 1 : -1) * inf * 0.22;
              f.glow = 1;
            }
          }
        }
        ctx.strokeStyle = `rgba(147, 210, 255, ${(p.alpha * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();

        p.r += 4.2;
        p.alpha *= 0.91;
        if (p.alpha < 0.03) pulses.splice(i, 1);
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const f of flakes) {
        if (shouldAnimate) {
          if (interactive && ptr.active) {
            const dx = f.x - ptrX;
            const dy = f.y - ptrY;
            const dist = Math.hypot(dx, dy);
            const radius = ptr.down ? 190 : 145;
            if (dist > 4 && dist < radius) {
              const inf = 1 - dist / radius;
              // Real directional wind gust from cursor/finger motion + gentle parting
              f.vx += ptr.vx * 0.14 * inf + (dx / dist) * inf * 0.35;
              f.vy += ptr.vy * 0.14 * inf + (dy / dist) * inf * 0.22 - 0.12 * inf;
              f.vRot += (ptr.vx >= 0 ? 1 : -1) * inf * 0.035;
              f.glow = Math.max(f.glow, inf);
            }
          }

          f.vx = f.vx * 0.96 + Math.sin(t + f.phase) * 0.025;
          f.vy = f.vy * 0.95 + 0.032; // Gentle snowfall gravity
          f.vRot *= 0.96;
          if (Math.abs(f.vRot) < 0.008) f.vRot = f.vRot >= 0 ? 0.008 : -0.008;

          f.x += f.vx;
          f.y += f.vy;
          f.rot += f.vRot;
          f.glow *= 0.94;

          if (f.y > height + 24) {
            f.y = -20;
            f.x = ((f.x + width) % width);
          }
          if (f.y < -36) f.y = height + 16;
          if (f.x < -24) f.x = width + 24;
          if (f.x > width + 24) f.x = -24;
        }

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.font = `700 ${Math.round(f.size * (1 + f.glow * 0.32))}px ui-sans-serif, system-ui, sans-serif`;
        ctx.fillStyle = f.glow > 0.45 ? '#FFD426' : f.color;
        ctx.globalAlpha = Math.min(1, (isTwilight ? 0.65 : 0.56) + f.glow * 0.44);
        ctx.fillText(f.glyph, 0, 0);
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
