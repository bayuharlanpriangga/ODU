import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function SakuraEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Sweeping Rose-Gold Sakura Wind Ribbons */}
      <g className={`orias-pe-sweep ${loopCls}`}>
        <path d="M -160 120 Q 120 260 440 160 T 980 280" fill="none" stroke="#FBCFE8" strokeWidth="18" strokeLinecap="round" opacity="0.6" />
        <path d="M -120 340 Q 220 220 560 360 T 1040 240" fill="none" stroke="#F472B6" strokeWidth="12" strokeLinecap="round" opacity="0.52" />
      </g>

      {/* Dense Storm of 24 Layered 5-Petal Blossoms & Tumbling Cherry Petals */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-fall-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 3 === 0 ? (
            <g transform={`translate(${p.x} ${p.y}) scale(${p.s * 1.15})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <path
                  key={deg}
                  d="M 0 -3 C -8 -13 -9 -24 0 -28 C 9 -24 8 -13 0 -3 Z"
                  fill="#FCE7F3"
                  stroke="#9D174D"
                  strokeWidth="2"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle r="5.5" fill="#FFD426" stroke="#9D174D" strokeWidth="1.4" />
            </g>
          ) : (
            <path
              d={`M ${p.x} ${p.y} C ${p.x - 18} ${p.y - 10} ${p.x - 20} ${p.y + 14} ${p.x - 2} ${p.y + 24} C ${p.x + 14} ${p.y + 18} ${p.x + 16} ${p.y + 5} ${p.x} ${p.y} Z`}
              fill={i % 2 === 0 ? '#FBCFE8' : '#F472B6'}
              stroke="#9D174D"
              strokeWidth="2"
            />
          )}
        </g>
      ))}
    </>
  );
}
