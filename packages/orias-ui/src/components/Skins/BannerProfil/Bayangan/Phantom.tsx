import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function PhantomBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ph-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#040812" />
          <stop offset="52%" stopColor="#0F2937" />
          <stop offset="100%" stopColor="#0B1120" />
        </linearGradient>
        <radialGradient id={`${uid}-ph-mist`} cx="70%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#0E7490" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#040812" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ph-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-ph-mist)`} />
      <path d="M0 198 C220 112, 460 270, 760 155 C940 88, 1080 190, 1200 135" stroke="#5EEAD4" strokeWidth="7" opacity="0.45" className={animated ? 'orias-banner-drift' : undefined} />
      {/* Properly nested outer translate + inner floating Hitodama spirit wisps */}
      {[
        { x: 240, y: 155, s: 1.0 },
        { x: 540, y: 115, s: 0.85 },
        { x: 875, y: 156, s: 1.45 },
        { x: 1065, y: 120, s: 0.95 },
      ].map((w, idx) => (
        <g key={idx} transform={`translate(${w.x} ${w.y}) scale(${w.s})`}>
          <g className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}>
            <path d="M-24 18 C-26 -14 0 -32 -4 -56 C24 -30 30 2 15 30 C4 44 -22 38 -24 18 Z" fill="#2DD4BF" fillOpacity="0.78" stroke="#ECFEFF" strokeWidth="2.6" />
            <circle cx="0" cy="8" r="10" fill="#ECFEFF" opacity="0.92" />
          </g>
        </g>
      ))}
    </>
  );
}
