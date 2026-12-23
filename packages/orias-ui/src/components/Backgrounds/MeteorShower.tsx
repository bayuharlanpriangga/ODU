import { useEffect, useRef } from 'react';
import {
  drawOriasStar4,
  getOriasBgPalette,
  setupHiDpiCanvas,
  shouldRunBgAnimation,
  startBackgroundLoop,
  type BackgroundLayerProps,
} from './shared';

interface MeteorBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  color: string;
  alpha: number;
  summoned: boolean;
}

/**
 * MeteorShowerBg — Interactive 60fps Summonable Prism Meteor Sky
 * Luminous diagonal meteors bend around the cursor's magnetic field, and every
 * click/tap (or mobile touch!) summons a dazzling volley of shooting stars from
 * the tapped point.
 */
export function MeteorShowerBg({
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

    const spawnAmbientMeteor = (i: number, randomStart = false): MeteorBody => {
      const spd = 4.2 + (i % 4) * 1.4;
      const angle = Math.PI * 0.76; // Diagonal down-left
      return {
        x: randomStart ? Math.random() * width * 1.2 : width * (0.2 + ((i * 29) % 90) / 100),
        y: randomStart ? -20 - Math.random() * height * 0.4 : -10 + ((i * 19) % 50) * (height / 100),
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        len: 76 + (i % 4) * 26,
        color: palette[i % palette.length],
        alpha: 0.85,
        summoned: false,
      };
    };

    const meteors: MeteorBody[] = Array.from({ length: 11 }, (_, i) => spawnAmbientMeteor(i, false));
    let holdTick = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const pulses = rippleQueueRef.current;

      // Tap/click summons a radiant volley of shooting stars!
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (p.r <= 12) {
          for (let k = 0; k < 5; k += 1) {
            if (meteors.length >= 34) break;
            const spread = (k - 2) * 0.16;
            const ang = Math.PI * 0.76 + spread;
            const spd = 6.2 + (k % 3) * 1.5;
            meteors.push({
              x: p.x + (k - 2) * 14,
              y: p.y - 10 + Math.abs(k - 2) * 8,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              len: 95 + (k % 3) * 24,
              color: k === 2 ? '#FFD426' : palette[k % palette.length],
              alpha: 1,
              summoned: true,
            });
          }
        }
        drawOriasStar4(ctx, p.x, p.y, 12 * p.alpha, '#FFD426', p.alpha);
        p.r += 4;
        p.alpha *= 0.88;
        if (p.alpha < 0.04) pulses.splice(i, 1);
      }

      // Press & hold continuously calls mini meteors from finger/cursor
      if (shouldAnimate && interactive && ptr.down) {
        holdTick += 1;
        if (holdTick % 8 === 0 && meteors.length < 34) {
          const ang = Math.PI * 0.76 + (Math.random() - 0.5) * 0.25;
          const spd = 6.8 + Math.random() * 2;
          meteors.push({
            x: ptrX + (Math.random() - 0.5) * 24,
            y: ptrY + (Math.random() - 0.5) * 24,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            len: 85 + Math.random() * 35,
            color: palette[holdTick % palette.length],
            alpha: 0.96,
            summoned: true,
          });
        }
      }

      // Update & draw every meteor
      for (let i = meteors.length - 1; i >= 0; i -= 1) {
        const m = meteors[i];

        if (shouldAnimate) {
          // Magnetic deflection when passing near cursor/finger
          if (interactive && ptr.active && !m.summoned) {
            const dx = m.x - ptrX;
            const dy = m.y - ptrY;
            const dist = Math.hypot(dx, dy);
            if (dist > 6 && dist < 130) {
              const push = (1 - dist / 130) * 0.55;
              m.vx += (dx / dist) * push;
              m.vy += (dy / dist) * push;
            }
          }

          m.x += m.vx;
          m.y += m.vy;

          if (m.summoned) {
            m.alpha *= 0.978;
          }

          const outOfBounds = m.x < -160 || m.x > width + 180 || m.y > height + 160 || m.y < -180;
          if (outOfBounds || m.alpha < 0.04) {
            if (m.summoned) {
              meteors.splice(i, 1);
              continue;
            } else {
              meteors[i] = spawnAmbientMeteor(i, true);
              continue;
            }
          }
        }

        const speed = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / speed) * m.len;
        const tailY = m.y - (m.vy / speed) * m.len;
        const midX = (m.x + tailX) * 0.5;
        const midY = (m.y + tailY) * 0.5;

        // 2-segment fading streak (eliminates per-meteor createLinearGradient every frame!)
        ctx.strokeStyle = m.color;
        ctx.lineCap = 'round';
        ctx.lineWidth = m.summoned ? 2.6 : 2;
        ctx.globalAlpha = m.alpha * 0.3;
        ctx.beginPath();
        ctx.moveTo(midX, midY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.globalAlpha = m.alpha * 0.92;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(midX, midY);
        ctx.stroke();

        drawOriasStar4(ctx, m.x, m.y, m.summoned ? 6.2 : 4.6, '#FFD426', m.alpha);
      }
      ctx.globalAlpha = 1;
    };

    const onResize = () => {
      ({ width, height } = setupHiDpiCanvas(canvas, ctx));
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
