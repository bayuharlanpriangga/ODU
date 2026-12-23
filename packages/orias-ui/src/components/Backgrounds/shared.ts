import type { RefObject } from 'react';
import {
  drawFastStar4,
  getAmbientDpr,
  isReducedMotion,
  observeOriasCanvas,
} from '../../lib/utils/canvasRuntime';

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

/** Ultra-fast 4-point Orias sparkle star (zero ctx.save/restore, hardware sprite-blitted) */
export function drawOriasStar4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  alpha = 1
) {
  drawFastStar4(ctx, x, y, r, 0, fill, alpha);
  ctx.globalAlpha = 1;
}

/** Shared canvas HiDPI resize helper with smart ambient DPR cap (cuts 4K/Retina fillrate 44-75%) */
export function setupHiDpiCanvas(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D
): { width: number; height: number } {
  const parent = canvas.parentElement;
  const dpr = getAmbientDpr(1.5);
  const width = parent?.clientWidth || 640;
  const height = parent?.clientHeight || 360;
  const targetW = Math.round(width * dpr);
  const targetH = Math.round(height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width, height };
}

/** Whether motion should animate continuously (respects cached prefers-reduced-motion) */
export function shouldRunBgAnimation(animated: boolean): boolean {
  if (!animated) return false;
  if (typeof window === 'undefined') return false;
  return !isReducedMotion();
}

/**
 * Subscribe a background canvas to Orias's single global master rAF loop with
 * automatic offscreen IntersectionObserver pause, tab-hidden pause, and adaptive FPS cap.
 */
export function startBackgroundLoop(
  canvas: HTMLCanvasElement,
  renderFrame: () => void,
  shouldAnimate: boolean,
  targetFps = 45,
): () => void {
  renderFrame();
  if (!shouldAnimate) return () => {};
  return observeOriasCanvas(canvas, () => renderFrame(), {
    targetFps,
    rootMargin: '80px',
  });
}
