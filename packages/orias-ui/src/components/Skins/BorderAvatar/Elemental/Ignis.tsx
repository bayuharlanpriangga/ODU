import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

export function IgnisArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ign-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-ign-flame`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <linearGradient id={`${uid}-ign-outer`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#7F1D1D" />
          <stop offset="35%" stopColor="#DC2626" />
          <stop offset="72%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>
        <linearGradient id={`${uid}-ign-core`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="52%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
        <linearGradient id={`${uid}-ign-surge`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#DC2626" stopOpacity="0" />
          <stop offset="45%" stopColor="#F97316" stopOpacity="0.92" />
          <stop offset="85%" stopColor="#FEF08A" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Blazing upward furnace heat-haze bloom */}
      <path
        d="M 28 114 C 8 96 6 58 22 34 C 34 16 54 6 74 3 C 94 6 114 16 126 34 C 142 58 140 96 120 114 C 106 126 90 130 74 130 C 58 130 42 126 28 114 Z"
        fill="none"
        stroke={`url(#${uid}-ign-outer)`}
        strokeWidth="12"
        opacity="0.65"
        filter={`url(#${uid}-ign-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Tall asymmetric roaring bonfire silhouette (narrow base, sweeping wide flanks, towering fire crown) */}
      <g filter={`url(#${uid}-ign-flame)`}>
        {/* Left & right rising flame plumes hugging outside r=50 */}
        <path
          d="M 46 121 C 18 111 4 84 9 54 C 13 33 27 17 44 10 C 37 22 36 32 42 26 C 34 42 25 58 26 78 C 28 97 39 112 56 122 Z"
          fill={`url(#${uid}-ign-outer)`}
          opacity="0.95"
        />
        <path
          d="M 102 121 C 130 111 144 84 139 54 C 135 33 121 17 104 10 C 111 22 112 32 106 26 C 114 42 123 58 122 78 C 120 97 109 112 92 122 Z"
          fill={`url(#${uid}-ign-outer)`}
          opacity="0.95"
        />
        {/* Towering central flame crest */}
        <path
          d="M 48 27 C 52 14 62 6 74 1 C 82 6 88 12 93 18 C 96 13 99 10 101 12 C 102 18 101 23 99 28 C 89 23 81 22 74 22 C 66 22 57 23 48 27 Z"
          fill={`url(#${uid}-ign-outer)`}
          opacity="0.96"
        />
      </g>

      {/* Continuous staggered vertical fire surge tongues rising upward & dissolving (NO spinning, NO twitching!) */}
      <g className={animated ? 'orias-energy-fire-surge-1' : undefined} filter={`url(#${uid}-ign-flame)`}>
        <path
          d="M 22 92 C 11 72 14 44 30 22 C 25 40 24 62 28 84 Z M 126 92 C 137 72 134 44 118 22 C 123 40 124 62 120 84 Z M 60 24 C 65 11 71 4 74 1 C 77 4 83 11 88 24 Q 74 19 60 24 Z"
          fill={`url(#${uid}-ign-surge)`}
        />
      </g>
      <g className={animated ? 'orias-energy-fire-surge-2' : undefined} filter={`url(#${uid}-ign-flame)`}>
        <path
          d="M 16 74 C 12 52 24 30 42 14 C 34 32 27 50 25 70 Z M 132 74 C 136 52 124 30 106 14 C 114 32 121 50 123 70 Z M 65 22 C 69 12 73 7 76 4 C 79 9 82 14 84 22 Z"
          fill={`url(#${uid}-ign-surge)`}
        />
      </g>

      {/* Incandescent inner fire core rim & bright rising plasma-fire tongues */}
      <path
        d="M 27 88 C 19 72 20 50 32 34 C 28 52 27 68 31 84 Z"
        fill={`url(#${uid}-ign-core)`}
        opacity="0.92"
      />
      <path
        d="M 121 88 C 129 72 128 50 116 34 C 120 52 121 68 117 84 Z"
        fill={`url(#${uid}-ign-core)`}
        opacity="0.92"
      />
      <path
        d="M 64 23 C 68 14 72 9 74 6 C 76 9 80 14 84 23 Q 74 20 64 23 Z"
        fill="#FEF9C3"
        opacity="0.95"
      />

      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-ign-outer)`} strokeWidth="3.8" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="2.4"
        strokeDasharray="34 46 14 74"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />

      {/* Rising blazing sparks & embers */}
      <circle cx="18" cy="40" r="2.6" fill="#FEF08A" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="130" cy="42" r="2.8" fill="#FB923C" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="44" cy="18" r="2.2" fill="#FEF9C3" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="104" cy="18" r="2.4" fill="#FACC15" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="74" cy="12" r="2.5" fill="#FFFFFF" className={animated ? 'orias-energy-rise-2' : undefined} />
    </>
  );
}
