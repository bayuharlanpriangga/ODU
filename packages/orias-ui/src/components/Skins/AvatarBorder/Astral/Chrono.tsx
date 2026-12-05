import type { ReactNode } from 'react';
import { SPIN_CENTER, ThickBezel, type FrameArtProps } from '../shared';

export function ChronoArt({ uid, animated }: FrameArtProps): ReactNode {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ch-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="40%" stopColor="#F59E0B" />
          <stop offset="78%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={`${uid}-ch-sap`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#67E8F9" />
        </linearGradient>
      </defs>

      {/* Dead-center spinning giant brass clockwork gear ring */}
      <g className={animated ? 'orias-avframe-spin-rev' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#451A03" strokeWidth="5.4" />
        <circle cx="74" cy="74" r="64" fill="none" stroke={`url(#${uid}-ch-gold)`} strokeWidth="3.2" strokeDasharray="9 5" />
        {ticks.map((deg) => (
          <rect
            key={deg}
            x="71.5"
            y="4"
            width="5"
            height="8.5"
            rx="1.2"
            fill="#F59E0B"
            stroke="#451A03"
            strokeWidth="1.2"
            transform={`rotate(${deg} 74 74)`}
          />
        ))}
      </g>

      {/* Mechanical golden clockwork wings flanking top hourglass */}
      <g className={animated ? 'orias-fx-wing-l' : undefined}>
        <path d="M 56 22 C 36 16 24 8 18 14 C 24 22 36 27 52 29 Z" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <g className={animated ? 'orias-fx-wing-r' : undefined}>
        <path d="M 92 22 C 112 16 124 8 130 14 C 124 22 112 27 96 29 Z" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.6" strokeLinejoin="round" />
      </g>

      <ThickBezel outline="#1E140A" strokeUrl={`url(#${uid}-ch-gold)`} innerGleam="#FEF9C3" width={8.4} />

      {/* Temporal cyan time-stream swirling around rim */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#67E8F9"
        strokeWidth="2.8"
        strokeDasharray="28 52 12 52"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* Monumental sculpted Golden Hourglass Crown at Top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <rect x="61" y="2" width="26" height="4" rx="1.6" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.4" />
        <rect x="61" y="26" width="26" height="4" rx="1.6" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.4" />
        <path d="M 65 6 L 83 6 L 76.5 16 L 83 26 L 65 26 L 71.5 16 Z" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M 68 8.5 L 80 8.5 L 74 15 Z" fill="#FDE047" />
        <path d="M 74 18 L 80 24.5 L 68 24.5 Z" fill="#38BDF8" />
      </g>

      {/* Swinging temporal pendulum gem at bottom */}
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <polygon points="74,121 84,132 74,145 64,132" fill={`url(#${uid}-ch-sap)`} stroke="#FDE047" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="74" cy="132" r="3" fill="#FEF08A" />
      </g>
    </>
  );
}
