import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function GeodeEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Massive Jagged Amethyst & Cyan Quartz Spires Erupting From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="-10,540 55,150 185,245 145,540" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="55,150 75,540 -10,540" fill="#FFFFFF" opacity="0.28" />
        <polygon points="120,540 230,270 325,355 265,540" fill="#38BDF8" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="0,280 95,120 155,195 45,320" fill="#FFD426" stroke="#1E1148" strokeWidth="3.5" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="1010,540 945,150 815,245 855,540" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="945,150 925,540 1010,540" fill="#FFFFFF" opacity="0.28" />
        <polygon points="880,540 770,270 675,355 735,540" fill="#38BDF8" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="1000,280 905,120 845,195 955,320" fill="#FFD426" stroke="#1E1148" strokeWidth="3.5" />
      </g>

      {/* Shattering Center Crystal Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <polygon points="500,82 652,175 618,365 500,445 382,365 348,175" fill="#8B5CF6" fillOpacity="0.16" stroke="#FFD426" strokeWidth="6" />
      </g>

      {/* 24 Soaring Faceted Crystal Shards */}
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y + 165} ${p.x + 16 * p.s},${p.y + 135} ${p.x + 30 * p.s},${p.y + 170} ${p.x + 12 * p.s},${p.y + 195}`}
          fill={i % 3 === 0 ? '#8B5CF6' : i % 3 === 1 ? '#38BDF8' : '#FFD426'}
          stroke="#1E1148"
          strokeWidth="2.4"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
