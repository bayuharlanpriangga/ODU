import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { buildWhisperDecodeFrame } from '../../lib/utils/Motion/motionPrimitives';

export type OriasWhisperMode = 'starlight-ink' | 'arcane-decode';

export interface OriasWhisperTextProps {
  /** Text string to reveal through Orias witchy typography choreography. */
  text: string;
  /** 'starlight-ink' (word-by-word blur-to-crisp + Citrine sheen) or 'arcane-decode' (astral rune lock-in). */
  mode?: OriasWhisperMode;
  /** Stagger step between words in 'starlight-ink' mode (ms, default 55). */
  wordStepMs?: number;
  /** Total decode duration in 'arcane-decode' mode (ms, default 820). */
  durationMs?: number;
  /** Sweep a subtle 4-color Orias sheen across text once revealed in starlight-ink mode (default true). */
  sheen?: boolean;
  /** Change this value to replay the text incantation cleanly. */
  replayKey?: string | number;
  /** Semantic element wrapper (default 'span'). */
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3';
  className?: string;
  testId?: string;
}

/**
 * OriasWhisperText — Enchanted Incantation & Astral Rune Decode Typography.
 * Reveals copy either as luminous ink words settling from soft mist with a Citrine sweep,
 * or by decoding left-to-right through Orias astral glyphs (✦ ✧ ◇ ◈ ⊹).
 */
export function OriasWhisperText({
  text,
  mode = 'starlight-ink',
  wordStepMs = 55,
  durationMs = 820,
  sheen = true,
  replayKey = 0,
  as: Tag = 'span',
  className = '',
  testId = 'orias-whisper-text',
}: OriasWhisperTextProps) {
  const [decoded, setDecoded] = useState(text);

  const words = useMemo(() => text.split(/(\s+)/), [text]);

  useEffect(() => {
    if (mode !== 'arcane-decode') return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced || durationMs <= 0) {
      setDecoded(text);
      return;
    }

    let rafId = 0;
    let startTime = 0;
    let step = 0;

    setDecoded(buildWhisperDecodeFrame(text, 0, 0));

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Throttle glyph swaps slightly (~24fps) so runes remain readable & elegant instead of noisy
      const nextStep = Math.floor(elapsed / 42);
      if (nextStep !== step || progress >= 1) {
        step = nextStep;
        setDecoded(buildWhisperDecodeFrame(text, progress, step));
      }
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [text, mode, durationMs, replayKey]);

  if (mode === 'arcane-decode') {
    return (
      <Tag
        data-testid={testId}
        data-mode={mode}
        aria-label={text}
        className={className}
      >
        <span aria-hidden="true">{decoded}</span>
      </Tag>
    );
  }

  let wordIdx = 0;

  return (
    <Tag
      key={`whisper-${String(replayKey)}-${text}`}
      data-testid={testId}
      data-mode={mode}
      aria-label={text}
      className={className}
    >
      <span aria-hidden="true">
        {words.map((token, idx) => {
          if (/^\s+$/.test(token)) {
            return <span key={`sp-${idx}`}>{token}</span>;
          }
          const delay = wordIdx * wordStepMs;
          wordIdx += 1;
          return (
            <span
              key={`w-${idx}`}
              className={sheen ? 'orias-whisper-word' : 'orias-whisper-word-plain'}
              style={
                {
                  '--orias-whisper-delay': `${delay}ms`,
                  '--orias-whisper-dur': '460ms',
                } as CSSProperties
              }
            >
              {token}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
