export const TRAIL_COLORS = [
  '#5227CC',
  '#49A6F2',
  '#93D2FF',
  '#FFD426',
  '#7C5AF0',
] as const;

export interface TrailMote {
  kind: 'star' | 'bubble' | 'triangle' | 'rune';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  swayPhase: number;
  color: string;
  glyph?: string;
  age: number;
  life: number;
}

export interface RibbonPoint {
  x: number;
  y: number;
  age: number;
}

export interface ConstellationNode {
  x: number;
  y: number;
  r: number;
  color: string;
  age: number;
  life: number;
}

export interface CursorTrailBuffers {
  ribbon: RibbonPoint[];
  constellation: ConstellationNode[];
  motes: TrailMote[];
  lastSpawn: { x: number; y: number; ts: number };
}

export interface CursorPointerContext {
  x: number;
  y: number;
  now: number;
  countMultiplier: number;
  sizeMultiplier: number;
  buffers: CursorTrailBuffers;
}

export interface CursorTrailStyleModule {
  /** Handles pointer movement; returns true if the animation loop should start/stay active */
  onMove: (ctx: CursorPointerContext) => boolean;
  /** Optional specialized layer rendering (e.g. ribbon / constellation) */
  renderLayer?: (
    ctx: CanvasRenderingContext2D,
    dt: number,
    sizeMultiplier: number,
    buffers: CursorTrailBuffers
  ) => void;
  /** Optional per-mote update hook */
  updateMote?: (m: TrailMote, dt: number) => void;
  /** Optional per-mote draw hook */
  drawMote?: (ctx: CanvasRenderingContext2D, m: TrailMote, t: number) => void;
}

export function drawMiniStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  fill: string
) {
  const inner = r * 0.36;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}
