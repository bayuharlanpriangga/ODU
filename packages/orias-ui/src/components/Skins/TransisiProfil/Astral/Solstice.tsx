import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function SolsticeEffect({ loopCls }: EffectArtProps): ReactNode {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <>
      {/* Blinding 16-Ray Golden Sunburst Explosion */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 250)">
          {rays.map((deg) => (
            <polygon
              key={deg}
              points="0,-360 36,-90 -36,-90"
              fill={deg % 45 === 0 ? '#FFD426' : '#FFFDF0'}
              opacity={deg % 45 === 0 ? 0.65 : 0.4}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="118" fill="#FFD426" fillOpacity="0.4" stroke="#FFFDF0" strokeWidth="8" />
          <Star4 cx={0} cy={0} r={62} fill="#FFFDF0" stroke="#B45309" strokeWidth={3} />
        </g>
      </g>

      {/* 24 Rising Solar Sparks & Golden Diamonds */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 145}
          r={(i % 2 === 0 ? 18 : 11) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#FFFDF0'}
          stroke="#B45309"
          strokeWidth={1.6}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
