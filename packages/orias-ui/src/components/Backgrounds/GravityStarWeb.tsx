import { useEffect, useRef, type RefObject } from 'react';

export interface GravityStarWebBgProps {
  isTwilight: boolean;
  animated: boolean;
  interactive: boolean;
  pointerRef: RefObject<{ x: number; y: number; active: boolean }>;
  rippleQueueRef: RefObject<{ x: number; y: number; r: number; alpha: number }[]>;
}

/**
 * Interactive 60fps Canvas 2D Physics Engine for `gravity-star-web`:
 * Floating Orias 4-color star nodes connected by glowing threads that bend toward
 * the cursor and burst with prism ripple waves on click.
 */
export function GravityStarWebBg({
  isTwilight,
  animated,
  interactive,
  pointerRef,
  rippleQueueRef,
}: GravityStarWebBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = isTwilight
      ? ['#93D2FF', '#A78BFA', '#FFD426', '#49A6F2']
      : ['#5227CC', '#49A6F2', '#E5B800', '#7C5AF0'];

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = animated && !reducedMotion;

    let width = 0;
    let height = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = parent.clientWidth || 640;
      height = parent.clientHeight || 360;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const NODE_COUNT = 34;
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

    const drawStar = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      const ir = r * 0.36;
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + ir, y - ir);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x + ir, y + ir);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - ir, y + ir);
      ctx.lineTo(x - r, y);
      ctx.lineTo(x - ir, y - ir);
      ctx.closePath();
      ctx.fill();
    };

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const ptrX = (ptr.x / 100) * width;
      const ptrY = (ptr.y / 100) * height;
      const ripples = rippleQueueRef.current;

      if (shouldAnimate) {
        for (const n of nodes) {
          if (interactive && ptr.active) {
            const dx = ptrX - n.x;
            const dy = ptrY - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 28 && dist < 175) {
              const pull = (1 - dist / 175) * 0.045;
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }

          for (const rip of ripples) {
            const dx = n.x - rip.x;
            const dy = n.y - rip.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && Math.abs(dist - rip.r) < 28) {
              const push = rip.alpha * 0.55;
              n.vx += (dx / dist) * push;
              n.vy += (dy / dist) * push;
            }
          }

          const speed = Math.hypot(n.vx, n.vy);
          if (speed > 1.45) {
            n.vx *= 0.94;
            n.vy *= 0.94;
          }

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -12) n.x = width + 12;
          if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          if (n.y > height + 12) n.y = -12;
        }
      }

      const maxDist = 132;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (isTwilight ? 0.36 : 0.28);
            ctx.strokeStyle = isTwilight
              ? `rgba(147, 210, 255, ${alpha.toFixed(3)})`
              : `rgba(82, 39, 204, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (interactive && ptr.active) {
          const dp = Math.hypot(a.x - ptrX, a.y - ptrY);
          if (dp < 155) {
            const alpha = (1 - dp / 155) * 0.62;
            ctx.strokeStyle = `rgba(73, 166, 242, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(ptrX, ptrY);
            ctx.stroke();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rip = ripples[i];
        ctx.strokeStyle = `rgba(255, 212, 38, ${(rip.alpha * 0.78).toFixed(3)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(73, 166, 242, ${(rip.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, Math.max(1, rip.r * 0.72), 0, Math.PI * 2);
        ctx.stroke();

        rip.r += 3.8;
        rip.alpha *= 0.94;
        if (rip.alpha < 0.03) ripples.splice(i, 1);
      }

      for (const n of nodes) {
        if (n.isStar) {
          drawStar(n.x, n.y, n.r * 2.1, n.color);
        } else {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (shouldAnimate) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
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
