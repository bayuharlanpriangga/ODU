import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function CrimsonEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <path d="M500 130 C550 215 570 265 570 305 A70 70 0 0 1 430 305 C430 265 450 215 500 130 Z" fill="#E11D48" fillOpacity="0.86" stroke="#FFE4E6" strokeWidth="5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M${p.x} ${p.y - 10 * p.s} C${p.x + 7 * p.s} ${p.y} ${p.x + 8 * p.s} ${p.y + 6 * p.s} ${p.x + 8 * p.s} ${p.y + 9 * p.s} A8 8 0 0 1 ${p.x - 8 * p.s} ${p.y + 9 * p.s} Z`}
          fill={i % 2 === 0 ? '#E11D48' : '#FDA4AF'}
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
