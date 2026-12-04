import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function ZephyrEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <path d="M-40 160 C240 60, 560 280, 1040 140" stroke="#99F6E4" strokeWidth="14" strokeLinecap="round" className={`orias-pe-sweep ${loopCls}`} />
      <path d="M-40 340 C280 240, 620 440, 1040 300" stroke="#ECFEFF" strokeWidth="10" strokeLinecap="round" className={`orias-pe-sweep ${loopCls}`} style={{ animationDelay: '0.12s' }} />
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M${p.x} ${p.y} Q${p.x + 18 * p.s} ${p.y - 12 * p.s} ${p.x + 14 * p.s} ${p.y + 10 * p.s} Z`}
          fill={i % 2 === 0 ? '#5EEAD4' : '#FFFFFF'}
          stroke="#0F766E"
          strokeWidth="1.2"
          className={`orias-pe-comet ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
