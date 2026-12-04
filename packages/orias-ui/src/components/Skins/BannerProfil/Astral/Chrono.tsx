import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function ChronoBanner({ uid, animated }: BannerArtProps): ReactNode {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ch-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0C1430" />
          <stop offset="55%" stopColor="#1E2952" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <radialGradient id={`${uid}-ch-glow`} cx="72%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0C1430" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ch-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-ch-glow)`} />
      {/* Giant astronomical clockwork dial (outer translate + inner spin) */}
      <g transform="translate(860 160)">
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="136" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="16 10" opacity="0.78" />
          <circle r="104" fill="none" stroke="#93C5FD" strokeWidth="2.8" opacity="0.72" />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-118"
              x2="0"
              y2="-134"
              stroke="#FDE047"
              strokeWidth="3.8"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      </g>
      {/* Glowing golden Hourglass silhouette */}
      <g transform="translate(860 160)">
        <rect x="-48" y="-76" width="96" height="10" rx="4" fill="#FBBF24" />
        <rect x="-48" y="66" width="96" height="10" rx="4" fill="#FBBF24" />
        <path d="M-38 -66 L38 -66 L10 0 L38 66 L-38 66 L-10 0 Z" fill="#EFF6FF" fillOpacity="0.18" stroke="#FDE047" strokeWidth="3.5" />
        <path d="M-24 -54 L24 -54 L0 -12 Z" fill="#FBBF24" opacity="0.85" />
        <path d="M0 18 L28 58 L-28 58 Z" fill="#60A5FA" opacity="0.8" />
      </g>
      {/* Drifting sand motes */}
      {[160, 310, 480, 650, 1080].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={80 + (idx % 3) * 75}
          r={4 + (idx % 2) * 2}
          fill="#FDE047"
          className={animated ? 'orias-bn-ember-1' : ''}
        />
      ))}
    </>
  );
}
