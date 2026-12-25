import { useEffect, useRef } from 'react';

export interface MagicTabSpawnTarget {
  x: number;
  y: number;
  width: number;
}

export interface OriasMagicTabsFxProps {
  mode: 'summon' | 'vanish';
  /** Visible width of the tab strip viewport in CSS pixels */
  stageWidth: number;
  /** Visible height of the tab strip viewport in CSS pixels */
  stageHeight: number;
  /** Exact visible tab centers used to spawn recall stardust & wave glints */
  targets: readonly MagicTabSpawnTarget[];
  speedMultiplier?: 1 | 2;
  testId?: string;
}

interface SummonSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'star' | 'orb';
}

interface RecallParticle {
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  endX: number;
  endY: number;
  delay: number;
  duration: number;
  size: number;
  rot0: number;
  vrot: number;
  color: string;
  kind: 'star' | 'orb';
}

const BLEED_X = 48;
const BLEED_Y = 38;
const PALETTE = ['#FFD426', '#49A6F2', '#7B57E8', '#93D2FF', '#FFFFFF'] as const;

function drawStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  color: string,
  alpha: number
) {
  if (alpha <= 0.01 || r <= 0.4) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = r * 0.34;
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * OriasMagicTabsFx — 60fps High-DPI Arcane Spell Canvas for OriasMagicTabs
 * - `summon`: Fires a smooth double-helix prism comet ribbon sweeping across the real
 *   tab strip width with trailing 4-point stardust & origin shockwave ring.
 * - `vanish`: Dissolves each visible tab at its exact screen coordinates into luminous
 *   starlight particles that arc smoothly back into the Magic Wand relic.
 */
export function OriasMagicTabsFx({
  mode,
  stageWidth,
  stageHeight,
  targets,
  speedMultiplier = 1,
  testId,
}: OriasMagicTabsFxProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = Math.max(140, Math.round(stageWidth));
    const h = Math.max(40, Math.round(stageHeight));
    const canvasW = w + BLEED_X * 2;
    const canvasH = h + BLEED_Y * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);

    const cy = BLEED_Y + h / 2;
    const originX = BLEED_X - 8;
    const mult = Math.max(0.5, speedMultiplier);

    let rafId = 0;
    let startTime = 0;

    if (mode === 'summon') {
      const totalMs = 640 * mult;
      const sweepMs = 460 * mult;
      const sparks: SummonSpark[] = [];
      let prevTime = 0;
      let lastEmitX = originX;

      // Immediate origin wand burst sparks
      for (let i = 0; i < 10; i++) {
        const ang = (Math.random() - 0.5) * 1.65;
        const spd = 75 + Math.random() * 140;
        sparks.push({
          x: originX + 4,
          y: cy + (Math.random() - 0.5) * 8,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 10,
          size: 3.2 + Math.random() * 4.2,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 8,
          life: 0,
          maxLife: (0.28 + Math.random() * 0.24) * mult,
          color: PALETTE[i % PALETTE.length],
          kind: i % 3 === 0 ? 'orb' : 'star',
        });
      }

      const tickSummon = (now: number) => {
        if (!startTime) {
          startTime = now;
          prevTime = now;
        }
        const elapsed = now - startTime;
        const dt = Math.min(0.05, (now - prevTime) / 1000);
        prevTime = now;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, canvasW, canvasH);

        const sweepP = Math.min(1, elapsed / sweepMs);
        const eased = easeOutCubic(sweepP);
        const headX = originX + eased * (w + 18);
        const tailLen = Math.min(w * 0.62, 210);
        const tailX = Math.max(originX, headX - tailLen * (1 - sweepP * 0.35));

        // 1. Origin wand prism shockwave ring
        const ringP = Math.min(1, elapsed / (320 * mult));
        if (ringP < 1) {
          const ringR = 8 + easeOutCubic(ringP) * 26;
          ctx.save();
          ctx.globalAlpha = (1 - ringP) * 0.72;
          ctx.strokeStyle = '#FFD426';
          ctx.lineWidth = 2.2 * (1 - ringP * 0.6);
          ctx.beginPath();
          ctx.arc(originX + 2, cy, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.globalAlpha = (1 - ringP) * 0.52;
          ctx.strokeStyle = '#49A6F2';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(originX + 2, cy, ringR * 0.76, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 2. Smooth Double-Helix Prism Energy Ribbon sweeping rightward
        const ribbonAlpha =
          sweepP < 0.14
            ? sweepP / 0.14
            : sweepP > 0.75
              ? Math.max(0, 1 - (sweepP - 0.75) / 0.25)
              : 1;

        if (ribbonAlpha > 0.01 && headX > tailX + 4) {
          const steps = 28;
          const grad = ctx.createLinearGradient(tailX, cy, headX, cy);
          grad.addColorStop(0, 'rgba(106, 62, 230, 0)');
          grad.addColorStop(0.28, 'rgba(106, 62, 230, 0.55)');
          grad.addColorStop(0.64, 'rgba(73, 166, 242, 0.88)');
          grad.addColorStop(0.88, 'rgba(255, 212, 38, 0.96)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0.95)');

          // Soft outer luminous aura wave
          ctx.save();
          ctx.globalAlpha = ribbonAlpha * 0.34;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 14;
          ctx.lineCap = 'round';
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const f = i / steps;
            const px = tailX + (headX - tailX) * f;
            const wave = Math.sin(px * 0.036 - elapsed * 0.014) * 7.5 * Math.sin(f * Math.PI);
            if (i === 0) ctx.moveTo(px, cy + wave);
            else ctx.lineTo(px, cy + wave);
          }
          ctx.stroke();

          // Primary crisp prism filament
          ctx.globalAlpha = ribbonAlpha * 0.92;
          ctx.lineWidth = 3;
          ctx.stroke();

          // Secondary counter-phase golden-ice silk strand
          const grad2 = ctx.createLinearGradient(tailX, cy, headX, cy);
          grad2.addColorStop(0, 'rgba(147, 210, 255, 0)');
          grad2.addColorStop(0.45, 'rgba(255, 212, 38, 0.72)');
          grad2.addColorStop(1, 'rgba(147, 210, 255, 0.9)');
          ctx.strokeStyle = grad2;
          ctx.globalAlpha = ribbonAlpha * 0.72;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const f = i / steps;
            const px = tailX + (headX - tailX) * f;
            const wave = -Math.sin(px * 0.042 - elapsed * 0.016 + 0.9) * 9 * Math.sin(f * Math.PI);
            if (i === 0) ctx.moveTo(px, cy + wave);
            else ctx.lineTo(px, cy + wave);
          }
          ctx.stroke();
          ctx.restore();

          // Comet head crystal star flare
          drawStar(
            ctx,
            headX,
            cy + Math.sin(headX * 0.036 - elapsed * 0.014) * 2.5,
            8.5 * ribbonAlpha,
            elapsed * 0.012,
            '#FFF9DC',
            ribbonAlpha * 0.95
          );
          drawStar(
            ctx,
            headX - 3,
            cy,
            6 * ribbonAlpha,
            -elapsed * 0.01,
            '#FFD426',
            ribbonAlpha * 0.85
          );
        }

        // Emit micro-stardust along the sweep path
        if (sweepP < 0.94 && headX - lastEmitX > 14) {
          lastEmitX = headX;
          for (let j = 0; j < 2; j++) {
            sparks.push({
              x: headX - Math.random() * 14,
              y: cy + (Math.random() - 0.5) * 18,
              vx: 14 + Math.random() * 34,
              vy: (Math.random() - 0.5) * 44 - 12,
              size: 2.6 + Math.random() * 4,
              rot: Math.random() * Math.PI,
              vrot: (Math.random() - 0.5) * 7,
              life: 0,
              maxLife: (0.28 + Math.random() * 0.24) * mult,
              color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
              kind: Math.random() < 0.72 ? 'star' : 'orb',
            });
          }
        }

        // 3. Render & step sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vx *= 0.93;
          s.vy *= 0.94;
          s.rot += s.vrot * dt;
          const p = s.life / s.maxLife;
          const a = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;

          if (s.kind === 'star') {
            drawStar(ctx, s.x, s.y, s.size * (1 - p * 0.35), s.rot, s.color, a * 0.92);
          } else {
            ctx.save();
            ctx.globalAlpha = a * 0.82;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, Math.max(1, s.size * 0.42 * (1 - p * 0.4)), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        if (elapsed < totalMs || sparks.length > 0) {
          rafId = window.requestAnimationFrame(tickSummon);
        }
      };

      rafId = window.requestAnimationFrame(tickSummon);
      return () => window.cancelAnimationFrame(rafId);
    }

    // Mode === 'vanish': Starlight Vortex Recall back into the Magic Wand relic
    const totalMs = 540 * mult;
    const particles: RecallParticle[] = [];
    const safeTargets: MagicTabSpawnTarget[] =
      targets.length > 0
        ? [...targets]
        : Array.from({ length: 5 }, (_, idx) => ({
            x: ((idx + 0.5) / 5) * w,
            y: h / 2,
            width: Math.max(48, w / 6),
          }));

    const wandTargetX = BLEED_X - 18;
    const wandTargetY = cy;

    safeTargets.forEach((t, tIdx) => {
      const count = Math.max(4, Math.min(8, Math.round(t.width / 16)));
      for (let i = 0; i < count; i++) {
        const sx = BLEED_X + t.x + (Math.random() - 0.5) * t.width * 0.82;
        const sy = BLEED_Y + t.y + (Math.random() - 0.5) * 20;
        const arcLift = (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 24);
        const ctrlX = (sx + wandTargetX) * 0.5 + (Math.random() - 0.5) * 26;
        const ctrlY = (sy + wandTargetY) * 0.5 + arcLift;

        // Rightmost tabs begin dissolving slightly earlier or wave smoothly inward
        const delay = Math.min(150, tIdx * 18 + Math.random() * 48) * mult;
        const duration = (290 + Math.random() * 140) * mult;

        particles.push({
          startX: sx,
          startY: sy,
          ctrlX,
          ctrlY,
          endX: wandTargetX + (Math.random() - 0.5) * 6,
          endY: wandTargetY + (Math.random() - 0.5) * 6,
          delay,
          duration,
          size: 3 + Math.random() * 4.5,
          rot0: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 10,
          color: PALETTE[(tIdx + i) % PALETTE.length],
          kind: i % 3 === 0 ? 'orb' : 'star',
        });
      }
    });

    const tickVanish = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);

      let aliveCount = 0;

      for (const p of particles) {
        const local = elapsed - p.delay;
        if (local < 0) {
          aliveCount++;
          continue;
        }
        const rawT = local / p.duration;
        if (rawT >= 1) continue;
        aliveCount++;

        const t = easeInOutQuad(rawT);
        const inv = 1 - t;
        const x = inv * inv * p.startX + 2 * inv * t * p.ctrlX + t * t * p.endX;
        const y = inv * inv * p.startY + 2 * inv * t * p.ctrlY + t * t * p.endY;

        // Short trailing tail behind each starlight speck being pulled into wand
        const tailT = Math.max(0, t - 0.14);
        const tailInv = 1 - tailT;
        const tx = tailInv * tailInv * p.startX + 2 * tailInv * tailT * p.ctrlX + tailT * tailT * p.endX;
        const ty = tailInv * tailInv * p.startY + 2 * tailInv * tailT * p.ctrlY + tailT * tailT * p.endY;

        const alpha =
          rawT < 0.16 ? rawT / 0.16 : rawT > 0.78 ? Math.max(0, 1 - (rawT - 0.78) / 0.22) : 1;

        ctx.save();
        ctx.globalAlpha = alpha * 0.42;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1, p.size * 0.34);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.restore();

        const curSize = p.size * (rawT < 0.25 ? 0.75 + rawT : 1.0 - rawT * 0.42);
        if (p.kind === 'star') {
          drawStar(ctx, x, y, curSize, p.rot0 + p.vrot * rawT, p.color, alpha * 0.95);
        } else {
          ctx.save();
          ctx.globalAlpha = alpha * 0.88;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(1.1, curSize * 0.44), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Soft golden-violet absorption glow right at the wand edge as particles arrive
      const glowP = Math.min(1, Math.max(0, (elapsed - 160 * mult) / (340 * mult)));
      if (glowP > 0 && glowP < 1) {
        const glowAlpha = Math.sin(glowP * Math.PI) * 0.65;
        const rad = 12 + glowP * 18;
        const grad = ctx.createRadialGradient(wandTargetX + 6, wandTargetY, 1, wandTargetX + 6, wandTargetY, rad);
        grad.addColorStop(0, `rgba(255, 245, 194, ${glowAlpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(123, 87, 232, ${(glowAlpha * 0.55).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(73, 166, 242, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(wandTargetX + 6, wandTargetY, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      if (elapsed < totalMs && aliveCount > 0) {
        rafId = window.requestAnimationFrame(tickVanish);
      }
    };

    rafId = window.requestAnimationFrame(tickVanish);
    return () => window.cancelAnimationFrame(rafId);
  }, [mode, stageWidth, stageHeight, targets, speedMultiplier]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid={testId}
      className="pointer-events-none absolute z-40"
      style={{
        left: -BLEED_X,
        top: -BLEED_Y,
        width: Math.max(140, Math.round(stageWidth)) + BLEED_X * 2,
        height: Math.max(40, Math.round(stageHeight)) + BLEED_Y * 2,
      }}
    />
  );
}
