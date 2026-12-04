import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function EclipseEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-sup`} cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#090417" stopOpacity="0.96" />
          <stop offset="36%" stopColor="#090417" stopOpacity="0.92" />
          <stop offset="44%" stopColor="#FFD426" stopOpacity="0.96" />
          <stop offset="62%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3B159E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dramatic Obsidian Eclipse Supernova + Blinding Diamond-Ring Flare */}
      <rect width="1000" height="540" fill={`url(#${uid}-sup)`} className={`orias-pe-center ${loopCls}`} />

      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 260)">
          <path d="M -290 -30 Q -110 -200 175 -135 Q 320 -65 305 62 Q 160 -86 -95 -84 Z" fill="#F59E0B" opacity="0.72" />
          <path d="M 280 42 Q 105 208 -182 142 Q -310 72 -280 -48 Q -142 90 112 88 Z" fill="#FFD426" opacity="0.65" />
          <circle r="142" fill="#090417" stroke="#FFD426" strokeWidth="14" />
          <Star4 cx={102} cy={-100} r={74} fill="#FFFDF0" stroke="#F59E0B" strokeWidth={3} />
        </g>
      </g>

      {/* 24 Shooting Solar Corona Embers */}
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y + 150}
          r={(i % 2 === 0 ? 9 : 6) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#FFFDF0'}
          stroke="#7C2D12"
          strokeWidth="1.6"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
