import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function PlasmaBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-pls-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#050314" />
          <stop offset="50%" stopColor="#3B0764" />
          <stop offset="100%" stopColor="#083344" />
        </linearGradient>
        <radialGradient id={`${uid}-pls-orb`} cx="74%" cy="50%" r="38%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#E879F9" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#050314" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-pls-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-pls-orb)`} />
      {/* High-voltage crackling plasma arcs */}
      <polyline points="0,160 180,98 290,205 470,88 620,218 810,78 960,192 1200,115" stroke="#22D3EE" strokeWidth="6" strokeLinejoin="round" />
      <polyline points="0,185 160,228 330,122 510,242 690,118 870,232 1040,108 1200,178" stroke="#E879F9" strokeWidth="4.5" strokeLinejoin="round" opacity="0.9" />
      {/* Properly nested outer translate + inner fast spinning containment rings */}
      <g transform="translate(880 158)">
        <g className={animated ? 'orias-avframe-spin-fast' : undefined}>
          <circle r="92" fill="none" stroke="#22D3EE" strokeWidth="4.5" strokeDasharray="48 22" />
          <circle r="68" fill="none" stroke="#E879F9" strokeWidth="3.5" strokeDasharray="30 24" />
        </g>
        <circle r="42" fill="#22D3EE" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="3.5" />
      </g>
    </>
  );
}
