import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function AstrolabeEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="50%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
      </defs>

      {/* Flashing golden constellation web across entire card */}
      <g className={`orias-pe-center ${loopCls}`} stroke="#FFD426" strokeWidth="2.4" strokeOpacity="0.72" fill="none">
        <polyline points="80,140 220,75 370,185 500,90 650,195 810,85 930,175" />
        <polyline points="110,410 270,335 420,435 585,330 740,425 900,340" />
      </g>

      {/* Monumental 3-Tier Golden Brass Astrolabe Seal */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 265)">
          <circle r="215" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="9" />
          <circle r="185" fill="none" stroke="#93D2FF" strokeWidth="3.5" strokeDasharray="14 10" />
          <circle r="130" fill="none" stroke="#FFD426" strokeWidth="5.5" />
          <polygon points="0,-210 148,0 0,210 -148,0" fill="none" stroke="#FFD426" strokeWidth="3.5" />
          <polygon points="0,-210 148,0 0,210 -148,0" fill="none" stroke="#93D2FF" strokeWidth="3" transform="rotate(45)" />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="0"
              y1={deg % 30 === 0 ? -215 : -205}
              x2="0"
              y2="-188"
              stroke={deg % 30 === 0 ? '#FFD426' : '#93D2FF'}
              strokeWidth={deg % 30 === 0 ? 4 : 1.8}
              transform={`rotate(${deg})`}
            />
          ))}
          <Star4 cx={0} cy={0} r={42} fill="#FFD426" stroke="#1E1148" strokeWidth={2.8} />
        </g>
      </g>

      {/* Twin crescent moons erupting from flanks */}
      <path d="M 110 180 A 56 56 0 1 0 175 262 A 42 42 0 1 1 110 180 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="3.2" className={`orias-pe-erupt-l ${loopCls}`} />
      <path d="M 890 180 A 56 56 0 1 1 825 262 A 42 42 0 1 0 890 180 Z" fill="#93D2FF" stroke="#1E1148" strokeWidth="3.2" className={`orias-pe-erupt-r ${loopCls}`} />

      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 130}
          r={12 * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#E0F2FE'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
