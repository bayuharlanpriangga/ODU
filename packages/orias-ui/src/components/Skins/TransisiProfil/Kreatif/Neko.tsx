import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function NekoEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Giant Cute Glowing Crystal Cat-Ear & Bell Emblem Popping at Center */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 250)">
          <path d="M -125 25 L -155 -115 L -40 -45 Z" fill="#7C3AED" stroke="#1E1148" strokeWidth="5" strokeLinejoin="round" />
          <path d="M -112 5 L -132 -84 L -58 -36 Z" fill="#FBCFE8" />
          <path d="M 125 25 L 155 -115 L 40 -45 Z" fill="#7C3AED" stroke="#1E1148" strokeWidth="5" strokeLinejoin="round" />
          <path d="M 112 5 L 132 -84 L 58 -36 Z" fill="#FBCFE8" />
          <circle cy="35" r="88" fill="#FBCFE8" fillOpacity="0.22" stroke="#FFD426" strokeWidth="7" strokeDasharray="24 16" />
          <circle cy="128" r="32" fill="#FFD426" stroke="#1E1148" strokeWidth="4.5" />
          <line x1="-26" y1="132" x2="26" y2="132" stroke="#1E1148" strokeWidth="3.5" />
        </g>
      </g>

      {/* 24 Cascading Cute Paw Prints, Golden Bells & Sparkle Stars */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 2 === 0 ? (
            <g transform={`translate(${p.x} ${p.y + 175}) scale(${p.s * 1.15})`}>
              <circle r="13" fill="#FBCFE8" stroke="#431BA8" strokeWidth="2.2" />
              <circle cx="-13" cy="-14" r="5" fill="#FBCFE8" stroke="#431BA8" strokeWidth="1.8" />
              <circle cx="0" cy="-19" r="5" fill="#FBCFE8" stroke="#431BA8" strokeWidth="1.8" />
              <circle cx="13" cy="-14" r="5" fill="#FBCFE8" stroke="#431BA8" strokeWidth="1.8" />
            </g>
          ) : (
            <Star4 cx={p.x} cy={p.y + 175} r={17 * p.s} fill={i % 3 === 0 ? '#FFD426' : '#93D2FF'} />
          )}
        </g>
      ))}
    </>
  );
}
