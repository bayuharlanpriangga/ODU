import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function DemonEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <path d="M460 320 C350 290 295 205 335 120 C375 190 420 220 495 255 Z" fill="#18181B" stroke="#FB7185" strokeWidth="5" />
        <path d="M540 320 C650 290 705 205 665 120 C625 190 580 220 505 255 Z" fill="#18181B" stroke="#FB7185" strokeWidth="5" />
        <polygon points="500,220 545,275 500,335 455,275" fill="#E11D48" stroke="#FDE047" strokeWidth="4" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#F97316' : '#F43F5E'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
