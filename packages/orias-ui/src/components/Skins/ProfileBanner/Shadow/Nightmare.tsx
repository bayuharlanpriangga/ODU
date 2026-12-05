import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function NightmareBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-nm-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-nm-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070109" />
          <stop offset="50%" stopColor="#450A0A" />
          <stop offset="85%" stopColor="#1E0626" />
          <stop offset="100%" stopColor="#070109" />
        </linearGradient>
        <radialGradient id={`${uid}-nm-aura`} cx="73%" cy="50%" r="44%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#070109" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-nm-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-nm-aura)`} />
      {/* Wicked barbed nightmare briars */}
      <path d="M0 58 C240 120, 480 20, 760 88 C940 130, 1080 50, 1200 72" stroke="#050106" strokeWidth="13" />
      <path d="M0 58 C240 120, 480 20, 760 88 C940 130, 1080 50, 1200 72" stroke="#EF4444" strokeWidth="2.8" opacity="0.82" />
      <path d="M0 268 C260 220, 520 300, 820 245 C1000 212, 1110 272, 1200 250" stroke="#050106" strokeWidth="11" />
      {/* Colossal menacing Crimson Abyssal Eye with smooth sinister glow breath (zero blinking!) */}
      <g transform="translate(880 162)">
        <ellipse rx="158" ry="86" fill="#DC2626" opacity="0.28" filter={`url(#${uid}-nm-glow)`} className={animated ? 'orias-energy-breathe' : undefined} />
        <path d="M-150 0 Q0 -102 150 0 Q0 102 -150 0 Z" fill="#070109" stroke="#EF4444" strokeWidth="4.4" />
        <circle r="50" fill="#DC2626" stroke="#7F1D1D" strokeWidth="4" />
        <circle r="34" fill="#F97316" opacity="0.55" />
        <ellipse rx="14" ry="44" fill="#050106" />
        <circle cx="16" cy="-16" r="10" fill="#FFFFFF" opacity="0.9" />
      </g>
      {/* Watching shadow eyes on left */}
      {[
        { x: 220, y: 155, s: 0.42 },
        { x: 460, y: 112, s: 0.34 },
      ].map((e, idx) => (
        <g key={idx} transform={`translate(${e.x} ${e.y}) scale(${e.s})`}>
          <path d="M-90 0 Q0 -56 90 0 Q0 56 -90 0 Z" fill="#070109" stroke="#EF4444" strokeWidth="4" />
          <circle r="28" fill="#EF4444" />
          <ellipse rx="8" ry="24" fill="#050106" />
        </g>
      ))}
    </>
  );
}
