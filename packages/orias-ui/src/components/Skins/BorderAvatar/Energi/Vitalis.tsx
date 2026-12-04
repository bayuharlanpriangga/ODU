import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function VitalisArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-vit-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="38%" stopColor="#10B981" />
          <stop offset="72%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={`${uid}-vit-wing`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
      </defs>

      {/* Radiant seraphic emerald-gold healing wings left & right */}
      <g className={animated ? 'orias-fx-wing-l' : undefined}>
        <path
          d="M 28 104 C 8 92 2 66 10 40 C 17 48 21 50 18 36 C 26 42 30 56 30 78 Z"
          fill={`url(#${uid}-vit-wing)`}
          stroke="#064E3B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      <g className={animated ? 'orias-fx-wing-r' : undefined}>
        <path
          d="M 120 104 C 140 92 146 66 138 40 C 131 48 127 50 130 36 C 122 42 118 56 118 78 Z"
          fill={`url(#${uid}-vit-wing)`}
          stroke="#064E3B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-vit-ring)`} outline="#064E3B" width={8} innerGleam="#FEFCE8" />

      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="3"
        strokeDasharray="34 46"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Luminous sacred Emerald-Gold Life Crest at top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="74" cy="14" r="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.2" />
        <rect x="71" y="6.5" width="6" height="15" rx="2" fill="#059669" />
        <rect x="66.5" y="11" width="15" height="6" rx="2" fill="#059669" />
      </g>

      {/* Rising golden healing motes */}
      <Star4 cx={20} cy={38} r={6} fill="#FDE047" stroke="#065F46" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={128} cy={38} r={6} fill="#6EE7B7" stroke="#065F46" className={animated ? 'orias-fx-ember-2' : undefined} />
      <Star4 cx={74} cy={135} r={6.5} fill="#FEF08A" stroke="#065F46" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
