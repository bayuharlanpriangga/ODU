import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function MonarchEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-curt`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#28116B" stopOpacity="0.88" />
          <stop offset="70%" stopColor="#5227CC" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#FFD426" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Royal Amethyst-Gold Curtains Parting Left & Right */}
      <path d="M 0 0 L 520 0 Q 430 270 500 540 L 0 540 Z" fill={`url(#${uid}-curt)`} className={`orias-pe-curtain-l ${loopCls}`} />
      <path d="M 1000 0 L 480 0 Q 570 270 500 540 L 1000 540 Z" fill={`url(#${uid}-curt)`} className={`orias-pe-curtain-r ${loopCls}`} />

      {/* Descending Grand 5-Spire Monarch Crown Crest */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 265)">
          <circle r="158" fill="#FFD426" fillOpacity="0.16" stroke="#FFD426" strokeWidth="5" strokeDasharray="24 18" />
          <polygon points="-124,36 -160,-58 -82,-12" fill="#93D2FF" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="124,36 160,-58 82,-12" fill="#93D2FF" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="-84,26 -106,-96 -32,-16" fill="#FFD426" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="84,26 106,-96 32,-16" fill="#FFD426" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="-54,28 0,-128 54,28 0,48" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M -118 28 Q 0 -10 118 28 L 104 62 Q 0 32 -104 62 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <Star4 cx={0} cy={-26} r={26} fill="#FFFDF0" stroke="#1E1148" strokeWidth={2} />
        </g>
      </g>

      {/* 24 Cascading Royal Diamonds & Golden Gems */}
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 16} ${p.x + 12},${p.y} ${p.x},${p.y + 16} ${p.x - 12},${p.y}`}
          fill={i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#93D2FF' : '#E9E0FF'}
          stroke="#1E1148"
          strokeWidth="2"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
