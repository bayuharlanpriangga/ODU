import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function ReactorEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="270" rx="220" ry="78" stroke="#4ADE80" strokeWidth="6" />
        <ellipse cx="500" cy="270" rx="220" ry="78" transform="rotate(60 500 270)" stroke="#FACC15" strokeWidth="6" />
        <ellipse cx="500" cy="270" rx="220" ry="78" transform="rotate(120 500 270)" stroke="#86EFAC" strokeWidth="6" />
        <circle cx="500" cy="270" r="34" fill="#FEF08A" stroke="#16A34A" strokeWidth="5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#4ADE80' : '#FACC15'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
