import type { ReactNode } from 'react';
import { ThickBezel, type FrameArtProps } from '../shared';

export function TideArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ocean`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="48%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-wave`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-ocean)`} outline="#0C2D57" width={7.8} />

      {/* Dual counter-flowing ocean water streams swirling around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="3"
        strokeDasharray="44 40 16 40"
        strokeLinecap="round"
        opacity="0.92"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="56.5"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.8"
        strokeDasharray="24 52"
        strokeLinecap="round"
        opacity="0.78"
        className={animated ? 'orias-fx-energy-flow-rev' : undefined}
      />

      {/* Surging & rolling left curling wave crest */}
      <g className={animated ? 'orias-fx-wave-l' : undefined}>
        <path
          d="M 48 129 C 22 121 7 95 11 66 C 14 48 25 41 32 49 C 25 53 22 64 26 76 C 32 95 45 112 64 121 Z"
          fill={`url(#${uid}-wave)`}
          stroke="#0C2D57"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M 17 65 C 17 56 22 50 28 50" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Surging & rolling right curling wave crest */}
      <g className={animated ? 'orias-fx-wave-r' : undefined}>
        <path
          d="M 100 129 C 126 121 141 95 137 66 C 134 48 123 41 116 49 C 123 53 126 64 122 76 C 116 95 103 112 84 121 Z"
          fill={`url(#${uid}-wave)`}
          stroke="#0C2D57"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M 131 65 C 131 56 126 50 120 50" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Rising & wobbling translucent ocean bubbles floating up from the waves */}
      <g className={animated ? 'orias-fx-bubble-1' : undefined}>
        <circle cx="20" cy="46" r="5" fill="#E0F2FE" stroke="#0C2D57" strokeWidth="1.3" />
        <circle cx="18.6" cy="44.6" r="1.5" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-fx-bubble-2' : undefined}>
        <circle cx="128" cy="46" r="4.6" fill="#BAE6FD" stroke="#0C2D57" strokeWidth="1.3" />
        <circle cx="126.8" cy="44.8" r="1.4" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-fx-bubble-3' : undefined}>
        <circle cx="34" cy="34" r="3.4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.1" />
      </g>
      <g className={animated ? 'orias-fx-bubble-1' : undefined}>
        <circle cx="116" cy="34" r="3.2" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.1" />
      </g>

      {/* Bottom golden scallop/shell crest */}
      <path d="M 60 126 Q 74 117 88 126 L 81 136 Q 74 139 67 136 Z" fill="#FFD426" stroke="#0C2D57" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="74" y1="122" x2="74" y2="136" stroke="#0C2D57" strokeWidth="1.2" />
      <line x1="67" y1="125" x2="71" y2="135" stroke="#0C2D57" strokeWidth="1.1" />
      <line x1="81" y1="125" x2="77" y2="135" stroke="#0C2D57" strokeWidth="1.1" />
    </>
  );
}
