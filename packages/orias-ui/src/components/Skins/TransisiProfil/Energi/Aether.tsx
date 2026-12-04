import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function AetherEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="340" rx="180" ry="38" stroke="#E0F2FE" strokeWidth="4" />
        <polygon points="500,130 578,270 500,410 422,270" fill="#EFF6FF" fillOpacity="0.88" stroke="#4F46E5" strokeWidth="5" />
        <polygon points="500,190 542,270 500,350 458,270" fill="#6366F1" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 10 * p.s} ${p.x + 7 * p.s},${p.y} ${p.x},${p.y + 10 * p.s} ${p.x - 7 * p.s},${p.y}`}
          fill={i % 2 === 0 ? '#E0F2FE' : '#818CF8'}
          stroke="#4F46E5"
          strokeWidth="1.2"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
