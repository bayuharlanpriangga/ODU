import { useMemo } from 'react';
import { generateMeteorTrails } from '../../lib/utils/Backgrounds/background';
import type { BackgroundLayerProps } from './shared';

export function MeteorShowerBg({ isTwilight, animated }: BackgroundLayerProps) {
  const meteors = useMemo(() => generateMeteorTrails(11, 7741), []);

  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: isTwilight
            ? 'radial-gradient(ellipse 72% 55% at 75% 15%, rgba(73,166,242,0.24), transparent 68%)'
            : 'radial-gradient(ellipse 72% 55% at 75% 15%, rgba(147,210,255,0.34), transparent 68%), radial-gradient(ellipse 58% 48% at 15% 85%, rgba(124,90,240,0.18), transparent 70%)',
        }}
      />
      {meteors.map((m) => (
        <div
          key={m.id}
          className={`absolute ${animated ? 'orias-bg-meteor' : ''}`}
          style={{
            left: `${m.leftPct}%`,
            top: `${m.topPct}%`,
            width: `${m.lengthPx}px`,
            height: '2.5px',
            borderRadius: '999px',
            transform: 'rotate(-34deg)',
            background: `linear-gradient(90deg, ${m.color} 0%, rgba(255,255,255,0.85) 14%, transparent 100%)`,
            boxShadow: `0 0 12px ${m.color}`,
            animationDelay: `${m.delaySec}s`,
            animationDuration: `${m.durationSec}s`,
          }}
        >
          <span
            className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white"
            style={{ boxShadow: `0 0 10px ${m.color}` }}
          />
        </div>
      ))}
    </>
  );
}
