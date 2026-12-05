import type { ReactNode } from 'react';
import { SPIN_CENTER, ThickBezel, type FrameArtProps } from '../shared';

export function PlasmaArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-pls-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09071C" />
          <stop offset="34%" stopColor="#06B6D4" />
          <stop offset="68%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#09071C" />
        </linearGradient>
      </defs>

      {/* High-speed dead-center electromagnetic containment arc */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#22D3EE" strokeWidth="3.2" strokeDasharray="28 18 10 18" strokeLinecap="round" />
        <circle cx="74" cy="74" r="60" fill="none" stroke="#E879F9" strokeWidth="2" strokeDasharray="16 28" strokeLinecap="round" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-pls-ring)`} outline="#07051A" width={8.4} innerGleam="#A5F3FC" />

      {/* Overcharged plasma bolt discharges top, bottom, left, right */}
      <g className={animated ? 'orias-fx-zap-1' : undefined}>
        <path d="M 14 54 L 4 38 L 19 36 L 12 18 L 30 30 L 24 44" fill="none" stroke="#22D3EE" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 134 94 L 144 110 L 129 112 L 136 130 L 118 118 L 124 104" fill="none" stroke="#E879F9" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className={animated ? 'orias-fx-zap-2' : undefined}>
        <path d="M 134 54 L 144 38 L 129 36 L 136 18 L 118 30" fill="none" stroke="#F0ABFC" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 14 94 L 4 110 L 19 112 L 12 130 L 30 118" fill="none" stroke="#67E8F9" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Armored Tesla Emitter Coils at 4 cardinal points */}
      {[
        { x: 74, y: 12, c: '#22D3EE' },
        { x: 136, y: 74, c: '#E879F9' },
        { x: 74, y: 136, c: '#22D3EE' },
        { x: 12, y: 74, c: '#E879F9' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="7" fill="#09071C" stroke={n.c} strokeWidth="2.2" />
          <circle cx={n.x} cy={n.y} r="3.2" fill="#FFFFFF" />
        </g>
      ))}
    </>
  );
}
