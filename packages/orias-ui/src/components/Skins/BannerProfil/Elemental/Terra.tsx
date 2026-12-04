import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function TerraBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ter-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#291D12" />
          <stop offset="55%" stopColor="#5C3A1B" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ter-bg)`} />
      {/* Layered canyon monolith ridges */}
      <polygon points="0,320 0,210 180,145 340,215 540,120 760,210 960,115 1200,195 1200,320" fill="#3B2410" opacity="0.88" />
      <polygon points="0,320 120,235 320,185 520,248 740,175 980,240 1200,190 1200,320" fill="#1F150B" opacity="0.92" />
      {/* Floating jade & amber monolith crystals */}
      <g className={animated ? 'orias-banner-rise' : ''}>
        <polygon points="880,68 925,130 880,196 835,130" fill="#10B981" stroke="#A7F3D0" strokeWidth="3" />
        <polygon points="780,124 806,162 780,198 754,162" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2.5" />
        <polygon points="995,110 1020,148 995,184 970,148" fill="#34D399" stroke="#ECFDF5" strokeWidth="2.5" />
      </g>
      <Star4 cx={260} cy={96} r={10} fill="#FDE047" stroke="#451A03" className={animated ? 'orias-avframe-twinkle' : ''} />
      <Star4 cx={640} cy={84} r={9} fill="#6EE7B7" stroke="#064E3B" className={animated ? 'orias-avframe-twinkle-alt' : ''} />
    </>
  );
}
