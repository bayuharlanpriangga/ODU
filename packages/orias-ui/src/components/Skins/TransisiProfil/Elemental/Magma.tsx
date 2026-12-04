import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function MagmaEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <path d="M0 540 L260 280 L480 350 L740 210 L1000 320 L1000 540 Z" fill="#1C1917" fillOpacity="0.58" className={`orias-pe-surge ${loopCls}`} />
      <polyline points="80,520 260,280 480,350 740,210 920,320" stroke="#F97316" strokeWidth="9" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} />
      <polyline points="80,520 260,280 480,350 740,210 920,320" stroke="#FEF08A" strokeWidth="3.5" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} />
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#FEF08A' : '#F97316'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
