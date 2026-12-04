import type { ReactNode } from 'react';
import { SPIN_CENTER, ThickBezel, type FrameArtProps } from '../shared';

export function ReactorArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-nuc-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09150A" />
          <stop offset="32%" stopColor="#4ADE80" />
          <stop offset="68%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <radialGradient id={`${uid}-nuc-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#22C55E" stopOpacity="0" />
          <stop offset="88%" stopColor="#4ADE80" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blazing Chernobyl Cherenkov outer aura */}
      <circle cx="74" cy="74" r="73" fill={`url(#${uid}-nuc-glow)`} className={animated ? 'orias-avframe-pulse' : undefined} />

      {/* Dead-center spinning fissile containment ring STRICTLY OUTSIDE avatar face (r=64) */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64.5" fill="none" stroke="#4ADE80" strokeWidth="3" strokeDasharray="24 14" />
        <circle cx="74" cy="60.5" r="0" />
        <circle cx="74" cy="9.5" r="5.5" fill="#FACC15" stroke="#052E16" strokeWidth="1.6" />
        <circle cx="130" cy="106" r="5.5" fill="#4ADE80" stroke="#052E16" strokeWidth="1.6" />
        <circle cx="18" cy="106" r="5.5" fill="#BEF264" stroke="#052E16" strokeWidth="1.6" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-nuc-ring)`} outline="#051409" width={8.4} innerGleam="#ECFCCB" />

      {/* Hazard caution stripes flowing around inner rim */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#051409"
        strokeWidth="3.2"
        strokeDasharray="10 14"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Sculpted Nuclear Radiation Trefoil Crest at top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="74" cy="15" r="12" fill="#051409" stroke="#FACC15" strokeWidth="2.2" />
        <path d="M 74 15 L 68 6.5 A 10 10 0 0 1 80 6.5 Z" fill="#FACC15" />
        <path d="M 74 15 L 84 15 A 10 10 0 0 1 79 23.5 Z" fill="#4ADE80" />
        <path d="M 74 15 L 69 23.5 A 10 10 0 0 1 64 15 Z" fill="#4ADE80" />
        <circle cx="74" cy="15" r="3" fill="#051409" stroke="#ECFCCB" strokeWidth="1.2" />
      </g>
    </>
  );
}
