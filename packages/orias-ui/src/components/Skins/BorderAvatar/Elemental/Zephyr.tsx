import type { ReactNode } from 'react';
import { SPIN_CENTER, ThickBezel, type FrameArtProps } from '../shared';

export function ZephyrArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-zph-wind`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="38%" stopColor="#14B8A6" />
          <stop offset="72%" stopColor="#99F6E4" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`${uid}-zph-blade`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="55%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Fierce cyclone gale blades whipping left & right */}
      <g className={animated ? 'orias-fx-wave-l' : undefined}>
        <path
          d="M 48 131 C 18 122 3 92 8 60 C 12 40 26 28 38 36 C 24 44 20 62 25 80 C 31 100 45 115 64 123 Z"
          fill={`url(#${uid}-zph-blade)`}
          stroke="#064E3B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <g className={animated ? 'orias-fx-wave-r' : undefined}>
        <path
          d="M 100 17 C 130 26 145 56 140 88 C 136 108 122 120 110 112 C 124 104 128 86 123 68 C 117 48 103 33 84 25 Z"
          fill={`url(#${uid}-zph-blade)`}
          stroke="#064E3B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Dead-center spinning hurricane wind currents & leaves */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64.5" fill="none" stroke="#99F6E4" strokeWidth="2.8" strokeDasharray="36 22 14 22" strokeLinecap="round" />
        <path d="M 74 6 Q 86 8 82 19 Q 72 18 74 6 Z" fill="#5EEAD4" stroke="#064E3B" strokeWidth="1.4" />
        <path d="M 74 142 Q 62 140 66 129 Q 76 130 74 142 Z" fill="#A7F3D0" stroke="#064E3B" strokeWidth="1.4" />
      </g>

      <ThickBezel outline="#064E3B" strokeUrl={`url(#${uid}-zph-wind)`} innerGleam="#FFFFFF" width={8} />

      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeDasharray="38 42"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />
    </>
  );
}
