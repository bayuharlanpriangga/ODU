import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

export function VenomArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ven-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.2" />
        </filter>
        <filter id={`${uid}-ven-glow`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <linearGradient id={`${uid}-ven-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#15803D" />
          <stop offset="52%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#7E22CE" />
        </linearGradient>
        <linearGradient id={`${uid}-ven-wave`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#071A0E" />
          <stop offset="38%" stopColor="#15803D" />
          <stop offset="76%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#BEF264" />
        </linearGradient>
        <linearGradient id={`${uid}-ven-fang`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#14532D" />
          <stop offset="55%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#ECFCCB" />
        </linearGradient>
        <radialGradient id={`${uid}-ven-orb`} cx="40%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="45%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#3B0764" />
        </radialGradient>
        <radialGradient id={`${uid}-ven-drop`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ECFCCB" />
          <stop offset="42%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>
      </defs>

      {/* Deep radioactive toxic emerald-acid & royal purple mutagen halo bloom */}
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke={`url(#${uid}-ven-halo)`}
        strokeWidth="13"
        opacity="0.68"
        filter={`url(#${uid}-ven-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Grand sweeping dark-emerald to acid-green viper toxin waves flanking both sides */}
      <g filter={`url(#${uid}-ven-glow)`}>
        {/* Left surging corrosive venom plume */}
        <path
          d="M 48 124 C 16 116 2 88 7 55 C 11 32 27 16 48 10 C 37 22 33 34 38 30 C 27 46 21 64 24 85 C 27 104 39 117 56 125 Z"
          fill={`url(#${uid}-ven-wave)`}
        />
        {/* Right surging corrosive venom plume */}
        <path
          d="M 100 124 C 132 116 146 88 141 55 C 137 32 121 16 100 10 C 111 22 115 34 110 30 C 121 46 127 64 124 85 C 121 104 109 117 92 125 Z"
          fill={`url(#${uid}-ven-wave)`}
        />
      </g>

      {/* Dark toxic forest-obsidian liquid shell + heavy hanging acid tendrils along bottom */}
      <path
        d="M 74 17 C 106 17 131 41 132 73 C 133 93 124 109 112 119 C 113 128 109 134 105 133 C 101 132 103 124 101 122 C 95 125 91 127 89 128 C 90 137 86 144 82 143 C 78 142 79 132 77 128 C 74 129 70 129 66 128 C 65 138 61 146 57 145 C 53 144 54 133 53 126 C 47 124 43 121 39 119 C 37 127 33 132 30 130 C 27 128 30 119 29 114 C 19 103 16 89 16 73 C 17 41 42 17 74 17 Z M 74 23.5 A 50.5 50.5 0 1 0 74 124.5 A 50.5 50.5 0 1 0 74 23.5 Z"
        fill="#0B2214"
        fillRule="evenodd"
      />

      {/* Grand crowning twin bioluminescent venom-fang energy arcs & royal purple mutagen orb at top */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <path d="M 48 27 C 46 14 54 5 64 2 C 58 11 58 18 63 23 Z" fill={`url(#${uid}-ven-fang)`} />
        <path d="M 100 27 C 102 14 94 5 84 2 C 90 11 90 18 85 23 Z" fill={`url(#${uid}-ven-fang)`} />
        <circle cx="74" cy="14" r="9.5" fill={`url(#${uid}-ven-orb)`} stroke="#A3E635" strokeWidth="1.9" />
        <circle cx="71.5" cy="11.5" r="2.5" fill="#F5D0FE" opacity="0.88" />
      </g>

      {/* Glowing toxic acid-green & royal purple mutagen streams surging around the core */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-ven-halo)`} strokeWidth="3.6" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#BEF264"
        strokeWidth="2.4"
        strokeDasharray="34 40 14 68"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.6"
        fill="none"
        stroke="#A855F7"
        strokeWidth="2"
        strokeDasharray="24 54 12 89"
        strokeLinecap="round"
        opacity="0.92"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Wet acid specular highlights along outer viper plumes */}
      <path d="M 17 56 C 18 40 26 28 38 20" fill="none" stroke="#ECFCCB" strokeWidth="1.7" strokeLinecap="round" opacity="0.78" />
      <path d="M 131 56 C 130 40 122 28 110 20" fill="none" stroke="#ECFCCB" strokeWidth="1.7" strokeLinecap="round" opacity="0.78" />

      {/* Heavy glowing acid-green droplets dripping downward under gravity */}
      <path
        d="M 57 134 C 57 139.5 53.5 144 57 147 C 60.5 144 57 139.5 57 134 Z"
        fill={`url(#${uid}-ven-drop)`}
        className={animated ? 'orias-energy-drip-1' : undefined}
      />
      <path
        d="M 82 132 C 82 138 78.2 143 82 146.5 C 85.8 143 82 138 82 132 Z"
        fill={`url(#${uid}-ven-drop)`}
        className={animated ? 'orias-energy-drip-2' : undefined}
      />
      <path
        d="M 105 123 C 105 128 101.8 132.5 105 135.5 C 108.2 132.5 105 128 105 123 Z"
        fill={`url(#${uid}-ven-drop)`}
        className={animated ? 'orias-energy-drip-3' : undefined}
      />

      {/* Rising toxic corrosive emerald-acid & purple mutagen bubbles */}
      <circle cx="14" cy="48" r="3.6" fill={`url(#${uid}-ven-drop)`} className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="134" cy="46" r="4" fill={`url(#${uid}-ven-orb)`} stroke="#A3E635" strokeWidth="0.9" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="22" cy="100" r="2.8" fill="#84CC16" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="126" cy="98" r="3" fill="#C084FC" className={animated ? 'orias-energy-rise-1' : undefined} />
    </>
  );
}
