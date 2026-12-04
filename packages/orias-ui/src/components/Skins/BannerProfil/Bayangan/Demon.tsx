import type { ReactNode } from 'react';
import { type BannerArtProps } from '../shared';

export function DemonBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dem-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070507" />
          <stop offset="48%" stopColor="#450A0A" />
          <stop offset="82%" stopColor="#7F1D1D" />
          <stop offset="100%" stopColor="#09050A" />
        </linearGradient>
        <radialGradient id={`${uid}-dem-hell`} cx="73%" cy="55%" r="44%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#DC2626" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#070507" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-dem-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-dem-hell)`} />
      {/* Blazing forged abyssal chains */}
      <line x1="0" y1="55" x2="1200" y2="265" stroke="#09090B" strokeWidth="14" />
      <line x1="0" y1="55" x2="1200" y2="265" stroke="#F97316" strokeWidth="4.5" strokeDasharray="24 14" opacity="0.88" />
      <line x1="0" y1="265" x2="1200" y2="55" stroke="#09090B" strokeWidth="14" />
      <line x1="0" y1="265" x2="1200" y2="55" stroke="#EF4444" strokeWidth="4.5" strokeDasharray="24 14" opacity="0.88" />
      {/* Monumental twin Oni horns & hellfire seal */}
      <g transform="translate(880 175)">
        <path d="M-34 45 C-135 22 -185 -62 -145 -135 C-102 -68 -58 -42 0 -10 Z" fill="#09090B" stroke="#F97316" strokeWidth="4" />
        <path d="M34 45 C135 22 185 -62 145 -135 C102 -68 58 -42 0 -10 Z" fill="#09090B" stroke="#F97316" strokeWidth="4" />
        <polygon points="0,-32 38,14 0,60 -38,14" fill="#DC2626" stroke="#FEF08A" strokeWidth="3.5" />
        <polygon points="0,-14 18,14 0,40 -18,14" fill="#FEF08A" />
      </g>
      {[160, 360, 560, 1080].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={245 - (idx % 2) * 85}
          r={5.5}
          fill={idx % 2 === 0 ? '#FEF08A' : '#F97316'}
          className={animated ? (idx % 2 === 0 ? 'orias-bn-ember-1' : 'orias-bn-ember-2') : undefined}
        />
      ))}
    </>
  );
}
