import { useEffect, useRef } from 'react';
import type { OriasEmptyIllustration } from './OriasEmptyState';

interface OriasEmptySnowglobeFxProps {
  kind: OriasEmptyIllustration;
  domeSize: number;
  swirlTick: number;
  actionHovered: boolean;
  pointerRef: { current: { nx: number; ny: number; vx: number; vy: number; active: boolean } };
}

interface GlobeParticle {
  /** Normalized snowglobe interior coordinates (-1..1 inside dome circle) */
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: 'star' | 'mote' | 'bubble';
  color: string;
  alpha: number;
  phase: number;
  rot: number;
  vRot: number;
}

interface PortalMote {
  angle: number;
  radius: number;
  y: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

const GLOBE_PALETTE: Record<OriasEmptyIllustration, readonly string[]> = {
  empty: ['#FFFFFF', '#FFD426', '#93D2FF', '#A78BFA', '#FFF2A6'],
  search: ['#FFFFFF', '#93D2FF', '#49A6F2', '#B79BFF', '#FFD426'],
  inbox: ['#FFFFFF', '#C4B5FD', '#93D2FF', '#FFD426', '#E0F2FE'],
  offline: ['#FFFFFF', '#BAE6FD', '#C4B5FD', '#FFD426', '#E0E7FF'],
  error: ['#FFFFFF', '#FDA4AF', '#C4B5FD', '#FFD426', '#93D2FF'],
};

function drawMiniStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = r * 0.25;
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const SNOWGLOBE_BLEED_X = 42;
export const SNOWGLOBE_BLEED_TOP = 28;
export const SNOWGLOBE_BLEED_BOTTOM = 46;

/**
 * OriasEmptySnowglobeFx — 60fps High-DPI Magic Snowglobe Stardust Vortex & Reactive Portal Motes.
 * Gently drifts stardust inside the glass sphere at idle, reacts to cursor motion,
 * erupts into a luminous 3D spiral snowglobe swirl when clicked or switched,
 * and sends rising portal energy motes upward when the primary action button is hovered.
 */
export function OriasEmptySnowglobeFx({
  kind,
  domeSize,
  swirlTick,
  actionHovered,
  pointerRef,
}: OriasEmptySnowglobeFxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const actionHoveredRef = useRef(actionHovered);
  const kindRef = useRef(kind);
  const swirlImpulseRef = useRef(0);

  actionHoveredRef.current = actionHovered;
  kindRef.current = kind;

  useEffect(() => {
    if (swirlTick > 0) {
      swirlImpulseRef.current = Math.min(1.6, swirlImpulseRef.current + 1.15);
    }
  }, [swirlTick]);

  // Subtle automatic swirl whenever illustration preset changes
  useEffect(() => {
    swirlImpulseRef.current = Math.min(1.3, swirlImpulseRef.current + 0.72);
  }, [kind]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvasW = domeSize + SNOWGLOBE_BLEED_X * 2;
    const canvasH = domeSize + SNOWGLOBE_BLEED_TOP + SNOWGLOBE_BLEED_BOTTOM;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = SNOWGLOBE_BLEED_X + domeSize / 2;
    const cy = SNOWGLOBE_BLEED_TOP + domeSize / 2;
    const radius = domeSize * 0.455;
    const portalCy = SNOWGLOBE_BLEED_TOP + domeSize + 10;

    const particles: GlobeParticle[] = [];
    const portalMotes: PortalMote[] = [];

    const seedColors = GLOBE_PALETTE[kindRef.current];
    const count = domeSize >= 150 ? 34 : 26;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 0.88;
      const roll = Math.random();
      particles.push({
        x: Math.cos(a) * r,
        y: Math.sin(a) * r,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.14,
        size: roll < 0.28 ? 3.2 + Math.random() * 2.6 : 1.4 + Math.random() * 2.1,
        kind: roll < 0.28 ? 'star' : roll < 0.82 ? 'mote' : 'bubble',
        color: seedColors[i % seedColors.length],
        alpha: 0.45 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 2.2,
      });
    }

    if (prefersReduced) {
      // Render one calm static frame of twinkling stardust inside the dome
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();
      for (const p of particles) {
        const px = cx + p.x * radius;
        const py = cy + p.y * radius;
        if (p.kind === 'star') {
          drawMiniStar(ctx, px, py, p.size, p.rot, p.color, p.alpha * 0.85);
        } else {
          ctx.globalAlpha = p.alpha * 0.65;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let activeSwirl = 0;
    let portalEnergy = 0;

    const tick = (now: number) => {
      const dt = Math.min(32, Math.max(8, now - lastTime));
      const dtSec = dt / 1000;
      lastTime = now;

      // Consume swirl impulse smoothly into swirling vortex energy
      if (swirlImpulseRef.current > 0.005) {
        const boost = swirlImpulseRef.current;
        activeSwirl = Math.min(2.2, activeSwirl + boost);
        swirlImpulseRef.current = 0;

        // Kick every particle into an upward helical snowglobe burst!
        const palette = GLOBE_PALETTE[kindRef.current];
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const angle = Math.atan2(p.y, p.x);
          const tangX = -Math.sin(angle);
          const tangY = Math.cos(angle);
          const power = (1.1 + Math.random() * 1.45) * boost;
          p.vx += tangX * power + (Math.random() - 0.5) * 0.85 * boost;
          p.vy += tangY * power * 0.65 - (0.55 + Math.random() * 0.9) * boost;
          p.color = palette[i % palette.length];
        }
      }

      activeSwirl *= Math.pow(0.24, dtSec);
      const targetPortal = actionHoveredRef.current ? 1 : 0;
      portalEnergy += (targetPortal - portalEnergy) * Math.min(1, dtSec * 6.5);

      ctx.clearRect(0, 0, canvasW, canvasH);

      const ptr = pointerRef.current;
      const palette = GLOBE_PALETTE[kindRef.current];

      // 1) Draw rising prism portal motes from beneath the dome (outside dome clip!)
      const spawnRate = (0.04 + portalEnergy * 0.24 + activeSwirl * 0.14) * (dt / 16);
      if (Math.random() < spawnRate && portalMotes.length < 36) {
        portalMotes.push({
          angle: Math.random() * Math.PI * 2,
          radius: domeSize * (0.22 + Math.random() * 0.28),
          y: portalCy + (Math.random() - 0.5) * 6,
          vy: -(24 + portalEnergy * 46 + activeSwirl * 22 + Math.random() * 24),
          size: 1.5 + Math.random() * 2.2,
          life: 0,
          maxLife: 700 + Math.random() * 550,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }

      for (let i = portalMotes.length - 1; i >= 0; i--) {
        const m = portalMotes[i];
        m.life += dt;
        if (m.life >= m.maxLife) {
          portalMotes.splice(i, 1);
          continue;
        }
        const prog = m.life / m.maxLife;
        m.angle += (0.85 + portalEnergy * 2.2) * dtSec;
        m.y += m.vy * dtSec;
        const shrink = 1 - prog * 0.35;
        const mx = cx + Math.cos(m.angle) * m.radius * shrink;
        const my = m.y + Math.sin(m.angle) * (m.radius * 0.16);
        const alpha =
          (prog < 0.2 ? prog / 0.2 : Math.pow(1 - (prog - 0.2) / 0.8, 1.4)) *
          (0.55 + portalEnergy * 0.45);

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glow = ctx.createRadialGradient(mx, my, 0.2, mx, my, m.size * 3.1);
        glow.addColorStop(0, '#FFFFFF');
        glow.addColorStop(0.35, m.color);
        glow.addColorStop(1, 'rgba(110, 66, 238, 0)');
        ctx.fillStyle = glow;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(mx, my, m.size * 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2) Draw Snowglobe Interior Stardust & Swirl (clipped smoothly inside glass sphere)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Subtle swirling aurora sheen inside dome during click-swirl or action hover
      const auraIntensity = Math.min(0.42, activeSwirl * 0.22 + portalEnergy * 0.16);
      if (auraIntensity > 0.01) {
        const rotA = now * 0.0024;
        const gx = cx + Math.cos(rotA) * radius * 0.32;
        const gy = cy + Math.sin(rotA) * radius * 0.28;
        const swirlGrad = ctx.createRadialGradient(gx, gy, 2, cx, cy, radius * 0.95);
        swirlGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
        swirlGrad.addColorStop(0.42, 'rgba(147, 210, 255, 0.28)');
        swirlGrad.addColorStop(0.76, 'rgba(124, 90, 240, 0.18)');
        swirlGrad.addColorStop(1, 'rgba(255, 212, 38, 0)');
        ctx.fillStyle = swirlGrad;
        ctx.globalAlpha = auraIntensity;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle orbital snowglobe swirl + cursor wake + upward portal lift
        const angle = Math.atan2(p.y, p.x);
        const swirlForce = 0.22 + activeSwirl * 1.9 + portalEnergy * 0.85;
        p.vx += (-Math.sin(angle) * swirlForce * 0.45 + Math.sin(now * 0.0016 + p.phase) * 0.18) * dtSec;
        p.vy += (Math.cos(angle) * swirlForce * 0.22 - (0.04 + portalEnergy * 0.32)) * dtSec;

        if (ptr.active) {
          p.vx += ptr.vx * 0.35 * dtSec;
          p.vy += ptr.vy * 0.35 * dtSec;
        }

        // Smooth fluid drag inside crystal snowglobe
        const drag = Math.pow(0.46, dtSec);
        p.vx *= drag;
        p.vy *= drag;

        // Soft settling downward bias at calm idle so it behaves like real snowglobe dust
        if (activeSwirl < 0.25 && portalEnergy < 0.2) {
          p.vy += 0.055 * dtSec;
          if (p.y > 0.78) {
            p.vy -= 0.42 * dtSec;
          }
        }

        p.x += p.vx * dtSec;
        p.y += p.vy * dtSec;
        p.rot += p.vRot * dtSec * (1 + activeSwirl * 2.5);

        // Soft spherical inner-wall bounce so particles glide along the curved glass wall
        const dist = Math.hypot(p.x, p.y);
        if (dist > 0.91) {
          const nx = p.x / dist;
          const ny = p.y / dist;
          p.x = nx * 0.91;
          p.y = ny * 0.91;
          const dot = p.vx * nx + p.vy * ny;
          if (dot > 0) {
            p.vx -= 1.45 * dot * nx;
            p.vy -= 1.45 * dot * ny;
          }
        }

        const px = cx + p.x * radius;
        const py = cy + p.y * radius;
        const twinkle = 0.62 + 0.38 * Math.sin(now * 0.0042 + p.phase);
        const alpha = Math.min(1, p.alpha * twinkle * (0.85 + activeSwirl * 0.35 + portalEnergy * 0.25));

        if (p.kind === 'star') {
          drawMiniStar(
            ctx,
            px,
            py,
            p.size * (0.88 + activeSwirl * 0.22),
            p.rot,
            p.color,
            alpha
          );
        } else if (p.kind === 'bubble') {
          ctx.save();
          ctx.globalAlpha = alpha * 0.65;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 1.15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha * 0.24;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          const g = ctx.createRadialGradient(px, py, 0.2, px, py, p.size * 2.5);
          g.addColorStop(0, '#FFFFFF');
          g.addColorStop(0.4, p.color);
          g.addColorStop(1, 'rgba(124, 90, 240, 0)');
          ctx.fillStyle = g;
          ctx.globalAlpha = alpha * 0.9;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.restore();

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [domeSize, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute z-20"
      style={{
        left: `-${SNOWGLOBE_BLEED_X}px`,
        top: `-${SNOWGLOBE_BLEED_TOP}px`,
        width: `${domeSize + SNOWGLOBE_BLEED_X * 2}px`,
        height: `${domeSize + SNOWGLOBE_BLEED_TOP + SNOWGLOBE_BLEED_BOTTOM}px`,
      }}
    />
  );
}
