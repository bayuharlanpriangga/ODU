import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function UmbraBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-umb-glow`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="1280" height="400">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <linearGradient id={`${uid}-umb-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#04020A" />
          <stop offset="48%" stopColor="#1B0A38" />
          <stop offset="82%" stopColor="#3B0D7A" />
          <stop offset="100%" stopColor="#080314" />
        </linearGradient>
        <radialGradient id={`${uid}-umb-rift`} cx="74%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.6" />
          <stop offset="42%" stopColor="#7C3AED" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#04020A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-umb-mist`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#070212" stopOpacity="0.96" />
          <stop offset="60%" stopColor="#4C1D95" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill={`url(#${uid}-umb-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-umb-rift)`} />

      {/* Atmospheric billowing royal-violet shadow mist waves */}
      <g filter={`url(#${uid}-umb-glow)`} className={animated ? 'orias-banner-drift' : undefined}>
        <path
          d="M -60 225 C 200 120, 460 270, 760 165 C 960 95, 1100 205, 1260 140 L 1260 320 L -60 320 Z"
          fill={`url(#${uid}-umb-mist)`}
        />
      </g>
      <path
        d="M 0 262 C 260 188, 520 296, 820 220 C 1000 175, 1120 245, 1200 208 L 1200 320 L 0 320 Z"
        fill="#06020E"
        opacity="0.92"
      />

      {/* Flowing lavender-violet void energy streams */}
      <path
        d="M 0 185 Q 320 96 640 175 T 1200 128"
        fill="none"
        stroke="#C4B5FD"
        strokeWidth="3.5"
        strokeDasharray="78 58"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Grand Royal-Purple Void Eclipse Singularity (100% synced with Umbra Border & BubbleChat — ZERO red!) */}
      <g transform="translate(885 160)">
        <circle r="126" fill="#7C3AED" opacity="0.24" filter={`url(#${uid}-umb-glow)`} />
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="118" fill="none" stroke="#8B5CF6" strokeWidth="4.8" strokeDasharray="72 28" opacity="0.9" />
          <circle r="96" fill="none" stroke="#DDD6FE" strokeWidth="2.8" strokeDasharray="44 26" opacity="0.86" />
        </g>
        <circle r="76" fill="#06020E" stroke="#C4B5FD" strokeWidth="3.2" />
        <path d="M 18 -64 A 66 66 0 1 0 58 34 A 52 52 0 1 1 18 -64 Z" fill="#7C3AED" opacity="0.92" />
      </g>

      {/* Rising glowing amethyst & lavender shadow embers */}
      <circle cx="240" cy="210" r="5" fill="#C4B5FD" className={animated ? 'orias-bn-ember-1' : undefined} />
      <circle cx="520" cy="195" r="6" fill="#A78BFA" className={animated ? 'orias-bn-ember-2' : undefined} />
      <circle cx="1095" cy="185" r="5.5" fill="#DDD6FE" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={210} cy={90} r={11} fill="#DDD6FE" stroke="#4C1D95" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={490} cy={145} r={9} fill="#A78BFA" stroke="#1B0A38" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
