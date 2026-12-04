import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function NimbusBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dream`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="46%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id={`${uid}-arc`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="48%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-dream)`} />

      {/* Vibrant Flowing Orias 4-Color Rainbow Bridge */}
      <path d="M 280 315 A 470 305 0 0 1 1140 315" fill="none" stroke={`url(#${uid}-arc)`} strokeWidth="32" opacity="0.62" />
      <path
        d="M 318 315 A 432 272 0 0 1 1102 315"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9"
        strokeDasharray="84 68"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Swinging Golden Moon & Star Mobile */}
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="935" y1="0" x2="935" y2="74" stroke="#1E1148" strokeWidth="2.8" />
        <path d="M 948 64 A 36 36 0 1 0 910 118 A 27 27 0 1 1 948 64 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="2.8" />
      </g>
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="745" y1="0" x2="745" y2="56" stroke="#1E1148" strokeWidth="2.2" />
        <Star4 cx={745} cy={68} r={14} fill="#FFD426" />
      </g>

      {/* Stacked Billowy Drifting Cloud Banks */}
      <g className={animated ? 'orias-fx-cloud-sway' : undefined}>
        <path
          d="M -60 320 L -60 228 Q 75 156 205 220 Q 325 144 465 212 Q 595 148 735 218 Q 870 142 1015 212 Q 1125 156 1260 218 L 1260 320 Z"
          fill="#E0F2FE"
          opacity="0.65"
        />
        <path
          d="M -40 320 L -40 250 Q 60 184 175 238 Q 280 170 405 232 Q 520 176 645 238 Q 765 168 895 228 Q 1020 174 1130 232 Q 1190 202 1240 234 L 1240 320 Z"
          fill="#FFFFFF"
          stroke="#5B21B6"
          strokeWidth="3.2"
          opacity="0.96"
        />
      </g>

      <Star4 cx={225} cy={82} r={15} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={565} cy={76} r={13} fill="#FFFFFF" stroke="#5227CC" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={1095} cy={78} r={12} fill="#FFD426" />
    </>
  );
}
