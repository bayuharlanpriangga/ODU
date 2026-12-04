import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function ChronoEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <circle cx="500" cy="270" r="170" stroke="#F59E0B" strokeWidth="5" strokeDasharray="18 12" />
        <circle cx="500" cy="270" r="126" stroke="#93C5FD" strokeWidth="3" />
        <path d="M445 170 L555 170 L515 270 L555 370 L445 370 L485 270 Z" fill="#FEF3C7" fillOpacity="0.28" stroke="#FDE047" strokeWidth="4.5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill={i % 2 === 0 ? '#FDE047' : '#60A5FA'}
          stroke="#1E293B"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
