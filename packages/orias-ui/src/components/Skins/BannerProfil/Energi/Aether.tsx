import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function AetherBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-aet-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14123D" />
          <stop offset="52%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-aet-bg)`} />
      {[
        { x: 240, y: 155, s: 0.9 },
        { x: 560, y: 125, s: 0.78 },
        { x: 880, y: 150, s: 1.28 },
      ].map((m, idx) => (
        <g key={idx} transform={`translate(${m.x} ${m.y}) scale(${m.s})`}>
          <g className={animated ? 'orias-banner-rise' : undefined}>
            <ellipse cx="0" cy="54" rx="58" ry="14" fill="none" stroke="#E0F2FE" strokeWidth="2.8" opacity="0.75" />
            <polygon points="0,-64 38,0 0,64 -38,0" fill="#EFF6FF" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="3.2" />
            <polygon points="0,-34 18,0 0,34 -18,0" fill="#4F46E5" />
          </g>
        </g>
      ))}
      <Star4 cx={1080} cy={88} r={12} fill="#FFFFFF" stroke="#4F46E5" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
