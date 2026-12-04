import type { ReactNode } from 'react';
import { RICH_PARTICLES, type EffectArtProps } from '../shared';

export function VanguardEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Dual Holographic Cyber Laser Scanlines */}
      <g className={`orias-pe-scan ${loopCls}`}>
        <rect x="0" y="0" width="1000" height="10" fill="#38BDF8" />
        <rect x="0" y="10" width="1000" height="92" fill="#38BDF8" fillOpacity="0.22" />
      </g>
      <rect x="-120" y="0" width="180" height="540" fill="#7C5CFF" fillOpacity="0.22" className={`orias-pe-sweep ${loopCls}`} />

      {/* 4 Armored HUD Corner Brackets Snapping Inward */}
      <g className={`orias-pe-center ${loopCls}`} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 48 150 L 48 48 L 150 48" stroke="#38BDF8" />
        <path d="M 952 150 L 952 48 L 850 48" stroke="#38BDF8" />
        <path d="M 48 390 L 48 492 L 150 492" stroke="#7C5CFF" />
        <path d="M 952 390 L 952 492 L 850 492" stroke="#7C5CFF" />
      </g>

      {/* Giant Locking Hexagonal Radar Reticle */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 265)">
          <circle r="195" fill="none" stroke="#38BDF8" strokeWidth="7" strokeDasharray="58 24 16 24" />
          <circle r="145" fill="none" stroke="#7C5CFF" strokeWidth="6" strokeDasharray="32 16" />
          <polygon points="0,-118 102,-59 102,59 0,118 -102,59 -102,-59" fill="#38BDF8" fillOpacity="0.16" stroke="#FFD426" strokeWidth="6" />
          <line x1="-220" y1="0" x2="-125" y2="0" stroke="#FFD426" strokeWidth="5" />
          <line x1="125" y1="0" x2="220" y2="0" stroke="#FFD426" strokeWidth="5" />
        </g>
      </g>

      {/* Floating Telemetry Glitch Bars */}
      {RICH_PARTICLES.slice(0, 12).map((p, i) => (
        <rect
          key={i}
          x={p.x}
          y={p.y + 120}
          width={36 * p.s}
          height="7"
          rx="3"
          fill={i % 2 === 0 ? '#38BDF8' : '#FFD426'}
          className={`orias-pe-bolt ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
