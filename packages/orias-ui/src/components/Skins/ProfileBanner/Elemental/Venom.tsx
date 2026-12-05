import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function VenomBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ven-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-ven-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#07150C" />
          <stop offset="52%" stopColor="#143616" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <radialGradient id={`${uid}-ven-aura`} cx="70%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#84CC16" stopOpacity="0.54" />
          <stop offset="55%" stopColor="#7E22CE" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#07150C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-ven-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-ven-aura)`} />
      {/* Glowing bio-toxic emerald-acid & purple mutagen fume streams */}
      <g filter={`url(#${uid}-ven-glow)`} className={animated ? 'orias-banner-drift' : undefined}>
        <path d="M-40 245 C180 185, 380 278, 620 220 C820 170, 990 265, 1240 215 L1240 320 L-40 320 Z" fill="#22C55E" opacity="0.52" />
      </g>
      <path d="M0 262 C220 230, 440 296, 700 256 C920 225, 1080 278, 1200 252 L1200 320 L0 320 Z" fill="#15803D" opacity="0.82" />
      <path
        d="M 0 215 Q 320 148 640 212 T 1200 184"
        fill="none"
        stroke="#BEF264"
        strokeWidth="3.2"
        strokeDasharray="76 62"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path
        d="M 0 258 Q 360 198 720 245 T 1200 218"
        fill="none"
        stroke="#C084FC"
        strokeWidth="2.8"
        strokeDasharray="58 72"
        strokeLinecap="round"
        opacity="0.7"
        className={animated ? 'orias-bn-dash-wide-fast' : undefined}
      />
      {/* Rising glossy toxic green & royal purple bubbles */}
      {[160, 320, 520, 740, 890, 1040].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={215 - (idx % 3) * 48}
          r={9 + (idx % 3) * 5}
          fill={idx % 3 === 2 ? '#A855F7' : '#84CC16'}
          fillOpacity="0.34"
          stroke={idx % 3 === 2 ? '#E9D5FF' : '#D9F99D'}
          strokeWidth="2"
          className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-3') : undefined}
        />
      ))}
    </>
  );
}
