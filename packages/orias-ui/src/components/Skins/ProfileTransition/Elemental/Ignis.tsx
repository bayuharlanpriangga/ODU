import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function IgnisEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-fl1`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#9F1239" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#EA580C" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFD426" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`${uid}-fl2`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FFD426" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFDF0" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Blazing Circular Fire Shockwave Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <circle cx="500" cy="285" r="220" fill="none" stroke="#FFD426" strokeWidth="14" strokeDasharray="72 34" />
        <circle cx="500" cy="285" r="165" fill="none" stroke="#F97316" strokeWidth="9" />
      </g>

      {/* 3 Staggered Towering Roaring Flame Walls Surging Up Across Entire Card */}
      <path
        d="M -20 560 L -20 310 Q 90 120 200 285 Q 320 65 450 250 Q 570 35 690 235 Q 810 85 920 265 Q 980 165 1020 255 L 1020 560 Z"
        fill={`url(#${uid}-fl1)`}
        stroke="#450A0A"
        strokeWidth="4"
        className={`orias-pe-surge ${loopCls}`}
      />
      <path
        d="M -20 560 L -20 385 Q 130 220 270 345 Q 420 140 560 320 Q 710 150 850 330 Q 950 220 1020 340 L 1020 560 Z"
        fill={`url(#${uid}-fl2)`}
        className={`orias-pe-surge ${loopCls}`}
        style={{ animationDelay: '0.12s' }}
      />

      {/* Side Flame Pillars Erupting Inward */}
      <path d="M -10 540 C -10 340 40 160 155 75 C 95 225 115 365 160 540 Z" fill="#F97316" fillOpacity="0.82" className={`orias-pe-erupt-l ${loopCls}`} />
      <path d="M 1010 540 C 1010 340 960 160 845 75 C 905 225 885 365 840 540 Z" fill="#F97316" fillOpacity="0.82" className={`orias-pe-erupt-r ${loopCls}`} />

      {/* 24 Blazing Fire Embers & Sparks Blasting Skyward */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 3 === 0 ? (
            <Star4 cx={p.x} cy={p.y + 185} r={16 * p.s} fill="#FFFDF0" stroke="#9A3412" strokeWidth={1.8} />
          ) : (
            <circle
              cx={p.x}
              cy={p.y + 195}
              r={(i % 2 === 0 ? 10 : 6.5) * p.s}
              fill={i % 2 === 0 ? '#FFD426' : '#FB923C'}
              stroke="#7C2D12"
              strokeWidth="1.8"
            />
          )}
        </g>
      ))}
    </>
  );
}
