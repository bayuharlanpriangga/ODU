import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function UmbraEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <rect x="0" y="0" width="520" height="540" fill="#04020A" fillOpacity="0.7" className={`orias-pe-curtain-l ${loopCls}`} />
      <rect x="480" y="0" width="520" height="540" fill="#04020A" fillOpacity="0.7" className={`orias-pe-curtain-r ${loopCls}`} />
      <circle cx="500" cy="270" r="155" stroke="#7C3AED" strokeWidth="9" strokeDasharray="55 24" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill={i % 2 === 0 ? '#C4B5FD' : '#7C3AED'}
          stroke="#04020A"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
