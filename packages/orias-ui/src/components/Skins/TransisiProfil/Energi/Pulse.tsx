import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function PulseEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {[95, 165, 235].map((r, idx) => (
        <circle
          key={r}
          cx="500"
          cy="270"
          r={r}
          stroke={['#38BDF8', '#A855F7', '#EC4899'][idx]}
          strokeWidth={7 - idx * 1.5}
          className={`orias-pe-ring ${loopCls}`}
          style={{ transformBox: 'view-box', transformOrigin: '500px 270px', animationDelay: `${idx * 0.1}s` }}
        />
      ))}
      {RICH_PARTICLES.map((p, i) => (
        <rect
          key={i}
          x={p.x - 4}
          y={p.y - 16 * p.s}
          width="8"
          height={32 * p.s}
          rx="4"
          fill={['#38BDF8', '#A855F7', '#EC4899'][i % 3]}
          className={`orias-pe-pixel ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
