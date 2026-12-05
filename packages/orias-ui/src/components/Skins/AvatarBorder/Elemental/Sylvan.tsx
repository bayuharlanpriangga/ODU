import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from '../shared';

export function SylvanArt({ uid, animated }: FrameArtProps): ReactNode {
  const leafAngles = [152, 130, 108, 86, 64, 44];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-vine`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="52%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-vine)`} outline="#064E3B" width={7.4} />

      {/* Flowing emerald-mint mana pulse along enchanted vine ring */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#A7F3D0"
        strokeWidth="2.6"
        strokeDasharray="32 68"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Lush double-sided enchanted emerald & ice leaves */}
      {[-1, 1].map((side) => (
        <g key={side} transform={side === -1 ? 'translate(148 0) scale(-1 1)' : undefined}>
          {leafAngles.map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg} 74 74)`}>
              <path
                d="M 74 15 C 82 9 90 12 91 18.5 C 85 23 78.5 21 74 15 Z"
                fill={idx % 2 === 0 ? `url(#${uid}-leaf)` : '#67E8F9'}
                stroke="#064E3B"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 75 16.5 L 86 17.2" stroke="#FFFFFF" strokeWidth="1" opacity="0.55" />
              {idx % 2 === 1 && (
                <circle
                  cx="84.5"
                  cy="24"
                  r="3.4"
                  fill="#FFD426"
                  stroke="#064E3B"
                  strokeWidth="1.1"
                  className={animated ? 'orias-avframe-twinkle' : undefined}
                />
              )}
            </g>
          ))}
        </g>
      ))}

      {/* Wandering glowing golden fireflies weaving through leaves */}
      <circle cx="18" cy="52" r="3.4" fill="#FFD426" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-1' : undefined} />
      <circle cx="130" cy="48" r="3.6" fill="#FFF7B8" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-2' : undefined} />
      <circle cx="24" cy="108" r="3.2" fill="#A7F3D0" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-3' : undefined} />
      <circle cx="124" cy="102" r="3.2" fill="#FFD426" stroke="#064E3B" strokeWidth="0.9" className={animated ? 'orias-fx-firefly-1' : undefined} />

      {/* Rich bottom crystal-blossom bouquet */}
      <g>
        <circle cx="60" cy="129" r="6.8" fill="#E9E0FF" stroke="#1E1148" strokeWidth="1.45" />
        <circle cx="60" cy="129" r="2.6" fill="#FFD426" />
        <circle cx="88" cy="129" r="6.8" fill="#BAE6FD" stroke="#1E1148" strokeWidth="1.45" />
        <circle cx="88" cy="129" r="2.6" fill="#FFD426" />
        <circle cx="74" cy="132" r="8.2" fill="#FFFFFF" stroke="#1E1148" strokeWidth="1.6" />
        <circle cx="74" cy="132" r="3.4" fill="#FFD426" stroke="#1E1148" strokeWidth="0.9" />
      </g>

      <Star4 cx={74} cy={14.5} r={6.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
