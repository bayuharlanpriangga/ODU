import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from './shared';

export function MonarchArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-collar`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="50%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-spire`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F0E7FF" />
          <stop offset="38%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#431BA8" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FFE566" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-collar)`} width={8} />

      {/* Flowing royal golden gleam along the jeweled collar */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFE566"
        strokeWidth="2.6"
        strokeDasharray="36 82"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Jeweled golden filigree studs around lower/side rim */}
      {[100, 130, 160, 200, 230, 260].map((deg) => (
        <circle
          key={deg}
          cx="74"
          cy="20.8"
          r="2.7"
          fill="#FFD426"
          stroke="#1E1148"
          strokeWidth="1.1"
          transform={`rotate(${deg} 74 74)`}
        />
      ))}

      {/* Grand 5-spire crystal & gold monarch crown */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <polygon points="42,31 31,14 51,23" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="106,31 117,14 97,23" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="51,26 46,7 63,21" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="97,26 102,7 85,21" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="58,25 74,2.5 90,25 74,29" fill={`url(#${uid}-spire)`} stroke="#1E1148" strokeWidth="1.75" strokeLinejoin="round" />
        <polygon points="74,4.2 74,27.5 62,24" fill="#FFFFFF" opacity="0.32" />
        <path d="M 43 26.5 Q 74 19 105 26.5 L 101 32.5 Q 74 26 47 32.5 Z" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <Star4 cx={74} cy={17.5} r={5.5} fill="#FFD426" stroke="#1E1148" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
      </g>

      {/* Rising royal gold sparkles */}
      <Star4 cx={32} cy={32} r={4.5} fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={116} cy={32} r={4.5} fill="#93D2FF" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* Ornate bottom royal diamond medallion */}
      <path d="M 56 126 Q 74 121 92 126 L 86 134 Q 74 130 62 134 Z" fill={`url(#${uid}-gold)`} stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="74,119 83,129 74,140 65,129" fill="#FFD426" stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
      <polygon points="74,122.5 78.5,129 74,135.5 69.5,129" fill="#FFFDF0" />
    </>
  );
}

export function GlacierArt({ uid, animated }: FrameArtProps): ReactNode {
  const clusters = [36, 144, 216, 324];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ice`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#7DD3FC" />
          <stop offset="72%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-ice)`} outline="#10366E" width={8} />

      {/* Gliding arctic aurora frost stream around bezel */}
      <circle
        cx="74"
        cy="74"
        r="59.5"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="2.8"
        strokeDasharray="32 36 12 36"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* 4 Bold jagged glacial ice crystal clusters */}
      {clusters.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 74 74)`}>
          <polygon points="74,3 81.5,19 74,24.5 66.5,19" fill="#E0F2FE" stroke="#10366E" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="74,5 74,23 68.2,18.5" fill="#FFFFFF" opacity="0.7" />
          <polygon points="61.5,11 69.5,20 63,24 58,18" fill="#7DD3FC" stroke="#10366E" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="86.5,11 78.5,20 85,24 90,18" fill="#38BDF8" stroke="#10366E" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      ))}

      {/* Falling crystalline snowflakes drifting downward */}
      <Star4 cx={24} cy={38} r={5.4} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1.1} className={animated ? 'orias-fx-snow-1' : undefined} />
      <Star4 cx={124} cy={42} r={5.2} fill="#BAE6FD" stroke="#10366E" strokeWidth={1.1} className={animated ? 'orias-fx-snow-2' : undefined} />
      <Star4 cx={16} cy={82} r={4.6} fill="#E0F2FE" stroke="#1D4ED8" strokeWidth={1} className={animated ? 'orias-fx-snow-3' : undefined} />
      <Star4 cx={132} cy={80} r={4.6} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1} className={animated ? 'orias-fx-snow-1' : undefined} />

      {/* Top snowflake crest & bottom ice prism */}
      <g className={animated ? 'orias-avframe-twinkle' : undefined}>
        <Star4 cx={74} cy={13} r={8.2} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1.45} />
        <circle cx="74" cy="13" r="2.5" fill="#7DD3FC" />
      </g>
      <polygon points="74,124 79.5,131.5 74,139 68.5,131.5" fill="#7DD3FC" stroke="#10366E" strokeWidth="1.45" />
    </>
  );
}

export function ChampionArt({ uid, animated }: FrameArtProps): ReactNode {
  const leafAngles = [152, 132, 112, 92, 72, 52, 34];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="48%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#B47200" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="50%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#3B159E" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-gold)`} outline="#3B2100" width={6.8} />

      {/* Sweeping golden victory sheen */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="2.8"
        strokeDasharray="42 74"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Lush double-layered sculpted golden laurel branches */}
      {[-1, 1].map((side) => (
        <g key={side} transform={side === -1 ? 'translate(148 0) scale(-1 1)' : undefined}>
          <path d="M 74 132 A 59 59 0 0 0 119 36" fill="none" stroke="#3B2100" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M 74 132 A 59 59 0 0 0 119 36" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
          {leafAngles.map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg} 74 74)`}>
              <path
                d="M 74 14 C 81 9.5 88.5 11.5 90 17.5 C 84.5 21.5 78 20 74 14 Z"
                fill={idx % 2 === 0 ? `url(#${uid}-gold)` : '#FFE566'}
                stroke="#3B2100"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M 74 17 C 67.5 13 61.5 15.5 61 20.8 C 66.5 23.5 72 22 74 17 Z"
                fill="#FFF2A6"
                stroke="#3B2100"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      ))}

      {/* Rising golden confetti celebration sparks */}
      <Star4 cx={24} cy={38} r={4.6} fill="#FFD426" stroke="#3B2100" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={124} cy={38} r={4.6} fill="#FFE566" stroke="#3B2100" className={animated ? 'orias-fx-ember-2' : undefined} />
      <circle cx="42" cy="24" r="2.6" fill="#FFF7B8" className={animated ? 'orias-fx-ember-3' : undefined} />
      <circle cx="106" cy="24" r="2.6" fill="#FFD426" className={animated ? 'orias-fx-ember-4' : undefined} />

      {/* Grand Royal Purple trophy banner + diamond clasp */}
      <path d="M 48 128 L 59 121 L 89 121 L 100 128 L 94 138 L 74 133 L 54 138 Z" fill={`url(#${uid}-ribbon)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
      <polygon points="74,119 82,127.5 74,136 66,127.5" fill="#FFD426" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Grand 3-star champion tiara */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <Star4 cx={74} cy={13} r={8.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
        <Star4 cx={55} cy={18.5} r={5.8} fill="#FFE566" />
        <Star4 cx={93} cy={18.5} r={5.8} fill="#FFE566" />
      </g>
    </>
  );
}

export function VanguardArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-vg-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-vg-glow`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <linearGradient id={`${uid}-vg-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#050C1F" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-vg-core`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="48%" stopColor="#0B132B" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      {/* Cyberpunk neon cyan & hot magenta holographic bloom */}
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke={`url(#${uid}-vg-halo)`}
        strokeWidth="12.5"
        opacity="0.68"
        filter={`url(#${uid}-vg-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Counter-flowing high-speed holographic HUD telemetry scanner arcs */}
      <circle
        cx="74"
        cy="74"
        r="62.5"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="2.8"
        strokeDasharray="36 18 10 18"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="58.2"
        fill="none"
        stroke="#EC4899"
        strokeWidth="2.4"
        strokeDasharray="24 32 12 36"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Sleek dark cyber-obsidian armored rim with neon cyan/magenta edge */}
      <circle cx="74" cy="74" r="52.6" fill="none" stroke="#050C1F" strokeWidth="6.4" />
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-vg-core)`} strokeWidth="2.8" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#67E8F9"
        strokeWidth="2"
        strokeDasharray="30 48 12 78"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream' : undefined}
      />

      {/* Grand Cyberpunk Holographic Corner Laser Brackets (Cyan Top, Hot Magenta Bottom — matches BubbleChat 1:1!) */}
      <g filter={`url(#${uid}-vg-glow)`}>
        <path d="M 10 38 L 10 18 L 18 10 L 38 10" fill="none" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 10 L 130 10 L 138 18 L 138 38" fill="none" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 10 110 L 10 130 L 18 138 L 38 138" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 138 L 130 138 L 138 130 L 138 110" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M 10 38 L 10 18 L 18 10 L 38 10" fill="none" stroke="#E0F2FE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 110 10 L 130 10 L 138 18 L 138 38" fill="none" stroke="#E0F2FE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 10 110 L 10 130 L 18 138 L 38 138" fill="none" stroke="#FCE7F3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 110 138 L 130 138 L 138 130 L 138 110" fill="none" stroke="#FCE7F3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Tactical corner laser nodes & cardinal visor bars */}
      <rect x="15" y="15" width="5.5" height="5.5" rx="1" fill="#FACC15" />
      <rect x="127.5" y="15" width="5.5" height="5.5" rx="1" fill="#22D3EE" />
      <rect x="15" y="127.5" width="5.5" height="5.5" rx="1" fill="#EC4899" />
      <rect x="127.5" y="127.5" width="5.5" height="5.5" rx="1" fill="#FACC15" />

      {/* Sleek holographic visor nodes at N/S/E/W */}
      <rect x="61" y="7.5" width="26" height="6.5" rx="2.5" fill="#050C1F" stroke="#22D3EE" strokeWidth="1.6" />
      <rect x="67" y="9.6" width="14" height="2.4" rx="1" fill="#22D3EE" />
      <rect x="61" y="134" width="26" height="6.5" rx="2.5" fill="#050C1F" stroke="#EC4899" strokeWidth="1.6" />
      <rect x="67" y="136.1" width="14" height="2.4" rx="1" fill="#EC4899" />
      <rect x="7.5" y="63" width="6.5" height="22" rx="2.5" fill="#050C1F" stroke="#22D3EE" strokeWidth="1.5" />
      <rect x="134" y="63" width="6.5" height="22" rx="2.5" fill="#050C1F" stroke="#EC4899" strokeWidth="1.5" />
    </>
  );
}

export function GeodeArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-geode`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="48%" stopColor="#8B5CF6" />
          <stop offset="85%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <linearGradient id={`${uid}-amethyst`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="42%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#431BA8" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-geode)`} width={8.2} />

      {/* Prismatic crystal refraction energy flowing around rim */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#F5F3FF"
        strokeWidth="2.8"
        strokeDasharray="28 60 12 60"
        strokeLinecap="round"
        opacity="0.88"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Bottom-left big amethyst cluster */}
      <g>
        <polygon points="20,104 6,84 23,82 32,98" fill={`url(#${uid}-amethyst)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <polygon points="32,126 11,116 24,100 42,113" fill="#7C5CFF" stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <polygon points="48,136 33,139 36,120 53,124" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.55" strokeLinejoin="round" />
      </g>

      {/* Top-right towering crystal cluster */}
      <g>
        <polygon points="126,44 142,26 124,24 114,39" fill={`url(#${uid}-amethyst)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <polygon points="133,66 144,51 128,44 122,60" fill="#7DD3FC" stroke="#1E1148" strokeWidth="1.55" strokeLinejoin="round" />
        <polygon points="113,26 120,8 103,15 100,29" fill="#FFD426" stroke="#1E1148" strokeWidth="1.55" strokeLinejoin="round" />
      </g>

      {/* Top-left mini shard & rising prismatic crystal dust */}
      <polygon points="24,38 14,22 33,24 35,36" fill="#7DD3FC" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="116,124 127,114 126,128 114,132" fill="#FFD426" stroke="#1E1148" strokeWidth="1.4" strokeLinejoin="round" className={animated ? 'orias-avframe-float' : undefined} />

      <polygon points="132,26 135,20 138,26 135,32" fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <polygon points="14,76 17,70 20,76 17,82" fill="#93D2FF" className={animated ? 'orias-fx-ember-2' : undefined} />
      <Star4 cx={126} cy={18} r={6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={16} cy={128} r={5.8} fill="#FFFFFF" stroke="#5227CC" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
