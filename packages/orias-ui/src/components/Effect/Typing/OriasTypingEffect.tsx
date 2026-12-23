import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import {
  getAmbientDpr,
  isReducedMotion,
} from '../../../lib/utils/canvasRuntime';
import {
  type OriasTypingEffectSelection,
  type OriasTypingEffectStyle,
} from '../../../lib/utils/Effect/clickEffect';
import {
  playOriasTypingSound,
  type OriasTypingSoundStyle,
} from '../../../lib/utils/Effect/sound';
import {
  isSupportedKeyDownKey,
  resolveTypingCharFromInput,
  shouldSkipKeyDownFallback,
} from '../../../lib/utils/Effect/typing';
import { CometTypingEffect } from './Comet';
import { FloatingEchoEffect } from './FloatingEcho';
import { PrismKeystrokeEffect } from './PrismKeystroke';
import { SparkleCaretEffect } from './SparkleCaret';
import {
  invalidateCaretStyleCache,
  resolveCaretCoords,
  type TypingEffectStyleModule,
  type TypingParticle,
} from './shared';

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

const TYPING_STYLE_MODULES: Record<OriasTypingEffectStyle, TypingEffectStyleModule> = {
  'sparkle-caret': SparkleCaretEffect,
  'floating-echo': FloatingEchoEffect,
  'prism-keystroke': PrismKeystrokeEffect,
  'comet-typing': CometTypingEffect,
};

/**
 * OriasTypingEffect — Ultra-Low-INP 60fps Caret-Tracking Typing Visual FX
 * Cached computed styles per input (zero keystroke reflow storms), in-place
 * array compaction, cached ctx, smart HiDPI cap, and zero-shadowBlur sprites.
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
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const sizeRef = useRef<{ w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<TypingParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef(0);
  const lastInputTsRef = useRef(0);
  const prevValuesRef = useRef<WeakMap<HTMLElement, string>>(new WeakMap());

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
    invalidateCaretStyleCache();
    const dpr = getAmbientDpr(1.5);
    const width =
      scope === 'window'
        ? window.innerWidth
        : containerRef.current?.clientWidth || 480;
    const height =
      scope === 'window'
        ? window.innerHeight
        : containerRef.current?.clientHeight || 220;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    sizeRef.current.w = width;
    sizeRef.current.h = height;
    sizeRef.current.dpr = dpr;
    const ctx = ctxRef.current ?? canvas.getContext('2d', { alpha: true });
    ctxRef.current = ctx;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, [scope]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const ctx = ctxRef.current;
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const deltaMs = now - lastTsRef.current;
      if (deltaMs < 14.5) {
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.045, Math.max(0.008, deltaMs / 1000));
      lastTsRef.current = now;

      const { w: cssW, h: cssH } = sizeRef.current;
      ctx.clearRect(0, 0, cssW, cssH);

      // In-place compaction (zero GC array allocation per frame!)
      const list = particlesRef.current;
      const damp = Math.pow(0.94, dt * 60);
      let writeIdx = 0;

      for (let i = 0; i < list.length; i += 1) {
        const p = list[i];
        p.age += dt;
        const t = p.age / p.life;
        if (t >= 1) continue;

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= damp;
        p.vy *= damp;
        p.rot += p.vrot * dt;

        if (p.trail) {
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 8) p.trail.shift();
        }

        const alpha = t < 0.14 ? t / 0.14 : 1 - (t - 0.14) / 0.86;
        ctx.save();
        ctx.globalAlpha = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha;
        TYPING_STYLE_MODULES[p.style].draw(ctx, p, t, alpha);
        ctx.restore();

        list[writeIdx++] = p;
      }
      list.length = writeIdx;

      if (writeIdx > 0) {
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
      if (isReducedMotion()) return;
      if (sizeRef.current.w === 0) syncCanvasSize();

      const coords = resolveCaretCoords(target);
      if (!coords) return;

      let localX = coords.x;
      let localY = coords.y;
      if (scope === 'container' && containerRef.current) {
        const crect = containerRef.current.getBoundingClientRect();
        localX = coords.x - crect.left;
        localY = coords.y - crect.top;
      }

      const batch = TYPING_STYLE_MODULES[variantRef.current].spawn(
        localX,
        localY,
        keyChar
      );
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
    window.addEventListener('resize', syncCanvasSize, { passive: true });
    const visualViewport = typeof window !== 'undefined' ? window.visualViewport : null;
    visualViewport?.addEventListener('resize', syncCanvasSize, { passive: true });

    let ro: ResizeObserver | null = null;
    if (scope === 'container' && containerRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncCanvasSize);
      ro.observe(containerRef.current);
    }

    const listenerRoot: Window | HTMLDivElement | null =
      scope === 'window' ? window : containerRef.current;

    const readEditableValue = (el: HTMLElement): string => {
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        return el.value;
      }
      return el.textContent ?? '';
    };

    const readSelectionStart = (el: HTMLElement): number | null => {
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        try {
          return el.selectionStart;
        } catch {
          return null;
        }
      }
      return null;
    };

    const handleFocusIn = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable
      ) {
        prevValuesRef.current.set(target, readEditableValue(target));
      }
    };

    const handleInput = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable;
      if (!isEditable) return;
      if (target instanceof HTMLInputElement && target.type === 'range') return;

      const ie = e as InputEvent;
      const currentValue = readEditableValue(target);
      const prevValue = prevValuesRef.current.get(target);
      prevValuesRef.current.set(target, currentValue);

      const char = resolveTypingCharFromInput({
        inputType: ie.inputType,
        data: ie.data,
        value: currentValue,
        selectionStart: readSelectionStart(target),
        prevValue,
      });

      if (!char) return;
      lastInputTsRef.current = performance.now();
      triggerKeystrokeOnTarget(target, char);
    };

    const handleKeyDown = (e: Event) => {
      const ke = e as KeyboardEvent;
      if (ke.ctrlKey || ke.metaKey || ke.altKey) return;
      if (!isSupportedKeyDownKey(ke.key)) return;

      const target = ke.target;
      if (target instanceof HTMLElement) {
        prevValuesRef.current.set(target, readEditableValue(target));
      }

      const keydownTs = performance.now();
      const key = ke.key;
      window.setTimeout(() => {
        if (shouldSkipKeyDownFallback(keydownTs, lastInputTsRef.current)) return;
        triggerKeystrokeOnTarget(target, key);
      }, 0);
    };

    listenerRoot?.addEventListener('focusin', handleFocusIn, true);
    listenerRoot?.addEventListener('input', handleInput, true);
    listenerRoot?.addEventListener('keydown', handleKeyDown, true);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncCanvasSize);
      visualViewport?.removeEventListener('resize', syncCanvasSize);
      listenerRoot?.removeEventListener('focusin', handleFocusIn, true);
      listenerRoot?.removeEventListener('input', handleInput, true);
      listenerRoot?.removeEventListener('keydown', handleKeyDown, true);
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
