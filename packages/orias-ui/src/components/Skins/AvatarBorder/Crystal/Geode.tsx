import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function GeodeArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-geode`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="48%" stopColor="#8B5CF6" />
          <stop offset="85%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <linearGradient id={`${uid}-amethyst`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="42%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#431BA8" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-geode)`} width={8.2} />

      {/* Prismatic crystal refraction energy flowing around rim */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#F5F3FF"
        strokeWidth="2.8"
        strokeDasharray="28 60 12 60"
        strokeLinecap="round"
        opacity="0.88"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Bottom-left big amethyst cluster */}
      <g>
        <polygon points="20,104 6,84 23,82 32,98" fill={`url(#${uid}-amethyst)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <polygon points="32,126 11,116 24,100 42,113" fill="#7C5CFF" stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <polygon points="48,136 33,139 36,120 53,124" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.55" strokeLinejoin="round" />
      </g>

      {/* Top-right towering crystal cluster */}
      <g>
        <polygon points="126,44 142,26 124,24 114,39" fill={`url(#${uid}-amethyst)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <polygon points="133,66 144,51 128,44 122,60" fill="#7DD3FC" stroke="#1E1148" strokeWidth="1.55" strokeLinejoin="round" />
        <polygon points="113,26 120,8 103,15 100,29" fill="#FFD426" stroke="#1E1148" strokeWidth="1.55" strokeLinejoin="round" />
      </g>

      {/* Top-left mini shard & rising prismatic crystal dust */}
      <polygon points="24,38 14,22 33,24 35,36" fill="#7DD3FC" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="116,124 127,114 126,128 114,132" fill="#FFD426" stroke="#1E1148" strokeWidth="1.4" strokeLinejoin="round" className={animated ? 'orias-avframe-float' : undefined} />

      <polygon points="132,26 135,20 138,26 135,32" fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <polygon points="14,76 17,70 20,76 17,82" fill="#93D2FF" className={animated ? 'orias-fx-ember-2' : undefined} />
      <Star4 cx={126} cy={18} r={6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={16} cy={128} r={5.8} fill="#FFFFFF" stroke="#5227CC" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
