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

function getMeasureContext(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!cachedMeasureCanvas) {
    cachedMeasureCanvas = document.createElement('canvas');
  }
  return cachedMeasureCanvas.getContext('2d');
}

/**
 * Estimates screen coordinates (clientX, clientY) of the caret inside an active input/textarea.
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
    const style = window.getComputedStyle(el);
    const padLeft = parseFloat(style.paddingLeft) || 12;
    const padTop = parseFloat(style.paddingTop) || 8;
    const fontSize = parseFloat(style.fontSize) || 14;
    const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.4;

    const textBefore = el.value.slice(0, pos);
    const lines = textBefore.split('\n');
    const currentLine = lines[lines.length - 1] ?? '';

    const mctx = getMeasureContext();
    let textWidth = currentLine.length * fontSize * 0.56;
    if (mctx) {
      mctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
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
