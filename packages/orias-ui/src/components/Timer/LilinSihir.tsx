import { useId } from 'react';
import type { OriasTimerMode, OriasTimerStatus } from '../../lib/utils/Timer/timer';

/**
 * 6. LILIN SIHIR (Arcane Melting Starlight Candle)
 * Enchanted wax pillar that literally melts shorter over time with a dancing flame & star saucer!
 */
export function CandleFace({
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
  const remaining = mode === 'stopwatch' ? 1 - progress : Math.max(0.08, 1 - progress);
  const candleH = Math.round(28 + remaining * 102); // 28px..130px
  const candleTopY = 198 - candleH;
  const lit = status === 'running' || (status === 'idle' && remaining > 0.1);

  const w = Math.round(212 * scale);
  const h = Math.round(236 * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div style={{ width: w, height: h }}>
        <svg
          viewBox="0 0 212 236"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_16px_26px_rgba(82,39,204,0.2)]"
        >
          <defs>
            <linearGradient id={`${uid}-wax`} x1="72" y1="60" x2="140" y2="198" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#EFEAFE" />
              <stop offset="100%" stopColor="#C8E4FF" />
            </linearGradient>
            <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD426" stopOpacity="0.58" />
              <stop offset="60%" stopColor="#FFE678" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Warm Radiant Halo Around Flame */}
          {lit && (
            <circle
              cx="106"
              cy={candleTopY - 26}
              r="52"
              fill={`url(#${uid}-glow)`}
              className={status === 'running' ? 'orias-zen-breathe' : ''}
            />
          )}

          {/* Golden Star Saucer Dish */}
          <ellipse cx="106" cy="204" rx="68" ry="13" fill="#FFD426" stroke="#1A1429" strokeWidth="2.3" />
          <ellipse cx="106" cy="201" rx="50" ry="7" fill="#FFF8D4" opacity="0.85" />
          <path d="M168 198 C184 196, 184 212, 166 210" stroke="#1A1429" strokeWidth="3.5" strokeLinecap="round" fill="none" />

          {/* Enchanted Melting Wax Pillar */}
          <g style={{ transition: 'all 320ms ease' }}>
            <rect
              x="76"
              y={candleTopY}
              width="60"
              height={candleH}
              rx="14"
              fill={`url(#${uid}-wax)`}
              stroke="#1A1429"
              strokeWidth="2.3"
            />
            {/* Cute Dripping Wax Tears */}
            <path
              d={`M 82 ${candleTopY + 10} C 82 ${candleTopY + 26}, 92 ${candleTopY + 26}, 92 ${candleTopY + 12}`}
              fill="#FFFFFF"
              stroke="#93D2FF"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d={`M 120 ${candleTopY + 10} C 120 ${candleTopY + 34}, 130 ${candleTopY + 34}, 130 ${candleTopY + 12}`}
              fill="#FFFFFF"
              stroke="#C7B4FA"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Carved Star Rune on Candle Wax */}
            {candleH > 52 && (
              <path
                d={`M 106 ${candleTopY + candleH / 2 - 8} L 108.4 ${candleTopY + candleH / 2 - 2.4} L 114 ${candleTopY + candleH / 2} L 108.4 ${candleTopY + candleH / 2 + 2.4} L 106 ${candleTopY + candleH / 2 + 8} L 103.6 ${candleTopY + candleH / 2 + 2.4} L 98 ${candleTopY + candleH / 2} L 103.6 ${candleTopY + candleH / 2 - 2.4} Z`}
                fill="#7C5AF0"
                opacity="0.65"
              />
            )}

            {/* Wick */}
            <line
              x1="106"
              y1={candleTopY}
              x2="106"
              y2={candleTopY - 10}
              stroke="#1A1429"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Dancing Flame or Gentle Curling Smoke Wisp */}
            {lit ? (
              <g
                className={status === 'running' ? 'orias-candle-flame' : ''}
                style={{ transformOrigin: `106px ${candleTopY - 10}px` }}
              >
                <path
                  d={`M 106 ${candleTopY - 44} C 121 ${candleTopY - 26}, 120 ${candleTopY - 10}, 106 ${candleTopY - 9} C 92 ${candleTopY - 10}, 91 ${candleTopY - 26}, 106 ${candleTopY - 44} Z`}
                  fill="#FFD426"
                  stroke="#1A1429"
                  strokeWidth="2"
                />
                <path
                  d={`M 106 ${candleTopY - 30} C 113 ${candleTopY - 20}, 112 ${candleTopY - 12}, 106 ${candleTopY - 11} C 100 ${candleTopY - 12}, 99 ${candleTopY - 20}, 106 ${candleTopY - 30} Z`}
                  fill="#FFFFFF"
                />
              </g>
            ) : (
              <path
                d={`M 106 ${candleTopY - 14} C 98 ${candleTopY - 24}, 114 ${candleTopY - 32}, 104 ${candleTopY - 44}`}
                stroke="#94A3B8"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>
        </svg>
      </div>

      <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1A1429] tabular-nums tracking-tight">
        {display}
      </p>
    </div>
  );
}
