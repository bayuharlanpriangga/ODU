import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function SeraphBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="44%" stopColor="#49A6F2" />
          <stop offset="80%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-sky)`} />

      {/* Radiant volumetric diagonal heavenly sunbeams */}
      <polygon points="310,0 485,0 260,320 75,320" fill="#FFFFFF" opacity="0.2" />
      <polygon points="610,0 810,0 580,320 385,320" fill="#FFFDF0" opacity="0.24" />
      <polygon points="900,0 1085,0 865,320 695,320" fill="#FFFFFF" opacity="0.2" />

      {/* Monumental Gently Flapping 4-Tier Angelic Wings & Radiant Golden Halo */}
      <g transform="translate(882 152)">
        <g className={animated ? 'orias-fx-wing-l' : undefined}>
          <g transform="scale(-1 1)">
            <path d="M 28 -14 C 90 -82 174 -84 182 -36 C 162 -4 114 14 42 22 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M 36 16 C 104 4 158 18 148 50 C 126 68 78 62 34 46 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M 30 44 C 84 48 118 68 100 88 C 80 98 46 80 24 62 Z" fill="#BAE6FD" stroke="#3B159E" strokeWidth="2.6" strokeLinejoin="round" />
          </g>
        </g>
        <g className={animated ? 'orias-fx-wing-r' : undefined}>
          <path d="M 28 -14 C 90 -82 174 -84 182 -36 C 162 -4 114 14 42 22 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 36 16 C 104 4 158 18 148 50 C 126 68 78 62 34 46 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M 30 44 C 84 48 118 68 100 88 C 80 98 46 80 24 62 Z" fill="#BAE6FD" stroke="#3B159E" strokeWidth="2.6" strokeLinejoin="round" />
        </g>
        <g className={animated ? 'orias-banner-rise' : undefined}>
          <ellipse cx="0" cy="-72" rx="60" ry="16" fill="none" stroke="#3B2100" strokeWidth="11" />
          <ellipse cx="0" cy="-72" rx="60" ry="16" fill="none" stroke="#FFD426" strokeWidth="7" />
        </g>
        <Star4 cx={0} cy={18} r={24} fill="#FFD426" stroke="#3B159E" strokeWidth={2.2} className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Drifting luminous angel feathers floating across sky */}
      {[
        [240, 72, 'orias-bn-petal-1'],
        [495, 92, 'orias-bn-petal-2'],
        [680, 62, 'orias-bn-petal-3'],
        [1065, 112, 'orias-bn-petal-1'],
      ].map(([x, y, cls], i) => (
        <path
          key={i}
          d={`M ${x} ${y} C ${(x as number) - 12} ${(y as number) - 5} ${(x as number) - 14} ${(y as number) + 8} ${(x as number) - 2} ${(y as number) + 12} C ${(x as number) + 8} ${(y as number) + 10} ${(x as number) + 10} ${(y as number) + 2} ${x} ${y} Z`}
          fill="#FFFFFF"
          stroke="#3B159E"
          strokeWidth="1.5"
          className={animated ? (cls as string) : undefined}
        />
      ))}

      {/* Soft pearlescent cloud terrace */}
      <path d="M 0 320 L 0 274 Q 140 222 290 274 Q 440 218 600 272 Q 770 220 940 274 Q 1080 232 1200 268 L 1200 320 Z" fill="#FFFFFF" opacity="0.68" />
    </>
  );
}
