import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function VenomEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <circle cx="500" cy="270" r="165" stroke="#84CC16" strokeWidth="9" strokeDasharray="34 16" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      <circle cx="500" cy="270" r="115" stroke="#A855F7" strokeWidth="6.5" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px', animationDelay: '0.1s' }} />
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={9 * p.s}
          fill={i % 2 === 0 ? '#BEF264' : '#C084FC'}
          fillOpacity="0.65"
          stroke="#14532D"
          strokeWidth="1.5"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
