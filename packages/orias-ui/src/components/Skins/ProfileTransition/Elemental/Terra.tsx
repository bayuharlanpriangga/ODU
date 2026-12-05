import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function TerraEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="80,540 190,260 320,540" fill="#78350F" stroke="#FBBF24" strokeWidth="4" />
        <polygon points="240,540 320,310 410,540" fill="#10B981" stroke="#A7F3D0" strokeWidth="3.5" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="680,540 810,250 940,540" fill="#78350F" stroke="#FBBF24" strokeWidth="4" />
        <polygon points="590,540 675,305 760,540" fill="#10B981" stroke="#A7F3D0" strokeWidth="3.5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 10 * p.s} ${p.x + 8 * p.s},${p.y} ${p.x},${p.y + 10 * p.s} ${p.x - 8 * p.s},${p.y}`}
          fill={i % 2 === 0 ? '#34D399' : '#F59E0B'}
          stroke="#451A03"
          strokeWidth="1.4"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
