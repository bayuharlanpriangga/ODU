import { useMemo } from 'react';
import { generateStarlightField } from '../../lib/utils/Backgrounds/background';
import type { BackgroundLayerProps } from './shared';

export function StarlightDriftBg({ isTwilight, animated }: BackgroundLayerProps) {
  const starField = useMemo(() => generateStarlightField(30, 2026), []);

  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: isTwilight
            ? 'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(124,90,240,0.28), transparent 72%)'
            : 'radial-gradient(ellipse 70% 60% at 22% 18%, rgba(147,210,255,0.26), transparent 65%), radial-gradient(ellipse 64% 58% at 80% 78%, rgba(124,90,240,0.18), transparent 68%)',
        }}
      />
      {starField.map((star) => (
        <div
          key={star.id}
          className={`absolute ${animated ? 'orias-bg-star-drift' : ''}`}
          style={{
            left: `${star.xPct}%`,
            top: `${star.yPct}%`,
            animationDelay: `${star.delaySec}s`,
            animationDuration: `${star.durationSec}s`,
          }}
        >
          {star.kind === 'star' ? (
            <svg width={star.size} height={star.size} viewBox="0 0 16 16" fill="none">
              <path d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z" fill={star.color} />
            </svg>
          ) : (
            <span
              className="block rounded-full"
              style={{
                width: star.size * 0.55,
                height: star.size * 0.55,
                backgroundColor: star.color,
                boxShadow: `0 0 10px ${star.color}`,
              }}
            />
          )}
        </div>
      ))}
    </>
  );
}
