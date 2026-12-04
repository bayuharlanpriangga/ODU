import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function OrbitEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-comet`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5227CC" stopOpacity="0" />
          <stop offset="45%" stopColor="#93D2FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      {/* Expanding triple 3D prism orbital shockwaves */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <ellipse cx="500" cy="260" rx="430" ry="128" fill="none" stroke="#FFD426" strokeWidth="9" transform="rotate(-18 500 260)" />
        <ellipse cx="500" cy="260" rx="355" ry="102" fill="none" stroke="#93D2FF" strokeWidth="6" transform="rotate(14 500 260)" />
        <ellipse cx="500" cy="260" rx="260" ry="75" fill="none" stroke="#7C5CFF" strokeWidth="5" strokeDasharray="24 18" transform="rotate(-8 500 260)" />
      </g>

      {/* 4 Massive blazing shooting prism comets streaking across entire profile */}
      {[
        [180, 95, 0],
        [440, 55, 0.14],
        [120, 260, 0.22],
        [360, 220, 0.3],
      ].map(([x, y, d], i) => (
        <g key={i} className={`orias-pe-comet ${loopCls}`} style={{ animationDelay: `${d}s` }}>
          <line x1={x - 190} y1={y - 76} x2={x + 40} y2={y + 16} stroke={`url(#${uid}-comet)`} strokeWidth={i % 2 === 0 ? 12 : 8} strokeLinecap="round" />
          <line x1={x - 110} y1={y - 44} x2={x + 40} y2={y + 16} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <Star4 cx={x + 40} cy={y + 16} r={i % 2 === 0 ? 22 : 16} fill="#FFD426" stroke="#1E1148" strokeWidth={2} />
        </g>
      ))}

      {/* 24 Bursting cosmic stars & diamond stardust */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 140}
          r={(i % 3 === 0 ? 16 : 10) * p.s}
          fill={i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#93D2FF' : '#FFFFFF'}
          stroke="#431BA8"
          strokeWidth={1.4}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
