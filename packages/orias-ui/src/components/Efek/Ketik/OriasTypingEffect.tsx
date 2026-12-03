import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import {
  type OriasTypingEffectSelection,
  type OriasTypingEffectStyle,
} from '../../../tokens/clickEffectUtils';
import {
  playOriasTypingSound,
  type OriasTypingSoundStyle,
} from '../../../tokens/soundUtils';

export interface OriasTypingEffectProps {
  /** Which of the 4 magical Orias typing visual effects to render (or `'none'`) */
  variant?: OriasTypingEffectSelection;
  /** Optional synthesized Web Audio typing sound (`'none'`, `'crystal-keys'`, `'mechanical-soft'`, `'harp-whisper'`) */
  sound?: OriasTypingSoundStyle;
  /** Sound volume in [0, 1] (default 0.38) */
  soundVolume?: number;
  /** `'window'` listens to all inputs/textareas globally, or `'container'` scopes to children */
  scope?: 'window' | 'container';
  enabled?: boolean;
  onKeystroke?: (char: string) => void;
  children?: ReactNode;
  className?: string;
  testId?: string;
}

const TYPING_COLORS = ['#5227CC', '#49A6F2', '#93D2FF', '#FFD426', '#7C5AF0'] as const;

interface TypingParticle {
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

/**
 * Estimates screen coordinates (clientX, clientY) of the caret inside an active input/textarea.
 */
function resolveCaretCoords(el: HTMLElement): { x: number; y: number } | null {
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    const pos = el.selectionStart ?? el.value.length;
    const style = window.getComputedStyle(el);
    const padLeft = parseFloat(style.paddingLeft) || 12;
    const padTop = parseFloat(style.paddingTop) || 8;
    const fontSize = parseFloat(style.fontSize) || 14;
    const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.4;

    const textBefore = el.value.slice(0, pos);
    const lines = textBefore.split('\n');
    const currentLine = lines[lines.length - 1] ?? '';

    // Estimate width using an offscreen 2D canvas measureText for crisp caret tracking
    const measureCanvas = document.createElement('canvas');
    const mctx = measureCanvas.getContext('2d');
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

function drawTypingStar(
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

function spawnTypingBatch(
  x: number,
  y: number,
  style: OriasTypingEffectStyle,
  char: string
): TypingParticle[] {
  const out: TypingParticle[] = [];

  if (style === 'sparkle-caret') {
    for (let i = 0; i < 6; i += 1) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
      const spd = 48 + Math.random() * 82;
      out.push({
        kind: 'star',
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 4.5 + Math.random() * 4,
        maxSize: 0,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        color: TYPING_COLORS[i % TYPING_COLORS.length],
        age: 0,
        life: 0.48 + Math.random() * 0.2,
      });
    }
    return out;
  }

  if (style === 'floating-echo') {
    const displayChar = char.length === 1 && char.trim() ? char : '✦';
    out.push({
      kind: 'echo',
      x,
      y: y - 4,
      vx: (Math.random() - 0.5) * 26,
      vy: -(48 + Math.random() * 32),
      size: 15,
      maxSize: 0,
      rot: (Math.random() - 0.5) * 0.35,
      vrot: (Math.random() - 0.5) * 1.2,
      color: TYPING_COLORS[Math.floor(Math.random() * TYPING_COLORS.length)],
      text: displayChar,
      age: 0,
      life: 0.65,
    });
    for (let i = 0; i < 3; i += 1) {
      out.push({
        kind: 'star',
        x: x + (Math.random() - 0.5) * 12,
        y,
        vx: (Math.random() - 0.5) * 34,
        vy: -(25 + Math.random() * 35),
        size: 3.5 + Math.random() * 2.5,
        maxSize: 0,
        rot: 0,
        vrot: 4,
        color: i === 0 ? '#FFD426' : '#93D2FF',
        age: 0,
        life: 0.52,
      });
    }
    return out;
  }

  if (style === 'prism-keystroke') {
    ['#5227CC', '#49A6F2', '#FFD426'].forEach((col, i) => {
      out.push({
        kind: 'ring',
        x,
        y,
        vx: 0,
        vy: 0,
        size: 4 + i * 2,
        maxSize: 30 - i * 4,
        rot: 0,
        vrot: 0,
        color: col,
        age: 0,
        life: 0.42 + i * 0.06,
      });
    });
    return out;
  }

  // comet-typing
  for (let i = 0; i < 4; i += 1) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
    const spd = 95 + Math.random() * 85;
    out.push({
      kind: 'comet',
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      size: 2.8 + Math.random() * 1.6,
      maxSize: 0,
      rot: 0,
      vrot: 0,
      color: TYPING_COLORS[i % TYPING_COLORS.length],
      age: 0,
      life: 0.44 + Math.random() * 0.16,
      trail: [{ x, y }],
    });
  }
  return out;
}

/**
 * OriasTypingEffect — 60fps Caret-Tracking Typing Visual FX & Synthesized Keystroke Sound
 * Spawns magical Orias particles right at the active input/textarea cursor position on keystrokes.
 */
export function OriasTypingEffect({
  variant = 'sparkle-caret',
  sound = 'none',
  soundVolume = 0.38,
  scope = 'window',
  enabled = true,
  onKeystroke,
  children,
  className = '',
  testId = `orias-typing-effect-${variant}`,
}: OriasTypingEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<TypingParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef(0);

  const variantRef = useRef(variant);
  variantRef.current = variant;
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const soundVolRef = useRef(soundVolume);
  soundVolRef.current = soundVolume;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const onKeystrokeRef = useRef(onKeystroke);
  onKeystrokeRef.current = onKeystroke;

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width =
      scope === 'window'
        ? window.innerWidth
        : containerRef.current?.clientWidth || 480;
    const height =
      scope === 'window'
        ? window.innerHeight
        : containerRef.current?.clientHeight || 220;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, [scope]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        rafRef.current = null;
        return;
      }

      const dt = Math.min(0.045, Math.max(0.008, (now - lastTsRef.current) / 1000));
      lastTsRef.current = now;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssW = canvas.width / dpr;
      const cssH = canvas.height / dpr;
      ctx.clearRect(0, 0, cssW, cssH);

      const list = particlesRef.current;
      const survivors: TypingParticle[] = [];

      for (let i = 0; i < list.length; i += 1) {
        const p = list[i];
        p.age += dt;
        const t = p.age / p.life;
        if (t >= 1) continue;

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.94, dt * 60);
        p.vy *= Math.pow(0.94, dt * 60);
        p.rot += p.vrot * dt;

        if (p.trail) {
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 8) p.trail.shift();
        }

        const alpha = t < 0.14 ? t / 0.14 : 1 - (t - 0.14) / 0.86;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

        if (p.kind === 'star') {
          drawTypingStar(ctx, p.x, p.y, Math.max(1.5, p.size * (1 - t * 0.45)), p.rot, p.color);
        } else if (p.kind === 'echo' && p.text) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.font = `800 ${Math.round(p.size * (1 + t * 0.35))}px "Bricolage Grotesque", system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.fillStyle = p.color;
          ctx.fillText(p.text, 0, 0);
        } else if (p.kind === 'ring') {
          const ease = 1 - Math.pow(1 - t, 3);
          const r = p.size + (p.maxSize - p.size) * ease;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1, 2.4 * (1 - t));
          ctx.stroke();
        } else if (p.kind === 'comet' && p.trail && p.trail.length > 1) {
          for (let ti = 1; ti < p.trail.length; ti += 1) {
            const frac = ti / p.trail.length;
            ctx.beginPath();
            ctx.moveTo(p.trail[ti - 1].x, p.trail[ti - 1].y);
            ctx.lineTo(p.trail[ti].x, p.trail[ti].y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = Math.max(0, alpha * frac);
            ctx.lineWidth = Math.max(1, p.size * frac);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.globalAlpha = alpha;
          drawTypingStar(ctx, p.x, p.y, p.size * 1.4, p.rot, '#FFD426');
        }

        ctx.restore();
        survivors.push(p);
      }

      particlesRef.current = survivors;
      if (survivors.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cssW, cssH);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const triggerKeystrokeOnTarget = useCallback(
    (target: EventTarget | null, keyChar: string) => {
      if (!enabledRef.current) return;
      if (!(target instanceof HTMLElement)) return;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable;
      if (!isEditable) return;
      if (target instanceof HTMLInputElement && target.type === 'range') return;

      if (soundRef.current !== 'none') {
        playOriasTypingSound(soundRef.current, soundVolRef.current);
      }
      onKeystrokeRef.current?.(keyChar);

      if (variantRef.current === 'none') return;
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      syncCanvasSize();
      const coords = resolveCaretCoords(target);
      if (!coords) return;

      let localX = coords.x;
      let localY = coords.y;
      if (scope === 'container' && containerRef.current) {
        const crect = containerRef.current.getBoundingClientRect();
        localX = coords.x - crect.left;
        localY = coords.y - crect.top;
      }

      const batch = spawnTypingBatch(localX, localY, variantRef.current, keyChar);
      if (particlesRef.current.length > 160) {
        particlesRef.current.splice(0, particlesRef.current.length - 120);
      }
      particlesRef.current.push(...batch);
      startLoop();
    },
    [scope, syncCanvasSize, startLoop]
  );

  useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);

    const listenerRoot: Window | HTMLDivElement | null =
      scope === 'window' ? window : containerRef.current;

    const handleKeyDown = (e: Event) => {
      const ke = e as KeyboardEvent;
      if (ke.ctrlKey || ke.metaKey || ke.altKey) return;
      if (
        ke.key.length !== 1 &&
        ke.key !== 'Backspace' &&
        ke.key !== 'Enter' &&
        ke.key !== ' '
      ) {
        return;
      }
      // Wait 1 micro-tick so input.value & selectionStart reflect the newly typed character
      window.setTimeout(() => {
        triggerKeystrokeOnTarget(ke.target, ke.key);
      }, 0);
    };

    listenerRoot?.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', syncCanvasSize);
      listenerRoot?.removeEventListener('keydown', handleKeyDown);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [scope, syncCanvasSize, triggerKeystrokeOnTarget]);

  if (scope === 'window') {
    if (!enabled || (variant === 'none' && sound === 'none')) return null;
    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-testid={testId}
        data-typing-effect={variant}
        className={`pointer-events-none fixed inset-0 z-[9999] w-full h-full ${className}`}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-typing-effect={variant}
      className={`relative overflow-visible ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 w-full h-full"
      />
      {children}
    </div>
  );
}
