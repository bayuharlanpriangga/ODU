import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function PhantomEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <circle cx="500" cy="270" r="150" stroke="#7DD3FC" strokeWidth="6" opacity="0.82" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M${p.x - 8 * p.s} ${p.y + 6 * p.s} C${p.x - 9 * p.s} ${p.y - 8 * p.s} ${p.x} ${p.y - 16 * p.s} ${p.x} ${p.y - 24 * p.s} C${p.x + 10 * p.s} ${p.y - 12 * p.s} ${p.x + 12 * p.s} ${p.y + 2 * p.s} ${p.x + 4 * p.s} ${p.y + 12 * p.s} Z`}
          fill={i % 2 === 0 ? '#7DD3FC' : '#A5B4FC'}
          fillOpacity="0.85"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
