import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from './shared';

export function NekoEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Giant Cute Glowing Crystal Cat-Ear & Bell Emblem Popping at Center */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 250)">
          <path d="M -125 25 L -155 -115 L -40 -45 Z" fill="#7C3AED" stroke="#1E1148" strokeWidth="5" strokeLinejoin="round" />
          <path d="M -112 5 L -132 -84 L -58 -36 Z" fill="#FBCFE8" />
          <path d="M 125 25 L 155 -115 L 40 -45 Z" fill="#7C3AED" stroke="#1E1148" strokeWidth="5" strokeLinejoin="round" />
          <path d="M 112 5 L 132 -84 L 58 -36 Z" fill="#FBCFE8" />
          <circle cy="35" r="88" fill="#FBCFE8" fillOpacity="0.22" stroke="#FFD426" strokeWidth="7" strokeDasharray="24 16" />
          <circle cy="128" r="32" fill="#FFD426" stroke="#1E1148" strokeWidth="4.5" />
          <line x1="-26" y1="132" x2="26" y2="132" stroke="#1E1148" strokeWidth="3.5" />
        </g>
      </g>

      {/* 24 Cascading Cute Paw Prints, Golden Bells & Sparkle Stars */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 2 === 0 ? (
            <g transform={`translate(${p.x} ${p.y + 175}) scale(${p.s * 1.15})`}>
              <circle r="13" fill="#FBCFE8" stroke="#431BA8" strokeWidth="2.2" />
              <circle cx="-13" cy="-14" r="5" fill="#FBCFE8" stroke="#431BA8" strokeWidth="1.8" />
              <circle cx="0" cy="-19" r="5" fill="#FBCFE8" stroke="#431BA8" strokeWidth="1.8" />
              <circle cx="13" cy="-14" r="5" fill="#FBCFE8" stroke="#431BA8" strokeWidth="1.8" />
            </g>
          ) : (
            <Star4 cx={p.x} cy={p.y + 175} r={17 * p.s} fill={i % 3 === 0 ? '#FFD426' : '#93D2FF'} />
          )}
        </g>
      ))}
    </>
  );
}

export function SeraphEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Volumetric Heavenly Sunbeams */}
      <g className={`orias-pe-center ${loopCls}`}>
        <polygon points="180,0 380,0 140,540 -40,540" fill="#FFFDF0" opacity="0.28" />
        <polygon points="440,0 640,0 440,540 240,540" fill="#FFFFFF" opacity="0.32" />
        <polygon points="720,0 920,0 740,540 540,540" fill="#FFFDF0" opacity="0.26" />
      </g>

      {/* Monumental 4-Tier Pearlescent Angelic Wings Unfurling Across Entire Card */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <path d="M 480 265 C 340 110 130 95 65 185 C 125 255 265 280 445 295 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 455 305 C 295 275 150 305 165 375 C 220 415 335 395 450 355 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="4" strokeLinejoin="round" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <path d="M 520 265 C 660 110 870 95 935 185 C 875 255 735 280 555 295 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 545 305 C 705 275 850 305 835 375 C 780 415 665 395 550 355 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="4" strokeLinejoin="round" />
      </g>

      {/* Blazing Golden Angel Halo Overhead */}
      <g className={`orias-pe-center ${loopCls}`}>
        <ellipse cx="500" cy="115" rx="138" ry="34" fill="none" stroke="#3B2100" strokeWidth="16" />
        <ellipse cx="500" cy="115" rx="138" ry="34" fill="none" stroke="#FFD426" strokeWidth="10" />
        <Star4 cx={500} cy={275} r={44} fill="#FFD426" stroke="#3B159E" strokeWidth={3} />
      </g>

      {/* 24 Drifting Luminous Angel Feathers */}
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M ${p.x} ${p.y} C ${p.x - 24} ${p.y - 10} ${p.x - 26} ${p.y + 14} ${p.x - 3} ${p.y + 22} C ${p.x + 18} ${p.y + 18} ${p.x + 22} ${p.y + 5} ${p.x} ${p.y} Z`}
          fill={i % 2 === 0 ? '#FFFFFF' : '#E0F2FE'}
          stroke="#3B159E"
          strokeWidth="2.2"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function NimbusEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Massive Glowing Orias 4-Color Rainbow Arch */}
      <g className={`orias-pe-center ${loopCls}`}>
        <path d="M 60 465 A 440 340 0 0 1 940 465" fill="none" stroke="#7C5CFF" strokeWidth="26" opacity="0.75" />
        <path d="M 92 465 A 408 312 0 0 1 908 465" fill="none" stroke="#38BDF8" strokeWidth="24" opacity="0.82" />
        <path d="M 124 465 A 376 284 0 0 1 876 465" fill="none" stroke="#FFD426" strokeWidth="20" opacity="0.88" />
        <path d="M 152 465 A 348 258 0 0 1 848 465" fill="none" stroke="#FFFFFF" strokeWidth="10" opacity="0.9" />
      </g>

      {/* Lush Billowy Pearlescent Clouds Rolling Across Bottom */}
      <path
        d="M -40 560 L -40 420 Q 95 310 230 400 Q 370 295 510 390 Q 650 300 790 395 Q 915 315 1040 405 L 1040 560 Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
        stroke="#5B21B6"
        strokeWidth="4.5"
        className={`orias-pe-surge ${loopCls}`}
      />

      {/* 24 Rising Pastel Twilight Stars & Mini Moons */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 150}
          r={(i % 2 === 0 ? 18 : 12) * p.s}
          fill={i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#FFFFFF' : '#93D2FF'}
          stroke="#5227CC"
          strokeWidth={1.6}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function ImpEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Blazing Crimson-Magenta Full Moon & Giant Curved Crystal Horns Silhouette */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 250)">
          <circle r="158" fill="#EC4899" fillOpacity="0.28" stroke="#F472B6" strokeWidth="7" strokeDasharray="34 22" />
          <path d="M -115 30 C -195 -25 -220 -125 -150 -185 C -155 -115 -110 -78 -30 -40 Z" fill="#C026D3" stroke="#14082E" strokeWidth="5" strokeLinejoin="round" />
          <path d="M 115 30 C 195 -25 220 -125 150 -185 C 155 -115 110 -78 30 -40 Z" fill="#C026D3" stroke="#14082E" strokeWidth="5" strokeLinejoin="round" />
        </g>
      </g>

      {/* Swarm of 14 Playful Bats Swooping Dramatically Across Entire Card */}
      {RICH_PARTICLES.slice(0, 14).map((p, i) => (
        <path
          key={i}
          d={`M ${p.x - 32 * p.s} ${p.y + 165} Q ${p.x - 14 * p.s} ${p.y + 135} ${p.x} ${p.y + 162} Q ${p.x + 14 * p.s} ${p.y + 135} ${p.x + 32 * p.s} ${p.y + 165} Q ${p.x + 14 * p.s} ${p.y + 162} ${p.x} ${p.y + 184} Q ${p.x - 14 * p.s} ${p.y + 162} ${p.x - 32 * p.s} ${p.y + 165} Z`}
          fill={i % 2 === 0 ? '#14082E' : '#86198F'}
          stroke="#F472B6"
          strokeWidth="2.5"
          className={`orias-pe-swoop ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}

      {/* Rising Dark-Magic Magenta & Citrine Embers */}
      {RICH_PARTICLES.slice(10).map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 160}
          r={14 * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#F472B6'}
          stroke="#14082E"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function ArcadeEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Retro Stepped 8-Bit Curtain Wipe + Glowing Neon Synthwave Grid */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g stroke="#38BDF8" strokeWidth="3" strokeOpacity="0.55">
          {[320, 365, 415, 470].map((y) => (
            <line key={y} x1="0" y1={y} x2="1000" y2={y} />
          ))}
        </g>
        {/* Giant Chunky 8-Bit Pixel Crown Starburst */}
        <g transform="translate(500 245)">
          <rect x="-155" y="-115" width="310" height="230" fill="none" stroke="#FFD426" strokeWidth="8" strokeDasharray="24 16" />
          <path
            d="M -110 58 L -110 -34 L -66 -34 L -66 10 L -22 10 L -22 -64 L 22 -64 L 22 10 L 66 10 L 66 -34 L 110 -34 L 110 58 Z"
            fill="#FFD426"
            stroke="#140A38"
            strokeWidth="7"
            strokeLinejoin="miter"
          />
          <rect x="-16" y="-8" width="32" height="32" fill="#5227CC" />
        </g>
      </g>

      {/* 24 Rising Stepped 8-Bit Pixel Blocks, Coins & XP Gems */}
      {RICH_PARTICLES.map((p, i) => (
        <rect
          key={i}
          x={p.x}
          y={p.y + 165}
          width={(i % 2 === 0 ? 26 : 18) * p.s}
          height={(i % 2 === 0 ? 26 : 18) * p.s}
          fill={i % 4 === 0 ? '#FFD426' : i % 4 === 1 ? '#38BDF8' : i % 4 === 2 ? '#34D399' : '#F472B6'}
          stroke="#140A38"
          strokeWidth="3.5"
          className={`orias-pe-pixel ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
