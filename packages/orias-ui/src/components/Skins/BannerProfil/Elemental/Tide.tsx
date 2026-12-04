import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function TideBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-sea-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-sea`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#051836" />
          <stop offset="48%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
        <linearGradient id={`${uid}-crest`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#075985" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-sea)`} />

      {/* Luminous Moon Reflecting Shimmering Ripples Over Ocean */}
      <circle cx="945" cy="92" r="88" fill="#BAE6FD" opacity="0.28" filter={`url(#${uid}-sea-glow)`} />
      <circle cx="945" cy="92" r="58" fill="#F0F9FF" opacity="0.94" />
      <rect x="895" y="168" width="100" height="6" rx="3" fill="#E0F2FE" opacity="0.52" />
      <rect x="912" y="186" width="66" height="5" rx="2.5" fill="#E0F2FE" opacity="0.38" />

      {/* Smooth Flowing Aqua Current Streams */}
      <path
        d="M 0 198 Q 300 128 600 198 T 1200 175"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="4.2"
        strokeDasharray="76 54"
        strokeLinecap="round"
        opacity="0.78"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Smooth Drifting Layered Ocean Swells (ZERO twitching!) */}
      <g className={animated ? 'orias-banner-drift' : undefined}>
        <path
          d="M -60 320 L -60 226 C 140 142, 320 236, 540 182 C 740 132, 920 228, 1260 165 L 1260 320 Z"
          fill={`url(#${uid}-crest)`}
        />
        <path
          d="M -40 320 L -40 264 Q 200 212 440 266 T 900 256 T 1240 238 L 1240 320 Z"
          fill="#062142"
          opacity="0.82"
        />
      </g>

      {/* Rising Translucent Ocean Bubbles */}
      {[
        [210, 175, 9, 'orias-bn-bubble-1'],
        [370, 155, 11, 'orias-bn-bubble-2'],
        [595, 172, 10, 'orias-bn-bubble-3'],
        [755, 142, 8, 'orias-bn-bubble-1'],
        [1065, 165, 11, 'orias-bn-bubble-2'],
      ].map(([x, y, r, cls], i) => (
        <g key={i} className={animated ? (cls as string) : undefined}>
          <circle cx={x as number} cy={y as number} r={r as number} fill="#E0F2FE" fillOpacity="0.38" stroke="#E0F2FE" strokeWidth="1.8" />
          <circle cx={(x as number) - (r as number) * 0.3} cy={(y as number) - (r as number) * 0.3} r={(r as number) * 0.25} fill="#FFFFFF" />
        </g>
      ))}
      <Star4 cx={1092} cy={68} r={12} fill="#BAE6FD" stroke="#0369A1" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
