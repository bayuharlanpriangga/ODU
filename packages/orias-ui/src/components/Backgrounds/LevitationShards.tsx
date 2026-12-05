import { useId, useMemo } from 'react';
import { generateLevitationShards } from '../../lib/utils/Backgrounds/background';
import type { BackgroundLayerProps } from './shared';

function CrystalShardSvg({ tone }: { tone: 'amethyst' | 'ice' | 'citrine' }) {
  const uid = useId().replace(/:/g, '');
  const palette =
    tone === 'citrine'
      ? { left: '#FFF6B8', right: '#FFD426', deep: '#C99200', glow: 'rgba(255,212,38,0.34)' }
      : tone === 'ice'
        ? { left: '#E5F4FF', right: '#49A6F2', deep: '#0A549E', glow: 'rgba(73,166,242,0.34)' }
        : { left: '#E8DEFF', right: '#7C5AF0', deep: '#3B1899', glow: 'rgba(124,90,240,0.34)' };

  return (
    <svg width="74" height="114" viewBox="0 0 74 114" fill="none" className="overflow-visible">
      <defs>
        <radialGradient id={`${uid}-g`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.glow} />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <ellipse cx="37" cy="58" rx="34" ry="44" fill={`url(#${uid}-g)`} />
      <polygon
        points="37,6 14,44 22,86 37,108"
        fill={palette.left}
        stroke="#1A1429"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <polygon
        points="37,6 60,44 52,86 37,108"
        fill={palette.right}
        stroke="#1A1429"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <polygon points="22,86 37,72 52,86 37,108" fill={palette.deep} opacity="0.72" />
      <line x1="37" y1="10" x2="37" y2="102" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.7" />
      <path d="M23 42 L34 22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
    </svg>
  );
}

export interface LevitationShardsBgProps extends BackgroundLayerProps {
  parallaxX: number;
  parallaxY: number;
}

export function LevitationShardsBg({
  isTwilight,
  animated,
  parallaxX,
  parallaxY,
}: LevitationShardsBgProps) {
  const shards = useMemo(() => generateLevitationShards(4421), []);

  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: isTwilight
            ? 'radial-gradient(ellipse 35% 65% at 8% 50%, rgba(124,90,240,0.28), transparent 72%), radial-gradient(ellipse 35% 65% at 92% 50%, rgba(73,166,242,0.26), transparent 72%)'
            : 'radial-gradient(ellipse 35% 65% at 8% 50%, rgba(124,90,240,0.16), transparent 72%), radial-gradient(ellipse 35% 65% at 92% 50%, rgba(73,166,242,0.18), transparent 72%)',
        }}
      />
      {shards.map((sh) => {
        const depthMul = sh.scale;
        return (
          <div
            key={sh.id}
            className="absolute transition-transform duration-300 ease-out"
            style={{
              left: `${sh.xPct}%`,
              top: `${sh.yPct}%`,
              transform: `translate(${(parallaxX * depthMul).toFixed(1)}px, ${(parallaxY * depthMul).toFixed(1)}px) rotate(${sh.rotateDeg}deg) scale(${sh.scale})`,
            }}
          >
            <div
              className={animated ? 'orias-bg-shard-float' : ''}
              style={{
                animationDelay: `${sh.delaySec}s`,
                animationDuration: `${sh.durationSec}s`,
              }}
            >
              <CrystalShardSvg tone={sh.tone} />
            </div>
          </div>
        );
      })}
    </>
  );
}
