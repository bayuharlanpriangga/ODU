import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function ReactorBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-nuc-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#03140A" />
          <stop offset="52%" stopColor="#14532D" />
          <stop offset="100%" stopColor="#05080D" />
        </linearGradient>
        <radialGradient id={`${uid}-nuc-core`} cx="74%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.65" />
          <stop offset="52%" stopColor="#FACC15" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#03140A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-nuc-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-nuc-core)`} />
      {/* Properly nested outer translate + inner spinning atomic reactor */}
      <g transform="translate(880 160)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <ellipse rx="156" ry="56" fill="none" stroke="#4ADE80" strokeWidth="4.5" />
          <ellipse rx="156" ry="56" transform="rotate(60)" fill="none" stroke="#FACC15" strokeWidth="4.5" />
          <ellipse rx="156" ry="56" transform="rotate(120)" fill="none" stroke="#86EFAC" strokeWidth="4.5" />
        </g>
        {/* Radiation trefoil core */}
        <circle r="38" fill="#051409" stroke="#FACC15" strokeWidth="4" />
        <path d="M 0 0 L -18 -26 A 32 32 0 0 1 18 -26 Z" fill="#FACC15" />
        <path d="M 0 0 L 32 0 A 32 32 0 0 1 16 27 Z" fill="#4ADE80" />
        <path d="M 0 0 L -16 27 A 32 32 0 0 1 -32 0 Z" fill="#4ADE80" />
        <circle r="9" fill="#051409" stroke="#ECFCCB" strokeWidth="2.5" />
      </g>
      <Star4 cx={220} cy={115} r={11} fill="#4ADE80" stroke="#052E16" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={460} cy={210} r={9} fill="#FACC15" stroke="#052E16" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
