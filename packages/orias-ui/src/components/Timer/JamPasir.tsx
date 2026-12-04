import { useId } from 'react';
import type { OriasTimerStatus } from '../../tokens/timerUtils';

/**
 * 1. JAM PASIR KRISTAL (Crystal Hourglass)
 * Flowing golden-ice star sand + dynamic top drain & bottom pyramid heap + 180deg flip on reset!
 */
export function HourglassFace({
  progress,
  status,
  display,
  phaseAccent,
  scale,
  flipNonce = 0,
}: {
  progress: number;
  status: OriasTimerStatus;
  display: string;
  phaseAccent: string;
  scale: number;
  flipNonce?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const running = status === 'running';
  const remaining = Math.max(0, Math.min(1, 1 - progress));
  const filled = Math.max(0, Math.min(1, progress));

  // Top bulb interior spans y: 40..112 (height 72)
  const topSandH = Math.max(0, remaining * 64);
  const topSandY = 112 - topSandH;

  // Bottom bulb interior spans y: 128..200 (height 72)
  const botSandH = Math.max(0, filled * 64);
  const botSandY = 200 - botSandH;

  const width = Math.round(210 * scale);
  const height = Math.round(236 * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        key={`hg-${flipNonce}`}
        className={`relative flex items-center justify-center ${
          flipNonce > 0 ? 'orias-timer-flip-180' : ''
        }`}
        style={{ width, height }}
      >
        <svg
          viewBox="0 0 210 240"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_18px_28px_rgba(82,39,204,0.22)]"
        >
          <defs>
            <linearGradient id={`${uid}-cap`} x1="34" y1="16" x2="176" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D44EA" />
              <stop offset="50%" stopColor="#5227CC" />
              <stop offset="100%" stopColor="#3B1899" />
            </linearGradient>
            <linearGradient id={`${uid}-sand`} x1="60" y1="40" x2="150" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF2A6" />
              <stop offset="48%" stopColor="#FFD426" />
              <stop offset="100%" stopColor={phaseAccent} />
            </linearGradient>
            <linearGradient id={`${uid}-glass`} x1="56" y1="36" x2="154" y2="204" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#EBF6FF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#EFEAFE" stopOpacity="0.72" />
            </linearGradient>
            <clipPath id={`${uid}-top-bulb`}>
              <path d="M58 38 C58 80, 96 104, 102 115 L108 115 C114 104, 152 80, 152 38 Z" />
            </clipPath>
            <clipPath id={`${uid}-bot-bulb`}>
              <path d="M102 125 C96 136, 58 160, 58 202 L152 202 C152 160, 114 136, 108 125 Z" />
            </clipPath>
          </defs>

          {/* Soft Aura Behind Waist */}
          <circle
            cx="105"
            cy="120"
            r="68"
            fill={phaseAccent}
            opacity={running ? '0.14' : '0.07'}
            className="transition-opacity duration-500"
          />

          {/* Twin Crystal Side Pillars */}
          <rect x="44" y="34" width="6" height="172" rx="3" fill="#93D2FF" stroke="#1A1429" strokeWidth="1.8" />
          <rect x="160" y="34" width="6" height="172" rx="3" fill="#93D2FF" stroke="#1A1429" strokeWidth="1.8" />
          <circle cx="47" cy="120" r="5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.6" />
          <circle cx="163" cy="120" r="5" fill="#FFD426" stroke="#1A1429" strokeWidth="1.6" />

          {/* Hourglass Glass Bulbs Backdrop */}
          <path
            d="M56 36 C56 80, 96 105, 101 118 L101 122 C96 135, 56 160, 56 204 L154 204 C154 160, 114 135, 109 122 L109 118 C114 105, 154 80, 154 36 Z"
            fill={`url(#${uid}-glass)`}
            stroke="#1A1429"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Top Bulb Star-Sand (Draining) */}
          <g clipPath={`url(#${uid}-top-bulb)`}>
            {topSandH > 0.5 && (
              <>
                <rect
                  x="52"
                  y={topSandY}
                  width="106"
                  height={topSandH + 6}
                  fill={`url(#${uid}-sand)`}
                />
                {/* Top Sand Surface Concave Dip */}
                <ellipse
                  cx="105"
                  cy={topSandY}
                  rx="42"
                  ry="4"
                  fill="#FFF8D4"
                  opacity="0.8"
                />
              </>
            )}
          </g>

          {/* Falling Shimmering Star-Sand Stream (Active When Running & Sand Remains) */}
          {running && remaining > 0.005 && (
            <g>
              <line
                x1="105"
                y1="114"
                x2="105"
                y2={Math.max(126, botSandY + 4)}
                stroke="#FFD426"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="6 5"
                className="orias-sand-stream"
              />
              <circle cx="105" cy="148" r="2.2" fill="#FFFFFF" className="orias-sand-grain" />
              <circle cx="103" cy="166" r="1.8" fill="#93D2FF" className="orias-sand-grain" style={{ animationDelay: '220ms' }} />
            </g>
          )}

          {/* Bottom Bulb Sand Pyramid (Filling Up) */}
          <g clipPath={`url(#${uid}-bot-bulb)`}>
            {botSandH > 0.5 && (
              <path
                d={`M 54 204 L 54 ${Math.min(202, botSandY + 14)} Q 105 ${Math.max(128, botSandY - 8)} 156 ${Math.min(202, botSandY + 14)} L 156 204 Z`}
                fill={`url(#${uid}-sand)`}
              />
            )}
            {/* Sparkling Grain Highlights in Bottom Mound */}
            {botSandH > 14 && (
              <>
                <circle cx="92" cy="192" r="2" fill="#FFFFFF" opacity="0.85" />
                <circle cx="118" cy="188" r="1.8" fill="#FFF8D4" opacity="0.9" />
              </>
            )}
          </g>

          {/* Glossy Curved Glass Specular Highlights */}
          <path
            d="M68 48 C68 72, 82 90, 93 102"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M68 192 C68 168, 82 150, 93 138"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Top & Bottom Sculpted Ornate Crystal End-Caps */}
          <rect x="34" y="18" width="142" height="18" rx="9" fill={`url(#${uid}-cap)`} stroke="#1A1429" strokeWidth="2.3" />
          <path d="M105 21 L107.2 25.5 L111.8 27 L107.2 28.5 L105 33 L102.8 28.5 L98.2 27 L102.8 25.5 Z" fill="#FFD426" />

          <rect x="34" y="204" width="142" height="18" rx="9" fill={`url(#${uid}-cap)`} stroke="#1A1429" strokeWidth="2.3" />
          <path d="M105 207 L107.2 211.5 L111.8 213 L107.2 214.5 L105 219 L102.8 214.5 L98.2 213 L102.8 211.5 Z" fill="#FFD426" />
        </svg>
      </div>

      <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1A1429] tabular-nums tracking-tight">
        {display}
      </p>
    </div>
  );
}

/**
