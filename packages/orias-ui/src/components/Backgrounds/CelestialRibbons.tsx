import { useEffect, useRef } from 'react';
import {
  drawOriasStar4,
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  startBackgroundLoop,
  type BackgroundLayerProps,
} from './shared';

/**
 * CelestialRibbonsBg — Interactive 60fps Magic Silk Harp Ribbons
 * Translucent prismatic silk waves that physically bend, stretch, and vibrate
 * like enchanted harp strings when swept by a cursor or finger, and chime with
 * radiant prism shockwaves & stardust on click/tap.
 */
export function CelestialRibbonsBg({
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

    const SEGMENTS = 36;
    const RIBBON_COUNT = 5;
    const ribbons = Array.from({ length: RIBBON_COUNT }, (_, idx) => ({
      baseYRatio: 0.18 + idx * 0.16,
      phase: idx * 1.15,
      freq: 0.011 + idx * 0.0024,
      amp: 16 + (idx % 3) * 8,
      thickness: 22 + (idx % 2) * 14,
      color: palette[idx % palette.length],
      offsets: new Float32Array(SEGMENTS + 1),
      vels: new Float32Array(SEGMENTS + 1),
    }));

    const sparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      color: string;
    }[] = [];

    const ptsX = new Float32Array(SEGMENTS + 1);
    const ptsY = new Float32Array(SEGMENTS + 1);
    let ribbonGrads: CanvasGradient[] = [];

    const buildRibbonGrads = () => {
      ribbonGrads = ribbons.map((rb, idx) => {
        const baseY = rb.baseYRatio * height;
        const grad = ctx.createLinearGradient(0, baseY - 40, width, baseY + 40);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.22, `${rb.color}38`);
        grad.addColorStop(0.55, `${rb.color}52`);
        grad.addColorStop(0.85, `${palette[(idx + 2) % palette.length]}36`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        return grad;
      });
    };
    buildRibbonGrads();

    let t = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      if (shouldAnimate) {
        t += 0.022;
      }

      // Process tap/click pulses -> strum every ribbon with a harmonic pluck!
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          for (const rb of ribbons) {
            const baseY = rb.baseYRatio * height;
            const dy = baseY - p.y;
            const dir = dy >= 0 ? 1 : -1;
            const colIdx = Math.max(0, Math.min(SEGMENTS, Math.round((p.x / width) * SEGMENTS)));
            for (let s = 0; s <= SEGMENTS; s += 1) {
              const distIdx = Math.abs(s - colIdx);
              if (distIdx < 8) {
                rb.vels[s] += dir * (1 - distIdx / 8) * 9.5;
              }
            }
          }
          // Shower stardust sparks at tap point
          for (let k = 0; k < 10; k += 1) {
            const ang = (k / 10) * Math.PI * 2 + p.seed;
            const spd = 1.6 + (k % 3) * 1.1;
            sparks.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              r: 3 + (k % 3) * 1.4,
              alpha: 0.95,
              color: palette[k % palette.length],
            });
          }
        }
        // Subtle prism chord ring
        ctx.strokeStyle = `rgba(255, 212, 38, ${(p.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();

        p.r += 4.6;
        p.alpha *= 0.92;
        if (p.alpha < 0.03) pulses.splice(i, 1);
      }

      // Update & draw each magic silk ribbon (cached gradients + preallocated Float32Array)
      for (let rbIdx = 0; rbIdx < ribbons.length; rbIdx += 1) {
        const rb = ribbons[rbIdx];
        const baseY = rb.baseYRatio * height;

        if (shouldAnimate) {
          for (let s = 0; s <= SEGMENTS; s += 1) {
            const sx = (s / SEGMENTS) * width;
            const sy = baseY + Math.sin(sx * rb.freq + t + rb.phase) * rb.amp + rb.offsets[s];

            if (interactive && ptr.active) {
              const dx = sx - ptrX;
              const dy = sy - ptrY;
              const radius = ptr.down ? 165 : 120;
              const distSq = dx * dx + dy * dy;
              if (distSq < radius * radius) {
                const dist = Math.sqrt(distSq);
                const influence = 1 - dist / radius;
                const pushY =
                  Math.abs(ptr.vy) > 0.05
                    ? ptr.vy * 2.4 * influence
                    : (dy >= 0 ? 1 : -1) * influence * (ptr.down ? 4.2 : 2.1);
                rb.vels[s] += pushY * 0.65;

                if (sparks.length < 48 && Math.random() < influence * 0.16) {
                  sparks.push({
                    x: sx,
                    y: sy,
                    vx: (Math.random() - 0.5) * 1.4,
                    vy: -0.6 - Math.random() * 1.2,
                    r: 2.8 + Math.random() * 2.2,
                    alpha: 0.85,
                    color: rb.color,
                  });
                }
              }
            }

            const left = s > 0 ? rb.offsets[s - 1] : 0;
            const right = s < SEGMENTS ? rb.offsets[s + 1] : 0;
            const waveForce = (left + right - 2 * rb.offsets[s]) * 0.16;
            const springForce = -rb.offsets[s] * 0.048;
            rb.vels[s] = (rb.vels[s] + waveForce + springForce) * 0.91;
          }

          for (let s = 0; s <= SEGMENTS; s += 1) {
            rb.offsets[s] = Math.max(-95, Math.min(95, rb.offsets[s] + rb.vels[s]));
          }
        }

        for (let s = 0; s <= SEGMENTS; s += 1) {
          const sx = (s / SEGMENTS) * width;
          ptsX[s] = sx;
          ptsY[s] = baseY + Math.sin(sx * rb.freq + t + rb.phase) * rb.amp + rb.offsets[s];
        }

        const halfT = rb.thickness * 0.5;
        ctx.beginPath();
        ctx.moveTo(ptsX[0], ptsY[0] - halfT);
        for (let s = 1; s <= SEGMENTS; s += 1) {
          ctx.quadraticCurveTo(
            ptsX[s - 1],
            ptsY[s - 1] - halfT,
            (ptsX[s - 1] + ptsX[s]) * 0.5,
            (ptsY[s - 1] + ptsY[s]) * 0.5 - halfT
          );
        }
        ctx.lineTo(ptsX[SEGMENTS], ptsY[SEGMENTS] + halfT);
        for (let s = SEGMENTS - 1; s >= 0; s -= 1) {
          ctx.quadraticCurveTo(
            ptsX[s + 1],
            ptsY[s + 1] + halfT,
            (ptsX[s + 1] + ptsX[s]) * 0.5,
            (ptsY[s + 1] + ptsY[s]) * 0.5 + halfT
          );
        }
        ctx.closePath();
        ctx.fillStyle = ribbonGrads[rbIdx];
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(ptsX[0], ptsY[0]);
        for (let s = 1; s <= SEGMENTS; s += 1) {
          ctx.quadraticCurveTo(
            ptsX[s - 1],
            ptsY[s - 1],
            (ptsX[s - 1] + ptsX[s]) * 0.5,
            (ptsY[s - 1] + ptsY[s]) * 0.5
          );
        }
        ctx.strokeStyle = isTwilight ? `${rb.color}AA` : `${rb.color}88`;
        ctx.lineWidth = 1.65;
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.97;
        sp.vy *= 0.97;
        sp.alpha *= 0.94;
        if (sp.alpha < 0.04) {
          sparks.splice(i, 1);
          continue;
        }
        drawOriasStar4(ctx, sp.x, sp.y, sp.r, sp.color, sp.alpha);
      }
    };

    const onResize = () => {
      ({ width, height } = setupHiDpiCanvas(canvas, ctx));
      buildRibbonGrads();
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
