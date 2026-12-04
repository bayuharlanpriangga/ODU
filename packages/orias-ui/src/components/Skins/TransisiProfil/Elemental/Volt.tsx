import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function VoltEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Blinding High-Voltage Electric Plasma Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <circle cx="500" cy="265" r="215" fill="none" stroke="#38BDF8" strokeWidth="9" strokeDasharray="44 26 14 26" />
        <circle cx="500" cy="265" r="160" fill="none" stroke="#FFD426" strokeWidth="7" strokeDasharray="28 32" />
      </g>

      {/* 6 Massive Forked Jagged Citrine & Cyan Lightning Bolts Striking Across Entire Card */}
      <g className={`orias-pe-bolt ${loopCls}`}>
        <polygon points="195,0 85,190 165,198 48,465 255,218 180,206 285,0" fill="#FFD426" stroke="#130E3B" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="525,0 415,175 495,184 375,440 585,202 510,190 610,0" fill="#FFFDF0" stroke="#0369A1" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="845,0 735,195 815,204 695,480 915,222 835,210 935,0" fill="#7DD3FC" stroke="#130E3B" strokeWidth="4.5" strokeLinejoin="round" />
        {/* Horizontal arcing bolt */}
        <polyline points="0,255 215,205 275,275 510,195 625,285 810,208 1000,260" fill="none" stroke="#FFD426" strokeWidth="8" strokeLinejoin="round" />
        <polyline points="0,255 215,205 275,275 510,195 625,285 810,208 1000,260" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* 24 Crackling Electric Spark Bursts */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 80}
          r={(i % 2 === 0 ? 18 : 11) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#7DD3FC'}
          stroke="#130E3B"
          strokeWidth={1.8}
          className={`orias-pe-bolt ${loopCls}`}
          style={{ animationDelay: `${p.d * 0.6}s` }}
        />
      ))}
    </>
  );
}
