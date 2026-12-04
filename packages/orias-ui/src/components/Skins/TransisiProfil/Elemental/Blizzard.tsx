import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function BlizzardEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <line x1="380" y1="270" x2="620" y2="270" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="500" y1="150" x2="500" y2="390" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="415" y1="185" x2="585" y2="355" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
        <line x1="585" y1="185" x2="415" y2="355" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill="#FFFFFF"
          stroke="#38BDF8"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
