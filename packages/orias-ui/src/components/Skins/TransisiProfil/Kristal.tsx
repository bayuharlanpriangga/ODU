import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from './shared';

export function MonarchEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-curt`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#28116B" stopOpacity="0.88" />
          <stop offset="70%" stopColor="#5227CC" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#FFD426" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Royal Amethyst-Gold Curtains Parting Left & Right */}
      <path d="M 0 0 L 520 0 Q 430 270 500 540 L 0 540 Z" fill={`url(#${uid}-curt)`} className={`orias-pe-curtain-l ${loopCls}`} />
      <path d="M 1000 0 L 480 0 Q 570 270 500 540 L 1000 540 Z" fill={`url(#${uid}-curt)`} className={`orias-pe-curtain-r ${loopCls}`} />

      {/* Descending Grand 5-Spire Monarch Crown Crest */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 265)">
          <circle r="158" fill="#FFD426" fillOpacity="0.16" stroke="#FFD426" strokeWidth="5" strokeDasharray="24 18" />
          <polygon points="-124,36 -160,-58 -82,-12" fill="#93D2FF" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="124,36 160,-58 82,-12" fill="#93D2FF" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="-84,26 -106,-96 -32,-16" fill="#FFD426" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="84,26 106,-96 32,-16" fill="#FFD426" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="-54,28 0,-128 54,28 0,48" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M -118 28 Q 0 -10 118 28 L 104 62 Q 0 32 -104 62 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
          <Star4 cx={0} cy={-26} r={26} fill="#FFFDF0" stroke="#1E1148" strokeWidth={2} />
        </g>
      </g>

      {/* 24 Cascading Royal Diamonds & Golden Gems */}
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 16} ${p.x + 12},${p.y} ${p.x},${p.y + 16} ${p.x - 12},${p.y}`}
          fill={i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#93D2FF' : '#E9E0FF'}
          stroke="#1E1148"
          strokeWidth="2"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function GlacierEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Sweeping Arctic Aurora Wave */}
      <path
        d="M -180 0 L 280 0 C 440 160 220 340 420 540 L -180 540 Z"
        fill="#67E8F9"
        fillOpacity="0.42"
        className={`orias-pe-sweep ${loopCls}`}
      />

      {/* Jagged Glacial Ice Crystal Spires Erupting Inward From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="0,540 0,160 155,270 95,360 210,450 110,540" fill="#BAE6FD" fillOpacity="0.88" stroke="#10366E" strokeWidth="4" />
        <polygon points="0,160 72,270 0,340" fill="#FFFFFF" opacity="0.6" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="1000,540 1000,160 845,270 905,360 790,450 890,540" fill="#7DD3FC" fillOpacity="0.88" stroke="#10366E" strokeWidth="4" />
        <polygon points="1000,160 928,270 1000,340" fill="#FFFFFF" opacity="0.55" />
      </g>

      {/* Center Expanding 6-Point Crystal Snowflake Mandala */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 255)">
          {[0, 60, 120].map((deg) => (
            <line key={deg} x1="-155" y1="0" x2="155" y2="0" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" transform={`rotate(${deg})`} />
          ))}
          <polygon points="0,-105 90,-52 90,52 0,105 -90,52 -90,-52" fill="#E0F2FE" fillOpacity="0.32" stroke="#FFFFFF" strokeWidth="5" />
        </g>
      </g>

      {/* Dense Blizzard of 24 Falling Snowflakes & Ice Shards */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={(i % 2 === 0 ? 18 : 12) * p.s}
          fill={i % 2 === 0 ? '#FFFFFF' : '#BAE6FD'}
          stroke="#1D4ED8"
          strokeWidth={1.8}
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function ChampionEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Grand Stadium Spotlight Flash + Expanding Golden Trophy Ring */}
      <g className={`orias-pe-center ${loopCls}`}>
        <polygon points="120,540 380,0 560,0 260,540" fill="#FFD426" opacity="0.22" />
        <polygon points="880,540 620,0 440,0 740,540" fill="#FFFDF0" opacity="0.22" />
        <g transform="translate(500 255)">
          <circle r="172" fill="none" stroke="#FFD426" strokeWidth="10" strokeDasharray="34 20" />
          <Star4 cx={0} cy={-16} r={76} fill="#FFD426" stroke="#3B2100" strokeWidth={4} />
          <Star4 cx={-124} cy={28} r={38} fill="#FFE566" stroke="#3B2100" strokeWidth={3} />
          <Star4 cx={124} cy={28} r={38} fill="#FFE566" stroke="#3B2100" strokeWidth={3} />
          <path d="M -165 112 L -96 74 L 96 74 L 165 112 L 135 162 L 0 130 L -135 162 Z" fill="#5227CC" stroke="#FFD426" strokeWidth="5" strokeLinejoin="round" />
        </g>
      </g>

      {/* Explosive Shower of 24 Celebration Stars & Royal Confetti */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-fall-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 2 === 0 ? (
            <Star4 cx={p.x} cy={p.y} r={18 * p.s} fill="#FFD426" stroke="#3B2100" strokeWidth={1.8} />
          ) : (
            <rect
              x={p.x}
              y={p.y}
              width={22 * p.s}
              height={11 * p.s}
              rx="3"
              fill={i % 3 === 0 ? '#7C5CFF' : '#93D2FF'}
              stroke="#1E1148"
              strokeWidth="1.8"
            />
          )}
        </g>
      ))}
    </>
  );
}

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

export function GeodeEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Massive Jagged Amethyst & Cyan Quartz Spires Erupting From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="-10,540 55,150 185,245 145,540" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="55,150 75,540 -10,540" fill="#FFFFFF" opacity="0.28" />
        <polygon points="120,540 230,270 325,355 265,540" fill="#38BDF8" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="0,280 95,120 155,195 45,320" fill="#FFD426" stroke="#1E1148" strokeWidth="3.5" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="1010,540 945,150 815,245 855,540" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="945,150 925,540 1010,540" fill="#FFFFFF" opacity="0.28" />
        <polygon points="880,540 770,270 675,355 735,540" fill="#38BDF8" stroke="#1E1148" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="1000,280 905,120 845,195 955,320" fill="#FFD426" stroke="#1E1148" strokeWidth="3.5" />
      </g>

      {/* Shattering Center Crystal Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <polygon points="500,82 652,175 618,365 500,445 382,365 348,175" fill="#8B5CF6" fillOpacity="0.16" stroke="#FFD426" strokeWidth="6" />
      </g>

      {/* 24 Soaring Faceted Crystal Shards */}
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y + 165} ${p.x + 16 * p.s},${p.y + 135} ${p.x + 30 * p.s},${p.y + 170} ${p.x + 12 * p.s},${p.y + 195}`}
          fill={i % 3 === 0 ? '#8B5CF6' : i % 3 === 1 ? '#38BDF8' : '#FFD426'}
          stroke="#1E1148"
          strokeWidth="2.4"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
