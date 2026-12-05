import type { OriasClickEffectStyle } from '../../../lib/utils/Effect/clickEffect';

export const ORIAS_PARTICLE_COLORS = [
  '#5227CC',
  '#49A6F2',
  '#93D2FF',
  '#FFD426',
  '#7C5AF0',
] as const;

export type ClickParticleKind =
  | 'star'
  | 'dot'
  | 'ring'
  | 'rune'
  | 'seal'
  | 'shard'
  | 'comet'
  | 'bloom'
  | 'firefly';

export interface ActiveClickParticle {
  style: OriasClickEffectStyle;
  kind: ClickParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  size: number;
  maxSize: number;
  rot: number;
  vrot: number;
  curve: number;
  swayPhase: number;
  color: string;
  glyph?: string;
  age: number;
  delay: number;
  life: number;
  trail?: Array<{ x: number; y: number }>;
}

export interface ClickSpawnContext {
  x: number;
  y: number;
  sizeMultiplier: number;
  scaleCount: (base: number) => number;
}

export interface ClickEffectStyleModule {
  spawn: (ctx: ClickSpawnContext) => ActiveClickParticle[];
  update?: (p: ActiveClickParticle, dt: number, elapsed: number) => void;
  draw: (
    ctx: CanvasRenderingContext2D,
    p: ActiveClickParticle,
    t: number,
    elapsed: number,
    alpha: number
  ) => void;
}

export function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  rot: number,
  fill: string,
  stroke?: string
) {
  const innerR = outerR * 0.36;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(0.8, outerR * 0.14);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, outerR * 0.16), 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
}

export function drawPrismRing(
  ctx: CanvasRenderingContext2D,
  p: ActiveClickParticle,
  t: number
) {
  const ease = 1 - Math.pow(1 - t, 3);
  const r = p.size + (p.maxSize - p.size) * ease;
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = p.color;
  ctx.lineWidth = Math.max(1, 3.2 * (1 - t));
  ctx.stroke();

  // Shimmer highlight arc riding along the ripple
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, p.rot, p.rot + Math.PI * 0.45);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(1, 2 * (1 - t));
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function drawGlowingDot(
  ctx: CanvasRenderingContext2D,
  p: ActiveClickParticle,
  t: number
) {
  ctx.beginPath();
  ctx.arc(p.x, p.y, Math.max(1, p.size * (1 - t * 0.45)), 0, Math.PI * 2);
  ctx.fillStyle = p.color;
  ctx.shadowColor = p.color;
  ctx.shadowBlur = 8;
  ctx.fill();
}
