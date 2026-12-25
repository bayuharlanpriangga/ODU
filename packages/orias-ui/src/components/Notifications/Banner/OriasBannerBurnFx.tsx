import { useEffect, useRef, type RefObject } from 'react';
import type { NotificationTone } from '../shared';

export interface OriasBannerBurnSnapshot {
  width: number;
  height: number;
  splitX: number;
}

interface OriasBannerBurnFxProps {
  tone: NotificationTone;
  snapshot: OriasBannerBurnSnapshot;
  leftHalfRef: RefObject<HTMLDivElement | null>;
  leftClipRef: RefObject<HTMLDivElement | null>;
  rightHalfRef: RefObject<HTMLDivElement | null>;
  rightClipRef: RefObject<HTMLDivElement | null>;
  onBurnComplete: () => void;
  onAnimationEnd: () => void;
}

interface ArcaneFirePalette {
  core: string;
  inner: string;
  mid: string;
  outer: string;
  scorch: string;
  spark: string;
  ash: string;
}

const ARCANE_FIRE_PALETTES: Record<NotificationTone, ArcaneFirePalette> = {
  info: {
    core: '#FFFFFF',
    inner: '#E8F7FF',
    mid: '#49A6F2',
    outer: '#6E42EE',
    scorch: 'rgba(110, 66, 238, 0.42)',
    spark: '#FFD426',
    ash: '#B9DCFF',
  },
  success: {
    core: '#FFFFFF',
    inner: '#FFF2A6',
    mid: '#7C5AF0',
    outer: '#49A6F2',
    scorch: 'rgba(124, 90, 240, 0.44)',
    spark: '#FFD426',
    ash: '#DCD2FF',
  },
  warning: {
    core: '#FFFFFF',
    inner: '#FFF6BA',
    mid: '#FFD426',
    outer: '#8C62F2',
    scorch: 'rgba(229, 176, 0, 0.46)',
    spark: '#FFEA78',
    ash: '#FFE8A3',
  },
  danger: {
    core: '#FFFFFF',
    inner: '#FFE4A8',
    mid: '#F43F5E',
    outer: '#8B46D9',
    scorch: 'rgba(225, 29, 72, 0.44)',
    spark: '#FFD426',
    ash: '#FFC2D1',
  },
};

interface FireParticle {
  kind: 'ember' | 'ash' | 'star' | 'rip';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  rot: number;
  vRot: number;
  phase: number;
  color: string;
  glowColor: string;
}

export const BANNER_BURN_BLEED_X = 60;
export const BANNER_BURN_BLEED_Y = 76;

const TEAR_DURATION = 260;
const BURN_START = 215;
const LEFT_BURN_DURATION = 660;
const RIGHT_BURN_DURATION = 520;
const BURN_COMPLETE_AT = BURN_START + LEFT_BURN_DURATION; // 875ms
const TOTAL_FX_DURATION = 1140; // extra tail for floating embers during collapse
const STEPS = 16;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const k = clamp(t, 0, 1);
  return 1 - Math.pow(1 - k, 3);
}

function easeInOutCubic(t: number): number {
  const k = clamp(t, 0, 1);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
}

function easeInQuad(t: number): number {
  const k = clamp(t, 0, 1);
  return k * k;
}

/**
 * Compute affine translation for `transform-origin: 0 0` that rotates around `(px, py)`
 * by `rot` radians and translates by `(dx, dy)`.
 */
function computePivotTransform(
  px: number,
  py: number,
  dx: number,
  dy: number,
  rot: number
) {
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);
  return {
    tx: px + dx - (px * cos - py * sin),
    ty: py + dy - (px * sin + py * cos),
    cos,
    sin,
    rot,
  };
}

function drawFourPointStar(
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
  const inner = r * 0.24;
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

/**
 * OriasBannerBurnFx — 60fps Synchronized Perforation Tear + Dual Arcane Magic Paper Burn Engine.
 * Drives both split-half DOM transforms/jagged clip-paths and the high-DPI Canvas arcane flames
 * from one unified rAF timeline for sub-pixel 1:1 lockstep with generous bleed (zero box clipping).
 */
export function OriasBannerBurnFx({
  tone,
  snapshot,
  leftHalfRef,
  leftClipRef,
  rightHalfRef,
  rightClipRef,
  onBurnComplete,
  onAnimationEnd,
}: OriasBannerBurnFxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onBurnCompleteRef = useRef(onBurnComplete);
  const onAnimationEndRef = useRef(onAnimationEnd);

  onBurnCompleteRef.current = onBurnComplete;
  onAnimationEndRef.current = onAnimationEnd;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width: W, height: H, splitX: SX } = snapshot;
    const RW = Math.max(12, W - SX);
    const palette = ARCANE_FIRE_PALETTES[tone];

    const canvasW = W + BANNER_BURN_BLEED_X * 2;
    const canvasH = H + BANNER_BURN_BLEED_Y * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Deterministic per-dismiss variation seed so repeated dismisses feel alive
    const seed = (SX * 0.13 + H * 0.07 + (performance.now() % 17)) % 10;

    // Precompute perforation tooth serration along the vertical tear seam
    const teeth: number[] = [];
    for (let i = 0; i <= STEPS; i++) {
      if (i === 0 || i === STEPS) {
        teeth.push(0);
      } else {
        const jagged =
          Math.sin(i * 2.65 + seed) * 2.6 +
          Math.cos(i * 5.3 - seed * 0.6) * 1.15;
        teeth.push(jagged);
      }
    }

    const particles: FireParticle[] = [];
    let rafId = 0;
    let startTime = 0;
    let lastTime = 0;
    let prevRipY = 0;
    let ignitionBurstFired = false;
    let burnCompletedFired = false;
    let endedFired = false;

    const spawnParticle = (p: FireParticle) => {
      if (particles.length < 180) {
        particles.push(p);
      }
    };

    const drawBurnFrontFlames = (
      pts: { x: number; y: number }[],
      xf: ReturnType<typeof computePivotTransform>,
      side: 'left' | 'right',
      intensity: number,
      elapsed: number,
      dt: number
    ) => {
      if (pts.length < 2 || intensity <= 0.01) return;

      const worldPts = pts.map((p) => ({
        x: BANNER_BURN_BLEED_X + xf.tx + p.x * xf.cos - p.y * xf.sin,
        y: BANNER_BURN_BLEED_Y + xf.ty + p.x * xf.sin + p.y * xf.cos,
      }));

      // Direction pointing inward into the surviving paper for scorch halo
      const inwardSign = side === 'left' ? -1 : 1;
      const inDx = inwardSign * xf.cos;
      const inDy = inwardSign * xf.sin;

      ctx.save();

      // 1) Translucent glowing arcane scorch rim slightly inside the surviving crystal paper
      ctx.beginPath();
      for (let i = 0; i < worldPts.length; i++) {
        const pt = worldPts[i];
        const sx = pt.x + inDx * 3.5;
        const sy = pt.y + inDy * 3.5;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = palette.scorch;
      ctx.lineWidth = 8.5 * intensity;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.52 * intensity;
      ctx.stroke();

      // 2) Additive arcane flame glow layers along the jagged burn edge
      ctx.globalCompositeOperation = 'lighter';

      // Outer violet/prism flame aura
      ctx.beginPath();
      for (let i = 0; i < worldPts.length; i++) {
        const pt = worldPts[i];
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = palette.outer;
      ctx.lineWidth = 15 * intensity;
      ctx.globalAlpha = 0.42 * intensity;
      ctx.stroke();

      // Mid energetic plasma stroke
      ctx.strokeStyle = palette.mid;
      ctx.lineWidth = 7.5 * intensity;
      ctx.globalAlpha = 0.72 * intensity;
      ctx.stroke();

      // Crisp white-hot incandescent burning edge filament
      ctx.strokeStyle = palette.core;
      ctx.lineWidth = 2.6 * intensity;
      ctx.globalAlpha = 0.96 * intensity;
      ctx.stroke();

      // 3) Flickering magical flame tongues licking upward along the burn front
      for (let i = 0; i < worldPts.length; i += 2) {
        const pt = worldPts[i];
        const flicker =
          0.65 +
          0.35 * Math.sin(elapsed * 0.022 + i * 1.9 + (side === 'left' ? 0 : 3.1));
        const flameH = (15 + 14 * flicker) * intensity;
        const flameW = (5.5 + 3.2 * flicker) * intensity;
        const sway =
          Math.sin(elapsed * 0.017 + i * 2.3) * 4.5 +
          (side === 'left' ? -2.2 : 2.8);

        const grad = ctx.createRadialGradient(
          pt.x,
          pt.y - flameH * 0.12,
          0.8,
          pt.x + sway * 0.5,
          pt.y - flameH * 0.55,
          flameH
        );
        grad.addColorStop(0, palette.core);
        grad.addColorStop(0.24, palette.inner);
        grad.addColorStop(0.56, palette.mid);
        grad.addColorStop(0.84, palette.outer);
        grad.addColorStop(1, 'rgba(110, 66, 238, 0)');

        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.62 * intensity * flicker;
        ctx.beginPath();
        ctx.moveTo(pt.x - flameW, pt.y + 2);
        ctx.quadraticCurveTo(
          pt.x - flameW * 0.8 + sway * 0.4,
          pt.y - flameH * 0.58,
          pt.x + sway,
          pt.y - flameH
        );
        ctx.quadraticCurveTo(
          pt.x + flameW * 0.8 + sway * 0.4,
          pt.y - flameH * 0.52,
          pt.x + flameW,
          pt.y + 2
        );
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();

      // 4) Emit rising embers, glowing ash flecks, and Orias 4-point starlight motes
      const emitChance = dt * 0.085 * intensity;
      for (let i = 0; i < worldPts.length; i++) {
        if (Math.random() < emitChance) {
          const pt = worldPts[i];
          const roll = Math.random();
          if (roll < 0.52) {
            // Glowing rising ember
            spawnParticle({
              kind: 'ember',
              x: pt.x + (Math.random() - 0.5) * 4,
              y: pt.y + (Math.random() - 0.5) * 4,
              vx: (side === 'left' ? -14 : 18) + (Math.random() - 0.5) * 34,
              vy: -(36 + Math.random() * 64),
              size: 1.6 + Math.random() * 2.4,
              life: 0,
              maxLife: 340 + Math.random() * 340,
              rot: Math.random() * Math.PI * 2,
              vRot: (Math.random() - 0.5) * 6,
              phase: Math.random() * Math.PI * 2,
              color: Math.random() < 0.45 ? palette.spark : palette.inner,
              glowColor: Math.random() < 0.5 ? palette.mid : palette.outer,
            });
          } else if (roll < 0.8) {
            // Tumbling luminous paper ash flake
            spawnParticle({
              kind: 'ash',
              x: pt.x + (Math.random() - 0.5) * 5,
              y: pt.y + (Math.random() - 0.5) * 5,
              vx: (side === 'left' ? -22 : 24) + (Math.random() - 0.5) * 26,
              vy: -(22 + Math.random() * 44),
              size: 2.2 + Math.random() * 2.8,
              life: 0,
              maxLife: 420 + Math.random() * 320,
              rot: Math.random() * Math.PI * 2,
              vRot: (Math.random() - 0.5) * 10,
              phase: Math.random() * Math.PI * 2,
              color: palette.ash,
              glowColor: palette.outer,
            });
          } else {
            // Crisp 4-point Orias starlight mote
            spawnParticle({
              kind: 'star',
              x: pt.x + (Math.random() - 0.5) * 7,
              y: pt.y + (Math.random() - 0.5) * 7,
              vx: (Math.random() - 0.5) * 36,
              vy: -(26 + Math.random() * 48),
              size: 3.4 + Math.random() * 3.6,
              life: 0,
              maxLife: 300 + Math.random() * 280,
              rot: Math.random() * Math.PI,
              vRot: (Math.random() - 0.5) * 4.5,
              phase: Math.random() * Math.PI * 2,
              color: Math.random() < 0.55 ? palette.spark : palette.core,
              glowColor: palette.mid,
            });
          }
        }
      }
    };

    const tick = (now: number) => {
      if (!startTime) {
        startTime = now;
        lastTime = now;
      }
      const elapsed = now - startTime;
      const dt = Math.min(34, Math.max(8, now - lastTime));
      lastTime = now;

      ctx.clearRect(0, 0, canvasW, canvasH);

      // Phase progress values
      const ripRaw = clamp(elapsed / TEAR_DURATION, 0, 1);
      const ripP = easeInOutCubic(ripRaw);
      const ripY = ripP * H;

      // Split & tilt kinematics: both halves peel apart organically as the perforation rips
      const splitP = easeOutCubic(clamp((elapsed - 20) / 300, 0, 1));
      const driftP = easeInQuad(clamp((elapsed - BURN_START) / LEFT_BURN_DURATION, 0, 1));

      const leftRot = -((2.4 * splitP + 1.4 * driftP) * Math.PI) / 180;
      const leftDx = -(9 * splitP + 10 * driftP);
      const leftDy = -(1.5 * splitP) + 4 * driftP;
      const leftXf = computePivotTransform(SX * 0.25, H * 0.92, leftDx, leftDy, leftRot);

      const rightRot = ((7.2 * splitP + 5.5 * driftP) * Math.PI) / 180;
      const rightDx = 14 * splitP + 16 * driftP;
      const rightDy = 4.5 * splitP + 11 * driftP;
      const rightXf = computePivotTransform(SX + RW * 0.45, H * 0.92, rightDx, rightDy, rightRot);

      // Burn progress per half (Right stub is narrower so it finishes slightly earlier naturally)
      const burnLP = clamp((elapsed - BURN_START) / LEFT_BURN_DURATION, 0, 1);
      const burnRP = clamp((elapsed - (BURN_START + 18)) / RIGHT_BURN_DURATION, 0, 1);
      const burnLEased = burnLP < 0.15 ? burnLP : easeInOutCubic(burnLP);
      const burnREased = burnRP < 0.15 ? burnRP : easeInOutCubic(burnRP);

      // Build jagged edge coordinates for Left Half & Right Half
      const leftEdgePts: { x: number; y: number }[] = [];
      const rightEdgePts: { x: number; y: number }[] = [];

      const leftBaseX = SX * (1 - burnLEased) - 14 * burnLEased;
      const rightBaseX = SX + RW * burnREased + 14 * burnREased;

      const leftAmp =
        burnLEased > 0
          ? Math.min(1, burnLEased * 4.2) * Math.min(1, (1 - burnLEased) * 4.5)
          : 0;
      const rightAmp =
        burnREased > 0
          ? Math.min(1, burnREased * 4.2) * Math.min(1, (1 - burnREased) * 4.5)
          : 0;

      for (let i = 0; i <= STEPS; i++) {
        const yn = i / STEPS;
        const y = yn * H;
        // Perforation serration appears progressively as the rip spark passes y
        const tornWeight = clamp((ripY - y + 14) / 18, 0, 1);
        const toothL = teeth[i] * tornWeight * (1 - Math.min(1, burnLEased * 3));
        const toothR = teeth[i] * tornWeight * (1 - Math.min(1, burnREased * 3));

        const waveL =
          Math.sin(yn * 7.2 + elapsed * 0.0068 + seed) * 11 +
          Math.sin(yn * 15.6 - elapsed * 0.0115 + seed * 1.7) * 5 +
          Math.cos(yn * 3.1 + burnLEased * 4.2) * 8 +
          Math.sin(yn * Math.PI) * 9 * Math.sin(burnLEased * Math.PI);

        const waveR =
          Math.sin(yn * 8.1 - elapsed * 0.0074 + seed * 2.3) * 10 +
          Math.sin(yn * 16.4 + elapsed * 0.012 + seed * 0.9) * 4.8 +
          Math.cos(yn * 3.4 + burnREased * 4.5) * 7 -
          Math.sin(yn * Math.PI) * 8 * Math.sin(burnREased * Math.PI);

        const lx = clamp(leftBaseX + toothL + waveL * leftAmp, -2, SX + 4);
        const rx = clamp(rightBaseX + toothR + waveR * rightAmp, SX - 4, W + 2);

        leftEdgePts.push({ x: lx, y });
        rightEdgePts.push({ x: rx, y });
      }

      // Sync Left Half DOM transform + jagged clip-path (separated so drop-shadow hugs the jagged edge!)
      const leftEl = leftHalfRef.current;
      const leftClipEl = leftClipRef.current;
      if (leftEl) {
        if (burnLP >= 1) {
          leftEl.style.opacity = '0';
          leftEl.style.visibility = 'hidden';
        } else {
          const polyPts = [
            `-2px -2px`,
            `${leftEdgePts[0].x.toFixed(1)}px -2px`,
            ...leftEdgePts.slice(1, STEPS).map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`),
            `${leftEdgePts[STEPS].x.toFixed(1)}px ${(H + 2).toFixed(1)}px`,
            `-2px ${(H + 2).toFixed(1)}px`,
          ];
          leftEl.style.transform = `translate3d(${leftXf.tx.toFixed(2)}px, ${leftXf.ty.toFixed(2)}px, 0) rotate(${leftXf.rot.toFixed(4)}rad)`;
          leftEl.style.opacity = burnLP > 0.88 ? `${clamp((1 - burnLP) / 0.12, 0, 1).toFixed(3)}` : '1';
          if (leftClipEl) {
            leftClipEl.style.clipPath = `polygon(${polyPts.join(', ')})`;
          }
        }
      }

      // Sync Right Stub Half DOM transform + jagged clip-path
      const rightEl = rightHalfRef.current;
      const rightClipEl = rightClipRef.current;
      if (rightEl) {
        if (burnRP >= 1) {
          rightEl.style.opacity = '0';
          rightEl.style.visibility = 'hidden';
        } else {
          const polyPts = [
            `${rightEdgePts[0].x.toFixed(1)}px -2px`,
            ...rightEdgePts.slice(1, STEPS).map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`),
            `${rightEdgePts[STEPS].x.toFixed(1)}px ${(H + 2).toFixed(1)}px`,
            `${(W + 2).toFixed(1)}px ${(H + 2).toFixed(1)}px`,
            `${(W + 2).toFixed(1)}px -2px`,
          ];
          rightEl.style.transform = `translate3d(${rightXf.tx.toFixed(2)}px, ${rightXf.ty.toFixed(2)}px, 0) rotate(${rightXf.rot.toFixed(4)}rad)`;
          rightEl.style.opacity = burnRP > 0.86 ? `${clamp((1 - burnRP) / 0.14, 0, 1).toFixed(3)}` : '1';
          if (rightClipEl) {
            rightClipEl.style.clipPath = `polygon(${polyPts.join(', ')})`;
          }
        }
      }

      // Luminous freshly-torn seam edge glow on both halves right before flames ignite
      if (ripY > 4 && burnLP < 0.18) {
        const edgeFade = clamp(1 - burnLP / 0.18, 0, 1);
        const drawTornEdgeGlow = (
          pts: { x: number; y: number }[],
          xf: ReturnType<typeof computePivotTransform>
        ) => {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.beginPath();
          let started = false;
          for (let i = 0; i < pts.length; i++) {
            if (pts[i].y > ripY + 2) break;
            const wx = BANNER_BURN_BLEED_X + xf.tx + pts[i].x * xf.cos - pts[i].y * xf.sin;
            const wy = BANNER_BURN_BLEED_Y + xf.ty + pts[i].x * xf.sin + pts[i].y * xf.cos;
            if (!started) {
              ctx.moveTo(wx, wy);
              started = true;
            } else {
              ctx.lineTo(wx, wy);
            }
          }
          if (started) {
            ctx.strokeStyle = palette.mid;
            ctx.lineWidth = 4.5;
            ctx.globalAlpha = 0.55 * edgeFade;
            ctx.stroke();

            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.6;
            ctx.globalAlpha = 0.85 * edgeFade;
            ctx.stroke();
          }
          ctx.restore();
        };
        drawTornEdgeGlow(leftEdgePts, leftXf);
        drawTornEdgeGlow(rightEdgePts, rightXf);
      }

      // Arcane Ignition Whoosh Burst the moment both halves start catching magic fire
      if (!ignitionBurstFired && elapsed >= BURN_START) {
        ignitionBurstFired = true;
        for (let i = 0; i < leftEdgePts.length; i += 2) {
          const lp = leftEdgePts[i];
          const rp = rightEdgePts[i];
          const lwx = BANNER_BURN_BLEED_X + leftXf.tx + lp.x * leftXf.cos - lp.y * leftXf.sin;
          const lwy = BANNER_BURN_BLEED_Y + leftXf.ty + lp.x * leftXf.sin + lp.y * leftXf.cos;
          const rwx = BANNER_BURN_BLEED_X + rightXf.tx + rp.x * rightXf.cos - rp.y * rightXf.sin;
          const rwy = BANNER_BURN_BLEED_Y + rightXf.ty + rp.x * rightXf.sin + rp.y * rightXf.cos;

          spawnParticle({
            kind: i % 4 === 0 ? 'star' : 'ember',
            x: lwx,
            y: lwy,
            vx: -(18 + Math.random() * 44),
            vy: -(24 + Math.random() * 52),
            size: i % 4 === 0 ? 5.2 : 2.6,
            life: 0,
            maxLife: 320 + Math.random() * 240,
            rot: Math.random() * Math.PI,
            vRot: (Math.random() - 0.5) * 5,
            phase: Math.random() * Math.PI * 2,
            color: palette.spark,
            glowColor: palette.outer,
          });
          spawnParticle({
            kind: i % 4 === 0 ? 'star' : 'ember',
            x: rwx,
            y: rwy,
            vx: 20 + Math.random() * 48,
            vy: -(24 + Math.random() * 52),
            size: i % 4 === 0 ? 5.2 : 2.6,
            life: 0,
            maxLife: 320 + Math.random() * 240,
            rot: Math.random() * Math.PI,
            vRot: (Math.random() - 0.5) * 5,
            phase: Math.random() * Math.PI * 2,
            color: palette.spark,
            glowColor: palette.mid,
          });
        }
      }

      // STAGE 1 FX: Luminous Perforation Tear Spark zipping top → bottom
      if (elapsed <= TEAR_DURATION + 40) {
        const ripAlpha = clamp(1 - Math.max(0, elapsed - TEAR_DURATION) / 40, 0, 1);
        const seamCx = BANNER_BURN_BLEED_X + SX;
        const tipCy = BANNER_BURN_BLEED_Y + ripY;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        // Glowing freshly-torn luminous seam trail behind the rip spark
        if (ripY > 2) {
          const trailGrad = ctx.createLinearGradient(
            seamCx,
            BANNER_BURN_BLEED_Y,
            seamCx,
            tipCy
          );
          trailGrad.addColorStop(0, 'rgba(110, 66, 238, 0.12)');
          trailGrad.addColorStop(0.55, palette.mid);
          trailGrad.addColorStop(1, palette.core);

          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 3.2;
          ctx.globalAlpha = 0.85 * ripAlpha;
          ctx.beginPath();
          ctx.moveTo(seamCx, BANNER_BURN_BLEED_Y);
          ctx.lineTo(seamCx, tipCy);
          ctx.stroke();
        }

        // Bright tearing spark starhead at (seamCx, tipCy)
        if (ripRaw < 1) {
          const halo = ctx.createRadialGradient(seamCx, tipCy, 1, seamCx, tipCy, 22);
          halo.addColorStop(0, '#FFFFFF');
          halo.addColorStop(0.28, palette.spark);
          halo.addColorStop(0.62, palette.mid);
          halo.addColorStop(1, 'rgba(110, 66, 238, 0)');
          ctx.fillStyle = halo;
          ctx.globalAlpha = 0.95 * ripAlpha;
          ctx.beginPath();
          ctx.arc(seamCx, tipCy, 22, 0, Math.PI * 2);
          ctx.fill();

          drawFourPointStar(ctx, seamCx, tipCy, 11, elapsed * 0.014, '#FFFFFF', ripAlpha);

          // Spawn crackling rip sparks perpendicularly off the tear line
          if (ripY - prevRipY > 1.5) {
            const count = 2 + Math.floor(Math.random() * 2);
            for (let k = 0; k < count; k++) {
              const dir = Math.random() < 0.5 ? -1 : 1;
              spawnParticle({
                kind: 'rip',
                x: seamCx + (Math.random() - 0.5) * 4,
                y: tipCy + (Math.random() - 0.5) * 4,
                vx: dir * (45 + Math.random() * 90),
                vy: (Math.random() - 0.55) * 56,
                size: 1.5 + Math.random() * 1.9,
                life: 0,
                maxLife: 170 + Math.random() * 150,
                rot: Math.random() * Math.PI,
                vRot: 0,
                phase: 0,
                color: Math.random() < 0.5 ? '#FFFFFF' : palette.spark,
                glowColor: palette.mid,
              });
            }
          }
        }
        ctx.restore();
        prevRipY = ripY;
      }

      // STAGE 2 FX: Dual Arcane Magic Fire Eating Both Torn Halves
      if (burnLP > 0 && burnLP < 1) {
        const intensityL =
          Math.min(1, burnLP * 5.2) * Math.min(1, (1 - burnLP) * 5.5);
        drawBurnFrontFlames(leftEdgePts, leftXf, 'left', intensityL, elapsed, dt);
      }

      if (burnRP > 0 && burnRP < 1) {
        const intensityR =
          Math.min(1, burnRP * 5.2) * Math.min(1, (1 - burnRP) * 5.5);
        drawBurnFrontFlames(rightEdgePts, rightXf, 'right', intensityR, elapsed, dt);
      }

      // Update & draw all active particles (embers, ash, 4-point starlight, rip sparks)
      const dtSec = dt / 1000;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        const alpha =
          progress < 0.15
            ? progress / 0.15
            : Math.pow(1 - (progress - 0.15) / 0.85, 1.35);

        if (p.kind === 'rip') {
          p.vx *= 0.91;
          p.vy = p.vy * 0.92 + 12 * dtSec;
        } else {
          // Gentle buoyant upward swirl
          p.vx += Math.sin(elapsed * 0.008 + p.phase) * 28 * dtSec;
          p.vx *= 0.975;
          p.vy -= 14 * dtSec;
        }

        p.x += p.vx * dtSec;
        p.y += p.vy * dtSec;
        p.rot += p.vRot * dtSec;

        ctx.save();
        if (p.kind === 'ember' || p.kind === 'rip') {
          ctx.globalCompositeOperation = 'lighter';
          const r = p.size * (1 - progress * 0.45);
          const g = ctx.createRadialGradient(p.x, p.y, 0.2, p.x, p.y, r * 3.2);
          g.addColorStop(0, p.color);
          g.addColorStop(0.42, p.glowColor);
          g.addColorStop(1, 'rgba(110, 66, 238, 0)');
          ctx.fillStyle = g;
          ctx.globalAlpha = alpha * 0.95;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'ash') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha * 0.82;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.glowColor;
          ctx.shadowBlur = 5;
          const s = p.size * (1 - progress * 0.35);
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.72, 0);
          ctx.lineTo(0, s * 0.85);
          ctx.lineTo(-s * 0.68, 0.15 * s);
          ctx.closePath();
          ctx.fill();
        } else if (p.kind === 'star') {
          ctx.globalCompositeOperation = 'lighter';
          const s = p.size * (0.65 + 0.55 * Math.sin(progress * Math.PI));
          drawFourPointStar(ctx, p.x, p.y, s, p.rot, p.color, alpha);
        }
        ctx.restore();
      }

      // Trigger smooth wrapper height collapse once both halves finish burning
      if (!burnCompletedFired && elapsed >= BURN_COMPLETE_AT) {
        burnCompletedFired = true;
        onBurnCompleteRef.current();
      }

      if (elapsed < TOTAL_FX_DURATION || (particles.length > 0 && elapsed < 1340)) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!endedFired) {
        endedFired = true;
        onAnimationEndRef.current();
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [snapshot, tone, leftHalfRef, leftClipRef, rightHalfRef, rightClipRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute z-30"
      style={{
        left: `-${BANNER_BURN_BLEED_X}px`,
        top: `-${BANNER_BURN_BLEED_Y}px`,
        width: `${snapshot.width + BANNER_BURN_BLEED_X * 2}px`,
        height: `${snapshot.height + BANNER_BURN_BLEED_Y * 2}px`,
      }}
    />
  );
}
