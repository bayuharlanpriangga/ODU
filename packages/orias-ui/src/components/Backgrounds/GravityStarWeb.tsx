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
 * GravityStarWebBg — Interactive 60fps Canvas 2D Physics Engine:
 * Floating Orias 4-color star nodes connected by glowing threads that bend toward
 * the cursor/touch, intensify into a gravity vortex on press-hold, and burst with
 * dual prism ripple shockwaves on click/tap.
 */
export function GravityStarWebBg({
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

    const colors = getOriasBgPalette(isTwilight);
    const shouldAnimate = shouldRunBgAnimation(animated);
    let { width, height } = setupHiDpiCanvas(canvas, ctx);

    const NODE_COUNT = 36;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const s1 = ((i * 73 + 19) % 100) / 100;
      const s2 = ((i * 41 + 37) % 100) / 100;
      const angle = (i * 2.39996) % (Math.PI * 2);
      return {
        x: s1 * width,
        y: s2 * height,
        vx: Math.cos(angle) * (0.28 + (i % 4) * 0.1),
        vy: Math.sin(angle) * (0.28 + (i % 3) * 0.12),
        r: 2.2 + (i % 3) * 0.9,
        color: colors[i % colors.length],
        isStar: i % 3 === 0,
      };
    });

    const linkColor = isTwilight ? '#93D2FF' : '#5227CC';
    const linkAlphaMax = isTwilight ? 0.38 : 0.28;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const ripples = rippleQueueRef.current;

      if (shouldAnimate) {
        const pullRadius = ptr.down ? 225 : 180;
        const pullRadiusSq = pullRadius * pullRadius;
        const maxSpeed = ptr.down ? 2.4 : 1.55;
        const maxSpeedSq = maxSpeed * maxSpeed;

        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          if (interactive && ptr.active) {
            const dx = ptrX - n.x;
            const dy = ptrY - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 576 && distSq < pullRadiusSq) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / pullRadius) * (ptr.down ? 0.095 : 0.05);
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }

          for (let rIdx = 0; rIdx < ripples.length; rIdx += 1) {
            const rip = ripples[rIdx];
            const dx = n.x - rip.x;
            const dy = n.y - rip.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && Math.abs(dist - rip.r) < 30) {
              const push = rip.alpha * 0.62;
              n.vx += (dx / dist) * push;
              n.vy += (dy / dist) * push;
            }
          }

          if (n.vx * n.vx + n.vy * n.vy > maxSpeedSq) {
            n.vx *= 0.93;
            n.vy *= 0.93;
          }

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -12) n.x = width + 12;
          if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          if (n.y > height + 12) n.y = -12;
        }
      }

      // Squared-distance pruning + constant strokeStyle (zero per-edge string allocations!)
      const maxDist = 136;
      const maxDistSq = maxDist * maxDist;
      const tetherRadius = ptr.down ? 200 : 160;
      const tetherRadiusSq = tetherRadius * tetherRadius;
      const ptrActive = interactive && ptr.active;

      ctx.strokeStyle = linkColor;
      ctx.lineWidth = 1.15;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            ctx.globalAlpha = (1 - Math.sqrt(dSq) / maxDist) * linkAlphaMax;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (ptrActive) {
        ctx.strokeStyle = ptr.down ? '#FFD426' : '#49A6F2';
        ctx.lineWidth = ptr.down ? 1.7 : 1.4;
        const tAlpha = ptr.down ? 0.78 : 0.62;
        for (let i = 0; i < nodes.length; i += 1) {
          const a = nodes[i];
          const dx = a.x - ptrX;
          const dy = a.y - ptrY;
          const dSq = dx * dx + dy * dy;
          if (dSq < tetherRadiusSq) {
            ctx.globalAlpha = (1 - Math.sqrt(dSq) / tetherRadius) * tAlpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(ptrX, ptrY);
            ctx.stroke();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rip = ripples[i];
        ctx.strokeStyle = '#FFD426';
        ctx.globalAlpha = rip.alpha * 0.78;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#49A6F2';
        ctx.globalAlpha = rip.alpha * 0.55;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, Math.max(1, rip.r * 0.72), 0, Math.PI * 2);
        ctx.stroke();

        rip.r += 3.9;
        rip.alpha *= 0.94;
        if (rip.alpha < 0.03) ripples.splice(i, 1);
      }
      ctx.globalAlpha = 1;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (n.isStar) {
          drawOriasStar4(ctx, n.x, n.y, n.r * 2.1, n.color);
        } else {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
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
