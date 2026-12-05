import { useMemo, type CSSProperties } from 'react';
import { generateRuneFlakes } from '../../lib/utils/Backgrounds/background';
import type { BackgroundLayerProps } from './shared';

export function ArcaneRuneSnowBg({ isTwilight, animated }: BackgroundLayerProps) {
  const runeFlakes = useMemo(() => generateRuneFlakes(24, 9183), []);

  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: isTwilight
            ? 'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(124,90,240,0.3), transparent 70%)'
            : 'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(147,210,255,0.28), transparent 70%)',
        }}
      />
      {runeFlakes.map((flake) => (
        <span
          key={flake.id}
          className={`absolute font-mono font-bold select-none ${
            animated ? 'orias-bg-rune-fall' : ''
          }`}
          style={
            {
              left: `${flake.leftPct}%`,
              top: animated ? '-10%' : `${(flake.id * 17) % 88}%`,
              fontSize: `${flake.sizePx}px`,
              color: flake.color,
              textShadow: `0 0 12px ${flake.color}`,
              animationDelay: `-${flake.delaySec}s`,
              animationDuration: `${flake.durationSec}s`,
              '--rune-sway': `${flake.swayPx}px`,
            } as CSSProperties
          }
        >
          {flake.glyph}
        </span>
      ))}
    </>
  );
}
