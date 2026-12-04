import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function NightmareEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <path d="M310 270 Q500 135 690 270 Q500 405 310 270 Z" fill="#12061E" fillOpacity="0.88" stroke="#FB7185" strokeWidth="6" />
        <circle cx="500" cy="270" r="56" fill="#E11D48" />
        <ellipse cx="500" cy="270" rx="16" ry="48" fill="#090312" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 12 * p.s} ${p.x + 6 * p.s},${p.y + 8 * p.s} ${p.x - 6 * p.s},${p.y + 8 * p.s}`}
          fill={i % 2 === 0 ? '#F43F5E' : '#581C87'}
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
