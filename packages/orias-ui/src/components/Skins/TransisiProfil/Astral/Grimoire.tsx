import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function GrimoireEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Giant Arcane Octagram & Hexagram Conjuration Circle */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 265)">
          <circle r="218" fill="#5227CC" fillOpacity="0.16" stroke="#93D2FF" strokeWidth="8" />
          <circle r="192" fill="none" stroke="#FFD426" strokeWidth="4.5" strokeDasharray="16 14" />
          <polygon points="0,-212 150,-150 212,0 150,150 0,212 -150,150 -212,0 -150,-150" fill="none" stroke="#C4B5FD" strokeWidth="5.5" />
          <polygon points="0,-212 150,-150 212,0 150,150 0,212 -150,150 -212,0 -150,-150" fill="none" stroke="#93D2FF" strokeWidth="4" transform="rotate(22.5)" />
          <polygon points="0,-138 120,70 -120,70" fill="none" stroke="#FFD426" strokeWidth="4.5" />
          <polygon points="0,138 120,-70 -120,-70" fill="none" stroke="#FFFFFF" strokeWidth="4" />
          <Star4 cx={0} cy={0} r={44} fill="#FFD426" stroke="#1E1148" strokeWidth={3} />
        </g>
      </g>

      {/* 4 Giant Crystal Rune Monoliths erupting from left & right */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="95,125 142,245 95,380 48,245" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4" />
        <polygon points="95,135 95,368 58,245" fill="#FFFFFF" opacity="0.3" />
        <Star4 cx={95} cy={245} r={18} fill="#FFD426" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="905,125 952,245 905,380 858,245" fill="#38BDF8" stroke="#1E1148" strokeWidth="4" />
        <polygon points="905,135 905,368 868,245" fill="#FFFFFF" opacity="0.32" />
        <Star4 cx={905} cy={245} r={18} fill="#FFD426" />
      </g>

      {/* 24 Rising Glowing Spell Runes & Mana Orbs */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 2 === 0 ? (
            <polygon
              points={`${p.x},${p.y + 150} ${p.x + 11},${p.y + 166} ${p.x},${p.y + 182} ${p.x - 11},${p.y + 166}`}
              fill="#93D2FF"
              stroke="#1E1148"
              strokeWidth="2"
            />
          ) : (
            <Star4 cx={p.x} cy={p.y + 160} r={13 * p.s} fill="#FFD426" />
          )}
        </g>
      ))}
    </>
  );
}
