import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function ChampionBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-arena`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#190B3D" />
          <stop offset="50%" stopColor="#431BA8" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="48%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#B47200" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-arena)`} />

      {/* Sweeping grand stadium spotlight beams */}
      <polygon points="120,320 390,0 530,0 230,320" fill="#FFD426" opacity="0.14" />
      <polygon points="560,320 790,0 950,0 710,320" fill="#FFFDF0" opacity="0.16" />
      <polygon points="920,320 1090,0 1200,0 1060,320" fill="#93D2FF" opacity="0.13" />

      {/* Royal horizon podium silhouette */}
      <path d="M 0 320 L 0 264 Q 320 228 640 268 T 1200 242 L 1200 320 Z" fill="#160836" opacity="0.72" />

      {/* Grand Double Golden Laurel Emblem & 3 Champion Stars */}
      <g transform="translate(882 158)" className={animated ? 'orias-banner-rise' : undefined}>
        <circle r="112" fill="#FFD426" opacity="0.12" />
        <circle
          r="102"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="7"
          strokeDasharray="24 14"
          className={animated ? 'orias-bn-dash-wide' : undefined}
        />
        <circle r="76" fill="#2E1065" fillOpacity="0.72" stroke="#FFD426" strokeWidth="4.2" />
        <Star4 cx={0} cy={-10} r={34} fill="#FFD426" stroke="#3B2100" strokeWidth={2.8} className={animated ? 'orias-avframe-twinkle' : undefined} />
        <Star4 cx={-54} cy={14} r={18} fill="#FFE566" stroke="#3B2100" strokeWidth={2} />
        <Star4 cx={54} cy={14} r={18} fill="#FFE566" stroke="#3B2100" strokeWidth={2} />
        <path d="M -78 62 L -46 44 L 46 44 L 78 62 L 62 86 L 0 70 L -62 86 Z" fill={`url(#${uid}-gold)`} stroke="#3B2100" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* Rising golden confetti & celebration stars */}
      <Star4 cx={210} cy={220} r={12} fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <Star4 cx={445} cy={235} r={14} fill="#FFE566" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={650} cy={210} r={11} fill="#93D2FF" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={1085} cy={225} r={13} fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <rect x="330" y="210" width="10" height="6" rx="2" fill="#FFD426" transform="rotate(24 330 210)" className={animated ? 'orias-bn-ember-2' : undefined} />
      <rect x="575" y="195" width="10" height="6" rx="2" fill="#93D2FF" transform="rotate(-18 575 195)" className={animated ? 'orias-bn-ember-3' : undefined} />
    </>
  );
}
