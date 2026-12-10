import { useId, type ButtonHTMLAttributes } from 'react';
import type { OriasQuestScrollTriggerState } from '../../lib/utils/Modals/questScroll';

export interface OriasQuestScrollButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Visual state of the scroll: `'sealed'` (0 active), `'active'` (in progress), or `'ready'` (100% claimable) */
  state?: OriasQuestScrollTriggerState;
  /** Number of currently active quests (shown subtly on corner gem when > 0) */
  activeCount?: number;
  /** Number of claimable 100% quests */
  readyCount?: number;
  /** Average progress percentage 0..100 across active quests for the outer arc ring */
  progressPercent?: number;
  /** Icon diameter in pixels (default `60`) */
  size?: number;
  ariaLabel?: string;
  testId?: string;
}

/**
 * OriasQuestScrollButton — Iconic Enchanted Archmage Quest Scroll Trigger.
 * - `'sealed'`: Neatly rolled ivory-lavender parchment bound with royal violet ribbon & Citrine wax seal.
 * - `'active'`: Partially unfurled glowing scroll with live 4-color Orias Prism progress arc.
 * - `'ready'`: Radiant golden unfurled scroll pulsing with Citrine starlight awaiting EXP claim.
 */
export function OriasQuestScrollButton({
  state = 'sealed',
  activeCount = 0,
  readyCount = 0,
  progressPercent = 0,
  size = 62,
  ariaLabel = 'Buka Gulungan Quest',
  testId = 'orias-quest-scroll-button',
  className = '',
  ...rest
}: OriasQuestScrollButtonProps) {
  const uid = useId().replace(/:/g, '');
  const clampedPct = Math.max(0, Math.min(100, Math.round(progressPercent)));
  const isUnfurled = state !== 'sealed';
  const isReady = state === 'ready';

  const ringRadius = 33;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const dashOffset = ringCircumference * (1 - (isReady ? 100 : clampedPct) / 100);

  return (
    <button
      type="button"
      data-testid={testId}
      data-scroll-state={state}
      aria-label={ariaLabel}
      style={{ width: size, height: size }}
      className={`group relative inline-flex items-center justify-center rounded-full focus:outline-none cursor-pointer transition-transform duration-200 hover:scale-108 active:scale-95 ${className}`}
      {...rest}
    >
      <svg
        viewBox="0 0 80 80"
        width={size}
        height={size}
        fill="none"
        className={`overflow-visible ${isReady ? 'orias-scroll-seal-pulse' : 'orias-scroll-trigger-bob'}`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isReady ? '#FFD426' : isUnfurled ? '#93D2FF' : '#7B57E8'}
              stopOpacity={isReady ? '0.62' : isUnfurled ? '0.45' : '0.28'}
            />
            <stop offset="65%" stopColor="#5227CC" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-prism`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5227CC" />
            <stop offset="52%" stopColor="#49A6F2" />
            <stop offset="100%" stopColor="#FFD426" />
          </linearGradient>
          <linearGradient id={`${uid}-parchment`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="58%" stopColor="#F5EEFF" />
            <stop offset="100%" stopColor="#E6F3FF" />
          </linearGradient>
          <linearGradient id={`${uid}-rod`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#261066" />
            <stop offset="45%" stopColor="#6D41EA" />
            <stop offset="100%" stopColor="#210D59" />
          </linearGradient>
          <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF099" />
            <stop offset="50%" stopColor="#FFD426" />
            <stop offset="100%" stopColor="#C98E00" />
          </linearGradient>
        </defs>

        {/* Ambient Enchanted Halo */}
        <circle cx="40" cy="40" r="37" fill={`url(#${uid}-aura)`} />

        {/* Live Progress Ring when Active or Ready */}
        {isUnfurled && (
          <g transform="rotate(-90 40 40)">
            <circle
              cx="40"
              cy="40"
              r={ringRadius}
              stroke="#D8E3F8"
              strokeOpacity="0.55"
              strokeWidth="2.6"
            />
            <circle
              cx="40"
              cy="40"
              r={ringRadius}
              stroke={isReady ? `url(#${uid}-gold)` : `url(#${uid}-prism)`}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 320ms ease' }}
            />
          </g>
        )}

        {isUnfurled ? (
          /* ================= PARTIALLY UNFURLED GLOWING SCROLL ================= */
          <g className="transition-transform duration-300 group-hover:scale-105" style={{ transformOrigin: '40px 40px' }}>
            {/* Open Illuminated Parchment Body */}
            <rect
              x="21"
              y="22"
              width="38"
              height="36"
              rx="3"
              fill={`url(#${uid}-parchment)`}
              stroke="#1A1429"
              strokeWidth="2"
            />
            {/* Glowing Magical Quest Lines */}
            <line x1="27" y1="30" x2="53" y2="30" stroke="#5227CC" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="27" y1="37" x2="49" y2="37" stroke="#49A6F2" strokeWidth="2" strokeLinecap="round" />
            <line x1="27" y1="44" x2="45" y2="44" stroke="#7B57E8" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.72" />

            {/* Left Sculpted Rod + Golden Finials */}
            <rect x="16" y="18" width="7.5" height="44" rx="3.5" fill={`url(#${uid}-rod)`} stroke="#1A1429" strokeWidth="2" />
            <circle cx="19.75" cy="16.5" r="3.4" fill={`url(#${uid}-gold)`} stroke="#1A1429" strokeWidth="1.6" />
            <circle cx="19.75" cy="63.5" r="3.4" fill={`url(#${uid}-gold)`} stroke="#1A1429" strokeWidth="1.6" />

            {/* Right Sculpted Rod + Golden Finials */}
            <rect x="56.5" y="18" width="7.5" height="44" rx="3.5" fill={`url(#${uid}-rod)`} stroke="#1A1429" strokeWidth="2" />
            <circle cx="60.25" cy="16.5" r="3.4" fill={`url(#${uid}-gold)`} stroke="#1A1429" strokeWidth="1.6" />
            <circle cx="60.25" cy="63.5" r="3.4" fill={`url(#${uid}-gold)`} stroke="#1A1429" strokeWidth="1.6" />

            {/* Center Radiant Quest Star Seal */}
            <path
              d="M40 43.5 L42.3 49.7 L48.5 52 L42.3 54.3 L40 60.5 L37.7 54.3 L31.5 52 L37.7 49.7 Z"
              fill={isReady ? '#FFD426' : '#49A6F2'}
              stroke="#1A1429"
              strokeWidth="1.3"
            />
          </g>
        ) : (
          /* ================= NEATLY ROLLED & SEALED QUEST SCROLL ================= */
          <g
            transform="rotate(-24 40 40)"
            className="transition-transform duration-300 group-hover:scale-105"
            style={{ transformOrigin: '40px 40px' }}
          >
            {/* Left & Right Rod Finials Peeking From Rolled Cylinder */}
            <rect x="13" y="34" width="54" height="12" rx="4" fill={`url(#${uid}-rod)`} stroke="#1A1429" strokeWidth="2" />
            <circle cx="12.5" cy="40" r="4.2" fill={`url(#${uid}-gold)`} stroke="#1A1429" strokeWidth="1.8" />
            <circle cx="67.5" cy="40" r="4.2" fill={`url(#${uid}-gold)`} stroke="#1A1429" strokeWidth="1.8" />

            {/* Rolled Ivory-Lavender Parchment Cylinder */}
            <rect
              x="19"
              y="28"
              width="42"
              height="24"
              rx="8"
              fill={`url(#${uid}-parchment)`}
              stroke="#1A1429"
              strokeWidth="2.2"
            />
            {/* Rolled Edge Highlight */}
            <path d="M23 33.5 H57" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
            <path d="M23 47 H57" stroke="#C5B5F5" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

            {/* Royal Amethyst Binding Silk Ribbon */}
            <rect x="35.5" y="27" width="9" height="26" rx="2" fill="#5227CC" stroke="#1A1429" strokeWidth="1.8" />
            {/* Ribbon Tails */}
            <path d="M36.5 52 L33 61 L38.5 57.5 L40 61.5 L40 52 Z" fill="#5227CC" stroke="#1A1429" strokeWidth="1.4" />
            <path d="M43.5 52 L47 61 L41.5 57.5 L40 61.5 L40 52 Z" fill="#49A6F2" stroke="#1A1429" strokeWidth="1.4" />

            {/* Citrine Gold Star Wax Seal */}
            <circle cx="40" cy="40" r="7.2" fill={`url(#${uid}-gold)`} stroke="#1A1429" strokeWidth="1.8" />
            <path
              d="M40 35.4 L41.3 38.7 L44.6 40 L41.3 41.3 L40 44.6 L38.7 41.3 L35.4 40 L38.7 38.7 Z"
              fill="#FFFFFF"
              stroke="#1A1429"
              strokeWidth="0.7"
            />
          </g>
        )}

        {/* Twinkling Corner Starlight Sparkles */}
        <path
          d="M65 13 L66.6 17.4 L71 19 L66.6 20.6 L65 25 L63.4 20.6 L59 19 L63.4 17.4 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="0.9"
        />
        {isReady && (
          <path
            d="M14 55 L15.4 58.6 L19 60 L15.4 61.4 L14 65 L12.6 61.4 L9 60 L12.6 58.6 Z"
            fill="#93D2FF"
            stroke="#1A1429"
            strokeWidth="0.9"
          />
        )}
      </svg>

      {/* Subtle Diamond Count Indicator when Active or Ready */}
      {(readyCount > 0 || activeCount > 0) && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-0.5 -right-0.5 min-w-[20px] h-[20px] px-1 rounded-[7px] border-[1.8px] border-[#1A1429] font-mono text-[10px] font-black inline-flex items-center justify-center shadow-[0_3px_8px_-2px_rgba(26,20,41,0.45)] ${
            readyCount > 0
              ? 'bg-[#FFD426] text-[#1A1429]'
              : 'bg-[#5227CC] text-white'
          }`}
        >
          {readyCount > 0 ? '!' : activeCount}
        </span>
      )}
    </button>
  );
}
