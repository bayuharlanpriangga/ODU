import type { OriasTypingEffectStyle } from '../../../lib/utils/Effect/clickEffect';

export const TYPING_COLORS = [
  '#5227CC',
  '#49A6F2',
  '#93D2FF',
  '#FFD426',
  '#7C5AF0',
] as const;

export interface TypingParticle {
  style: OriasTypingEffectStyle;
  kind: 'star' | 'echo' | 'ring' | 'comet';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxSize: number;
  rot: number;
  vrot: number;
  color: string;
  text?: string;
  age: number;
  life: number;
  trail?: Array<{ x: number; y: number }>;
}

export interface TypingEffectStyleModule {
  spawn: (x: number, y: number, char: string) => TypingParticle[];
  draw: (
    ctx: CanvasRenderingContext2D,
    p: TypingParticle,
    t: number,
    alpha: number
  ) => void;
}

let cachedMeasureCanvas: HTMLCanvasElement | null = null;
let cachedMeasureCtx: CanvasRenderingContext2D | null = null;

interface CachedInputMetrics {
  padLeft: number;
  padTop: number;
  fontSize: number;
  lineHeight: number;
  font: string;
}

let styleCache = new WeakMap<HTMLElement, CachedInputMetrics>();

/** Clear cached computed input metrics on viewport resize */
export function invalidateCaretStyleCache(): void {
  styleCache = new WeakMap<HTMLElement, CachedInputMetrics>();
}

function getMeasureContext(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!cachedMeasureCanvas) {
    cachedMeasureCanvas = document.createElement('canvas');
    cachedMeasureCtx = cachedMeasureCanvas.getContext('2d');
  }
  return cachedMeasureCtx;
}

function getInputMetrics(el: HTMLElement): CachedInputMetrics {
  const cached = styleCache.get(el);
  if (cached) return cached;
  const style = window.getComputedStyle(el);
  const fontSize = parseFloat(style.fontSize) || 14;
  const metrics: CachedInputMetrics = {
    padLeft: parseFloat(style.paddingLeft) || 12,
    padTop: parseFloat(style.paddingTop) || 8,
    fontSize,
    lineHeight: parseFloat(style.lineHeight) || fontSize * 1.4,
    font: `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
  };
  styleCache.set(el, metrics);
  return metrics;
}

/**
 * Estimates screen coordinates (clientX, clientY) of the caret inside an active input/textarea.
 * Caches computed font & padding metrics per input for near-0ms keystroke INP.
 */
export function resolveCaretCoords(el: HTMLElement): { x: number; y: number } | null {
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    let pos = el.value.length;
    try {
      if (typeof el.selectionStart === 'number') {
        pos = el.selectionStart;
      }
    } catch {
      pos = el.value.length;
    }
    const { padLeft, padTop, fontSize, lineHeight, font } = getInputMetrics(el);

    const textBefore = el.value.slice(0, pos);
    const lines = textBefore.split('\n');
    const currentLine = lines[lines.length - 1] ?? '';

    const mctx = getMeasureContext();
    let textWidth = currentLine.length * fontSize * 0.56;
    if (mctx) {
      if (mctx.font !== font) mctx.font = font;
      textWidth = mctx.measureText(currentLine).width;
    }

    const x = Math.min(
      rect.right - 12,
      Math.max(rect.left + padLeft, rect.left + padLeft + textWidth - el.scrollLeft)
    );
    const y =
      el instanceof HTMLTextAreaElement
        ? Math.min(
            rect.bottom - 10,
            Math.max(
              rect.top + padTop + fontSize * 0.5,
              rect.top + padTop + (lines.length - 0.5) * lineHeight - el.scrollTop
            )
          )
        : rect.top + rect.height / 2;

    return { x, y };
  }

  return { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5 };
}

export function drawTypingStar(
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
