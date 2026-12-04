import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function AstrolabeArt({ uid, animated }: FrameArtProps): ReactNode {
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="45%" stopColor="#F5B800" />
          <stop offset="85%" stopColor="#C47E00" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
        <linearGradient id={`${uid}-dial`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="52%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFE566" />
        </linearGradient>
      </defs>

      {/* Outer heavy engraved rotating degree ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#1E1148" strokeWidth="5.4" />
        <circle cx="74" cy="74" r="64" fill="none" stroke={`url(#${uid}-dial)`} strokeWidth="3.2" />
        {ticks.map((deg) => {
          const major = deg % 45 === 0;
          return (
            <line
              key={deg}
              x1="74"
              y1={major ? 5.5 : 8}
              x2="74"
              y2="14"
              stroke={major ? '#FFD426' : '#93D2FF'}
              strokeWidth={major ? 2.6 : 1.5}
              strokeLinecap="round"
              transform={`rotate(${deg} 74 74)`}
            />
          );
        })}
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-brass)`} outline="#2A1800" width={7.2} />

      {/* Counter-flowing golden celestial energy pulse */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="2.2"
        strokeDasharray="24 88"
        strokeLinecap="round"
        opacity="0.85"
        className={animated ? 'orias-fx-energy-flow-rev' : undefined}
      />

      {/* 4 Bold cardinal compass needles with amethyst facets */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 74 74)`}>
          <polygon
            points="74,4 80.5,16.5 74,24.5 67.5,16.5"
            fill={deg === 0 ? '#FFD426' : '#F4F8FF'}
            stroke="#1E1148"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="74,5.5 74,23 68.8,16.5" fill="#5227CC" opacity={deg === 0 ? 0.2 : 0.45} />
          <circle cx="74" cy="16.5" r="2.2" fill="#FFD426" stroke="#1E1148" strokeWidth="0.9" />
        </g>
      ))}

      {/* Large sculpted golden crescent moon at top-left */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 27 16 A 14.5 14.5 0 1 0 42 36 A 10.8 10.8 0 1 1 27 16 Z"
          fill="#FFD426"
          stroke="#1E1148"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <Star4
          cx={32}
          cy={27}
          r={5}
          fill="#FFFFFF"
          stroke="#5227CC"
          strokeWidth={1.1}
          className={animated ? 'orias-avframe-twinkle' : undefined}
        />
      </g>

      {/* Bottom-right orbiting celestial pearl */}
      <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
        <circle cx="118" cy="118" r="5.4" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.5" />
        <circle cx="116.8" cy="116.8" r="1.8" fill="#FFFFFF" />
      </g>
    </>
  );
}
