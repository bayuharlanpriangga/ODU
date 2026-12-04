import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

export function PhantomArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ph-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.2" />
        </filter>
        <filter id={`${uid}-ph-mist`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <linearGradient id={`${uid}-ph-shroud`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#0E7490" stopOpacity="0.86" />
          <stop offset="78%" stopColor="#22D3EE" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#ECFEFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-ph-rim`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#164E63" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#CCFBF1" />
        </linearGradient>
        <linearGradient id={`${uid}-ph-flame`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#0E7490" />
          <stop offset="55%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Cold spectral twilight aura mist bloom */}
      <circle
        cx="74"
        cy="74"
        r="55"
        fill="none"
        stroke="#0891B2"
        strokeWidth="11"
        opacity="0.54"
        filter={`url(#${uid}-ph-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Weightless upward-drifting ghostly mist curtains rising along left & right flanks (NO spinning!) */}
      <g filter={`url(#${uid}-ph-mist)`} className={animated ? 'orias-energy-phantom-drift-1' : undefined}>
        <path
          d="M 50 124 C 22 118 8 94 11 64 C 13 42 20 26 26 8 C 30 22 30 34 25 48 C 21 62 23 82 32 99 C 40 112 52 120 64 124 Z"
          fill={`url(#${uid}-ph-shroud)`}
        />
        <path
          d="M 98 124 C 126 118 140 94 137 64 C 135 42 128 26 122 8 C 118 22 118 34 123 48 C 127 62 125 82 116 99 C 108 112 96 120 84 124 Z"
          fill={`url(#${uid}-ph-shroud)`}
        />
      </g>

      {/* Secondary gossamer ectoplasm wisps dissolving gently above the top */}
      <g filter={`url(#${uid}-ph-mist)`} className={animated ? 'orias-energy-phantom-drift-2' : undefined}>
        <path
          d="M 38 30 C 44 16 56 6 66 2 C 58 14 55 20 58 26 Z M 110 30 C 104 16 92 6 82 2 C 90 14 93 20 90 26 Z"
          fill="#67E8F9"
          opacity="0.78"
        />
      </g>

      {/* Crisp deep-twilight-to-cyan ghostly anchor ring so contrast stays sharp */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke="#164E63" strokeWidth="3.6" opacity="0.9" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke={`url(#${uid}-ph-rim)`}
        strokeWidth="2.2"
        strokeDasharray="36 44 14 74"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream' : undefined}
      />

      {/* 4 Independent floating Hitodama ghostly spirit-flames with wavy upward tails (zero cartoon face!) */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        {/* Top-left Hitodama */}
        <path
          d="M 22 44 C 17 44 15 39 17 34 C 19 29 22 26 21 19 C 25 25 27 30 27 36 C 27 41 25 44 22 44 Z"
          fill={`url(#${uid}-ph-flame)`}
        />
        <circle cx="21.8" cy="38.5" r="2.1" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-energy-levitate-2' : undefined}>
        {/* Top-right Hitodama */}
        <path
          d="M 126 42 C 121 42 119 37 121 32 C 123 27 126 24 125 17 C 129 23 131 28 131 34 C 131 39 129 42 126 42 Z"
          fill={`url(#${uid}-ph-flame)`}
        />
        <circle cx="125.8" cy="36.5" r="2.1" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-energy-levitate-3' : undefined}>
        {/* Crown wispy spirit-flame */}
        <path
          d="M 74 22 C 69.5 22 67.5 17.5 69.5 13 C 71.5 8.5 74.5 6 73.5 1 C 77.5 6 79.5 10.5 79.5 15.5 C 79.5 19.5 77.5 22 74 22 Z"
          fill={`url(#${uid}-ph-flame)`}
        />
        <circle cx="74" cy="16.8" r="2.2" fill="#FFFFFF" />
      </g>

      {/* Rising cold moonlight soul sparks */}
      <circle cx="28" cy="108" r="2.2" fill="#67E8F9" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="120" cy="104" r="2.4" fill="#CCFBF1" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="48" cy="18" r="1.9" fill="#FFFFFF" className={animated ? 'orias-energy-rise-3' : undefined} />
    </>
  );
}
