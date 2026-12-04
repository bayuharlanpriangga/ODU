import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function GeodeBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-cave`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#12062E" />
          <stop offset="50%" stopColor="#3B159E" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-quartz`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="38%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B159E" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-cave)`} />

      {/* Glowing flowing molten-gold mineral veins */}
      <path d="M 0 192 L 210 138 L 415 212 L 685 124 L 930 200 L 1200 132" fill="none" stroke="#FFD426" strokeWidth="4" opacity="0.38" />
      <path
        d="M 0 192 L 210 138 L 415 212 L 685 124 L 930 200 L 1200 132"
        fill="none"
        stroke="#FFF7B8"
        strokeWidth="3.2"
        strokeDasharray="65 95"
        strokeLinecap="round"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Left flank amethyst crystal spires */}
      <g>
        <polygon points="-10,320 42,145 104,195 92,320" fill={`url(#${uid}-quartz)`} stroke="#1E1148" strokeWidth="3.2" />
        <polygon points="42,145 48,320 -10,320" fill="#FFFFFF" opacity="0.24" />
        <polygon points="95,320 155,196 215,235 190,320" fill="#38BDF8" stroke="#1E1148" strokeWidth="2.8" />
      </g>

      {/* Right flank towering faceted crystal cathedral */}
      <g>
        <polygon points="695,320 755,95 825,138 808,320" fill={`url(#${uid}-quartz)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="755,95 764,320 695,320" fill="#FFFFFF" opacity="0.26" />
        <polygon points="818,320 895,36 974,104 946,320" fill={`url(#${uid}-quartz)`} stroke="#1E1148" strokeWidth="3.8" strokeLinejoin="round" />
        <polygon points="895,36 895,320 818,320" fill="#FFFFFF" opacity="0.32" />
        <polygon points="942,320 1032,102 1112,158 1074,320" fill="#38BDF8" stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="1032,102 1020,320 942,320" fill="#E0F2FE" opacity="0.36" />
        <polygon points="1075,320 1158,74 1218,136 1200,320" fill="#FFD426" stroke="#1E1148" strokeWidth="3.2" />
      </g>

      {/* Rising prismatic crystal dust & floating shards */}
      <polygon points="340,185 362,158 376,196 348,214" fill="#7DD3FC" stroke="#1E1148" strokeWidth="2.4" className={animated ? 'orias-bn-ember-1' : undefined} />
      <polygon points="565,205 588,184 598,218 570,228" fill="#FFD426" stroke="#1E1148" strokeWidth="2.4" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={485} cy={135} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={825} cy={64} r={15} fill="#FFFFFF" stroke="#5227CC" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
