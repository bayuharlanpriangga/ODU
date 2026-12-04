import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function ChampionEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Grand Stadium Spotlight Flash + Expanding Golden Trophy Ring */}
      <g className={`orias-pe-center ${loopCls}`}>
        <polygon points="120,540 380,0 560,0 260,540" fill="#FFD426" opacity="0.22" />
        <polygon points="880,540 620,0 440,0 740,540" fill="#FFFDF0" opacity="0.22" />
        <g transform="translate(500 255)">
          <circle r="172" fill="none" stroke="#FFD426" strokeWidth="10" strokeDasharray="34 20" />
          <Star4 cx={0} cy={-16} r={76} fill="#FFD426" stroke="#3B2100" strokeWidth={4} />
          <Star4 cx={-124} cy={28} r={38} fill="#FFE566" stroke="#3B2100" strokeWidth={3} />
          <Star4 cx={124} cy={28} r={38} fill="#FFE566" stroke="#3B2100" strokeWidth={3} />
          <path d="M -165 112 L -96 74 L 96 74 L 165 112 L 135 162 L 0 130 L -135 162 Z" fill="#5227CC" stroke="#FFD426" strokeWidth="5" strokeLinejoin="round" />
        </g>
      </g>

      {/* Explosive Shower of 24 Celebration Stars & Royal Confetti */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-fall-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 2 === 0 ? (
            <Star4 cx={p.x} cy={p.y} r={18 * p.s} fill="#FFD426" stroke="#3B2100" strokeWidth={1.8} />
          ) : (
            <rect
              x={p.x}
              y={p.y}
              width={22 * p.s}
              height={11 * p.s}
              rx="3"
              fill={i % 3 === 0 ? '#7C5CFF' : '#93D2FF'}
              stroke="#1E1148"
              strokeWidth="1.8"
            />
          )}
        </g>
      ))}
    </>
  );
}
