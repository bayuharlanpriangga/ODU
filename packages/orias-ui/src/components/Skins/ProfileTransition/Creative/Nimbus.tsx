import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from '../shared';

export function NimbusEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Massive Glowing Orias 4-Color Rainbow Arch */}
      <g className={`orias-pe-center ${loopCls}`}>
        <path d="M 60 465 A 440 340 0 0 1 940 465" fill="none" stroke="#7C5CFF" strokeWidth="26" opacity="0.75" />
        <path d="M 92 465 A 408 312 0 0 1 908 465" fill="none" stroke="#38BDF8" strokeWidth="24" opacity="0.82" />
        <path d="M 124 465 A 376 284 0 0 1 876 465" fill="none" stroke="#FFD426" strokeWidth="20" opacity="0.88" />
        <path d="M 152 465 A 348 258 0 0 1 848 465" fill="none" stroke="#FFFFFF" strokeWidth="10" opacity="0.9" />
      </g>

      {/* Lush Billowy Pearlescent Clouds Rolling Across Bottom */}
      <path
        d="M -40 560 L -40 420 Q 95 310 230 400 Q 370 295 510 390 Q 650 300 790 395 Q 915 315 1040 405 L 1040 560 Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
        stroke="#5B21B6"
        strokeWidth="4.5"
        className={`orias-pe-surge ${loopCls}`}
      />

      {/* 24 Rising Pastel Twilight Stars & Mini Moons */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 150}
          r={(i % 2 === 0 ? 18 : 12) * p.s}
          fill={i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#FFFFFF' : '#93D2FF'}
          stroke="#5227CC"
          strokeWidth={1.6}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
