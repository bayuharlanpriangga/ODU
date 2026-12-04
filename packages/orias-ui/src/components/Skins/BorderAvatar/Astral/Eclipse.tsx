import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function EclipseArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-obsidian`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1A1033" />
          <stop offset="50%" stopColor="#3C1A8C" />
          <stop offset="100%" stopColor="#140B29" />
        </linearGradient>
        <linearGradient id={`${uid}-corona`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5227CC" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="78%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FFF7B8" />
        </linearGradient>
      </defs>

      {/* Spinning blazing solar eclipse plasma corona */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined}>
        <path
          d="M 88 15 C 118 14 139 39 135 68 C 127 52 117 34 88 22 Z"
          fill={`url(#${uid}-corona)`}
          stroke="#1E1148"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M 60 133 C 30 134 9 109 13 80 C 21 96 31 114 60 126 Z"
          fill={`url(#${uid}-corona)`}
          stroke="#1E1148"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Racing molten corona halo */}
      <circle
        cx="74"
        cy="74"
        r="59"
        fill="none"
        stroke={`url(#${uid}-corona)`}
        strokeWidth="4"
        strokeDasharray="52 24 18 24"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Heavy obsidian eclipse bezel */}
      <ThickBezel
        strokeUrl={`url(#${uid}-obsidian)`}
        outline="#FFD426"
        width={7.8}
        innerGleam="#FFD426"
      />

      {/* Rising eclipse embers */}
      <circle cx="118" cy="48" r="2.8" fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="28" cy="96" r="2.6" fill="#F59E0B" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* Dramatic eclipse diamond-ring flare at top-right */}
      <g className={animated ? 'orias-avframe-twinkle' : undefined}>
        <Star4 cx={116} cy={30} r={11.5} fill="#FFF7B8" stroke="#1E1148" strokeWidth={1.4} />
        <circle cx="116" cy="30" r="3.8" fill="#FFD426" />
      </g>
      <Star4
        cx={27}
        cy={115}
        r={7.5}
        fill="#FFD426"
        className={animated ? 'orias-avframe-twinkle-alt' : undefined}
      />
    </>
  );
}
