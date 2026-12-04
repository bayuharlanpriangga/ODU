import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function YinYangBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-yy-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id={`${uid}-yy-bg`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#020205" />
          <stop offset="48%" stopColor="#0B0B14" />
          <stop offset="52%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-yy-bg)`} />
      {/* Stark S-curve jet-black & pure-white calligraphic divide */}
      <path d="M 600 0 C 470 95, 730 225, 600 320 L 0 320 L 0 0 Z" fill="#04040A" />
      <path d="M 600 0 C 470 95, 730 225, 600 320 L 1200 320 L 1200 0 Z" fill="#FFFFFF" />
      <path d="M 600 0 C 470 95, 730 225, 600 320" fill="none" stroke="#94A3B8" strokeWidth="6" opacity="0.45" filter={`url(#${uid}-yy-glow)`} />
      <path d="M 600 0 C 470 95, 730 225, 600 320" fill="none" stroke="#CBD5E1" strokeWidth="2.6" opacity="0.85" />
      {/* Flowing calligraphic Yin & Yang chi streams */}
      <path
        d="M 0 110 Q 280 42 560 148 T 1200 105"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeDasharray="76 62"
        strokeLinecap="round"
        opacity="0.42"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      <path
        d="M 0 225 Q 310 155 620 220 T 1200 205"
        fill="none"
        stroke="#020205"
        strokeWidth="3.2"
        strokeDasharray="64 58"
        strokeLinecap="round"
        opacity="0.24"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />
      {/* Grand rotating monochrome Taiji crest with flowing dual chi halo */}
      <g transform="translate(860 160)">
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="134" fill="none" stroke="#020205" strokeWidth="3.5" strokeDasharray="64 36" opacity="0.72" />
          <circle r="122" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeDasharray="38 30" opacity="0.65" />
        </g>
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <circle r="104" fill="#FFFFFF" stroke="#020205" strokeWidth="5.5" />
          <path d="M 0 -104 A 104 104 0 0 1 0 104 A 52 52 0 0 1 0 0 A 52 52 0 0 0 0 -104 Z" fill="#020205" />
          <circle cx="0" cy="-52" r="17" fill="#020205" />
          <circle cx="0" cy="52" r="17" fill="#FFFFFF" />
        </g>
      </g>
      <Star4 cx={200} cy={84} r={12} fill="#FFFFFF" stroke="#020205" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={370} cy={224} r={9} fill="#E2E8F0" stroke="#020205" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={1080} cy={96} r={11} fill="#020205" stroke="#CBD5E1" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
