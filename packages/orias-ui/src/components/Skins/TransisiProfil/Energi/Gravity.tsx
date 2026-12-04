import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function GravityEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="270" rx="270" ry="62" transform="rotate(-12 500 270)" stroke="#FBBF24" strokeWidth="10" />
        <circle cx="500" cy="270" r="90" fill="#03020A" stroke="#F59E0B" strokeWidth="5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 8 * p.s} ${p.x + 10 * p.s},${p.y + 4 * p.s} ${p.x - 4 * p.s},${p.y + 9 * p.s}`}
          fill={i % 2 === 0 ? '#FBBF24' : '#818CF8'}
          className={`orias-pe-comet ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
