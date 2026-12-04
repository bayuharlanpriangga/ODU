import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function VitalisBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-vit-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="52%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-vit-bg)`} />
      <circle cx="880" cy="160" r="136" fill="#FEF08A" fillOpacity="0.24" />
      <g transform="translate(880 160)">
        <circle r="68" fill="#ECFDF5" fillOpacity="0.3" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="-13" y="-40" width="26" height="80" rx="9" fill="#FFFFFF" />
        <rect x="-40" y="-13" width="80" height="26" rx="9" fill="#FFFFFF" />
      </g>
      {[180, 360, 560, 1080].map((x, idx) => (
        <g key={x} transform={`translate(${x} ${110 + (idx % 2) * 95})`}>
          <g className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}>
            <rect x="-4" y="-14" width="8" height="28" rx="3" fill="#FEF08A" />
            <rect x="-14" y="-4" width="28" height="8" rx="3" fill="#FEF08A" />
          </g>
        </g>
      ))}
    </>
  );
}
