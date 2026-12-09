import { useEffect, useRef } from 'react';
import {
  drawOriasStar4,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  type BackgroundLayerProps,
} from './shared';

/**
 * ConstellationGridBg — Interactive 60fps Elastic Gravity Warp Star Grid
 * Crisp architectural grid whose intersections physically bend toward the cursor/finger,
 * illuminate with glowing 4-point Citrine & Ice-Blue stars, and ripple elastically on tap.
 */
export function ConstellationGridBg({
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

    const SPACING = 56;
    let cols = 0;
    let rows = 0;
    let pts: { bx: number; by: number; x: number; y: number; vx: number; vy: number; glow: number }[] = [];

    const buildGrid = () => {
      cols = Math.ceil(width / SPACING) + 2;
      rows = Math.ceil(height / SPACING) + 2;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;
      pts = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const bx = offsetX + c * SPACING;
          const by = offsetY + r * SPACING;
          pts.push({ bx, by, x: bx, y: by, vx: 0, vy: 0, glow: 0 });
        }
      }
    };
    buildGrid();

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      // Update elastic grid vertices
      if (shouldAnimate) {
        for (const pt of pts) {
          let targetGlow = 0;

          if (interactive && ptr.active) {
            const dx = ptrX - pt.x;
            const dy = ptrY - pt.y;
            const dist = Math.hypot(dx, dy);
            const radius = ptr.down ? 190 : 145;
            if (dist > 2 && dist < radius) {
              const force = (1 - dist / radius) * (ptr.down ? 2.4 : 1.25);
              // Gentle gravitational pull toward pointer (or repel on hold!)
              const dir = ptr.down ? -1 : 1;
              pt.vx += (dx / dist) * force * dir * 0.45;
              pt.vy += (dy / dist) * force * dir * 0.45;
              targetGlow = Math.max(targetGlow, 1 - dist / radius);
            }
          }

          for (const p of pulses) {
            const dx = pt.x - p.x;
            const dy = pt.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && Math.abs(dist - p.r) < 34) {
              const push = p.alpha * 2.8;
              pt.vx += (dx / dist) * push;
              pt.vy += (dy / dist) * push;
              targetGlow = Math.max(targetGlow, p.alpha);
            }
          }

          // Elastic spring back to grid rest position
          pt.vx = (pt.vx + (pt.bx - pt.x) * 0.11) * 0.82;
          pt.vy = (pt.vy + (pt.by - pt.y) * 0.11) * 0.82;
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.glow += (targetGlow - pt.glow) * 0.16;
        }
      }

      // Draw elastic horizontal & vertical mesh lines
      const baseStroke = isTwilight ? 'rgba(147, 210, 255, 0.15)' : 'rgba(82, 39, 204, 0.11)';
      ctx.lineWidth = 1;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = r * cols + c;
          const a = pts[i];

          if (c + 1 < cols) {
            const b = pts[i + 1];
            const g = Math.max(a.glow, b.glow);
            ctx.strokeStyle =
              g > 0.08
                ? `rgba(73, 166, 242, ${(0.18 + g * 0.55).toFixed(3)})`
                : baseStroke;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }

          if (r + 1 < rows) {
            const d = pts[i + cols];
            const g = Math.max(a.glow, d.glow);
            ctx.strokeStyle =
              g > 0.08
                ? `rgba(124, 90, 240, ${(0.18 + g * 0.52).toFixed(3)})`
                : baseStroke;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(d.x, d.y);
            ctx.stroke();
          }

          // Illuminated constellation star at grid vertices
          if (a.glow > 0.06 || (r + c) % 4 === 0) {
            const starSize = 2.6 + a.glow * 5.2;
            const starColor =
              a.glow > 0.45 ? '#FFD426' : (r + c) % 2 === 0 ? '#49A6F2' : '#7C5AF0';
            drawOriasStar4(ctx, a.x, a.y, starSize, starColor, 0.25 + a.glow * 0.75);
          }
        }
      }

      // Update pulses
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        ctx.strokeStyle = `rgba(255, 212, 38, ${(p.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
        p.r += 4.8;
        p.alpha *= 0.92;
        if (p.alpha < 0.03) pulses.splice(i, 1);
      }

      if (shouldAnimate) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onResize = () => {
      ({ width, height } = setupHiDpiCanvas(canvas, ctx));
      buildGrid();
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
