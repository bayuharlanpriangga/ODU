import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function EclipseBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-void`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070414" />
          <stop offset="50%" stopColor="#1B0E42" />
          <stop offset="100%" stopColor="#3B159E" />
        </linearGradient>
        <radialGradient id={`${uid}-corona`} cx="74%" cy="48%" r="44%">
          <stop offset="0%" stopColor="#FFD426" stopOpacity="1" />
          <stop offset="32%" stopColor="#F59E0B" stopOpacity="0.58" />
          <stop offset="68%" stopColor="#7C3AED" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#070414" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-void)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-corona)`} />

      {/* Dramatic Total Solar Eclipse + Spinning Plasma Corona */}
      <g transform="translate(882 154)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <path d="M -195 -20 Q -76 -138 118 -96 Q 218 -46 205 42 Q 112 -58 -62 -56 Z" fill="#F59E0B" opacity="0.55" />
          <path d="M 185 28 Q 68 142 -124 98 Q -208 50 -186 -32 Q -95 62 76 60 Z" fill="#FFD426" opacity="0.45" />
        </g>
        <circle
          r="102"
          fill="none"
          stroke="#FFD426"
          strokeWidth="5"
          strokeDasharray="68 42 22 42"
          strokeLinecap="round"
          className={animated ? 'orias-bn-dash-wide' : undefined}
        />
        <circle r="86" fill="none" stroke="#FFD426" strokeWidth="10" />
        <circle r="81" fill="#090417" stroke="#FFFDF0" strokeWidth="2.8" />
        {/* Blinding Diamond Ring Burst */}
        <g className={animated ? 'orias-avframe-twinkle' : undefined}>
          <Star4 cx={59} cy={-57} r={42} fill="#FFFDF0" stroke="#F59E0B" strokeWidth={2.2} />
          <circle cx="59" cy="-57" r="12" fill="#FFD426" />
        </g>
      </g>

      {/* Jagged obsidian horizon silhouette rimmed in molten gold */}
      <polygon points="0,320 0,256 190,214 380,268 580,224 760,276 980,228 1200,258 1200,320" fill="#060312" opacity="0.92" />
      <polyline points="0,256 190,214 380,268 580,224 760,276 980,228 1200,258" fill="none" stroke="#F59E0B" strokeWidth="2.2" opacity="0.65" />

      {/* Rising solar embers */}
      <circle cx="240" cy="220" r="5" fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <circle cx="540" cy="230" r="6" fill="#F59E0B" className={animated ? 'orias-bn-ember-2' : undefined} />
      <circle cx="1095" cy="225" r="5.5" fill="#FFF7B8" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={175} cy={76} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={465} cy={112} r={10} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
