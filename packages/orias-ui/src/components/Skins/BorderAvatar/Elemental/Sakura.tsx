import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

function SakuraFlower({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {petals.map((deg) => (
        <path
          key={deg}
          d="M 0 -2 C -4.5 -8 -5.5 -14 0 -16 C 5.5 -14 4.5 -8 0 -2 Z"
          fill="#FBCFE8"
          stroke="#831843"
          strokeWidth="1.35"
          strokeLinejoin="round"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="3.4" fill="#FFD426" stroke="#831843" strokeWidth="1.1" />
    </g>
  );
}

export function SakuraArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sakura`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-sakura)`} outline="#6B1040" width={7.6} />

      {/* Soft rose shimmer flowing around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FCE7F3"
        strokeWidth="2.6"
        strokeDasharray="34 74"
        strokeLinecap="round"
        opacity="0.88"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Emerald leaf sprigs behind blossoms */}
      <path d="M 30 22 C 20 13 12 20 19 30 Z" fill="#34D399" stroke="#064E3B" strokeWidth="1.35" />
      <path d="M 118 124 C 128 133 136 126 129 116 Z" fill="#34D399" stroke="#064E3B" strokeWidth="1.35" />
      <path d="M 116 26 C 126 18 132 25 123 33 Z" fill="#6EE7B7" stroke="#064E3B" strokeWidth="1.3" />

      {/* Sculpted 5-petal Sakura blossom clusters */}
      <SakuraFlower cx={29} cy={31} scale={0.95} />
      <SakuraFlower cx={48} cy={19} scale={0.68} />
      <SakuraFlower cx={118} cy={115} scale={0.95} />
      <SakuraFlower cx={99} cy={127} scale={0.68} />
      <SakuraFlower cx={123} cy={36} scale={0.65} />

      {/* Falling, tumbling cherry petals drifting across the border */}
      <path
        d="M 18 66 C 10 62 8 72 16 76 C 22 74 23 68 18 66 Z"
        fill="#F9A8D4"
        stroke="#831843"
        strokeWidth="1.25"
        className={animated ? 'orias-fx-petal-1' : undefined}
      />
      <path
        d="M 134 58 C 142 54 143 64 135 68 C 129 66 128 60 134 58 Z"
        fill="#FBCFE8"
        stroke="#831843"
        strokeWidth="1.25"
        className={animated ? 'orias-fx-petal-2' : undefined}
      />
      <path
        d="M 56 126 C 48 123 47 132 54 136 C 60 134 61 128 56 126 Z"
        fill="#FCE7F3"
        stroke="#831843"
        strokeWidth="1.2"
        className={animated ? 'orias-fx-petal-3' : undefined}
      />
      <path
        d="M 98 20 C 90 16 89 25 96 29 C 102 27 103 22 98 20 Z"
        fill="#F9A8D4"
        stroke="#831843"
        strokeWidth="1.2"
        className={animated ? 'orias-fx-petal-2' : undefined}
      />
      <Star4 cx={74} cy={14} r={5.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
