import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function SolsticeBanner({ uid, animated }: BannerArtProps): ReactNode {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dawn`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="32%" stopColor="#C2410C" />
          <stop offset="68%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="74%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.92" />
          <stop offset="40%" stopColor="#FFD426" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sun`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="55%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-dawn)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-halo)`} />

      {/* Majestic Rotating Sunburst Corona */}
      <g transform="translate(882 172)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          {rays.map((deg) => (
            <polygon
              key={deg}
              points="0,-290 26,-92 -26,-92"
              fill="#FFFDF0"
              opacity={deg % 45 === 0 ? 0.42 : 0.2}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        <circle r="118" fill="none" stroke="#FFF7B8" strokeWidth="3" strokeDasharray="36 28" className={animated ? 'orias-bn-dash-wide' : undefined} />
        <circle r="92" fill={`url(#${uid}-sun)`} stroke="#78350F" strokeWidth="4" />
        <circle r="72" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeDasharray="12 10" opacity="0.9" />
      </g>

      {/* Multi-layered faceted sunlit crystal mountain ranges */}
      <polygon points="0,320 0,235 165,155 320,248 515,136 705,252 930,172 1100,232 1200,175 1200,320" fill="#4C1D95" opacity="0.58" />
      <polygon points="515,136 595,252 705,252" fill="#FFD426" opacity="0.34" />
      <polygon points="165,155 235,248 320,248" fill="#FBBF24" opacity="0.28" />
      <polygon points="0,320 110,224 270,278 455,198 635,282 860,214 1055,274 1200,218 1200,320" fill="#2A0E5C" opacity="0.82" />
      <polyline points="0,235 165,155 320,248 515,136 705,252 930,172 1100,232 1200,175" fill="none" stroke="#FFE566" strokeWidth="2.4" opacity="0.7" />

      {/* Rising sunlit sparks */}
      <Star4 cx={220} cy={180} r={10} fill="#FFF7B8" stroke="#78350F" className={animated ? 'orias-bn-ember-1' : undefined} />
      <Star4 cx={585} cy={165} r={12} fill="#FFD426" stroke="#78350F" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={1095} cy={170} r={11} fill="#FFFFFF" stroke="#B45309" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={415} cy={64} r={12} fill="#FFF7B8" stroke="#78350F" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
