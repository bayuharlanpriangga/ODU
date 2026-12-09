import { useEffect, useRef } from 'react';
import {
  drawOriasStar4,
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  type BackgroundLayerProps,
} from './shared';

/**
 * AstrolabeRingsBg — Interactive 60fps 3D-Tilting Celestial Orrery
 * Concentric arcane astrolabe rings with orbiting crystal moons that tilt smoothly
 * toward the cursor/finger, accelerate on hold, and emit golden resonance pulses on tap.
 */
export function AstrolabeRingsBg({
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

    const rings = [
      { rRatio: 0.2, speed: 0.009, angle: 0.4, dash: [6, 8], color: palette[0], satellites: 2 },
      { rRatio: 0.31, speed: -0.0065, angle: 1.8, dash: [14, 10], color: palette[1], satellites: 3 },
      { rRatio: 0.43, speed: 0.0042, angle: 3.1, dash: [3, 9], color: palette[2], satellites: 4 },
    ];

    let tiltX = 0;
    let tiltY = 0;
    let spinBoost = 1;
    let resonance = 0;
    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const pulses = rippleQueueRef.current;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const minDim = Math.min(width, height);

      // Process tap/click harmonic resonance pulses
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          spinBoost = 4.5;
          resonance = 1;
        }
        ctx.strokeStyle = `rgba(255, 212, 38, ${(p.alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, p.r * 1.15, 0, Math.PI * 2);
        ctx.stroke();

        p.r += 4.5;
        p.alpha *= 0.93;
        if (p.alpha < 0.03) pulses.splice(i, 1);
      }

      if (shouldAnimate) {
        const targetTiltX = interactive && ptr.active ? ((ptr.x - 50) / 50) * 0.42 : 0;
        const targetTiltY = interactive && ptr.active ? ((ptr.y - 50) / 50) * 0.42 : 0;
        tiltX += (targetTiltX - tiltX) * 0.08;
        tiltY += (targetTiltY - tiltY) * 0.08;

        const targetBoost = interactive && ptr.down ? 3.2 : interactive && ptr.active ? 1.55 : 1;
        spinBoost += (targetBoost - spinBoost) * 0.06;
        resonance *= 0.94;
      }

      // Draw each 3D-foreshortened orbital ring
      const squeezeX = 1 - Math.abs(tiltX) * 0.32;
      const squeezeY = 1 - Math.abs(tiltY) * 0.32;
      const shiftX = tiltX * 26;
      const shiftY = tiltY * 26;

      for (let idx = 0; idx < rings.length; idx += 1) {
        const ring = rings[idx];
        if (shouldAnimate) {
          ring.angle += ring.speed * spinBoost;
        }
        const rx = minDim * ring.rRatio * (1 + resonance * 0.06) * squeezeX;
        const ry = minDim * ring.rRatio * (1 + resonance * 0.06) * squeezeY;
        const rcx = cx + shiftX * (idx + 1) * 0.32;
        const rcy = cy + shiftY * (idx + 1) * 0.32;

        ctx.save();
        ctx.translate(rcx, rcy);
        ctx.rotate(ring.angle * 0.4);
        ctx.strokeStyle = isTwilight ? `${ring.color}88` : `${ring.color}66`;
        ctx.lineWidth = 1.5 + resonance * 1.1;
        ctx.setLineDash(ring.dash);
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.max(8, rx), Math.max(8, ry), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Orbiting crystal satellites
        for (let s = 0; s < ring.satellites; s += 1) {
          const theta = ring.angle * 1.4 + (s / ring.satellites) * Math.PI * 2;
          const sx = Math.cos(theta) * rx;
          const sy = Math.sin(theta) * ry;
          if (s % 2 === 0) {
            drawOriasStar4(ctx, sx, sy, 5.2 + resonance * 3, '#FFD426', 0.95);
          } else {
            ctx.fillStyle = ring.color;
            ctx.beginPath();
            ctx.arc(sx, sy, 3.2 + resonance * 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Central celestial compass glint
      drawOriasStar4(ctx, cx + shiftX * 0.2, cy + shiftY * 0.2, 8 + resonance * 6, '#FFD426', 0.72);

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
