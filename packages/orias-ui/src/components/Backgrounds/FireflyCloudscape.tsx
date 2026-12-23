import { useEffect, useRef } from 'react';
import { blitGlowOrb } from '../../lib/utils/canvasRuntime';
import {
  drawOriasStar4,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  startBackgroundLoop,
  type BackgroundLayerProps,
} from './shared';

/**
 * FireflyCloudscapeBg — Interactive 60fps Playful Enchanted Firefly Meadow
 * Soft pastel horizon clouds + curious Citrine & Ice-Blue fairy fireflies that
 * playfully flock and orbit around your cursor/finger, and scatter in a sparkling
 * starburst when tapped.
 */
export function FireflyCloudscapeBg({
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

    const shouldAnimate = shouldRunBgAnimation(animated);
    let { width, height } = setupHiDpiCanvas(canvas, ctx);

    const flies = Array.from({ length: 26 }, (_, i) => ({
      x: (((i * 59 + 13) % 92) / 100) * width + 16,
      y: (((i * 41 + 17) % 82) / 100) * height + 16,
      vx: ((i % 2 === 0 ? 1 : -1) * 0.3),
      vy: ((i % 3) - 1) * 0.22,
      phase: i * 0.9,
      orbitSign: i % 2 === 0 ? 1 : -1,
      size: 2.8 + (i % 4) * 1.1,
      color: i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#49A6F2' : '#7C5AF0',
      excited: 0,
    }));

    let t = 0;

    // Cache the 3 horizon cloud radial gradients on resize (0 gradient allocs per frame!)
    let cloudCache: { x: number; y: number; rx: number; ry: number; grad: CanvasGradient }[] = [];
    const buildCloudCache = () => {
      const defs = [
        { x: width * 0.16, y: height * 0.93, rx: width * 0.24, ry: 58, c: isTwilight ? 'rgba(73,166,242,0.16)' : 'rgba(147,210,255,0.34)' },
        { x: width * 0.52, y: height * 0.96, rx: width * 0.3, ry: 68, c: isTwilight ? 'rgba(124,90,240,0.18)' : 'rgba(255,255,255,0.72)' },
        { x: width * 0.86, y: height * 0.92, rx: width * 0.24, ry: 56, c: isTwilight ? 'rgba(255,212,38,0.12)' : 'rgba(255,236,166,0.32)' },
      ];
      cloudCache = defs.map((cl) => {
        const grad = ctx.createRadialGradient(cl.x, cl.y, 6, cl.x, cl.y, Math.max(12, cl.rx));
        grad.addColorStop(0, cl.c);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        return { x: cl.x, y: cl.y, rx: cl.rx, ry: cl.ry, grad };
      });
    };
    buildCloudCache();

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      if (shouldAnimate) {
        t += 0.04;
      }

      // Soft pastel cloud pillows (cached gradients)
      for (let i = 0; i < cloudCache.length; i += 1) {
        const cl = cloudCache[i];
        ctx.fillStyle = cl.grad;
        ctx.beginPath();
        ctx.ellipse(cl.x, cl.y, cl.rx, cl.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Tap/click playfully scatters fireflies outward
      ctx.strokeStyle = '#FFD426';
      ctx.lineWidth = 1.8;
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          for (let fIdx = 0; fIdx < flies.length; fIdx += 1) {
            const f = flies[fIdx];
            const dx = f.x - p.x;
            const dy = f.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 52900) {
              const dist = Math.sqrt(distSq);
              const push = (1 - dist / 230) * 5.2;
              f.vx += (dx / (dist || 1)) * push;
              f.vy += (dy / (dist || 1)) * push;
              f.excited = 1;
            }
          }
        }
        ctx.globalAlpha = p.alpha * 0.65;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();

        p.r += 4.3;
        p.alpha *= 0.92;
        if (p.alpha < 0.03) pulses.splice(i, 1);
      }
      ctx.globalAlpha = 1;

      // Update & draw dancing fireflies (sprite-blitted halos — 0 radial gradients per frame!)
      for (let i = 0; i < flies.length; i += 1) {
        const f = flies[i];
        if (shouldAnimate) {
          if (interactive && ptr.active) {
            const dx = ptrX - f.x;
            const dy = ptrY - f.y;
            const radius = ptr.down ? 260 : 210;
            const distSq = dx * dx + dy * dy;
            if (distSq < radius * radius && distSq > 676) {
              const dist = Math.sqrt(distSq);
              const inf = 1 - dist / radius;
              const attract = ptr.down ? 0.14 : 0.075;
              const orbit = 0.09 * f.orbitSign;
              f.vx += (dx / dist) * inf * attract + (-dy / dist) * inf * orbit;
              f.vy += (dy / dist) * inf * attract + (dx / dist) * inf * orbit;
              if (inf > f.excited) f.excited = inf;
            } else if (distSq <= 676 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              f.vx -= (dx / dist) * 0.16;
              f.vy -= (dy / dist) * 0.16;
            }
          }

          f.vx = f.vx * 0.96 + Math.cos(t * 0.7 + f.phase) * 0.04;
          f.vy = f.vy * 0.96 + Math.sin(t * 0.9 + f.phase) * 0.04;

          if (f.vx * f.vx + f.vy * f.vy > 12.96) {
            f.vx *= 0.92;
            f.vy *= 0.92;
          }

          f.x += f.vx;
          f.y += f.vy;
          f.excited *= 0.95;

          if (f.x < -14) f.x = width + 14;
          if (f.x > width + 14) f.x = -14;
          if (f.y < -14) f.y = height + 14;
          if (f.y > height + 14) f.y = -14;
        }

        const pulse = 0.62 + Math.sin(t * 1.4 + f.phase) * 0.35;
        blitGlowOrb(ctx, f.x, f.y, f.size * (1.2 + f.excited * 0.85) * pulse, f.color, 0.88, true);

        if (f.excited > 0.35) {
          drawOriasStar4(ctx, f.x, f.y, f.size * 1.9, '#FFD426', 0.95);
        }
      }
      ctx.globalAlpha = 1;
    };

    const onResize = () => {
      ({ width, height } = setupHiDpiCanvas(canvas, ctx));
      buildCloudCache();
      if (!shouldAnimate) renderFrame();
    };

    const stopLoop = startBackgroundLoop(canvas, renderFrame, shouldAnimate, 45);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      stopLoop();
    };
  }, [isTwilight, animated, interactive, pointerRef, rippleQueueRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
