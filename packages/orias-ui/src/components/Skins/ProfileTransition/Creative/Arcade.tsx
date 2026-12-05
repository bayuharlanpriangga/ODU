import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function ArcadeEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Retro Stepped 8-Bit Curtain Wipe + Glowing Neon Synthwave Grid */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g stroke="#38BDF8" strokeWidth="3" strokeOpacity="0.55">
          {[320, 365, 415, 470].map((y) => (
            <line key={y} x1="0" y1={y} x2="1000" y2={y} />
          ))}
        </g>
        {/* Giant Chunky 8-Bit Pixel Crown Starburst */}
        <g transform="translate(500 245)">
          <rect x="-155" y="-115" width="310" height="230" fill="none" stroke="#FFD426" strokeWidth="8" strokeDasharray="24 16" />
          <path
            d="M -110 58 L -110 -34 L -66 -34 L -66 10 L -22 10 L -22 -64 L 22 -64 L 22 10 L 66 10 L 66 -34 L 110 -34 L 110 58 Z"
            fill="#FFD426"
            stroke="#140A38"
            strokeWidth="7"
            strokeLinejoin="miter"
          />
          <rect x="-16" y="-8" width="32" height="32" fill="#5227CC" />
        </g>
      </g>

      {/* 24 Rising Stepped 8-Bit Pixel Blocks, Coins & XP Gems */}
      {RICH_PARTICLES.map((p, i) => (
        <rect
          key={i}
          x={p.x}
          y={p.y + 165}
          width={(i % 2 === 0 ? 26 : 18) * p.s}
          height={(i % 2 === 0 ? 26 : 18) * p.s}
          fill={i % 4 === 0 ? '#FFD426' : i % 4 === 1 ? '#38BDF8' : i % 4 === 2 ? '#34D399' : '#F472B6'}
          stroke="#140A38"
          strokeWidth="3.5"
          className={`orias-pe-pixel ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
