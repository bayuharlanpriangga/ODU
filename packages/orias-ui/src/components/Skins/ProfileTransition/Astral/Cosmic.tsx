import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function CosmicEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="270" rx="260" ry="95" transform="rotate(-18 500 270)" stroke="#EC4899" strokeWidth="7" strokeDasharray="90 36" />
        <ellipse cx="500" cy="270" rx="195" ry="70" transform="rotate(24 500 270)" stroke="#38BDF8" strokeWidth="5" strokeDasharray="70 28" />
        <Star4 cx={500} cy={270} r={46} fill="#FEF08A" stroke="#7C3AED" strokeWidth={3} />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={9 * p.s}
          fill={['#F472B6', '#38BDF8', '#FDE047', '#C084FC'][i % 4]}
          stroke="#FFFFFF"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
