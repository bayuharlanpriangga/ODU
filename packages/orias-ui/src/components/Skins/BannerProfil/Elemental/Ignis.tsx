import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function IgnisBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ign-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${uid}-ign-soft`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <linearGradient id={`${uid}-fire`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#140306" />
          <stop offset="42%" stopColor="#5C0D0C" />
          <stop offset="78%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <radialGradient id={`${uid}-inferno-core`} cx="74%" cy="76%" r="58%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
          <stop offset="35%" stopColor="#F97316" stopOpacity="0.6" />
          <stop offset="72%" stopColor="#DC2626" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#140306" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-flame-veil`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#F97316" stopOpacity="0.72" />
          <stop offset="86%" stopColor="#FDE047" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-flame-hot`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#FACC15" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FEF08A" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-fire)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-inferno-core)`} />

      {/* Atmospheric layered roaring plasma-flame curtains (ZERO cartoon outlines, ZERO twitching!) */}
      <g filter={`url(#${uid}-ign-glow)`} className={animated ? 'orias-banner-drift' : undefined}>
        <path
          d="M -60 320 C 90 190, 210 250, 340 155 C 470 70, 610 195, 760 88 C 885 5, 1020 130, 1260 45 L 1260 320 Z"
          fill={`url(#${uid}-flame-veil)`}
        />
      </g>
      <g filter={`url(#${uid}-ign-soft)`} className={animated ? 'orias-energy-breathe' : undefined}>
        <path
          d="M 160 320 C 310 215, 450 265, 620 175 C 760 95, 890 190, 1025 85 C 1105 30, 1170 95, 1240 60 L 1240 320 Z"
          fill={`url(#${uid}-flame-hot)`}
          opacity="0.76"
        />
      </g>

      {/* Incandescent racing solar-fire wind streams */}
      <path
        d="M 0 212 Q 290 108 610 176 T 1200 92"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="4.2"
        strokeDasharray="84 56"
        strokeLinecap="round"
        opacity="0.82"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />
      <path
        d="M 0 258 Q 340 178 700 226 T 1200 154"
        fill="none"
        stroke="#FB923C"
        strokeWidth="3"
        strokeDasharray="56 68"
        strokeLinecap="round"
        opacity="0.75"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Deep charred smoky floor anchor */}
      <path d="M 0 320 L 0 282 Q 320 245 640 284 T 1200 252 L 1200 320 Z" fill="#180406" opacity="0.72" />

      {/* Smooth soaring incandescent fire embers */}
      {[
        [185, 225, 5.5, 'orias-bn-ember-1'],
        [355, 200, 7, 'orias-bn-ember-2'],
        [530, 232, 6, 'orias-bn-ember-3'],
        [690, 188, 7.5, 'orias-bn-ember-1'],
        [835, 172, 6.5, 'orias-bn-ember-2'],
        [960, 155, 8, 'orias-bn-ember-3'],
        [1095, 170, 6.5, 'orias-bn-ember-1'],
      ].map(([x, y, r, cls], i) => (
        <circle
          key={i}
          cx={x as number}
          cy={y as number}
          r={r as number}
          fill={i % 2 === 0 ? '#FEF08A' : '#FB923C'}
          className={animated ? (cls as string) : undefined}
        />
      ))}
      <Star4 cx={945} cy={90} r={14} fill="#FEF9C3" stroke="#EA580C" strokeWidth={1.2} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={505} cy={112} r={11} fill="#FACC15" stroke="#B91C1C" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
