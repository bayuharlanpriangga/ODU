import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function MonarchBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-royal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D0B54" />
          <stop offset="48%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FFF5B8" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-royal)`} />

      {/* Flowing royal gold & sapphire tapestry energy ribbons */}
      <path d="M 0 228 Q 300 108 620 205 T 1200 118" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="6" opacity="0.52" />
      <path
        d="M 0 228 Q 300 108 620 205 T 1200 118"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="3"
        strokeDasharray="72 88"
        strokeLinecap="round"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path d="M 0 256 Q 320 144 640 232 T 1200 152" fill="none" stroke="#93D2FF" strokeWidth="3" opacity="0.48" />

      {/* Illuminated Floating Amethyst Royal Citadel Skyline */}
      <g>
        <polygon points="110,320 145,155 180,320" fill="#1A0B4D" stroke="#7C5CFF" strokeWidth="1.8" />
        <polygon points="185,320 230,104 275,320" fill="#231063" stroke="#93D2FF" strokeWidth="2" />
        <rect x="224" y="185" width="12" height="22" rx="6" fill="#FFD426" opacity="0.88" />
        <polygon points="282,320 315,176 348,320" fill="#1A0B4D" stroke="#7C5CFF" strokeWidth="1.8" />
        <polygon points="1010,320 1052,135 1094,320" fill="#231063" stroke="#93D2FF" strokeWidth="2" />
        <rect x="1046" y="205" width="12" height="24" rx="6" fill="#FFD426" opacity="0.88" />
        <polygon points="1095,320 1142,88 1190,320" fill="#1A0B4D" stroke="#FFD426" strokeWidth="2" />
      </g>

      {/* Grand Levitating 5-Spire Monarch Crystal Crown Emblem */}
      <g transform="translate(862 152)" className={animated ? 'orias-banner-rise' : undefined}>
        <circle r="108" fill="#FFD426" opacity="0.12" />
        <circle r="92" fill="none" stroke="#FFE566" strokeWidth="2.5" strokeDasharray="24 18" className={animated ? 'orias-avframe-spin' : undefined} />
        <polygon points="-92,24 -118,-44 -60,-10" fill="#93D2FF" stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="92,24 118,-44 60,-10" fill="#93D2FF" stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="-62,18 -78,-72 -24,-12" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="62,18 78,-72 24,-12" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="-40,20 0,-94 40,20 0,34" fill="#7C5CFF" stroke="#1E1148" strokeWidth="3.6" strokeLinejoin="round" />
        <polygon points="0,-90 0,30 -28,15" fill="#FFFFFF" opacity="0.32" />
        <path d="M -88 20 Q 0 -8 88 20 L 78 46 Q 0 24 -78 46 Z" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="3.2" strokeLinejoin="round" />
        <Star4 cx={0} cy={-18} r={18} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Rising royal diamond sparkles */}
      <Star4 cx={415} cy={185} r={12} fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <Star4 cx={650} cy={210} r={11} fill="#93D2FF" className={animated ? 'orias-bn-ember-2' : undefined} />
      <Star4 cx={1020} cy={175} r={13} fill="#FFF7B8" className={animated ? 'orias-bn-ember-3' : undefined} />
    </>
  );
}
