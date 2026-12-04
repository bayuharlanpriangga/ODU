import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function MirageEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <polygon points="500,115 620,270 500,425 380,270" fill="#FFFFFF" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="5" />
        <polygon points="500,155 585,270 500,385 415,270" fill="#F472B6" fillOpacity="0.24" stroke="#FDE047" strokeWidth="4" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 12 * p.s} ${p.x + 10 * p.s},${p.y + 4 * p.s} ${p.x - 6 * p.s},${p.y + 10 * p.s}`}
          fill={['#FFFFFF', '#F472B6', '#38BDF8', '#FDE047'][i % 4]}
          fillOpacity="0.8"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          className={`orias-pe-swoop ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
