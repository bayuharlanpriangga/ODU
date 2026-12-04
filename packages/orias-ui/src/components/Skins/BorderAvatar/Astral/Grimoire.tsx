import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function GrimoireArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-arcane`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="50%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* Rotating double sacred octagram geometry */}
      <g className={animated ? 'orias-avframe-spin' : undefined}>
        <polygon
          points="74,6 122,26 142,74 122,122 74,142 26,122 6,74 26,26"
          fill="none"
          stroke="#1E1148"
          strokeWidth="4.4"
          strokeLinejoin="round"
        />
        <polygon
          points="74,6 122,26 142,74 122,122 74,142 26,122 6,74 26,26"
          fill="none"
          stroke="#93D2FF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="74,6 122,26 142,74 122,122 74,142 26,122 6,74 26,26"
          fill="none"
          stroke="#7C5CFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
          transform="rotate(22.5 74 74)"
        />
      </g>

      {/* Counter-rotating runic dotted seal */}
      <circle
        cx="74"
        cy="74"
        r="60.5"
        fill="none"
        stroke="#FFD426"
        strokeWidth="2.6"
        strokeDasharray="3.5 7.5"
        strokeLinecap="round"
        className={animated ? 'orias-avframe-spin-rev' : undefined}
      />

      <ThickBezel strokeUrl={`url(#${uid}-arcane)`} width={7.6} />

      {/* Live mana circuit flowing around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#93D2FF"
        strokeWidth="2.8"
        strokeDasharray="38 46 14 46"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Rising arcane spell motes */}
      <circle cx="26" cy="52" r="2.8" fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="122" cy="56" r="2.6" fill="#93D2FF" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* 4 Big diagonal spell-stone medallions */}
      {[45, 135, 225, 315].map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg} 74 74)`}>
          <polygon
            points="74,7.5 82.5,18.5 74,29.5 65.5,18.5"
            fill={idx % 2 === 0 ? '#5227CC' : '#2D8AE6'}
            stroke="#1E1148"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon points="74,10 74,27 67.5,18.5" fill="#FFFFFF" opacity="0.25" />
          <Star4
            cx={74}
            cy={18.5}
            r={4.2}
            fill="#FFD426"
            stroke="#1E1148"
            strokeWidth={0.9}
            className={animated ? 'orias-avframe-twinkle' : undefined}
          />
        </g>
      ))}
    </>
  );
}
