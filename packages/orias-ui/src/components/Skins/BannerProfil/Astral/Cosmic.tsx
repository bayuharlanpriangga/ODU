import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function CosmicBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-cos-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B0524" />
          <stop offset="45%" stopColor="#2E1065" />
          <stop offset="78%" stopColor="#831843" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <radialGradient id={`${uid}-cos-cloud1`} cx="30%" cy="45%" r="44%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0B0524" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-cos-cloud2`} cx="76%" cy="52%" r="42%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#A855F7" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0B0524" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-cos-sky)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-cos-cloud1)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-cos-cloud2)`} />
      {/* Spiral galaxy core (outer translate + inner spin) */}
      <g transform="translate(880 156)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <ellipse rx="190" ry="62" transform="rotate(-16)" fill="none" stroke="#F472B6" strokeWidth="4.5" strokeDasharray="80 32" opacity="0.82" />
          <ellipse rx="140" ry="44" transform="rotate(-16)" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeDasharray="55 24" opacity="0.88" />
        </g>
        <circle r="24" fill="#FEF08A" opacity="0.95" />
      </g>
      {/* Constellation lines */}
      <polyline points="120,210 240,120 380,165 510,88 640,145" stroke="#E9D5FF" strokeWidth="1.6" strokeDasharray="5 6" opacity="0.55" />
      {[
        { x: 120, y: 210, r: 9, c: '#FDE047' },
        { x: 240, y: 120, r: 12, c: '#F472B6' },
        { x: 380, y: 165, r: 8, c: '#38BDF8' },
        { x: 510, y: 88, r: 11, c: '#FFFFFF' },
        { x: 1085, y: 92, r: 10, c: '#FDE047' },
      ].map((s, idx) => (
        <Star4
          key={idx}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill={s.c}
          stroke="#1E103C"
          className={animated ? (idx % 2 === 0 ? 'orias-avframe-twinkle' : 'orias-avframe-twinkle-alt') : ''}
        />
      ))}
    </>
  );
}
