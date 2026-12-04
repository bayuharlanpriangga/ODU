import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function VitalisEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <circle cx="500" cy="270" r="118" fill="#ECFDF5" fillOpacity="0.34" stroke="#6EE7B7" strokeWidth="5" />
        <rect x="482" y="205" width="36" height="130" rx="12" fill="#FFFFFF" stroke="#10B981" strokeWidth="4" />
        <rect x="435" y="252" width="130" height="36" rx="12" fill="#FFFFFF" stroke="#10B981" strokeWidth="4" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <g className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
            <rect x="-3" y="-10" width="6" height="20" rx="2" fill={i % 2 === 0 ? '#6EE7B7' : '#FEF08A'} />
            <rect x="-10" y="-3" width="20" height="6" rx="2" fill={i % 2 === 0 ? '#6EE7B7' : '#FEF08A'} />
          </g>
        </g>
      ))}
    </>
  );
}
