import type { ReactNode } from 'react';
import { Star4, type FrameArtProps } from '../shared';

export function UmbraArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-umb-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.4" />
        </filter>
        <filter id={`${uid}-umb-plume`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <linearGradient id={`${uid}-umb-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4C1D95" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </linearGradient>
        <linearGradient id={`${uid}-umb-wing`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#1B0A38" />
          <stop offset="38%" stopColor="#5B21B6" />
          <stop offset="76%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#DDD6FE" />
        </linearGradient>
        <linearGradient id={`${uid}-umb-shadow`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#090314" />
          <stop offset="52%" stopColor="#2E1065" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
      </defs>

      {/* Blazing royal abyssal-violet aura bloom synced 1:1 with Umbra BubbleChat & NameSkin */}
      <circle
        cx="74"
        cy="74"
        r="56.5"
        fill="none"
        stroke={`url(#${uid}-umb-halo)`}
        strokeWidth="14"
        opacity="0.72"
        filter={`url(#${uid}-umb-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Inward-collapsing violet singularity gravity rings (pulls abyssal purple energy INWARD!) */}
      <circle
        cx="74"
        cy="74"
        r="58"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="2.8"
        strokeDasharray="34 20 14 22"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-1' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="58"
        fill="none"
        stroke="#C4B5FD"
        strokeWidth="2"
        strokeDasharray="22 28 10 30"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-2' : undefined}
      />

      {/* Grand sweeping royal-purple shadow-flame wings & obsidian under-wisps flanking both sides */}
      <g filter={`url(#${uid}-umb-plume)`} className={animated ? 'orias-energy-phantom-drift-1' : undefined}>
        {/* Left grand royal-violet shadow plume */}
        <path
          d="M 52 126 C 18 119 2 89 6 54 C 10 30 25 14 46 8 C 36 22 32 34 39 28 C 28 46 21 66 25 88 C 29 107 42 119 60 126 Z"
          fill={`url(#${uid}-umb-wing)`}
        />
        {/* Right grand royal-violet shadow plume */}
        <path
          d="M 96 126 C 130 119 146 89 142 54 C 138 30 123 14 102 8 C 112 22 116 34 109 28 C 120 46 127 66 123 88 C 119 107 106 119 88 126 Z"
          fill={`url(#${uid}-umb-wing)`}
        />
      </g>

      {/* Deep obsidian-violet shadow-smoke inner accents carving majestic depth */}
      <g className={animated ? 'orias-energy-phantom-drift-2' : undefined}>
        <path d="M 21 90 C 12 72 14 48 27 32 C 24 50 23 70 28 88 Z" fill="#120526" opacity="0.82" />
        <path d="M 127 90 C 136 72 134 48 121 32 C 124 50 125 70 120 88 Z" fill="#120526" opacity="0.82" />
        <path d="M 15 58 C 17 42 25 28 38 19" fill="none" stroke="#DDD6FE" strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
        <path d="M 133 58 C 131 42 123 28 110 19" fill="none" stroke="#DDD6FE" strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
      </g>

      {/* Rich obsidian-purple eclipse rim & blazing lavender-violet rift energy streams */}
      <circle cx="74" cy="74" r="52.6" fill="none" stroke={`url(#${uid}-umb-shadow)`} strokeWidth="6.4" />
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-umb-halo)`} strokeWidth="2.8" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#EDE9FE"
        strokeWidth="2.3"
        strokeDasharray="36 42 14 76"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.6"
        fill="none"
        stroke="#A78BFA"
        strokeWidth="2"
        strokeDasharray="24 56 12 87"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Grand crowning Void Eclipse Crescent Crest at top (matches Umbra BubbleChat & NameSkin!) */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <path d="M 52 22 C 56 11 64 5 74 3 C 84 5 92 11 96 22 Q 74 16 52 22 Z" fill="#5B21B6" opacity="0.85" />
        <circle cx="74" cy="14" r="10.5" fill="#090314" stroke="#C4B5FD" strokeWidth="2.1" />
        <path d="M 76.5 5.5 A 8.8 8.8 0 1 0 82 18.5 A 7 7 0 1 1 76.5 5.5 Z" fill="#8B5CF6" />
      </g>

      {/* Bottom abyssal amethyst keystone flare */}
      <polygon points="74,122 83,133 74,144 65,133" fill="#2E1065" stroke="#A78BFA" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="74,126 78.5,133 74,140 69.5,133" fill="#DDD6FE" />

      {/* Rising glowing royal-purple & lavender shadow-flame embers */}
      <circle cx="15" cy="48" r="3" fill="#C4B5FD" stroke="#4C1D95" strokeWidth="0.9" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="133" cy="50" r="3.2" fill="#A78BFA" stroke="#2E1065" strokeWidth="0.9" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="24" cy="106" r="2.4" fill="#8B5CF6" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="124" cy="106" r="2.5" fill="#DDD6FE" className={animated ? 'orias-energy-rise-1' : undefined} />
      <Star4 cx={34} cy={20} r={5.2} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={0.9} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={114} cy={20} r={5.2} fill="#C4B5FD" stroke="#4C1D95" strokeWidth={0.9} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
