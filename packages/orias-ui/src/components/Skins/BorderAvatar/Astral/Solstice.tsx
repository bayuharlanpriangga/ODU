import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function SolsticeArt({ uid, animated }: FrameArtProps): ReactNode {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sun`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF299" />
          <stop offset="45%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-ray`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF7B8" />
          <stop offset="55%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Spinning multi-faceted solar corona */}
      <g className={animated ? 'orias-avframe-spin' : undefined}>
        {rays.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 74 74)`}>
            <polygon
              points="74,2.5 80.5,20.5 74,24 67.5,20.5"
              fill={`url(#${uid}-ray)`}
              stroke="#3B2100"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <polygon points="74,4.2 74,22.5 69.2,20" fill="#FFFFFF" opacity="0.4" />
            <polygon
              points="74,9.5 78.2,21 69.8,21"
              fill="#E6F4FF"
              stroke="#1E1148"
              strokeWidth="1.25"
              strokeLinejoin="round"
              transform="rotate(15 74 74)"
            />
          </g>
        ))}
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-sun)`} outline="#3B2100" width={8} />

      {/* Radiant sunlight stream sweeping around golden halo */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="3.2"
        strokeDasharray="44 68"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Rising sunlit sparks */}
      <Star4 cx={24} cy={38} r={4.5} fill="#FFF7B8" stroke="#78350F" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={124} cy={42} r={4.5} fill="#FFD426" stroke="#78350F" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* Top & bottom solar crest gems */}
      <Star4
        cx={74}
        cy={14}
        r={8.2}
        fill="#FFD426"
        stroke="#1E1148"
        strokeWidth={1.4}
        className={animated ? 'orias-avframe-twinkle' : undefined}
      />
      <polygon
        points="74,121.5 80.5,129 74,136.5 67.5,129"
        fill="#FFD426"
        stroke="#1E1148"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </>
  );
}
