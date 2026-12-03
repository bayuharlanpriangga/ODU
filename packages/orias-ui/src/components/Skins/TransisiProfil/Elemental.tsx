import type { ReactNode } from 'react';
import { RICH_PARTICLES, Star4, type EffectArtProps } from './shared';

export function SylvanEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Lush Enchanted Emerald Vines & Crystal Leaves Unfurling From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <path d="M -20 520 Q 120 340 60 150 Q 140 80 260 40" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
        {[
          [70, 380, -25], [95, 275, 22], [75, 175, -30], [150, 105, 16], [235, 55, -18],
        ].map(([x, y, rot], i) => (
          <path
            key={i}
            d="M 0 0 C 26 -38 72 -30 76 0 C 52 28 20 22 0 0 Z"
            fill={i % 2 === 0 ? '#34D399' : '#67E8F9'}
            stroke="#064E3B"
            strokeWidth="3"
            transform={`translate(${x} ${y}) rotate(${rot})`}
          />
        ))}
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <path d="M 1020 520 Q 880 340 940 150 Q 860 80 740 40" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
        {[
          [930, 380, 205], [905, 275, 158], [925, 175, 210], [850, 105, 164], [765, 55, 198],
        ].map(([x, y, rot], i) => (
          <path
            key={i}
            d="M 0 0 C 26 -38 72 -30 76 0 C 52 28 20 22 0 0 Z"
            fill={i % 2 === 0 ? '#34D399' : '#67E8F9'}
            stroke="#064E3B"
            strokeWidth="3"
            transform={`translate(${x} ${y}) rotate(${rot})`}
          />
        ))}
      </g>

      {/* Center Blooming Crystal Lotus Flash */}
      <g className={`orias-pe-center ${loopCls}`}>
        <g transform="translate(500 280)">
          <path d="M 0 18 C -75 -95 -125 -25 -52 25 Z" fill="#67E8F9" stroke="#064E3B" strokeWidth="4" />
          <path d="M 0 18 C 75 -95 125 -25 52 25 Z" fill="#67E8F9" stroke="#064E3B" strokeWidth="4" />
          <path d="M 0 18 C -45 -135 45 -135 0 18 Z" fill="#FFFFFF" stroke="#064E3B" strokeWidth="4" />
          <Star4 cx={0} cy={-38} r={26} fill="#FFD426" stroke="#064E3B" strokeWidth={2.5} />
        </g>
      </g>

      {/* 24 Rising Glowing Golden Fireflies & Emerald Leaves */}
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y + 150}
          r={(i % 2 === 0 ? 11 : 7.5) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#6EE7B7'}
          stroke="#064E3B"
          strokeWidth="2"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function SakuraEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Sweeping Rose-Gold Sakura Wind Ribbons */}
      <g className={`orias-pe-sweep ${loopCls}`}>
        <path d="M -160 120 Q 120 260 440 160 T 980 280" fill="none" stroke="#FBCFE8" strokeWidth="18" strokeLinecap="round" opacity="0.6" />
        <path d="M -120 340 Q 220 220 560 360 T 1040 240" fill="none" stroke="#F472B6" strokeWidth="12" strokeLinecap="round" opacity="0.52" />
      </g>

      {/* Dense Storm of 24 Layered 5-Petal Blossoms & Tumbling Cherry Petals */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-fall-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 3 === 0 ? (
            <g transform={`translate(${p.x} ${p.y}) scale(${p.s * 1.15})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <path
                  key={deg}
                  d="M 0 -3 C -8 -13 -9 -24 0 -28 C 9 -24 8 -13 0 -3 Z"
                  fill="#FCE7F3"
                  stroke="#9D174D"
                  strokeWidth="2"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle r="5.5" fill="#FFD426" stroke="#9D174D" strokeWidth="1.4" />
            </g>
          ) : (
            <path
              d={`M ${p.x} ${p.y} C ${p.x - 18} ${p.y - 10} ${p.x - 20} ${p.y + 14} ${p.x - 2} ${p.y + 24} C ${p.x + 14} ${p.y + 18} ${p.x + 16} ${p.y + 5} ${p.x} ${p.y} Z`}
              fill={i % 2 === 0 ? '#FBCFE8' : '#F472B6'}
              stroke="#9D174D"
              strokeWidth="2"
            />
          )}
        </g>
      ))}
    </>
  );
}

export function IgnisEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-fl1`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#9F1239" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#EA580C" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFD426" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`${uid}-fl2`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FFD426" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFDF0" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Blazing Circular Fire Shockwave Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <circle cx="500" cy="285" r="220" fill="none" stroke="#FFD426" strokeWidth="14" strokeDasharray="72 34" />
        <circle cx="500" cy="285" r="165" fill="none" stroke="#F97316" strokeWidth="9" />
      </g>

      {/* 3 Staggered Towering Roaring Flame Walls Surging Up Across Entire Card */}
      <path
        d="M -20 560 L -20 310 Q 90 120 200 285 Q 320 65 450 250 Q 570 35 690 235 Q 810 85 920 265 Q 980 165 1020 255 L 1020 560 Z"
        fill={`url(#${uid}-fl1)`}
        stroke="#450A0A"
        strokeWidth="4"
        className={`orias-pe-surge ${loopCls}`}
      />
      <path
        d="M -20 560 L -20 385 Q 130 220 270 345 Q 420 140 560 320 Q 710 150 850 330 Q 950 220 1020 340 L 1020 560 Z"
        fill={`url(#${uid}-fl2)`}
        className={`orias-pe-surge ${loopCls}`}
        style={{ animationDelay: '0.12s' }}
      />

      {/* Side Flame Pillars Erupting Inward */}
      <path d="M -10 540 C -10 340 40 160 155 75 C 95 225 115 365 160 540 Z" fill="#F97316" fillOpacity="0.82" className={`orias-pe-erupt-l ${loopCls}`} />
      <path d="M 1010 540 C 1010 340 960 160 845 75 C 905 225 885 365 840 540 Z" fill="#F97316" fillOpacity="0.82" className={`orias-pe-erupt-r ${loopCls}`} />

      {/* 24 Blazing Fire Embers & Sparks Blasting Skyward */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          {i % 3 === 0 ? (
            <Star4 cx={p.x} cy={p.y + 185} r={16 * p.s} fill="#FFFDF0" stroke="#9A3412" strokeWidth={1.8} />
          ) : (
            <circle
              cx={p.x}
              cy={p.y + 195}
              r={(i % 2 === 0 ? 10 : 6.5) * p.s}
              fill={i % 2 === 0 ? '#FFD426' : '#FB923C'}
              stroke="#7C2D12"
              strokeWidth="1.8"
            />
          )}
        </g>
      ))}
    </>
  );
}

export function TideEffect({ uid, loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-wvl`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#0369A1" stopOpacity="0.94" />
          <stop offset="62%" stopColor="#38BDF8" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Twin Giant Curling Hokusai Seafoam Tsunami Waves Crashing From Both Sides */}
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <path
          d="M -40 560 L -40 160 C 120 75 290 120 355 245 C 280 230 225 260 250 325 C 350 315 435 395 450 560 Z"
          fill={`url(#${uid}-wvl)`}
          stroke="#0C2D57"
          strokeWidth="5"
        />
        <path d="M 165 138 C 235 136 295 168 332 224" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      </g>

      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <path
          d="M 1040 560 L 1040 160 C 880 75 710 120 645 245 C 720 230 775 260 750 325 C 650 315 565 395 550 560 Z"
          fill={`url(#${uid}-wvl)`}
          stroke="#0C2D57"
          strokeWidth="5"
        />
        <path d="M 835 138 C 765 136 705 168 668 224" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      </g>

      {/* Center Swirling Ocean Splash Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <circle cx="500" cy="275" r="195" fill="none" stroke="#E0F2FE" strokeWidth="10" strokeDasharray="64 28" />
        <circle cx="500" cy="275" r="135" fill="none" stroke="#38BDF8" strokeWidth="7" strokeDasharray="42 22" />
      </g>

      {/* 24 Rising Translucent Ocean Bubbles & Seafoam Droplets */}
      {RICH_PARTICLES.map((p, i) => (
        <g key={i} className={`orias-pe-rise-rich ${loopCls}`} style={{ animationDelay: `${p.d}s` }}>
          <circle
            cx={p.x}
            cy={p.y + 180}
            r={(i % 2 === 0 ? 15 : 10) * p.s}
            fill="#E0F2FE"
            fillOpacity="0.82"
            stroke="#0369A1"
            strokeWidth="2.4"
          />
          <circle cx={p.x - 4 * p.s} cy={p.y + 176} r={4 * p.s} fill="#FFFFFF" />
        </g>
      ))}
    </>
  );
}

export function VoltEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      {/* Blinding High-Voltage Electric Plasma Ring */}
      <g className={`orias-pe-ring ${loopCls}`}>
        <circle cx="500" cy="265" r="215" fill="none" stroke="#38BDF8" strokeWidth="9" strokeDasharray="44 26 14 26" />
        <circle cx="500" cy="265" r="160" fill="none" stroke="#FFD426" strokeWidth="7" strokeDasharray="28 32" />
      </g>

      {/* 6 Massive Forked Jagged Citrine & Cyan Lightning Bolts Striking Across Entire Card */}
      <g className={`orias-pe-bolt ${loopCls}`}>
        <polygon points="195,0 85,190 165,198 48,465 255,218 180,206 285,0" fill="#FFD426" stroke="#130E3B" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="525,0 415,175 495,184 375,440 585,202 510,190 610,0" fill="#FFFDF0" stroke="#0369A1" strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="845,0 735,195 815,204 695,480 915,222 835,210 935,0" fill="#7DD3FC" stroke="#130E3B" strokeWidth="4.5" strokeLinejoin="round" />
        {/* Horizontal arcing bolt */}
        <polyline points="0,255 215,205 275,275 510,195 625,285 810,208 1000,260" fill="none" stroke="#FFD426" strokeWidth="8" strokeLinejoin="round" />
        <polyline points="0,255 215,205 275,275 510,195 625,285 810,208 1000,260" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* 24 Crackling Electric Spark Bursts */}
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y + 80}
          r={(i % 2 === 0 ? 18 : 11) * p.s}
          fill={i % 2 === 0 ? '#FFD426' : '#7DD3FC'}
          stroke="#130E3B"
          strokeWidth={1.8}
          className={`orias-pe-bolt ${loopCls}`}
          style={{ animationDelay: `${p.d * 0.6}s` }}
        />
      ))}
    </>
  );
}

export function ZephyrEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <path d="M-40 160 C240 60, 560 280, 1040 140" stroke="#99F6E4" strokeWidth="14" strokeLinecap="round" className={`orias-pe-sweep ${loopCls}`} />
      <path d="M-40 340 C280 240, 620 440, 1040 300" stroke="#ECFEFF" strokeWidth="10" strokeLinecap="round" className={`orias-pe-sweep ${loopCls}`} style={{ animationDelay: '0.12s' }} />
      {RICH_PARTICLES.map((p, i) => (
        <path
          key={i}
          d={`M${p.x} ${p.y} Q${p.x + 18 * p.s} ${p.y - 12 * p.s} ${p.x + 14 * p.s} ${p.y + 10 * p.s} Z`}
          fill={i % 2 === 0 ? '#5EEAD4' : '#FFFFFF'}
          stroke="#0F766E"
          strokeWidth="1.2"
          className={`orias-pe-comet ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function TerraEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-erupt-l ${loopCls}`}>
        <polygon points="80,540 190,260 320,540" fill="#78350F" stroke="#FBBF24" strokeWidth="4" />
        <polygon points="240,540 320,310 410,540" fill="#10B981" stroke="#A7F3D0" strokeWidth="3.5" />
      </g>
      <g className={`orias-pe-erupt-r ${loopCls}`}>
        <polygon points="680,540 810,250 940,540" fill="#78350F" stroke="#FBBF24" strokeWidth="4" />
        <polygon points="590,540 675,305 760,540" fill="#10B981" stroke="#A7F3D0" strokeWidth="3.5" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <polygon
          key={i}
          points={`${p.x},${p.y - 10 * p.s} ${p.x + 8 * p.s},${p.y} ${p.x},${p.y + 10 * p.s} ${p.x - 8 * p.s},${p.y}`}
          fill={i % 2 === 0 ? '#34D399' : '#F59E0B'}
          stroke="#451A03"
          strokeWidth="1.4"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function MagmaEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <path d="M0 540 L260 280 L480 350 L740 210 L1000 320 L1000 540 Z" fill="#1C1917" fillOpacity="0.58" className={`orias-pe-surge ${loopCls}`} />
      <polyline points="80,520 260,280 480,350 740,210 920,320" stroke="#F97316" strokeWidth="9" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} />
      <polyline points="80,520 260,280 480,350 740,210 920,320" stroke="#FEF08A" strokeWidth="3.5" strokeLinejoin="round" className={`orias-pe-bolt ${loopCls}`} />
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={6 * p.s}
          fill={i % 2 === 0 ? '#FEF08A' : '#F97316'}
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function VenomEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <circle cx="500" cy="270" r="165" stroke="#84CC16" strokeWidth="9" strokeDasharray="34 16" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }} />
      <circle cx="500" cy="270" r="115" stroke="#A855F7" strokeWidth="6.5" className={`orias-pe-ring ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px', animationDelay: '0.1s' }} />
      {RICH_PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={9 * p.s}
          fill={i % 2 === 0 ? '#BEF264' : '#C084FC'}
          fillOpacity="0.65"
          stroke="#14532D"
          strokeWidth="1.5"
          className={`orias-pe-rise-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}

export function BlizzardEffect({ loopCls }: EffectArtProps): ReactNode {
  return (
    <>
      <g className={`orias-pe-center ${loopCls}`} style={{ transformBox: 'view-box', transformOrigin: '500px 270px' }}>
        <line x1="380" y1="270" x2="620" y2="270" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="500" y1="150" x2="500" y2="390" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="415" y1="185" x2="585" y2="355" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
        <line x1="585" y1="185" x2="415" y2="355" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
      </g>
      {RICH_PARTICLES.map((p, i) => (
        <Star4
          key={i}
          cx={p.x}
          cy={p.y}
          r={8 * p.s}
          fill="#FFFFFF"
          stroke="#38BDF8"
          className={`orias-pe-fall-rich ${loopCls}`}
          style={{ animationDelay: `${p.d}s` }}
        />
      ))}
    </>
  );
}
