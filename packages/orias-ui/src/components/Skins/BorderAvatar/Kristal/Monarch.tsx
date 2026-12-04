import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function MonarchArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-collar`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="50%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-spire`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F0E7FF" />
          <stop offset="38%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#431BA8" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FFE566" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-collar)`} width={8} />

      {/* Flowing royal golden gleam along the jeweled collar */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFE566"
        strokeWidth="2.6"
        strokeDasharray="36 82"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Jeweled golden filigree studs around lower/side rim */}
      {[100, 130, 160, 200, 230, 260].map((deg) => (
        <circle
          key={deg}
          cx="74"
          cy="20.8"
          r="2.7"
          fill="#FFD426"
          stroke="#1E1148"
          strokeWidth="1.1"
          transform={`rotate(${deg} 74 74)`}
        />
      ))}

      {/* Grand 5-spire crystal & gold monarch crown */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <polygon points="42,31 31,14 51,23" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="106,31 117,14 97,23" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="51,26 46,7 63,21" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="97,26 102,7 85,21" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="58,25 74,2.5 90,25 74,29" fill={`url(#${uid}-spire)`} stroke="#1E1148" strokeWidth="1.75" strokeLinejoin="round" />
        <polygon points="74,4.2 74,27.5 62,24" fill="#FFFFFF" opacity="0.32" />
        <path d="M 43 26.5 Q 74 19 105 26.5 L 101 32.5 Q 74 26 47 32.5 Z" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <Star4 cx={74} cy={17.5} r={5.5} fill="#FFD426" stroke="#1E1148" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Rising royal gold sparkles */}
      <Star4 cx={32} cy={32} r={4.5} fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={116} cy={32} r={4.5} fill="#93D2FF" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* Ornate bottom royal diamond medallion */}
      <path d="M 56 126 Q 74 121 92 126 L 86 134 Q 74 130 62 134 Z" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="74,119 83,129 74,140 65,129" fill="#FFD426" stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
      <polygon points="74,122.5 78.5,129 74,135.5 69.5,129" fill="#FFFDF0" />
    </>
  );
}
