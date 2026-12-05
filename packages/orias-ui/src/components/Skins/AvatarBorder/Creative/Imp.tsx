import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function ImpArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-imp-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1148" />
          <stop offset="48%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-horn`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="55%" stopColor="#C026D3" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      {/* Snappy fluttering twin bat wings at sides */}
      <g className={animated ? 'orias-fx-bat-l' : undefined}>
        <g transform="translate(148 0) scale(-1 1)">
          <path d="M 122 57 C 134 46 144 48 143 59 C 138 61 137 66 140 72 C 134 73 131 77 132 84 C 125 82 121 82 119 79 Z" fill="#4C1D95" stroke="#1E1148" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 123 63 L 138 58 M 123 70 L 135 69" stroke="#F472B6" strokeWidth="1.2" opacity="0.7" />
        </g>
      </g>

      <g className={animated ? 'orias-fx-bat-r' : undefined}>
        <path d="M 122 57 C 134 46 144 48 143 59 C 138 61 137 66 140 72 C 134 73 131 77 132 84 C 125 82 121 82 119 79 Z" fill="#4C1D95" stroke="#1E1148" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M 123 63 L 138 58 M 123 70 L 135 69" stroke="#F472B6" strokeWidth="1.2" opacity="0.7" />
      </g>

      {/* Bold curved crystal demon/dragon horns */}
      <g>
        <path d="M 33 38 C 19 29 14 14 25 5 C 24 14 31 19 46 25 Z" fill={`url(#${uid}-horn)`} stroke="#1E1148" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M 24 22 Q 29 19 34 23" fill="none" stroke="#1E1148" strokeWidth="1.3" />
        <path d="M 27 29 Q 33 26 39 29" fill="none" stroke="#1E1148" strokeWidth="1.3" />

        <path d="M 115 38 C 129 29 134 14 123 5 C 124 14 117 19 102 25 Z" fill={`url(#${uid}-horn)`} stroke="#1E1148" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M 124 22 Q 119 19 114 23" fill="none" stroke="#1E1148" strokeWidth="1.3" />
        <path d="M 121 29 Q 115 26 109 29" fill="none" stroke="#1E1148" strokeWidth="1.3" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-imp-ring)`} outline="#14082E" width={8} innerGleam="#F9A8D4" />

      {/* Racing magenta dark-magic plasma stream */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#F472B6"
        strokeWidth="2.8"
        strokeDasharray="34 62"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Rising arcane magenta/citrine fire sparks */}
      <circle cx="24" cy="46" r="3" fill="#F472B6" stroke="#14082E" strokeWidth="0.9" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="124" cy="46" r="3" fill="#FFD426" stroke="#14082E" strokeWidth="0.9" className={animated ? 'orias-fx-ember-2' : undefined} />
      <circle cx="74" cy="24" r="2.6" fill="#F472B6" className={animated ? 'orias-fx-ember-3' : undefined} />

      {/* Playful pointed imp arrow-tail gem */}
      <polygon points="74,119 84,129 74,142 64,129" fill="#EC4899" stroke="#1E1148" strokeWidth="1.75" strokeLinejoin="round" />
      <polygon points="74,123 79,129 74,136 69,129" fill="#FFD426" />
      <Star4 cx={74} cy={14} r={5.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
