import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from './shared';

export function OrbitEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-comet`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5227CC" stopOpacity="0" />
          <stop offset="45%" stopColor="#93D2FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      {/* Expanding triple 3D prism orbital shockwaves */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <ellipse cx="500" cy="260" rx="430" ry="128" fill="none" stroke="#FFD426" strokeWidth="9" transform="rotate(-18 500 260)" />
        <ellipse cx="500" cy="260" rx="355" ry="102" fill="none" stroke="#93D2FF" strokeWidth="6" transform="rotate(14 500 260)" />
        <ellipse cx="500" cy="260" rx="260" ry="75" fill="none" stroke="#7C5CFF" strokeWidth="5" strokeDasharray="24 18" transform="rotate(-8 500 260)" />
      </g>

      {/* 4 Massive blazing shooting prism comets streaking across entire profile */}
      {[
        [180, 95, 0],
        [440, 55, 0.14],
        [120, 260, 0.22],
        [360, 220, 0.3],
      ].map(([x, y, d], i) => (
        <g key={i} className={`orias-pe-comet ${loopCls}`} style={{ animationDelay: `${d}s` }}>
          <line x1={x - 190} y1={y - 76} x2={x + 40} y2={y + 16} stroke={`url(#${uid}-comet)`} strokeWidth={i % 2 === 0 ? 12 : 8} strokeLinecap="round" />
          <line x1={x - 110} y1={y - 44} x2={x + 40} y2={y + 16} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <Star4 cx={x + 40} cy={y + 16} r={i % 2 === 0 ? 22 : 16} fill="#FFD426" stroke="#1E1148" strokeWidth={2} />
        </g>
      ))}

      {/* 24 Bursting cosmic stars & diamond stardust */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 140}
          r={(i % 3 === 0 ? 16 : 10) * p.s}
          fill={i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#93D2FF' : '#FFFFFF'}
          stroke="#431BA8"
          strokeWidth={1.4}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function AstrolabeEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="50%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
      </defs>

      {/* Flashing golden constellation web across entire card */}
      <g className={`orias-pe-center ${loopCls}`} stroke="#FFD426" strokeWidth="2.4" strokeOpacity="0.72" fill="none">
        <polyline points="80,140 220,75 370,185 500,90 650,195 810,85 930,175" />
        <polyline points="110,410 270,335 420,435 585,330 740,425 900,340" />
      </g>

      {/* Monumental 3-Tier Golden Brass Astrolabe Seal */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 265)">
          <circle r="215" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="9" />
          <circle r="185" fill="none" stroke="#93D2FF" strokeWidth="3.5" strokeDasharray="14 10" />
          <circle r="130" fill="none" stroke="#FFD426" strokeWidth="5.5" />
          <polygon points="0,-210 148,0 0,210 -148,0" fill="none" stroke="#FFD426" strokeWidth="3.5" />
          <polygon points="0,-210 148,0 0,210 -148,0" fill="none" stroke="#93D2FF" strokeWidth="3" transform="rotate(45)" />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="0"
              y1={deg % 30 === 0 ? -215 : -205}
              x2="0"
              y2="-188"
              stroke={deg % 30 === 0 ? '#FFD426' : '#93D2FF'}
              strokeWidth={deg % 30 === 0 ? 4 : 1.8}
              transform={`rotate(${deg})`}
            />
          ))}
          <Star4 cx={0} cy={0} r={42} fill="#FFD426" stroke="#1E1148" strokeWidth={2.8} />
        </g>
      </g>

      {/* Twin crescent moons erupting from flanks */}
      <path d="M 110 180 A 56 56 0 1 0 175 262 A 42 42 0 1 1 110 180 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="3.2" className={`orias-pe-erupt-l ${loopCls}`} />
      <path d="M 890 180 A 56 56 0 1 1 825 262 A 42 42 0 1 0 890 180 Z" fill="#93D2FF" stroke="#1E1148" strokeWidth="3.2" className={`orias-pe-erupt-r ${loopCls}`} />

      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 130}
          r={12 * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#E0F2FE'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function GrimoireEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Giant Arcane Octagram & Hexagram Conjuration Circle */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 265)">
          <circle r="218" fill="#5227CC" fillOpacity="0.16" stroke="#93D2FF" strokeWidth="8" />
          <circle r="192" fill="none" stroke="#FFD426" strokeWidth="4.5" strokeDasharray="16 14" />
          <polygon points="0,-212 150,-150 212,0 150,150 0,212 -150,150 -212,0 -150,-150" fill="none" stroke="#C4B5FD" strokeWidth="5.5" />
          <polygon points="0,-212 150,-150 212,0 150,150 0,212 -150,150 -212,0 -150,-150" fill="none" stroke="#93D2FF" strokeWidth="4" transform="rotate(22.5)" />
          <polygon points="0,-138 120,70 -120,70" fill="none" stroke="#FFD426" strokeWidth="4.5" />
          <polygon points="0,138 120,-70 -120,-70" fill="none" stroke="#FFFFFF" strokeWidth="4" />
          <Star4 cx={0} cy={0} r={44} fill="#FFD426" stroke="#1E1148" strokeWidth={3} />
        </g>
      </g>

      {/* 4 Giant Crystal Rune Monoliths erupting from left & right */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="95,125 142,245 95,380 48,245" fill="#7C5CFF" stroke="#1E1148" strokeWidth="4" />
        <polygon points="95,135 95,368 58,245" fill="#FFFFFF" opacity="0.3" />
        <Star4 cx={95} cy={245} r={18} fill="#FFD426" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="905,125 952,245 905,380 858,245" fill="#38BDF8" stroke="#1E1148" strokeWidth="4" />
        <polygon points="905,135 905,368 868,245" fill="#FFFFFF" opacity="0.32" />
        <Star4 cx={905} cy={245} r={18} fill="#FFD426" />
      </g>

      {/* 24 Rising Glowing Spell Runes & Mana Orbs */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 2 === 0 ? (
            <polygon
              points={`${p.x},${p.y + 150} ${p.x + 11},${p.y + 166} ${p.x},${p.y + 182} ${p.x - 11},${p.y + 166}`}
              fill="#93D2FF"
              stroke="#1E1148"
              strokeWidth="2"
            />
          ) : (
            <Star4 cx={p.x} cy={p.y + 160} r={13 * p.s} fill="#FFD426" />
          )}
        </g>
      ))}
    </>
  );
}

export function SolsticeEffect({ loopCls }: EffectArtProps): ReactNode {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <>
      {/* Blinding 16-Ray Golden Sunburst Explosion */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 250)">
          {rays.map((deg) => (
            <polygon
              key={deg}
              points="0,-360 36,-90 -36,-90"
              fill={deg % 45 === 0 ? '#FFD426' : '#FFFDF0'}
              opacity={deg % 45 === 0 ? 0.65 : 0.4}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="118" fill="#FFD426" fillOpacity="0.4" stroke="#FFFDF0" strokeWidth="8" />
          <Star4 cx={0} cy={0} r={62} fill="#FFFDF0" stroke="#B45309" strokeWidth={3} />
        </g>
      </g>

      {/* 24 Rising Solar Sparks & Golden Diamonds */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 145}
          r={(i % 2 === 0 ? 18 : 11) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#FFFDF0'}
          stroke="#B45309"
          strokeWidth={1.6}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function EclipseEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-sup`} cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#090417" stopOpacity="0.96" />
          <stop offset="36%" stopColor="#090417" stopOpacity="0.92" />
          <stop offset="44%" stopColor="#FFD426" stopOpacity="0.96" />
          <stop offset="62%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3B159E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dramatic Obsidian Eclipse Supernova + Blinding Diamond-Ring Flare */}
      <rect width="1000" height="540" fill={`url(#${uid}-sup)`} className={`orias-pe-center ${loopCls}`} />

      <g className={`orias-pe-ring ${loopCls}`}>
        <g transform="translate(500 260)">
          <path d="M -290 -30 Q -110 -200 175 -135 Q 320 -65 305 62 Q 160 -86 -95 -84 Z" fill="#F59E0B" opacity="0.72" />
          <path d="M 280 42 Q 105 208 -182 142 Q -310 72 -280 -48 Q -142 90 112 88 Z" fill="#FFD426" opacity="0.65" />
          <circle r="142" fill="#090417" stroke="#FFD426" strokeWidth="14" />
          <Star4 cx={102} cy={-100} r={74} fill="#FFFDF0" stroke="#F59E0B" strokeWidth={3} />
        </g>
      </g>

      {/* 24 Shooting Solar Corona Embers */}
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y + 150}
          r={(i % 2 === 0 ? 9 : 6) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#FFFDF0'}
          stroke="#7C2D12"
          strokeWidth="1.6"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function YinYangEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <circle cx="500" cy="270" r="145" fill="#FFFFFF" stroke="#05040A" strokeWidth="6" opacity="0.92" />
        <path d="M 500 125 A 145 145 0 0 1 500 415 A 72.5 72.5 0 0 1 500 270 A 72.5 72.5 0 0 0 500 125 Z" fill="#05040A" opacity="0.94" />
        <circle cx="500" cy="197.5" r="24" fill="#05040A" />
        <circle cx="500" cy="342.5" r="24" fill="#FFFFFF" />
      </g>
      <circle cx="500" cy="270" r="185" stroke="#F59E0B" strokeWidth="6" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#1A1429' : '#FFFFFF'}
          stroke="#F59E0B"
          strokeWidth="1.5"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function ChronoEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <circle cx="500" cy="270" r="170" stroke="#F59E0B" strokeWidth="5" strokeDasharray="18 12" />
        <circle cx="500" cy="270" r="126" stroke="#93C5FD" strokeWidth="3" />
        <path d="M445 170 L555 170 L515 270 L555 370 L445 370 L485 270 Z" fill="#FEF3C7" fillOpacity="0.28" stroke="#FDE047" strokeWidth="4.5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill={i % 2 === 0 ? '#FDE047' : '#60A5FA'}
          stroke="#1E293B"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function CosmicEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <ellipse cx="500" cy="270" rx="260" ry="95" transform="rotate(-18 500 270)" stroke="#EC4899" strokeWidth="7" strokeDasharray="90 36" />
        <ellipse cx="500" cy="270" rx="195" ry="70" transform="rotate(24 500 270)" stroke="#38BDF8" strokeWidth="5" strokeDasharray="70 28" />
        <Star4 cx={500} cy={270} r={46} fill="#FEF08A" stroke="#7C3AED" strokeWidth={3} />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={9 * p.s}
          fill={['#F472B6', '#38BDF8', '#FDE047', '#C084FC'][i % 4]}
          stroke="#FFFFFF"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
