import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function GlacierEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Sweeping Arctic Aurora Wave */}
      <path
        d="M -180 0 L 280 0 C 440 160 220 340 420 540 L -180 540 Z"
        fill="#67E8F9"
        fillOpacity="0.42"
        className={`orias-pe-sweep ${loopCls}`}
      />

      {/* Jagged Glacial Ice Crystal Spires Erupting Inward From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="0,540 0,160 155,270 95,360 210,450 110,540" fill="#BAE6FD" fillOpacity="0.88" stroke="#10366E" strokeWidth="4" />
        <polygon points="0,160 72,270 0,340" fill="#FFFFFF" opacity="0.6" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="1000,540 1000,160 845,270 905,360 790,450 890,540" fill="#7DD3FC" fillOpacity="0.88" stroke="#10366E" strokeWidth="4" />
        <polygon points="1000,160 928,270 1000,340" fill="#FFFFFF" opacity="0.55" />
      </g>

      {/* Center Expanding 6-Point Crystal Snowflake Mandala */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 255)">
          {[0, 60, 120].map((deg) => (
            <line key={deg} x1="-155" y1="0" x2="155" y2="0" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" transform={`rotate(${deg})`} />
          ))}
          <polygon points="0,-105 90,-52 90,52 0,105 -90,52 -90,-52" fill="#E0F2FE" fillOpacity="0.32" stroke="#FFFFFF" strokeWidth="5" />
        </g>
      </g>

      {/* Dense Blizzard of 24 Falling Snowflakes & Ice Shards */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={(i % 2 === 0 ? 18 : 12) * p.s}
          fill={i % 2 === 0 ? '#FFFFFF' : '#BAE6FD'}
          stroke="#1D4ED8"
          strokeWidth={1.8}
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
