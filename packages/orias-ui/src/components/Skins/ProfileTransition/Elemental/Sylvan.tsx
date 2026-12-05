import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function SylvanEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Lush Enchanted Emerald Vines & Crystal Leaves Unfurling From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <path d="M -20 520 Q 120 340 60 150 Q 140 80 260 40" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
        {[
          [70, 380, -25], [95, 275, 22], [75, 175, -30], [150, 105, 16], [235, 55, -18],
        ].map(([x, y, rot], i) => (
          <path
            key={i}
            d="M 0 0 C 26 -38 72 -30 76 0 C 52 28 20 22 0 0 Z"
            fill={i % 2 === 0 ? '#34D399' : '#67E8F9'}
            stroke="#064E3B"
            strokeWidth="3"
            transform={`translate(${x} ${y}) rotate(${rot})`}
          />
        ))}
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <path d="M 1020 520 Q 880 340 940 150 Q 860 80 740 40" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
        {[
          [930, 380, 205], [905, 275, 158], [925, 175, 210], [850, 105, 164], [765, 55, 198],
        ].map(([x, y, rot], i) => (
          <path
            key={i}
            d="M 0 0 C 26 -38 72 -30 76 0 C 52 28 20 22 0 0 Z"
            fill={i % 2 === 0 ? '#34D399' : '#67E8F9'}
            stroke="#064E3B"
            strokeWidth="3"
            transform={`translate(${x} ${y}) rotate(${rot})`}
          />
        ))}
      </g>

      {/* Center Blooming Crystal Lotus Flash */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 280)">
          <path d="M 0 18 C -75 -95 -125 -25 -52 25 Z" fill="#67E8F9" stroke="#064E3B" strokeWidth="4" />
          <path d="M 0 18 C 75 -95 125 -25 52 25 Z" fill="#67E8F9" stroke="#064E3B" strokeWidth="4" />
          <path d="M 0 18 C -45 -135 45 -135 0 18 Z" fill="#FFFFFF" stroke="#064E3B" strokeWidth="4" />
          <Star4 cx={0} cy={-38} r={26} fill="#FFD426" stroke="#064E3B" strokeWidth={2.5} />
        </g>
      </g>

      {/* 24 Rising Glowing Golden Fireflies & Emerald Leaves */}
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y + 150}
          r={(i % 2 === 0 ? 11 : 7.5) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#6EE7B7'}
          stroke="#064E3B"
          strokeWidth="2"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
