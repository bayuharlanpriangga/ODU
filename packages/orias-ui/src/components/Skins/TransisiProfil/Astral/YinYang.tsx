import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function YinYangEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <circle cx="500" cy="270" r="145" fill="#FFFFFF" stroke="#05040A" strokeWidth="6" opacity="0.92" />
        <path d="M 500 125 A 145 145 0 0 1 500 415 A 72.5 72.5 0 0 1 500 270 A 72.5 72.5 0 0 0 500 125 Z" fill="#05040A" opacity="0.94" />
        <circle cx="500" cy="197.5" r="24" fill="#05040A" />
        <circle cx="500" cy="342.5" r="24" fill="#FFFFFF" />
      </g>
      <circle cx="500" cy="270" r="185" stroke="#F59E0B" strokeWidth="6" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#1A1429' : '#FFFFFF'}
          stroke="#F59E0B"
          strokeWidth="1.5"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
