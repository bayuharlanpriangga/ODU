import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function SeraphArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <linearGradient id={`${uid}-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>

      {/* Gracefully flapping Left & Right 4-tier angelic wings */}
      <g className={animated ? 'orias-fx-wing-l' : undefined}>
        <g transform="translate(148 0) scale(-1 1)">
          <path d="M 121 54 C 134 33 146 33 145 46 C 144 55 133 63 123 66 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M 123 65 C 138 58 146 64 141 74 C 136 81 127 80 122 77 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 121 77 C 134 76 139 83 133 91 C 128 96 120 92 118 87 Z" fill="#FFFFFF" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 117 88 C 126 91 127 98 121 103 C 117 105 113 100 113 96 Z" fill="#BAE6FD" stroke="#1E1148" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      </g>

      <g className={animated ? 'orias-fx-wing-r' : undefined}>
        <path d="M 121 54 C 134 33 146 33 145 46 C 144 55 133 63 123 66 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <path d="M 123 65 C 138 58 146 64 141 74 C 136 81 127 80 122 77 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 121 77 C 134 76 139 83 133 91 C 128 96 120 92 118 87 Z" fill="#FFFFFF" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M 117 88 C 126 91 127 98 121 103 C 117 105 113 100 113 96 Z" fill="#BAE6FD" stroke="#1E1148" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-halo)`} outline="#3B159E" width={7.4} />

      {/* Drifting pearlescent angel feathers floating downward */}
      <path d="M 20 92 C 13 90 12 97 19 99 C 24 98 24 93 20 92 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="1.1" className={animated ? 'orias-fx-petal-1' : undefined} />
      <path d="M 128 96 C 135 94 136 101 129 103 C 124 102 124 97 128 96 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="1.1" className={animated ? 'orias-fx-petal-2' : undefined} />

      {/* Thick tilted radiant golden angel halo overhead */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <ellipse cx="74" cy="13.5" rx="23" ry="6.6" fill="none" stroke="#3B2100" strokeWidth="6.4" />
        <ellipse cx="74" cy="13.5" rx="23" ry="6.6" fill="none" stroke="#FFD426" strokeWidth="4.2" />
        <ellipse cx="74" cy="13.5" rx="23" ry="6.6" fill="none" stroke="#FFFDF0" strokeWidth="1.4" />
      </g>

      <polygon points="74,121 80.5,129 74,137 67.5,129" fill="#FFD426" stroke="#1E1148" strokeWidth="1.45" />
      <Star4 cx={41} cy={15} r={5.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={107} cy={15} r={5} fill="#7DD3FC" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
