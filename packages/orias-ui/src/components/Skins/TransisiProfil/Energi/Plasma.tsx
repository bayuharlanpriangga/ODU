import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function PlasmaEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <polyline points="0,270 190,190 360,330 520,170 690,340 860,185 1000,270" stroke="#22D3EE" strokeWidth="9" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} />
      <polyline points="0,290 190,210 360,350 520,190 690,360 860,205 1000,290" stroke="#E879F9" strokeWidth="5" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} style={{ animationDelay: '0.08s' }} />
      <circle cx="500" cy="270" r="145" stroke="#22D3EE" strokeWidth="6" strokeDasharray="38 18" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill={i % 2 === 0 ? '#22D3EE' : '#E879F9'}
          stroke="#FFFFFF"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
