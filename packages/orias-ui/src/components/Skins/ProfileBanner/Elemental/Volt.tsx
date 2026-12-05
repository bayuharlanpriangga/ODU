import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function VoltBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vlt-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="6.5" />
        </filter>
        <filter id={`${uid}-vlt-bolt`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="2.8" />
        </filter>
        <linearGradient id={`${uid}-storm`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#050A1F" />
          <stop offset="48%" stopColor="#122052" />
          <stop offset="100%" stopColor="#0C4A6E" />
        </linearGradient>
        <radialGradient id={`${uid}-charge`} cx="75%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.52" />
          <stop offset="48%" stopColor="#FACC15" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#050A1F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-charge2`} cx="24%" cy="34%" r="38%">
          <stop offset="0%" stopColor="#FACC15" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#050A1F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-storm)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-charge)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-charge2)`} />

      {/* Atmospheric storm-cloud silhouette banks */}
      <path d="M 0 0 L 1200 0 L 1200 84 Q 960 128 720 74 Q 460 122 210 68 Q 95 96 0 72 Z" fill="#070E29" opacity="0.72" />

      {/* High-Speed Glowing Plasma Lightning Conduits Racing Across Storm Sky */}
      <path
        d="M 0 198 L 165 152 L 235 186 L 415 112 L 505 158 L 740 86 L 830 138 L 1020 82 L 1200 112"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="8"
        strokeLinejoin="round"
        opacity="0.45"
        filter={`url(#${uid}-vlt-glow)`}
      />
      <path
        d="M 0 198 L 165 152 L 235 186 L 415 112 L 505 158 L 740 86 L 830 138 L 1020 82 L 1200 112"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2.8"
        strokeLinejoin="round"
        opacity="0.78"
      />
      <path
        d="M 0 198 L 165 152 L 235 186 L 415 112 L 505 158 L 740 86 L 830 138 L 1020 82 L 1200 112"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="4.2"
        strokeDasharray="72 96"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />

      {/* Razor-Sharp Glowing Branching Fractal Lightning Bolts (ZERO cartoon black-outline triangles!) */}
      <g filter={`url(#${uid}-vlt-bolt)`}>
        {/* Primary golden-white branching thunderbolt on right */}
        <path
          d="M 918 0 L 868 88 L 908 98 L 838 205 L 876 214 L 810 318 M 868 88 L 802 128 L 775 168 M 908 98 L 962 146 L 995 162"
          fill="none"
          stroke="#FACC15"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Secondary electric-cyan branching discharge */}
        <path
          d="M 1072 0 L 1034 78 L 1068 90 L 1012 186 L 1042 198 L 992 276 M 1034 78 L 986 112"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Left distant storm fork */}
        <path
          d="M 358 0 L 328 66 L 352 76 L 306 164 M 328 66 L 284 102"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.86"
        />
      </g>
      {/* Crisp white-hot lightning inner filament cores */}
      <path
        d="M 918 0 L 868 88 L 908 98 L 838 205 L 876 214 L 810 318"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 1072 0 L 1034 78 L 1068 90 L 1012 186 L 1042 198 L 992 276"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 358 0 L 328 66 L 352 76 L 306 164"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Luminous electrical ion sparks */}
      <Star4 cx={652} cy={132} r={12} fill="#FEF08A" stroke="#38BDF8" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={1128} cy={74} r={11} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
