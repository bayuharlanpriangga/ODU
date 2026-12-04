import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function GlacierArt({ uid, animated }: FrameArtProps): ReactNode {
  const clusters = [36, 144, 216, 324];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ice`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#7DD3FC" />
          <stop offset="72%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-ice)`} outline="#10366E" width={8} />

      {/* Gliding arctic aurora frost stream around bezel */}
      <circle
        cx="74"
        cy="74"
        r="59.5"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="2.8"
        strokeDasharray="32 36 12 36"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* 4 Bold jagged glacial ice crystal clusters */}
      {clusters.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 74 74)`}>
          <polygon points="74,3 81.5,19 74,24.5 66.5,19" fill="#E0F2FE" stroke="#10366E" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="74,5 74,23 68.2,18.5" fill="#FFFFFF" opacity="0.7" />
          <polygon points="61.5,11 69.5,20 63,24 58,18" fill="#7DD3FC" stroke="#10366E" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="86.5,11 78.5,20 85,24 90,18" fill="#38BDF8" stroke="#10366E" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      ))}

      {/* Falling crystalline snowflakes drifting downward */}
      <Star4 cx={24} cy={38} r={5.4} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1.1} className={animated ? 'orias-fx-snow-1' : undefined} />
      <Star4 cx={124} cy={42} r={5.2} fill="#BAE6FD" stroke="#10366E" strokeWidth={1.1} className={animated ? 'orias-fx-snow-2' : undefined} />
      <Star4 cx={16} cy={82} r={4.6} fill="#E0F2FE" stroke="#1D4ED8" strokeWidth={1} className={animated ? 'orias-fx-snow-3' : undefined} />
      <Star4 cx={132} cy={80} r={4.6} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1} className={animated ? 'orias-fx-snow-1' : undefined} />

      {/* Top snowflake crest & bottom ice prism */}
      <g className={animated ? 'orias-avframe-twinkle' : undefined}>
        <Star4 cx={74} cy={13} r={8.2} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1.45} />
        <circle cx="74" cy="13" r="2.5" fill="#7DD3FC" />
      </g>
      <polygon points="74,124 79.5,131.5 74,139 68.5,131.5" fill="#7DD3FC" stroke="#10366E" strokeWidth="1.45" />
    </>
  );
}
