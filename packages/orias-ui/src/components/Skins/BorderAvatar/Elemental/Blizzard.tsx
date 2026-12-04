import type { ReactNode } from 'react';
import { SPIN_CENTER, ThickBezel, type FrameArtProps } from '../shared';

export function BlizzardArt({ uid, animated }: FrameArtProps): ReactNode {
  // Pure coordinate snowflakes (NO conflicting CSS transform on translate groups!)
  const flakes = [
    { x: 20, y: 34, r: 8, cls: 'orias-fx-snow-1' },
    { x: 128, y: 36, r: 8, cls: 'orias-fx-snow-2' },
    { x: 16, y: 102, r: 7, cls: 'orias-fx-snow-3' },
    { x: 132, y: 100, r: 7.5, cls: 'orias-fx-snow-1' },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-blz-ice`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0C4A6E" />
          <stop offset="35%" stopColor="#38BDF8" />
          <stop offset="70%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${uid}-blz-spike`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* Massive razor-sharp frostbite icicle crown & crystalline ice spikes around rim */}
      <g>
        <polygon points="74,1 83,22 65,22" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        <polygon points="55,6 66,24 51,26" fill="#E0F2FE" stroke="#0C4A6E" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="93,6 97,26 82,24" fill="#E0F2FE" stroke="#0C4A6E" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Left & right frost crystal blades */}
        <polygon points="3,74 22,64 22,84" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        <polygon points="145,74 126,64 126,84" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        {/* Hanging icicle daggers at bottom */}
        <polygon points="74,146 82,124 66,124" fill={`url(#${uid}-blz-spike)`} stroke="#0C4A6E" strokeWidth="1.7" strokeLinejoin="round" />
        <polygon points="56,140 65,123 53,121" fill="#BAE6FD" stroke="#0C4A6E" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="92,140 95,121 83,123" fill="#BAE6FD" stroke="#0C4A6E" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      {/* Dead-center spinning snowdrift lace ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="63" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
      </g>

      <ThickBezel outline="#0C4A6E" strokeUrl={`url(#${uid}-blz-ice)`} innerGleam="#FFFFFF" width={8.2} />

      {/* Howling arctic blizzard frost stream */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeDasharray="34 46"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* Sculpted 6-point snowflakes positioned directly via coordinates (NEVER overridden!) */}
      {flakes.map((f, idx) => (
        <g key={idx} className={animated ? f.cls : undefined}>
          <line x1={f.x - f.r} y1={f.y} x2={f.x + f.r} y2={f.y} stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={f.x} y1={f.y - f.r} x2={f.x} y2={f.y + f.r} stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={f.x - f.r * 0.7} y1={f.y - f.r * 0.7} x2={f.x + f.r * 0.7} y2={f.y + f.r * 0.7} stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <line x1={f.x + f.r * 0.7} y1={f.y - f.r * 0.7} x2={f.x - f.r * 0.7} y2={f.y + f.r * 0.7} stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx={f.x} cy={f.y} r="2.2" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1" />
        </g>
      ))}
    </>
  );
}
