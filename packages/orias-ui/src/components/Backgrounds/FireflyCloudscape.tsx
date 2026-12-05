import { useMemo } from 'react';
import { generateFireflies } from '../../lib/utils/Backgrounds/background';
import type { BackgroundLayerProps } from './shared';

export function FireflyCloudscapeBg({ isTwilight, animated }: BackgroundLayerProps) {
  const fireflies = useMemo(() => generateFireflies(20, 6302), []);

  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: isTwilight
            ? 'linear-gradient(180deg, rgba(22,16,46,0) 0%, rgba(82,39,204,0.22) 68%, rgba(73,166,242,0.26) 100%)'
            : 'linear-gradient(180deg, rgba(244,245,248,0) 0%, rgba(229,244,255,0.55) 70%, rgba(239,234,254,0.7) 100%)',
        }}
      />
      {fireflies.map((fly) => (
        <span
          key={fly.id}
          className={`absolute rounded-full ${animated ? 'orias-bg-firefly' : ''}`}
          style={{
            left: `${fly.leftPct}%`,
            bottom: `${fly.bottomPct}%`,
            width: `${fly.sizePx}px`,
            height: `${fly.sizePx}px`,
            backgroundColor: fly.color,
            boxShadow: `0 0 14px 3px ${fly.color}`,
            animationDelay: `${fly.delaySec}s`,
            animationDuration: `${fly.durationSec}s`,
          }}
        />
      ))}
      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-[42%]"
      >
        <path
          d="M-40 260 L-40 165 C 40 95, 160 110, 230 148 C 310 68, 460 72, 540 138 C 630 62, 790 78, 860 142 C 950 82, 1110 92, 1240 160 L1240 260 Z"
          fill={isTwilight ? 'rgba(124,90,240,0.28)' : 'rgba(147,210,255,0.44)'}
        />
        <path
          d="M-40 260 L-40 198 C 80 135, 220 148, 310 185 C 420 125, 580 132, 670 182 C 780 120, 940 138, 1040 180 C 1115 148, 1190 160, 1240 190 L1240 260 Z"
          fill={isTwilight ? 'rgba(239,234,254,0.16)' : 'rgba(255,255,255,0.88)'}
        />
      </svg>
    </>
  );
}
