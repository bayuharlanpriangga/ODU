import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function ZephyrBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-zph-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="50%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-zph-sky)`} />
      {/* Sweeping aero wind currents */}
      <g className={animated ? 'orias-banner-drift' : ''}>
        <path d="M-40 90 C 200 20, 420 150, 720 80 C 920 30, 1080 95, 1240 60" stroke="#ECFEFF" strokeWidth="6" strokeLinecap="round" opacity="0.72" />
        <path d="M-40 180 C 240 120, 480 250, 820 165 C 980 125, 1100 185, 1240 150" stroke="#99F6E4" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="110 34" opacity="0.82" />
        <path d="M-40 255 C 280 215, 560 290, 920 235 C 1060 215, 1140 250, 1240 230" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.6" />
      </g>
      {[210, 490, 760, 980].map((x, idx) => (
        <path
          key={x}
          d={`M${x} ${95 + (idx % 2) * 90} Q${x + 28} ${75 + (idx % 2) * 90} ${x + 22} ${112 + (idx % 2) * 90} Q${x} ${118 + (idx % 2) * 90} ${x} ${95 + (idx % 2) * 90} Z`}
          fill="#CCFBF1"
          stroke="#0F766E"
          strokeWidth="1.5"
          className={animated ? 'orias-bn-ember-2' : ''}
        />
      ))}
    </>
  );
}
