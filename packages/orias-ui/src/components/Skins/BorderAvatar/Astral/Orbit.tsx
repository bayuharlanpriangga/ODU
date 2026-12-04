import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function OrbitArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ring`} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="35%" stopColor="#6D4AFF" />
          <stop offset="72%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="38%" stopColor="#93D2FF" />
          <stop offset="75%" stopColor="#6D4AFF" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-ring)`} width={7.6} />

      {/* Live flowing prism energy stream around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="2.8"
        strokeDasharray="34 78 18 78"
        strokeLinecap="round"
        opacity="0.85"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* 8 micro prism rivets around outer bezel */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <circle
          key={deg}
          cx="74"
          cy="20.8"
          r="1.9"
          fill={deg % 90 === 0 ? '#FFD426' : '#E6F4FF'}
          stroke="#1E1148"
          strokeWidth="0.9"
          transform={`rotate(${deg} 74 74)`}
        />
      ))}

      {/* Bold 3D tilted Saturn-prism energy ribbon sweeping across front */}
      <g transform="rotate(-21 74 74)">
        <path
          d="M 5 74 A 69 21.5 0 0 0 143 74"
          fill="none"
          stroke="#1E1148"
          strokeWidth="9.4"
          strokeLinecap="round"
        />
        <path
          d="M 5 74 A 69 21.5 0 0 0 143 74"
          fill="none"
          stroke={`url(#${uid}-ribbon)`}
          strokeWidth="6.8"
          strokeLinecap="round"
        />
        <path
          d="M 14 74 A 60 18.2 0 0 0 134 74"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeDasharray="24 32"
          strokeLinecap="round"
          opacity="0.95"
          className={animated ? 'orias-fx-energy-flow' : undefined}
        />
      </g>

      {/* Orbiting comet planet + stardust tail */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined}>
        <path
          d="M 42 18.5 A 62 62 0 0 1 74 12"
          fill="none"
          stroke="#93D2FF"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.92"
        />
        <circle cx="74" cy="12" r="6.2" fill="#FFD426" stroke="#1E1148" strokeWidth="1.5" />
        <circle cx="72.4" cy="10.4" r="2" fill="#FFFDF0" />
        <circle cx="55" cy="15" r="2.8" fill="#93D2FF" stroke="#1E1148" strokeWidth="0.9" />
      </g>

      {/* Sculpted twin sparkle clusters & rising stardust */}
      <Star4
        cx={20}
        cy={26}
        r={9.2}
        fill="#FFD426"
        className={animated ? 'orias-avframe-twinkle' : undefined}
      />
      <Star4
        cx={128}
        cy={115}
        r={8}
        fill="#93D2FF"
        className={animated ? 'orias-avframe-twinkle-alt' : undefined}
      />
      <Star4
        cx={122}
        cy={34}
        r={4.8}
        fill="#FFD426"
        className={animated ? 'orias-fx-ember-1' : undefined}
      />
    </>
  );
}
