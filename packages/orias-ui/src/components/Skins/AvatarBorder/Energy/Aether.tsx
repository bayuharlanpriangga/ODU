import type { ReactNode } from 'react';
import { SPIN_CENTER, Star4, ThickBezel, type FrameArtProps } from '../shared';

export function AetherArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-aet-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="35%" stopColor="#6366F1" />
          <stop offset="72%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      {/* Dead-center spinning telekinetic levitation rune ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#38BDF8" strokeWidth="2.6" strokeDasharray="28 16 8 16" strokeLinecap="round" />
        <circle cx="74" cy="74" r="60" fill="none" stroke="#A5B4FC" strokeWidth="1.4" strokeDasharray="10 18" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-aet-ring)`} outline="#1E1B4B" width={8} innerGleam="#F0F9FF" />

      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeDasharray="30 50"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* 4 massive floating arcane monolith obelisks with glowing rune cores */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        {[
          { x: 74, y: 12 },
          { x: 136, y: 74 },
          { x: 74, y: 136 },
          { x: 12, y: 74 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <polygon points="0,-11.5 8,0 0,11.5 -8,0" fill="#EFF6FF" stroke="#312E81" strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="0,-6 4,0 0,6 -4,0" fill="#38BDF8" />
            <circle r="2" fill="#FFFFFF" />
          </g>
        ))}
      </g>

      <Star4 cx={26} cy={26} r={5.5} fill="#BAE6FD" stroke="#312E81" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={122} cy={122} r={5.5} fill="#A5B4FC" stroke="#312E81" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
