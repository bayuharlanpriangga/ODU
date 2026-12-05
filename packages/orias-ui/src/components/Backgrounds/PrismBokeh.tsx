import { useMemo } from 'react';
import { generateBokehOrbs } from '../../lib/utils/Backgrounds/background';
import type { BackgroundLayerProps } from './shared';

export function PrismBokehBg({ animated }: BackgroundLayerProps) {
  const bokehOrbs = useMemo(() => generateBokehOrbs(11, 5519), []);

  return (
    <>
      {bokehOrbs.map((orb) => (
        <div
          key={orb.id}
          className={`absolute rounded-full backdrop-blur-[2px] ${animated ? 'orias-bg-bokeh-float' : ''}`}
          style={{
            left: `${orb.leftPct}%`,
            top: `${orb.topPct}%`,
            width: `${orb.sizePx}px`,
            height: `${orb.sizePx}px`,
            background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.68), ${orb.color} 68%, transparent 100%)`,
            border: `1.5px solid ${orb.borderColor}`,
            animationDelay: `${orb.delaySec}s`,
            animationDuration: `${orb.durationSec}s`,
          }}
        />
      ))}
    </>
  );
}
