import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function SeraphEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Volumetric Heavenly Sunbeams */}
      <g className={`orias-pe-center ${loopCls}`}>
        <polygon points="180,0 380,0 140,540 -40,540" fill="#FFFDF0" opacity="0.28" />
        <polygon points="440,0 640,0 440,540 240,540" fill="#FFFFFF" opacity="0.32" />
        <polygon points="720,0 920,0 740,540 540,540" fill="#FFFDF0" opacity="0.26" />
      </g>

      {/* Monumental 4-Tier Pearlescent Angelic Wings Unfurling Across Entire Card */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <path d="M 480 265 C 340 110 130 95 65 185 C 125 255 265 280 445 295 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 455 305 C 295 275 150 305 165 375 C 220 415 335 395 450 355 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="4" strokeLinejoin="round" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <path d="M 520 265 C 660 110 870 95 935 185 C 875 255 735 280 555 295 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 545 305 C 705 275 850 305 835 375 C 780 415 665 395 550 355 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="4" strokeLinejoin="round" />
      </g>

      {/* Blazing Golden Angel Halo Overhead */}
      <g className={`orias-pe-center ${loopCls}`}>
        <ellipse cx="500" cy="115" rx="138" ry="34" fill="none" stroke="#3B2100" strokeWidth="16" />
        <ellipse cx="500" cy="115" rx="138" ry="34" fill="none" stroke="#FFD426" strokeWidth="10" />
        <Star4 cx={500} cy={275} r={44} fill="#FFD426" stroke="#3B159E" strokeWidth={3} />
      </g>

      {/* 24 Drifting Luminous Angel Feathers */}
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M ${p.x} ${p.y} C ${p.x - 24} ${p.y - 10} ${p.x - 26} ${p.y + 14} ${p.x - 3} ${p.y + 22} C ${p.x + 18} ${p.y + 18} ${p.x + 22} ${p.y + 5} ${p.x} ${p.y} Z`}
          fill={i % 2 === 0 ? '#FFFFFF' : '#E0F2FE'}
          stroke="#3B159E"
          strokeWidth="2.2"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
