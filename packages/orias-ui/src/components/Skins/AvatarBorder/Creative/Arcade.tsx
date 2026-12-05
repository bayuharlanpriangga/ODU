import type { ReactNode } from 'react';
import { type FrameArtProps } from '../shared';

export function ArcadeArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-arc-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <linearGradient id={`${uid}-arc-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="50%" stopColor="#0E0826" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-arc-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="48%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      {/* Retro Synthwave Neon Teal & Hot Arcade Pink Bloom (1:1 synced with BubbleChat & NameSkin!) */}
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke={`url(#${uid}-arc-halo)`}
        strokeWidth="12.5"
        opacity="0.7"
        filter={`url(#${uid}-arc-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Offset neon pink retro arcade drop-rim + dark navy cabinet core + blazing neon teal trim */}
      <circle cx="76.5" cy="76.5" r="53.5" fill="none" stroke="#EC4899" strokeWidth="4.2" opacity="0.92" />
      <circle cx="74" cy="74" r="53" fill="none" stroke="#0E0826" strokeWidth="6.4" />
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-arc-rim)`} strokeWidth="3.2" />

      {/* Crisp stepped 8-bit neon arcade data pulse racing around core */}
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeDasharray="10 22 6 22"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="57.4"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="2"
        strokeDasharray="12 20 6 26"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Grand Neon Synthwave 8-Bit Pixel Corner Clusters (Teal, Hot Pink, Gold, White) */}
      <g>
        {/* Top-left */}
        <rect x="18" y="18" width="9" height="9" fill="#2DD4BF" />
        <rect x="27" y="12" width="7" height="7" fill="#EC4899" />
        <rect x="12" y="27" width="7" height="7" fill="#0E0826" stroke="#2DD4BF" strokeWidth="1.3" />
        <rect x="10" y="10" width="5" height="5" fill="#FACC15" />
        {/* Top-right pixel cross star (matches BubbleChat emblem!) */}
        <rect x="122" y="14" width="6" height="6" fill="#FACC15" />
        <rect x="122" y="20" width="6" height="6" fill="#FFFFFF" />
        <rect x="122" y="26" width="6" height="6" fill="#2DD4BF" />
        <rect x="116" y="20" width="6" height="6" fill="#EC4899" />
        <rect x="128" y="20" width="6" height="6" fill="#22C55E" />
        {/* Bottom-left */}
        <rect x="18" y="121" width="9" height="9" fill="#EC4899" />
        <rect x="27" y="129" width="7" height="7" fill="#2DD4BF" />
        <rect x="12" y="114" width="7" height="7" fill="#0E0826" stroke="#EC4899" strokeWidth="1.3" />
        {/* Bottom-right */}
        <rect x="121" y="121" width="9" height="9" fill="#2DD4BF" />
        <rect x="114" y="129" width="7" height="7" fill="#EC4899" />
        <rect x="129" y="114" width="7" height="7" fill="#FACC15" />
      </g>

      {/* Smooth rising neon 8-bit pixel spark particles */}
      <rect x="7" y="66" width="5.5" height="5.5" fill="#2DD4BF" className={animated ? 'orias-energy-rise-1' : undefined} />
      <rect x="135.5" y="68" width="5.5" height="5.5" fill="#EC4899" className={animated ? 'orias-energy-rise-2' : undefined} />
      <rect x="16" y="96" width="4.5" height="4.5" fill="#FACC15" className={animated ? 'orias-energy-rise-3' : undefined} />
      <rect x="128" y="94" width="4.5" height="4.5" fill="#FFFFFF" className={animated ? 'orias-energy-rise-1' : undefined} />

      {/* Levitating Neon 8-Bit Arcade Crown Crest at Top (smooth hover, zero choppy bounce!) */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <path
          d="M 54 22 L 54 10 L 61 10 L 61 15 L 69 15 L 69 6 L 79 6 L 79 15 L 87 15 L 87 10 L 94 10 L 94 22 Z"
          fill="#0E0826"
          stroke="#2DD4BF"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <rect x="57" y="16" width="34" height="4" fill="#EC4899" />
        <rect x="71" y="10" width="6" height="6" fill="#FACC15" />
      </g>

      {/* Sleek Neon Synthwave Arcade Power Bar Badge at Bottom */}
      <rect x="46" y="125" width="56" height="12" rx="2" fill="#0E0826" stroke="#2DD4BF" strokeWidth="1.6" />
      <rect x="50" y="128.5" width="11" height="5" fill="#2DD4BF" />
      <rect x="63" y="128.5" width="11" height="5" fill="#38BDF8" />
      <rect x="76" y="128.5" width="11" height="5" fill="#EC4899" />
      <rect x="89" y="128.5" width="9" height="5" fill="#FACC15" />
    </>
  );
}
