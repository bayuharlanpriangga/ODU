import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function ImpEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Blazing Crimson-Magenta Full Moon & Giant Curved Crystal Horns Silhouette */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 250)">
          <circle r="158" fill="#EC4899" fillOpacity="0.28" stroke="#F472B6" strokeWidth="7" strokeDasharray="34 22" />
          <path d="M -115 30 C -195 -25 -220 -125 -150 -185 C -155 -115 -110 -78 -30 -40 Z" fill="#C026D3" stroke="#14082E" strokeWidth="5" strokeLinejoin="round" />
          <path d="M 115 30 C 195 -25 220 -125 150 -185 C 155 -115 110 -78 30 -40 Z" fill="#C026D3" stroke="#14082E" strokeWidth="5" strokeLinejoin="round" />
        </g>
      </g>

      {/* Swarm of 14 Playful Bats Swooping Dramatically Across Entire Card */}
      {RICH_PARTICLES.slice(0, 14).map((p, i) => (
        <path
          key={i}
          d={`M ${p.x - 32 * p.s} ${p.y + 165} Q ${p.x - 14 * p.s} ${p.y + 135} ${p.x} ${p.y + 162} Q ${p.x + 14 * p.s} ${p.y + 135} ${p.x + 32 * p.s} ${p.y + 165} Q ${p.x + 14 * p.s} ${p.y + 162} ${p.x} ${p.y + 184} Q ${p.x - 14 * p.s} ${p.y + 162} ${p.x - 32 * p.s} ${p.y + 165} Z`}
          fill={i % 2 === 0 ? '#14082E' : '#86198F'}
          stroke="#F472B6"
          strokeWidth="2.5"
          className={`orias-pe-swoop ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}

      {/* Rising Dark-Magic Magenta & Citrine Embers */}
      {RICH_PARTICLES.slice(10).map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 160}
          r={14 * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#F472B6'}
          stroke="#14082E"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
