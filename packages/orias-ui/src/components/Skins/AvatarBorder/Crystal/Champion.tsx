import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function ChampionArt({ uid, animated }: FrameArtProps): ReactNode {
  const leafAngles = [152, 132, 112, 92, 72, 52, 34];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="48%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#B47200" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="50%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#3B159E" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-gold)`} outline="#3B2100" width={6.8} />

      {/* Sweeping golden victory sheen */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="2.8"
        strokeDasharray="42 74"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Lush double-layered sculpted golden laurel branches */}
      {[-1, 1].map((side) => (
        <g key={side} transform={side === -1 ? 'translate(148 0) scale(-1 1)' : undefined}>
          <path d="M 74 132 A 59 59 0 0 0 119 36" fill="none" stroke="#3B2100" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M 74 132 A 59 59 0 0 0 119 36" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
          {leafAngles.map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg} 74 74)`}>
              <path
                d="M 74 14 C 81 9.5 88.5 11.5 90 17.5 C 84.5 21.5 78 20 74 14 Z"
                fill={idx % 2 === 0 ? `url(#${uid}-gold)` : '#FFE566'}
                stroke="#3B2100"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M 74 17 C 67.5 13 61.5 15.5 61 20.8 C 66.5 23.5 72 22 74 17 Z"
                fill="#FFF2A6"
                stroke="#3B2100"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      ))}

      {/* Rising golden confetti celebration sparks */}
      <Star4 cx={24} cy={38} r={4.6} fill="#FFD426" stroke="#3B2100" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={124} cy={38} r={4.6} fill="#FFE566" stroke="#3B2100" className={animated ? 'orias-fx-ember-2' : undefined} />
      <circle cx="42" cy="24" r="2.6" fill="#FFF7B8" className={animated ? 'orias-fx-ember-3' : undefined} />
      <circle cx="106" cy="24" r="2.6" fill="#FFD426" className={animated ? 'orias-fx-ember-4' : undefined} />

      {/* Grand Royal Purple trophy banner + diamond clasp */}
      <path d="M 48 128 L 59 121 L 89 121 L 100 128 L 94 138 L 74 133 L 54 138 Z" fill={`url(#${uid}-ribbon)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
      <polygon points="74,119 82,127.5 74,136 66,127.5" fill="#FFD426" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Grand 3-star champion tiara */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <Star4 cx={74} cy={13} r={8.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
        <Star4 cx={55} cy={18.5} r={5.8} fill="#FFE566" />
        <Star4 cx={93} cy={18.5} r={5.8} fill="#FFE566" />
      </g>
    </>
  );
}
