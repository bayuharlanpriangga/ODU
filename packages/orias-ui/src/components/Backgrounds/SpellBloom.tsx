import { useEffect, useRef } from 'react';
import {
  drawOriasStar4,
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  type BackgroundLayerProps,
} from './shared';

interface CrystalPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  size: number;
  color: string;
  alpha: number;
  life: number; // -1 for persistent ambient petal, >0 for burst petal
}

interface BloomFlower {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  alpha: number;
  color: string;
  accent: string;
}

/**
 * SpellBloomBg — Interactive 60fps Crystal Petal Garden & Tap-to-Bloom Flowers
 * Floating faceted crystal petals swirl in enchanting wind vortices around your
 * cursor or finger, and every click/tap blooms a luminous 6-petal crystal flower
 * that gently unfolds and releases shimmering petals outward.
 */
export function SpellBloomBg({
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

    const petals: CrystalPetal[] = Array.from({ length: 28 }, (_, i) => ({
      x: (((i * 67 + 13) % 100) / 100) * width,
      y: (((i * 39 + 29) % 100) / 100) * height,
      vx: 0.25 + (i % 4) * 0.14,
      vy: 0.18 + (i % 3) * 0.12,
      angle: (i * 0.9) % (Math.PI * 2),
      vAngle: (i % 2 === 0 ? 1 : -1) * (0.012 + (i % 3) * 0.006),
      size: 7 + (i % 4) * 3,
      color: palette[i % palette.length],
      alpha: isTwilight ? 0.68 : 0.58,
      life: -1,
    }));

    const flowers: BloomFlower[] = [];

    const drawPetal = (p: CrystalPetal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));

      // Faceted diamond-teardrop crystal petal
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.72, -s * 0.15, 0, s);
      ctx.quadraticCurveTo(-s * 0.72, -s * 0.15, 0, -s);
      ctx.closePath();
      ctx.fillStyle = `${p.color}55`;
      ctx.fill();
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Inner crystal facet rib
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.72);
      ctx.lineTo(0, s * 0.72);
      ctx.strokeStyle = '#FFFFFFAA';
      ctx.lineWidth = 0.85;
      ctx.stroke();
      ctx.restore();
    };

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      // Tap/click blooms a radiant 6-petal crystal flower + scatters fresh petals!
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          const idx = Math.floor(Math.abs(p.seed * 10)) % palette.length;
          flowers.push({
            x: p.x,
            y: p.y,
            scale: 0.15,
            rotation: p.seed,
            alpha: 0.95,
            color: palette[idx],
            accent: palette[(idx + 2) % palette.length],
          });
          for (let k = 0; k < 7; k += 1) {
            if (petals.length >= 64) break;
            const ang = (k / 7) * Math.PI * 2 + p.seed;
            const spd = 1.5 + (k % 3) * 0.9;
            petals.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              angle: ang,
              vAngle: (k % 2 === 0 ? 1 : -1) * 0.06,
              size: 6 + (k % 3) * 2.5,
              color: palette[(idx + k) % palette.length],
              alpha: 0.88,
              life: 1,
            });
          }
        }
        p.r += 4;
        p.alpha *= 0.88;
        if (p.alpha < 0.05) pulses.splice(i, 1);
      }

      // Draw blooming crystal flowers
      for (let i = flowers.length - 1; i >= 0; i -= 1) {
        const f = flowers[i];
        if (shouldAnimate) {
          f.scale += (1.35 - f.scale) * 0.08;
          f.rotation += 0.012;
          f.alpha *= 0.972;
        }
        if (f.alpha < 0.03) {
          flowers.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.scale(f.scale, f.scale);
        ctx.globalAlpha = f.alpha;

        for (let k = 0; k < 6; k += 1) {
          ctx.save();
          ctx.rotate((k * Math.PI) / 3);
          ctx.beginPath();
          ctx.moveTo(0, -4);
          ctx.quadraticCurveTo(13, -18, 0, -34);
          ctx.quadraticCurveTo(-13, -18, 0, -4);
          ctx.closePath();
          ctx.fillStyle = `${f.color}42`;
          ctx.fill();
          ctx.strokeStyle = f.color;
          ctx.lineWidth = 1.35;
          ctx.stroke();
          ctx.restore();
        }
        drawOriasStar4(ctx, 0, 0, 7.5, '#FFD426', f.alpha);
        ctx.restore();
      }

      // Update & render crystal petals with swirling cursor breeze physics
      for (let i = petals.length - 1; i >= 0; i -= 1) {
        const p = petals[i];
        if (shouldAnimate) {
          if (interactive && ptr.active) {
            const dx = p.x - ptrX;
            const dy = p.y - ptrY;
            const dist = Math.hypot(dx, dy);
            const radius = ptr.down ? 200 : 155;
            if (dist > 4 && dist < radius) {
              const strength = (1 - dist / radius) * (ptr.down ? 0.36 : 0.22);
              // Swirling tangential breeze + slight lift + pointer hand velocity
              const tx = -dy / dist;
              const ty = dx / dist;
              p.vx += tx * strength + (dx / dist) * strength * 0.25 + ptr.vx * 0.04;
              p.vy += ty * strength + (dy / dist) * strength * 0.25 + ptr.vy * 0.04;
              p.vAngle += strength * 0.08;
            }
          }

          // Gentle ambient drift + air drag
          p.vx = p.vx * 0.965 + 0.012;
          p.vy = p.vy * 0.965 + 0.01;
          p.vAngle *= 0.97;
          if (Math.abs(p.vAngle) < 0.012) {
            p.vAngle = p.vAngle >= 0 ? 0.012 : -0.012;
          }

          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.vAngle;

          if (p.life > 0) {
            p.life -= 0.012;
            p.alpha = Math.min(p.alpha, p.life);
            if (p.life <= 0.02) {
              petals.splice(i, 1);
              continue;
            }
          } else {
            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
            if (p.y < -20) p.y = height + 20;
            if (p.y > height + 20) p.y = -20;
          }
        }
        drawPetal(p);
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
