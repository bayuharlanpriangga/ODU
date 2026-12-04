import type { ReactNode } from 'react';
import { SPIN_CENTER, ThickBezel, type FrameArtProps } from '../shared';

export function DemonArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dem-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09090B" />
          <stop offset="38%" stopColor="#991B1B" />
          <stop offset="72%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#18181B" />
        </linearGradient>
        <linearGradient id={`${uid}-dem-horn`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#09090B" />
          <stop offset="50%" stopColor="#7F1D1D" />
          <stop offset="88%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>
        <linearGradient id={`${uid}-dem-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#18181B" />
          <stop offset="60%" stopColor="#7F1D1D" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>

      {/* Flapping demonic bat-wing flanges left & right */}
      <g className={animated ? 'orias-fx-bat-l' : undefined}>
        <path
          d="M 26 88 C 8 84 1 68 3 52 C 10 56 14 52 10 42 C 18 45 24 44 26 52 L 26 88 Z"
          fill={`url(#${uid}-dem-wing)`}
          stroke="#09090B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M 6 58 L 22 68 M 12 46 L 23 58" stroke="#F97316" strokeWidth="1.2" opacity="0.85" />
      </g>
      <g className={animated ? 'orias-fx-bat-r' : undefined}>
        <path
          d="M 122 88 C 140 84 147 68 145 52 C 138 56 134 52 138 42 C 130 45 124 44 122 52 L 122 88 Z"
          fill={`url(#${uid}-dem-wing)`}
          stroke="#09090B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M 142 58 L 126 68 M 136 46 L 125 58" stroke="#F97316" strokeWidth="1.2" opacity="0.85" />
      </g>

      {/* Forged molten hellfire chain ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="63" fill="none" stroke="#EA580C" strokeWidth="4" strokeDasharray="10 6" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-dem-ring)`} outline="#09090B" width={8.6} innerGleam="#FDBA74" />

      {/* Surging brimstone lava stream */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FDE047"
        strokeWidth="3"
        strokeDasharray="24 54 10 54"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* MASSIVE curved ribbed obsidian Oni / Demon horns crowning the top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 54 25 C 32 23 12 15 10 1 C 21 9 32 10 43 13 C 50 15 56 18 61 23 Z"
          fill={`url(#${uid}-dem-horn)`}
          stroke="#09090B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M 24 11 L 28 19 M 34 13 L 37 21 M 44 15 L 47 22" stroke="#09090B" strokeWidth="1.4" />
        <path
          d="M 94 25 C 116 23 136 15 138 1 C 127 9 116 10 105 13 C 98 15 92 18 87 23 Z"
          fill={`url(#${uid}-dem-horn)`}
          stroke="#09090B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M 124 11 L 120 19 M 114 13 L 111 21 M 104 15 L 101 22" stroke="#09090B" strokeWidth="1.4" />
      </g>

      {/* Blazing demonic seal fang at bottom & rising brimstone embers */}
      <polygon points="74,120 85,132 74,146 63,132" fill="#DC2626" stroke="#09090B" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="74,125 79,132 74,139 69,132" fill="#FDE047" />
      <circle cx="20" cy="34" r="3.2" fill="#F97316" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="128" cy="34" r="3.2" fill="#FDE047" className={animated ? 'orias-fx-ember-2' : undefined} />
      <circle cx="30" cy="116" r="2.8" fill="#EF4444" className={animated ? 'orias-fx-ember-3' : undefined} />
      <circle cx="118" cy="116" r="2.8" fill="#F97316" className={animated ? 'orias-fx-ember-4' : undefined} />
    </>
  );
}
