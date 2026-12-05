import { useId } from 'react';
import type { OriasTimerMode, OriasTimerStatus } from '../../lib/utils/Timer/timer';

/**
 * 5. TABUNG RAMUAN CAIR (Alchemist Potion Liquid Vial)
 * Plump crystal potion bottle with dual animated SVG liquid waves & rising star-bubbles!
 */
export function PotionFace({
  progress,
  mode,
  status,
  display,
  scale,
}: {
  progress: number;
  mode: OriasTimerMode;
  status: OriasTimerStatus;
  display: string;
  scale: number;
}) {
  const uid = useId().replace(/:/g, '');
  const level = mode === 'stopwatch' ? progress : Math.max(0.04, 1 - progress);
  // Flask liquid cavity spans y: 84 (full) .. 204 (empty) -> height 120
  const liquidY = 204 - level * 116;
  const running = status === 'running';

  const w = Math.round(212 * scale);
  const h = Math.round(238 * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: w, height: h }}>
        <svg
          viewBox="0 0 212 238"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_18px_28px_rgba(82,39,204,0.22)]"
        >
          <defs>
            <linearGradient id={`${uid}-elixir-back`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#93D2FF" />
              <stop offset="100%" stopColor="#49A6F2" />
            </linearGradient>
            <linearGradient id={`${uid}-elixir-front`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#5227CC" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#3B1899" />
            </linearGradient>
            <clipPath id={`${uid}-flask-clip`}>
              <path d="M84 56 L84 80 C50 94, 34 126, 36 158 C38 190, 66 208, 106 208 C146 208, 174 190, 176 158 C178 126, 162 94, 128 80 L128 56 Z" />
            </clipPath>
          </defs>

          {/* Crystal Stopper Gem */}
          <path
            d="M106 10 L122 28 L116 44 L96 44 L90 28 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="78" y="42" width="56" height="14" rx="7" fill="#FFFFFF" stroke="#1A1429" strokeWidth="2.2" />

          {/* Empty Translucent Glass Body */}
          <path
            d="M84 56 L84 80 C50 94, 34 126, 36 158 C38 190, 66 208, 106 208 C146 208, 174 190, 176 158 C178 126, 162 94, 128 80 L128 56 Z"
            fill="#F4F9FF"
            stroke="#1A1429"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Live Dual-Layer Animated Elixir Waves Inside Flask */}
          <g clipPath={`url(#${uid}-flask-clip)`}>
            {/* Back Ice Wave */}
            <g
              style={{
                transform: `translateY(${liquidY - 6}px)`,
                transition: 'transform 320ms ease',
              }}
            >
              <path
                d="M-60 6 Q -20 -4, 20 6 T 100 6 T 180 6 T 260 6 T 340 6 L 340 160 L -60 160 Z"
                fill={`url(#${uid}-elixir-back)`}
                className={running ? 'orias-potion-wave-slow' : ''}
              />
            </g>

            {/* Front Amethyst Wave */}
            <g
              style={{
                transform: `translateY(${liquidY}px)`,
                transition: 'transform 320ms ease',
              }}
            >
              <path
                d="M-60 6 Q -20 16, 20 6 T 100 6 T 180 6 T 260 6 T 340 6 L 340 160 L -60 160 Z"
                fill={`url(#${uid}-elixir-front)`}
                className={running ? 'orias-potion-wave' : ''}
              />
            </g>

            {/* Rising Glowing Bubbles */}
            {running && (
              <>
                <circle cx="82" cy={Math.min(195, liquidY + 34)} r="4" fill="#FFD426" opacity="0.85" className="orias-potion-bubble" />
                <circle cx="126" cy={Math.min(198, liquidY + 46)} r="3.2" fill="#93D2FF" opacity="0.9" className="orias-potion-bubble" style={{ animationDelay: '450ms' }} />
                <circle cx="104" cy={Math.min(196, liquidY + 28)} r="2.5" fill="#FFFFFF" opacity="0.85" className="orias-potion-bubble" style={{ animationDelay: '900ms' }} />
              </>
            )}
          </g>

          {/* Glossy Curved Glass Shine & Measurement Ticks */}
          <path
            d="M54 128 C48 148, 52 172, 68 186"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.72"
          />
          <g stroke="#1A1429" strokeWidth="1.6" strokeLinecap="round" opacity="0.45">
            <line x1="146" y1="126" x2="156" y2="126" />
            <line x1="150" y1="146" x2="160" y2="146" />
            <line x1="146" y1="166" x2="156" y2="166" />
          </g>
        </svg>

        {/* Floating Crystal Pill Readout Overlaid Over Flask Belly */}
        <div className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center">
          <span className="rounded-full bg-white/94 border-[1.5px] border-[#93D2FF] px-3.5 py-1 font-mono text-lg font-extrabold text-[#1A1429] tabular-nums shadow-[0_6px_16px_-6px_rgba(26,20,41,0.38)]">
            {display}
          </span>
        </div>
      </div>
    </div>
  );
}
