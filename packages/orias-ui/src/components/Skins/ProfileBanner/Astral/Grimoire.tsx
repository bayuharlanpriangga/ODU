import type { ReactNode } from 'react';
import { Star4, type BannerArtProps } from '../shared';

export function GrimoireBanner({ uid, animated }: BannerArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#140836" />
          <stop offset="48%" stopColor="#3F17A6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <radialGradient id={`${uid}-magic`} cx="74%" cy="50%" r="44%">
          <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#7C5CFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#140836" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="320" fill={`url(#${uid}-bg)`} />
      <rect width="1200" height="320" fill={`url(#${uid}-magic)`} />

      {/* Sweeping magical mana ribbons flowing horizontally */}
      <path
        d="M 0 185 Q 280 90 560 175 T 1200 135"
        fill="none"
        stroke="#93D2FF"
        strokeWidth="3.5"
        strokeDasharray="65 55"
        strokeLinecap="round"
        opacity="0.72"
        className={animated ? 'orias-bn-dash-wide' : undefined}
      />

      {/* Massive Counter-Rotating Sacred Octagram Spell Circle */}
      <g transform="translate(882 160)">
        <g className={animated ? 'orias-avframe-spin' : undefined}>
          <circle r="144" fill="none" stroke="#93D2FF" strokeWidth="4.5" opacity="0.9" />
          <circle r="128" fill="none" stroke="#FFD426" strokeWidth="2.6" strokeDasharray="10 10" />
          <polygon points="0,-142 100,-100 142,0 100,100 0,142 -100,100 -142,0 -100,-100" fill="#7C5CFF" fillOpacity="0.14" stroke="#C4B5FD" strokeWidth="3" />
          <polygon points="0,-142 100,-100 142,0 100,100 0,142 -100,100 -142,0 -100,-100" fill="none" stroke="#93D2FF" strokeWidth="2.4" transform="rotate(22.5)" />
        </g>
        <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
          <circle r="80" fill="#1E1148" fillOpacity="0.35" stroke="#FFD426" strokeWidth="3.6" />
          <polygon points="0,-78 68,39 -68,39" fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.82" />
          <polygon points="0,78 68,-39 -68,-39" fill="none" stroke="#93D2FF" strokeWidth="2.4" opacity="0.82" />
        </g>
        <Star4 cx={0} cy={0} r={24} fill="#FFD426" stroke="#1E1148" strokeWidth={2.2} className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Levitating faceted crystal rune monoliths */}
      <g className={animated ? 'orias-banner-rise' : undefined}>
        <polygon points="215,52 246,120 215,196 184,120" fill="#7C5CFF" stroke="#1E1148" strokeWidth="3" />
        <polygon points="215,58 215,190 190,120" fill="#E9E0FF" opacity="0.35" />
        <Star4 cx={215} cy={120} r={10} fill="#FFD426" />

        <polygon points="485,88 510,142 485,202 460,142" fill="#38BDF8" stroke="#1E1148" strokeWidth="2.6" />
        <polygon points="485,94 485,196 465,142" fill="#FFFFFF" opacity="0.35" />

        <polygon points="1106,94 1132,152 1106,214 1080,152" fill="#7C5CFF" stroke="#1E1148" strokeWidth="2.8" />
        <polygon points="1106,100 1106,208 1086,152" fill="#E9E0FF" opacity="0.3" />
      </g>

      {/* Rising golden spell embers */}
      <circle cx="345" cy="215" r="5" fill="#FFD426" className={animated ? 'orias-bn-ember-1' : undefined} />
      <circle cx="645" cy="240" r="6" fill="#93D2FF" className={animated ? 'orias-bn-ember-2' : undefined} />
      <circle cx="1025" cy="235" r="5.5" fill="#FFD426" className={animated ? 'orias-bn-ember-3' : undefined} />
      <Star4 cx={126} cy={78} r={12} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={395} cy={62} r={14} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
