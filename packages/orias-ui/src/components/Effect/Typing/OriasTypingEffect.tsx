import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import {
  type OriasTypingEffectSelection,
  type OriasTypingEffectStyle,
} from '../../../lib/utils/Effect/clickEffect';
import {
  playOriasTypingSound,
  type OriasTypingSoundStyle,
} from '../../../lib/utils/Effect/sound';
import { CometTypingEffect } from './CometTyping';
import { FloatingEchoEffect } from './FloatingEcho';
import { PrismKeystrokeEffect } from './PrismKeystroke';
import { SparkleCaretEffect } from './SparkleCaret';
import {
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
 * OriasTypingEffect — 60fps Caret-Tracking Typing Visual FX & Synthesized Keystroke Sound
 * Modular dispatcher mirroring all 4 web UI Ketik subtabs 1:1 (`SparkleCaret`,
 * `FloatingEcho`, `PrismKeystroke`, `CometTyping`).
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
    if (
      canvas.width !== Math.round(width * dpr) ||
      canvas.height !== Math.round(height * dpr)
    ) {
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
        TYPING_STYLE_MODULES[p.style].draw(ctx, p, t, alpha);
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
