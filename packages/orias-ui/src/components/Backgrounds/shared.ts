import type { RefObject } from 'react';

export interface BackgroundPointerState {
  /** Normalized 0..100 horizontal coordinate */
  x: number;
  /** Normalized 0..100 vertical coordinate */
  y: number;
  /** Horizontal pointer velocity in percentage units (for swipe/gust/wake physics) */
  vx: number;
  /** Vertical pointer velocity in percentage units */
  vy: number;
  /** True while mouse hovers, touch drags, or during brief post-tap mobile decay */
  active: boolean;
  /** True while mouse button or finger is actively pressed/held down */
  down: boolean;
}

export interface BackgroundPulse {
  /** Pixel X relative to the canvas */
  x: number;
  /** Pixel Y relative to the canvas */
  y: number;
  /** Expanding wave radius in pixels */
  r: number;
  /** Remaining intensity (1 -> 0) */
  alpha: number;
  /** Deterministic/varied seed for burst direction or hue */
  seed: number;
}

export interface BackgroundLayerProps {
  uid?: string;
  isTwilight: boolean;
  animated: boolean;
  interactive: boolean;
  pointerRef: RefObject<BackgroundPointerState>;
  rippleQueueRef: RefObject<BackgroundPulse[]>;
}

/** Orias 4-color crystal palette tuned for light vs twilight background surfaces */
export function getOriasBgPalette(isTwilight: boolean): readonly [string, string, string, string] {
  return isTwilight
    ? ['#93D2FF', '#A78BFA', '#FFD426', '#49A6F2']
    : ['#5227CC', '#49A6F2', '#E5B800', '#7C5AF0'];
}

/** Crisp 4-point Orias sparkle star helper for 60fps Canvas 2D renderers */
export function drawOriasStar4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  alpha = 1
) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = fill;
  ctx.beginPath();
  const ir = r * 0.34;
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
  ctx.restore();
}

/** Shared canvas HiDPI resize helper */
export function setupHiDpiCanvas(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D
): { width: number; height: number } {
  const parent = canvas.parentElement;
  const dpr = Math.min(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1);
  const width = parent?.clientWidth || 640;
  const height = parent?.clientHeight || 360;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width, height };
}

/** Whether motion should animate continuously (respects prefers-reduced-motion) */
export function shouldRunBgAnimation(animated: boolean): boolean {
  if (!animated) return false;
  if (typeof window === 'undefined') return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}
