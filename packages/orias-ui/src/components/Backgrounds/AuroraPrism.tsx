import { useEffect, useRef } from 'react';
import {
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  startBackgroundLoop,
  type BackgroundLayerProps,
} from './shared';

/**
 * AuroraPrismBg — Interactive 60fps Fluid 4-Color Aurora Silk Curtains
 * Layered translucent aurora waves that physically bend, swell, and flow toward
 * the cursor or touch wake, erupting with chromatic prism blooms on click/tap.
 */
export function AuroraPrismBg({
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

    const bands = [
      { yRatio: 0.24, amp: 34, freq: 0.0045, speed: 0.015, h: 170, c1: isTwilight ? 'rgba(73,166,242,0.34)' : 'rgba(147,210,255,0.46)', c2: isTwilight ? 'rgba(124,90,240,0.22)' : 'rgba(124,90,240,0.2)' },
      { yRatio: 0.52, amp: 42, freq: 0.0038, speed: -0.012, h: 190, c1: isTwilight ? 'rgba(124,90,240,0.36)' : 'rgba(124,90,240,0.26)', c2: isTwilight ? 'rgba(255,212,38,0.22)' : 'rgba(255,212,38,0.28)' },
      { yRatio: 0.76, amp: 30, freq: 0.0052, speed: 0.018, h: 155, c1: isTwilight ? 'rgba(255,212,38,0.24)' : 'rgba(73,166,242,0.28)', c2: isTwilight ? 'rgba(147,210,255,0.28)' : 'rgba(255,212,38,0.24)' },
    ];

    const steps = 28;
    const ptsX = new Float32Array(steps + 1);
    const ptsY = new Float32Array(steps + 1);
    let bandGrads: CanvasGradient[] = [];

    const buildBandGrads = () => {
      bandGrads = bands.map((b) => {
        const baseY = b.yRatio * height;
        const grad = ctx.createLinearGradient(0, baseY - b.h * 0.6, 0, baseY + b.h * 0.7);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.38, b.c1);
        grad.addColorStop(0.68, b.c2);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        return grad;
      });
    };
    buildBandGrads();

    let smoothPtrX = width * 0.5;
    let smoothPtrY = height * 0.45;
    let pointerInfluence = 0;
    let t = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const targetX = (ptr.x / 100) * width;
      const targetY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      if (shouldAnimate) {
        t += 1;
        smoothPtrX += (targetX - smoothPtrX) * 0.09;
        smoothPtrY += (targetY - smoothPtrY) * 0.09;
        const targetInf = interactive && ptr.active ? (ptr.down ? 1.45 : 1) : 0;
        pointerInfluence += (targetInf - pointerInfluence) * 0.08;
      }

      for (let bIdx = 0; bIdx < bands.length; bIdx += 1) {
        const b = bands[bIdx];
        const baseY = b.yRatio * height;

        for (let s = 0; s <= steps; s += 1) {
          const sx = (s / steps) * width;
          let sy =
            baseY +
            Math.sin(sx * b.freq + t * b.speed + bIdx * 1.6) * b.amp +
            Math.cos(sx * b.freq * 1.8 - t * b.speed * 0.7) * (b.amp * 0.45);

          if (pointerInfluence > 0.01) {
            const dx = sx - smoothPtrX;
            const dist = Math.abs(dx);
            if (dist < 280) {
              const bell = Math.cos((dist / 280) * (Math.PI / 2));
              const pull = bell * bell * pointerInfluence;
              sy += (smoothPtrY - baseY) * pull * 0.34 - pull * 26 * (bIdx % 2 === 0 ? 1 : -0.7);
            }
          }

          for (let pIdx = 0; pIdx < pulses.length; pIdx += 1) {
            const p = pulses[pIdx];
            const d = Math.hypot(sx - p.x, sy - p.y);
            if (Math.abs(d - p.r) < 90) {
              const wave = Math.cos(((d - p.r) / 90) * (Math.PI / 2)) * p.alpha;
              sy -= wave * 42;
            }
          }

          ptsX[s] = sx;
          ptsY[s] = sy;
        }

        const topOff = b.h * 0.45;
        const botOff = b.h * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, ptsY[0] - topOff);
        for (let s = 1; s <= steps; s += 1) {
          ctx.quadraticCurveTo(
            ptsX[s - 1],
            ptsY[s - 1] - topOff,
            (ptsX[s - 1] + ptsX[s]) * 0.5,
            (ptsY[s - 1] + ptsY[s]) * 0.5 - topOff
          );
        }
        ctx.lineTo(width, ptsY[steps] + botOff);
        for (let s = steps - 1; s >= 0; s -= 1) {
          ctx.quadraticCurveTo(
            ptsX[s + 1],
            ptsY[s + 1] + botOff,
            (ptsX[s + 1] + ptsX[s]) * 0.5,
            (ptsY[s + 1] + ptsY[s]) * 0.5 + botOff
          );
        }
        ctx.closePath();
        ctx.fillStyle = bandGrads[bIdx];
        ctx.fill();
      }

      // Expanding aurora prism blooms on tap/click
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        const bloom = ctx.createRadialGradient(p.x, p.y, Math.max(2, p.r * 0.2), p.x, p.y, Math.max(12, p.r));
        bloom.addColorStop(0, `rgba(255, 212, 38, ${(p.alpha * 0.24).toFixed(3)})`);
        bloom.addColorStop(0.55, `rgba(73, 166, 242, ${(p.alpha * 0.26).toFixed(3)})`);
        bloom.addColorStop(0.85, `rgba(124, 90, 240, ${(p.alpha * 0.22).toFixed(3)})`);
        bloom.addColorStop(1, 'rgba(124, 90, 240, 0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        p.r += 5.2;
        p.alpha *= 0.935;
        if (p.alpha < 0.025) pulses.splice(i, 1);
      }
    };

    const onResize = () => {
      ({ width, height } = setupHiDpiCanvas(canvas, ctx));
      buildBandGrads();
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
