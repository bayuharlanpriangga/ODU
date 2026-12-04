import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function TideEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-wvl`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#0369A1" stopOpacity="0.94" />
          <stop offset="62%" stopColor="#38BDF8" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Twin Giant Curling Hokusai Seafoam Tsunami Waves Crashing From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <path
          d="M -40 560 L -40 160 C 120 75 290 120 355 245 C 280 230 225 260 250 325 C 350 315 435 395 450 560 Z"
          fill={`url(#${uid}-wvl)`}
          stroke="#0C2D57"
          strokeWidth="5"
        />
        <path d="M 165 138 C 235 136 295 168 332 224" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      </g>

      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <path
          d="M 1040 560 L 1040 160 C 880 75 710 120 645 245 C 720 230 775 260 750 325 C 650 315 565 395 550 560 Z"
          fill={`url(#${uid}-wvl)`}
          stroke="#0C2D57"
          strokeWidth="5"
        />
        <path d="M 835 138 C 765 136 705 168 668 224" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      </g>

      {/* Center Swirling Ocean Splash Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <circle cx="500" cy="275" r="195" fill="none" stroke="#E0F2FE" strokeWidth="10" strokeDasharray="64 28" />
        <circle cx="500" cy="275" r="135" fill="none" stroke="#38BDF8" strokeWidth="7" strokeDasharray="42 22" />
      </g>

      {/* 24 Rising Translucent Ocean Bubbles & Seafoam Droplets */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          <circle
            cx={p.x}
            cy={p.y + 180}
            r={(i % 2 === 0 ? 15 : 10) * p.s}
            fill="#E0F2FE"
            fillOpacity="0.82"
            stroke="#0369A1"
            strokeWidth="2.4"
          />
          <circle cx={p.x - 4 * p.s} cy={p.y + 176} r={4 * p.s} fill="#FFFFFF" />
        </g>
      ))}
    </>
  );
}
