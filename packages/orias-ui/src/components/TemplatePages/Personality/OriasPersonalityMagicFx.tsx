import { useEffect, useRef, type RefObject } from 'react';

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number,
  fill: string,
  alpha: number,
  glowColor?: string
) {
  if (alpha <= 0.01 || r <= 0.3) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, Math.max(0, alpha));
  ctx.translate(x, y);
  ctx.rotate(rotation);
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = r * 1.4;
  }
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.22, -r * 0.22, r, 0);
  ctx.quadraticCurveTo(r * 0.22, r * 0.22, 0, r);
  ctx.quadraticCurveTo(-r * 0.22, r * 0.22, -r, 0);
  ctx.quadraticCurveTo(-r * 0.22, -r * 0.22, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

/* ============================================================================
 * 1. ORB VORTEX SUCTION FX (Next Question — Card Sucked Into Crystal Ball!)
 * Renders 60fps twisting prism energy ribbons, peeling 4-point stars, spiral
 * stardust stream from the shrinking card straight into the Crystal Ball center,
 * and a luminous convergence flash right inside the orb.
 * ============================================================================ */

export interface OriasOrbSuctionFxProps {
  /** Unique sequence id per suction transition */
  seq: number;
  /** Container ref enclosing both the Crystal Ball and the Card Deck */
  arenaRef: RefObject<HTMLDivElement | null>;
  /** Crystal Ball glass sphere ref */
  orbRef: RefObject<HTMLSpanElement | null>;
  /** Active/outgoing card container ref */
  cardStageRef: RefObject<HTMLDivElement | null>;
  /** Duration in ms (default 760) */
  durationMs?: number;
  onFinished?: () => void;
}

interface VortexMote {
  startX: number;
  startY: number;
  ctrlOffset: number;
  delay: number;
  span: number;
  size: number;
  isStar: boolean;
  color: string;
  spinSpeed: number;
  phase: number;
}

export function OriasOrbSuctionFx({
  seq,
  arenaRef,
  orbRef,
  cardStageRef,
  durationMs = 760,
  onFinished,
}: OriasOrbSuctionFxProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    const canvas = canvasRef.current;
    const arena = arenaRef.current;
    const orb = orbRef.current;
    const cardStage = cardStageRef.current;
    if (!canvas || !arena || !orb || !cardStage) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      onFinishedRef.current?.();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const arenaRect = arena.getBoundingClientRect();
    const orbRect = orb.getBoundingClientRect();
    const cardRect = cardStage.getBoundingClientRect();

    const pad = 84;
    const width = Math.max(200, Math.round(arenaRect.width));
    const height = Math.max(200, Math.round(arenaRect.height));
    const canvasW = width + pad * 2;
    const canvasH = height + pad * 2;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);

    const orbX = orbRect.left + orbRect.width / 2 - arenaRect.left;
    const orbY = orbRect.top + orbRect.height / 2 - arenaRect.top;

    const cardLeft = cardRect.left - arenaRect.left;
    const cardTop = cardRect.top - arenaRect.top;
    const cardW = cardRect.width;
    const cardH = cardRect.height;
    const cardCx = cardLeft + cardW / 2;
    const cardCy = cardTop + cardH / 2;

    // 3 Ribbon anchor emitters around the card corners/edges curling smoothly into the orb
    const ribbonSpecs = [
      {
        sx: cardLeft + cardW * 0.14,
        sy: cardTop + cardH * 0.18,
        bend: -68,
        color: '#6A3EE6',
        width: 3.4,
      },
      {
        sx: cardLeft + cardW * 0.84,
        sy: cardTop + cardH * 0.28,
        bend: 82,
        color: '#49A6F2',
        width: 2.8,
      },
      {
        sx: cardLeft + cardW * 0.52,
        sy: cardTop + cardH * 0.78,
        bend: -96,
        color: '#FFD426',
        width: 2.6,
      },
    ];

    // 52 swirling 4-point stars & glowing stardust motes peeling off the card into the Crystal Ball
    const palette = ['#6A3EE6', '#8E6FF6', '#49A6F2', '#93D2FF', '#FFD426', '#FFFFFF'];
    const motes: VortexMote[] = Array.from({ length: 52 }, (_, i) => {
      const f1 = ((i * 37 + 13) % 100) / 100;
      const f2 = ((i * 59 + 29) % 100) / 100;
      const edgePick = i % 4;
      let startX = cardLeft + f1 * cardW;
      let startY = cardTop + f2 * cardH;
      if (edgePick === 0) startY = cardTop + f2 * cardH * 0.25;
      else if (edgePick === 1) startX = cardLeft + f1 * cardW * 0.35;

      return {
        startX,
        startY,
        ctrlOffset: (f1 - 0.5) * 190 + (i % 2 === 0 ? -42 : 42),
        delay: (i / 52) * 0.28,
        span: 0.46 + (i % 5) * 0.055,
        size: i % 3 === 0 ? 5.2 + (i % 4) * 1.4 : 2.1 + (i % 3) * 0.9,
        isStar: i % 3 === 0,
        color: palette[i % palette.length],
        spinSpeed: (i % 2 === 0 ? 1 : -1) * (3 + (i % 4) * 1.4),
        phase: f2 * Math.PI * 2,
      };
    });

    const startTs = performance.now();
    let rafId = 0;

    const evalQuad = (
      x0: number,
      y0: number,
      cx: number,
      cy: number,
      x1: number,
      y1: number,
      u: number
    ) => {
      const inv = 1 - u;
      return {
        x: inv * inv * x0 + 2 * inv * u * cx + u * u * x1,
        y: inv * inv * y0 + 2 * inv * u * cy + u * u * y1,
      };
    };

    const render = (now: number) => {
      const t = Math.min(1, (now - startTs) / durationMs);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);
      ctx.translate(pad, pad);

      // 1. Twisting Luminous Energy Ribbons Pulling From Card Into Crystal Ball
      const dxBase = orbX - cardCx;
      const dyBase = orbY - cardCy;
      const dist = Math.max(1, Math.hypot(dxBase, dyBase));
      const perpX = -dyBase / dist;
      const perpY = dxBase / dist;

      for (let rIdx = 0; rIdx < ribbonSpecs.length; rIdx += 1) {
        const rb = ribbonSpecs[rIdx];
        const headU = Math.min(1, easeOutQuart(Math.min(1, t / 0.62)));
        const tailU = Math.min(headU, easeInOutCubic(Math.max(0, (t - 0.14) / 0.72)));
        if (headU - tailU <= 0.015) continue;

        // Card anchor gradually collapses toward card center as suction intensifies
        const anchorPull = easeInOutCubic(Math.min(1, t / 0.7));
        const sx = rb.sx + (cardCx - rb.sx) * anchorPull * 0.55;
        const sy = rb.sy + (cardCy - rb.sy) * anchorPull * 0.55;
        const midX = (sx + orbX) * 0.5 + perpX * rb.bend * (1 - t * 0.35);
        const midY = (sy + orbY) * 0.5 + perpY * rb.bend * (1 - t * 0.35);

        const steps = 22;
        ctx.save();
        ctx.beginPath();
        for (let s = 0; s <= steps; s += 1) {
          const u = tailU + (headU - tailU) * (s / steps);
          const pt = evalQuad(sx, sy, midX, midY, orbX, orbY, u);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        const startPt = evalQuad(sx, sy, midX, midY, orbX, orbY, tailU);
        const endPt = evalQuad(sx, sy, midX, midY, orbX, orbY, headU);
        const grad = ctx.createLinearGradient(startPt.x, startPt.y, endPt.x, endPt.y);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.55, rb.color);
        grad.addColorStop(1, '#FFFFFF');

        ctx.strokeStyle = grad;
        ctx.lineWidth = rb.width * (1 - t * 0.35);
        ctx.lineCap = 'round';
        ctx.globalAlpha = Math.sin(Math.min(1, t / 0.9) * Math.PI) * 0.78;
        ctx.shadowColor = rb.color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Swirling Stardust & 4-Point Orias Stars Accelerating Into the Crystal Ball
      for (const m of motes) {
        const localT = (t - m.delay) / m.span;
        if (localT <= 0 || localT >= 1) continue;
        // Accelerating suction curve (gentle lift, rapid pull into the orb!)
        const u = Math.pow(localT, 1.55);
        const midX = (m.startX + orbX) * 0.5 + perpX * m.ctrlOffset;
        const midY = (m.startY + orbY) * 0.5 + perpY * m.ctrlOffset;
        const pt = evalQuad(m.startX, m.startY, midX, midY, orbX, orbY, u);
        // Subtle corkscrew swirl perpendicular to path
        const swirlAmp = Math.sin(u * Math.PI) * 14 * (1 - u * 0.6);
        const px = pt.x + perpX * Math.sin(u * 9 + m.phase) * swirlAmp;
        const py = pt.y + perpY * Math.cos(u * 9 + m.phase) * swirlAmp;

        const alpha =
          localT < 0.16
            ? localT / 0.16
            : localT > 0.82
              ? (1 - localT) / 0.18
              : 1;
        const scale = (1 - u * 0.58) * (0.85 + Math.sin(localT * Math.PI) * 0.3);

        if (m.isStar) {
          drawFourPointStar(
            ctx,
            px,
            py,
            m.size * scale,
            m.phase + localT * m.spinSpeed,
            m.color,
            alpha * 0.95,
            m.color
          );
        } else {
          ctx.save();
          ctx.globalAlpha = alpha * 0.88;
          ctx.fillStyle = m.color;
          ctx.shadowColor = m.color;
          ctx.shadowBlur = 7;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.8, m.size * scale), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 3. Circular Prism Convergence Glow Hugging the Crystal Ball Heart (Zero Edge Clip!)
      if (t > 0.34 && t < 0.98) {
        const glowT = (t - 0.34) / 0.64;
        const flash = Math.sin(glowT * Math.PI);
        const haloR = 24 + easeOutQuart(glowT) * 28;
        const g = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, haloR);
        g.addColorStop(0, `rgba(255, 255, 255, ${flash * 0.92})`);
        g.addColorStop(0.42, `rgba(255, 212, 38, ${flash * 0.48})`);
        g.addColorStop(0.74, `rgba(106, 62, 230, ${flash * 0.24})`);
        g.addColorStop(1, 'rgba(106, 62, 230, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(orbX, orbY, haloR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (t < 1) {
        rafId = window.requestAnimationFrame(render);
      } else {
        onFinishedRef.current?.();
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [seq, arenaRef, orbRef, cardStageRef, durationMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-[84px] w-[calc(100%+168px)] h-[calc(100%+168px)] z-40"
    />
  );
}

/* ============================================================================
 * 2. GRADUAL STARLIGHT MAGIC CONJURE FX (Previous Question!)
 * Synchronizes a feathered diagonal corner-to-corner reveal mask on `targetCardRef`
 * with a 60fps sparkling starlight & prism stardust wave sweeping from top-left
 * corner across the entire card so the card visibly weaves out of magic stars!
 * ============================================================================ */

export interface OriasCardConjureFxProps {
  /** Unique sequence id per previous/conjure transition */
  seq: number;
  /** The incoming card DOM element whose diagonal feathered reveal mask is animated in sync */
  targetCardRef: RefObject<HTMLDivElement | null>;
  /** Core reveal duration in ms (default 880) */
  revealDurationMs?: number;
  onFinished?: () => void;
}

interface ConjureSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  isStar: boolean;
  color: string;
  rotation: number;
  spin: number;
}

export function OriasCardConjureFx({
  seq,
  targetCardRef,
  revealDurationMs = 880,
  onFinished,
}: OriasCardConjureFxProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    const canvas = canvasRef.current;
    const targetCard = targetCardRef.current;
    if (!canvas || !targetCard) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      targetCard.style.maskImage = '';
      targetCard.style.webkitMaskImage = '';
      onFinishedRef.current?.();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = targetCard.getBoundingClientRect();
    const pad = 12;
    const width = Math.max(200, Math.round(rect.width));
    const height = Math.max(180, Math.round(rect.height));
    const canvasW = width + pad * 2;
    const canvasH = height + pad * 2;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);

    // Diagonal sweep vector from top-left (0,0) to bottom-right (W,H)
    // CSS gradient angle matching vector (dx=W, dy=H) in screen coords:
    const angleRad = Math.atan2(height, width); // ~30deg from +X
    const cssAngleDeg = Math.round(90 + (angleRad * 180) / Math.PI); // ~120deg (top-left -> bottom-right)
    const dirX = Math.cos(angleRad);
    const dirY = Math.sin(angleRad);
    const perpX = -dirY;
    const perpY = dirX;
    const maxProj = width * dirX + height * dirY;

    const palette = ['#FFD426', '#FFFFFF', '#7C5AF0', '#49A6F2', '#FFE87A', '#C4B5FC'];
    const sparks: ConjureSpark[] = [];
    const totalMs = revealDurationMs + 260; // extra 260ms for trailing fairy stars to twinkle out!

    const spawnAtFrontier = (projD: number, burstCount: number) => {
      // Find intersection segment of line (x*dirX + y*dirY = projD) with [0,W] x [0,H]
      const pts: Array<{ x: number; y: number }> = [];
      if (Math.abs(dirY) > 1e-4) {
        const yAtLeft = projD / dirY;
        if (yAtLeft >= 0 && yAtLeft <= height) pts.push({ x: 0, y: yAtLeft });
        const yAtRight = (projD - width * dirX) / dirY;
        if (yAtRight >= 0 && yAtRight <= height) pts.push({ x: width, y: yAtRight });
      }
      if (Math.abs(dirX) > 1e-4) {
        const xAtTop = projD / dirX;
        if (xAtTop > 0 && xAtTop < width) pts.push({ x: xAtTop, y: 0 });
        const xAtBottom = (projD - height * dirY) / dirX;
        if (xAtBottom > 0 && xAtBottom < width) pts.push({ x: xAtBottom, y: height });
      }
      if (pts.length < 2) return null;

      const p0 = pts[0];
      const p1 = pts[1];
      for (let i = 0; i < burstCount; i += 1) {
        const frac = Math.random();
        const jitter = (Math.random() - 0.5) * 20;
        const x = p0.x + (p1.x - p0.x) * frac + dirX * jitter;
        const y = p0.y + (p1.y - p0.y) * frac + dirY * jitter;
        const isStar = Math.random() < 0.48;
        sparks.push({
          x,
          y,
          vx: -dirX * (16 + Math.random() * 34) + perpX * (Math.random() - 0.5) * 28,
          vy: -dirY * (16 + Math.random() * 34) - 10 + perpY * (Math.random() - 0.5) * 28,
          age: 0,
          life: 0.34 + Math.random() * 0.32,
          size: isStar ? 5 + Math.random() * 7.5 : 1.6 + Math.random() * 2.4,
          isStar,
          color: palette[Math.floor(Math.random() * palette.length)],
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 6,
        });
      }
      return { p0, p1 };
    };

    const startTs = performance.now();
    let prevTs = startTs;
    let rafId = 0;

    // Initial hidden mask before frame 1 paints
    targetCard.style.maskImage = `linear-gradient(${cssAngleDeg}deg, #000 -24%, rgba(0,0,0,0) -6%)`;
    targetCard.style.webkitMaskImage = `linear-gradient(${cssAngleDeg}deg, #000 -24%, rgba(0,0,0,0) -6%)`;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - prevTs) / 1000);
      prevTs = now;

      const elapsed = now - startTs;
      const revealRaw = Math.min(1, elapsed / revealDurationMs);
      const revealP = easeInOutCubic(revealRaw);
      const totalT = Math.min(1, elapsed / totalMs);

      // 1. Update Feathered Diagonal Reveal Mask on the Card in Exact 60fps Sync!
      if (revealRaw < 1) {
        const edgePct = -10 + revealP * 124; // sweeps smoothly from corner -10% to +114%
        const solidPct = Math.max(-20, edgePct - 11);
        const fadePct = edgePct + 9;
        const mask = `linear-gradient(${cssAngleDeg}deg, rgba(0,0,0,1) ${solidPct.toFixed(
          1
        )}%, rgba(0,0,0,0.72) ${(edgePct - 2).toFixed(1)}%, rgba(0,0,0,0) ${fadePct.toFixed(1)}%)`;
        targetCard.style.maskImage = mask;
        targetCard.style.webkitMaskImage = mask;
      } else {
        targetCard.style.maskImage = '';
        targetCard.style.webkitMaskImage = '';
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);
      ctx.translate(pad, pad);

      // 2. Luminous Diagonal Starlight Frontier Wave Sweeping Corner-to-Corner
      if (revealRaw < 1) {
        const projD = revealP * maxProj;
        const seg = spawnAtFrontier(projD, 4);

        if (seg) {
          const { p0, p1 } = seg;
          const fadeOut = revealRaw > 0.84 ? (1 - revealRaw) / 0.16 : 1;
          const fadeIn = revealRaw < 0.1 ? revealRaw / 0.1 : 1;
          const waveAlpha = fadeIn * fadeOut;

          // Soft wide tri-color prism glow band along the weaving edge
          ctx.save();
          const lineGrad = ctx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
          lineGrad.addColorStop(0, '#6A3EE6');
          lineGrad.addColorStop(0.45, '#49A6F2');
          lineGrad.addColorStop(0.75, '#FFD426');
          lineGrad.addColorStop(1, '#9E84F7');

          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = 18;
          ctx.lineCap = 'round';
          ctx.globalAlpha = waveAlpha * 0.24;
          ctx.shadowColor = '#7C5AF0';
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          // Crisp shimmering inner white-gold fairy-thread core
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 3;
          ctx.globalAlpha = waveAlpha * 0.85;
          ctx.shadowColor = '#FFD426';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 3. Animate & Draw All Twinkling 4-Point Stars & Fairy Stardust
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.age += dt;
        if (s.age >= s.life) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.rotation += s.spin * dt;

        const lifeRatio = s.age / s.life;
        const alpha =
          lifeRatio < 0.2
            ? lifeRatio / 0.2
            : Math.pow(1 - (lifeRatio - 0.2) / 0.8, 1.35);
        const scale = 0.65 + Math.sin(lifeRatio * Math.PI) * 0.55;

        if (s.isStar) {
          drawFourPointStar(
            ctx,
            s.x,
            s.y,
            s.size * scale,
            s.rotation,
            s.color,
            alpha,
            s.color
          );
        } else {
          ctx.save();
          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = s.color;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(0.7, s.size * scale), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.restore();

      if (totalT < 1 || sparks.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        targetCard.style.maskImage = '';
        targetCard.style.webkitMaskImage = '';
        onFinishedRef.current?.();
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      targetCard.style.maskImage = '';
      targetCard.style.webkitMaskImage = '';
    };
  }, [seq, targetCardRef, revealDurationMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] z-35"
    />
  );
}
