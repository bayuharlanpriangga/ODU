import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function NimbusArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-rainbow`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#7C5CFF" />
          <stop offset="48%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <linearGradient id={`${uid}-cloud`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#C7D2FE" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-rainbow)`} outline="#3B159E" width={7.8} />

      {/* Pastel rainbow light shimmer gliding along the arc */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeDasharray="36 80"
        strokeLinecap="round"
        opacity="0.85"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Swinging golden moon mobile on right */}
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="117" y1="31" x2="124" y2="42" stroke="#1E1148" strokeWidth="1.8" />
        <path d="M 130 39 A 9.5 9.5 0 1 0 120 54 A 7 7 0 1 1 130 39 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
      </g>

      {/* Gently billowing pearlescent clouds banking across bottom */}
      <g className={animated ? 'orias-fx-cloud-sway' : undefined}>
        <path
          d="M 32 133 C 23 133 18 127 20 120 C 21.5 113.5 28 110.5 34.5 112.5 C 38.5 105.5 48.5 104.5 54.5 110 C 60 105.5 68.5 108 71 115 C 75.5 111.5 82.5 112.5 85.5 117 C 89.5 110 99 107.5 106 112 C 112 106.5 121.5 108 124.5 115 C 130.5 114.5 135 120 133.5 126 C 132 131.5 127.5 134 122 134 L 34 134 Z"
          fill={`url(#${uid}-cloud)`}
          stroke="#3B159E"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
        <path d="M 37 128 Q 74 123 117 128" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      </g>

      <Star4 cx={22} cy={33} r={7.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={74} cy={13} r={6.6} fill="#FFFFFF" stroke="#5227CC" strokeWidth={1.3} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={124} cy={98} r={5.4} fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
    </>
  );
}
