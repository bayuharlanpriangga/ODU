import { useEffect, useRef } from 'react';
import {
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  type BackgroundLayerProps,
} from './shared';

interface WaterWave {
  x: number;
  y: number;
  r: number;
  alpha: number;
  color: string;
}

/**
 * CrystalCausticsBg — Interactive 60fps Liquid Crystal Water Pool
 * Luminous rippling caustic light curves that physically trail water ripples behind
 * the cursor/finger and radiate multi-ring interference waves on tap/click.
 */
export function CrystalCausticsBg({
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

    const waves: WaterWave[] = [];
    let lastTrailX = -999;
    let lastTrailY = -999;
    let t = 0;
    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      if (shouldAnimate) {
        t += 0.025;
      }

      // Spawn subtle trailing water ripples as cursor/finger moves across the crystal pool
      if (shouldAnimate && interactive && ptr.active) {
        const moved = Math.hypot(ptrX - lastTrailX, ptrY - lastTrailY);
        if (moved > 32) {
          lastTrailX = ptrX;
          lastTrailY = ptrY;
          if (waves.length < 22) {
            waves.push({
              x: ptrX,
              y: ptrY,
              r: 10,
              alpha: ptr.down ? 0.8 : 0.52,
              color: palette[waves.length % palette.length],
            });
          }
        }
      }

      // Tap/click drops a crystal pebble -> 3 concentric interference ripples
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          for (let k = 0; k < 3; k += 1) {
            waves.push({
              x: p.x,
              y: p.y,
              r: 6 + k * 16,
              alpha: 0.9 - k * 0.18,
              color: palette[k % palette.length],
            });
          }
        }
        p.r += 4;
        p.alpha *= 0.85;
        if (p.alpha < 0.05) pulses.splice(i, 1);
      }

      // Draw shimmering caustic interference mesh lines distorted by active water waves
      const rows = 7;
      const cols = 28;
      for (let r = 0; r < rows; r += 1) {
        const baseY = ((r + 0.7) / rows) * height;
        ctx.beginPath();
        for (let c = 0; c <= cols; c += 1) {
          const sx = (c / cols) * width;
          let sy =
            baseY +
            Math.sin(sx * 0.012 + t + r * 0.9) * 14 +
            Math.cos(sx * 0.02 - t * 0.8 + r) * 7;

          for (const w of waves) {
            const dist = Math.hypot(sx - w.x, sy - w.y);
            const band = Math.abs(dist - w.r);
            if (band < 48) {
              const disp = Math.cos((band / 48) * (Math.PI / 2)) * w.alpha * 18;
              sy += sy >= w.y ? disp : -disp;
            }
          }

          if (c === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = isTwilight
          ? r % 2 === 0
            ? 'rgba(147, 210, 255, 0.24)'
            : 'rgba(167, 139, 250, 0.2)'
          : r % 2 === 0
            ? 'rgba(73, 166, 242, 0.22)'
            : 'rgba(124, 90, 240, 0.16)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Draw expanding liquid crystal rings
      for (let i = waves.length - 1; i >= 0; i -= 1) {
        const w = waves[i];
        ctx.save();
        ctx.globalAlpha = w.alpha;
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFFAA';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(w.x, w.y, Math.max(2, w.r - 4), -Math.PI * 0.8, -Math.PI * 0.2);
        ctx.stroke();
        ctx.restore();

        if (shouldAnimate) {
          w.r += 2.6;
          w.alpha *= 0.962;
          if (w.alpha < 0.025) waves.splice(i, 1);
        }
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
