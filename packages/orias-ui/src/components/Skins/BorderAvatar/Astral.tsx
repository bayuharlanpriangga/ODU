import type { ReactNode } from 'react';
import { SPIN_CENTER, Star4, ThickBezel, type FrameArtProps } from './shared';

export function OrbitArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ring`} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="35%" stopColor="#6D4AFF" />
          <stop offset="72%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="38%" stopColor="#93D2FF" />
          <stop offset="75%" stopColor="#6D4AFF" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-ring)`} width={7.6} />

      {/* Live flowing prism energy stream around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="2.8"
        strokeDasharray="34 78 18 78"
        strokeLinecap="round"
        opacity="0.85"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* 8 micro prism rivets around outer bezel */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <circle
          key={deg}
          cx="74"
          cy="20.8"
          r="1.9"
          fill={deg % 90 === 0 ? '#FFD426' : '#E6F4FF'}
          stroke="#1E1148"
          strokeWidth="0.9"
          transform={`rotate(${deg} 74 74)`}
        />
      ))}

      {/* Bold 3D tilted Saturn-prism energy ribbon sweeping across front */}
      <g transform="rotate(-21 74 74)">
        <path
          d="M 5 74 A 69 21.5 0 0 0 143 74"
          fill="none"
          stroke="#1E1148"
          strokeWidth="9.4"
          strokeLinecap="round"
        />
        <path
          d="M 5 74 A 69 21.5 0 0 0 143 74"
          fill="none"
          stroke={`url(#${uid}-ribbon)`}
          strokeWidth="6.8"
          strokeLinecap="round"
        />
        <path
          d="M 14 74 A 60 18.2 0 0 0 134 74"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeDasharray="24 32"
          strokeLinecap="round"
          opacity="0.95"
          className={animated ? 'orias-fx-energy-flow' : undefined}
        />
      </g>

      {/* Orbiting comet planet + stardust tail */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined}>
        <path
          d="M 42 18.5 A 62 62 0 0 1 74 12"
          fill="none"
          stroke="#93D2FF"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.92"
        />
        <circle cx="74" cy="12" r="6.2" fill="#FFD426" stroke="#1E1148" strokeWidth="1.5" />
        <circle cx="72.4" cy="10.4" r="2" fill="#FFFDF0" />
        <circle cx="55" cy="15" r="2.8" fill="#93D2FF" stroke="#1E1148" strokeWidth="0.9" />
      </g>

      {/* Sculpted twin sparkle clusters & rising stardust */}
      <Star4
        cx={20}
        cy={26}
        r={9.2}
        fill="#FFD426"
        className={animated ? 'orias-avframe-twinkle' : undefined}
      />
      <Star4
        cx={128}
        cy={115}
        r={8}
        fill="#93D2FF"
        className={animated ? 'orias-avframe-twinkle-alt' : undefined}
      />
      <Star4
        cx={122}
        cy={34}
        r={4.8}
        fill="#FFD426"
        className={animated ? 'orias-fx-ember-1' : undefined}
      />
    </>
  );
}

export function AstrolabeArt({ uid, animated }: FrameArtProps): ReactNode {
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="45%" stopColor="#F5B800" />
          <stop offset="85%" stopColor="#C47E00" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
        <linearGradient id={`${uid}-dial`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="52%" stopColor="#49A6F2" />
          <stop offset="100%" stopColor="#FFE566" />
        </linearGradient>
      </defs>

      {/* Outer heavy engraved rotating degree ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#1E1148" strokeWidth="5.4" />
        <circle cx="74" cy="74" r="64" fill="none" stroke={`url(#${uid}-dial)`} strokeWidth="3.2" />
        {ticks.map((deg) => {
          const major = deg % 45 === 0;
          return (
            <line
              key={deg}
              x1="74"
              y1={major ? 5.5 : 8}
              x2="74"
              y2="14"
              stroke={major ? '#FFD426' : '#93D2FF'}
              strokeWidth={major ? 2.6 : 1.5}
              strokeLinecap="round"
              transform={`rotate(${deg} 74 74)`}
            />
          );
        })}
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-brass)`} outline="#2A1800" width={7.2} />

      {/* Counter-flowing golden celestial energy pulse */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="2.2"
        strokeDasharray="24 88"
        strokeLinecap="round"
        opacity="0.85"
        className={animated ? 'orias-fx-energy-flow-rev' : undefined}
      />

      {/* 4 Bold cardinal compass needles with amethyst facets */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 74 74)`}>
          <polygon
            points="74,4 80.5,16.5 74,24.5 67.5,16.5"
            fill={deg === 0 ? '#FFD426' : '#F4F8FF'}
            stroke="#1E1148"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="74,5.5 74,23 68.8,16.5" fill="#5227CC" opacity={deg === 0 ? 0.2 : 0.45} />
          <circle cx="74" cy="16.5" r="2.2" fill="#FFD426" stroke="#1E1148" strokeWidth="0.9" />
        </g>
      ))}

      {/* Large sculpted golden crescent moon at top-left */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 27 16 A 14.5 14.5 0 1 0 42 36 A 10.8 10.8 0 1 1 27 16 Z"
          fill="#FFD426"
          stroke="#1E1148"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <Star4
          cx={32}
          cy={27}
          r={5}
          fill="#FFFFFF"
          stroke="#5227CC"
          strokeWidth={1.1}
          className={animated ? 'orias-avframe-twinkle' : undefined}
        />
      </g>

      {/* Bottom-right orbiting celestial pearl */}
      <g className={animated ? 'orias-avframe-spin-rev' : undefined}>
        <circle cx="118" cy="118" r="5.4" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.5" />
        <circle cx="116.8" cy="116.8" r="1.8" fill="#FFFFFF" />
      </g>
    </>
  );
}

export function GrimoireArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-arcane`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="50%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* Rotating double sacred octagram geometry */}
      <g className={animated ? 'orias-avframe-spin' : undefined}>
        <polygon
          points="74,6 122,26 142,74 122,122 74,142 26,122 6,74 26,26"
          fill="none"
          stroke="#1E1148"
          strokeWidth="4.4"
          strokeLinejoin="round"
        />
        <polygon
          points="74,6 122,26 142,74 122,122 74,142 26,122 6,74 26,26"
          fill="none"
          stroke="#93D2FF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="74,6 122,26 142,74 122,122 74,142 26,122 6,74 26,26"
          fill="none"
          stroke="#7C5CFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
          transform="rotate(22.5 74 74)"
        />
      </g>

      {/* Counter-rotating runic dotted seal */}
      <circle
        cx="74"
        cy="74"
        r="60.5"
        fill="none"
        stroke="#FFD426"
        strokeWidth="2.6"
        strokeDasharray="3.5 7.5"
        strokeLinecap="round"
        className={animated ? 'orias-avframe-spin-rev' : undefined}
      />

      <ThickBezel strokeUrl={`url(#${uid}-arcane)`} width={7.6} />

      {/* Live mana circuit flowing around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#93D2FF"
        strokeWidth="2.8"
        strokeDasharray="38 46 14 46"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Rising arcane spell motes */}
      <circle cx="26" cy="52" r="2.8" fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="122" cy="56" r="2.6" fill="#93D2FF" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* 4 Big diagonal spell-stone medallions */}
      {[45, 135, 225, 315].map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg} 74 74)`}>
          <polygon
            points="74,7.5 82.5,18.5 74,29.5 65.5,18.5"
            fill={idx % 2 === 0 ? '#5227CC' : '#2D8AE6'}
            stroke="#1E1148"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon points="74,10 74,27 67.5,18.5" fill="#FFFFFF" opacity="0.25" />
          <Star4
            cx={74}
            cy={18.5}
            r={4.2}
            fill="#FFD426"
            stroke="#1E1148"
            strokeWidth={0.9}
            className={animated ? 'orias-avframe-twinkle' : undefined}
          />
        </g>
      ))}
    </>
  );
}

export function SolsticeArt({ uid, animated }: FrameArtProps): ReactNode {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sun`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF299" />
          <stop offset="45%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-ray`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF7B8" />
          <stop offset="55%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Spinning multi-faceted solar corona */}
      <g className={animated ? 'orias-avframe-spin' : undefined}>
        {rays.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 74 74)`}>
            <polygon
              points="74,2.5 80.5,20.5 74,24 67.5,20.5"
              fill={`url(#${uid}-ray)`}
              stroke="#3B2100"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <polygon points="74,4.2 74,22.5 69.2,20" fill="#FFFFFF" opacity="0.4" />
            <polygon
              points="74,9.5 78.2,21 69.8,21"
              fill="#E6F4FF"
              stroke="#1E1148"
              strokeWidth="1.25"
              strokeLinejoin="round"
              transform="rotate(15 74 74)"
            />
          </g>
        ))}
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-sun)`} outline="#3B2100" width={8} />

      {/* Radiant sunlight stream sweeping around golden halo */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFDF0"
        strokeWidth="3.2"
        strokeDasharray="44 68"
        strokeLinecap="round"
        opacity="0.9"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Rising sunlit sparks */}
      <Star4 cx={24} cy={38} r={4.5} fill="#FFF7B8" stroke="#78350F" className={animated ? 'orias-fx-ember-1' : undefined} />
      <Star4 cx={124} cy={42} r={4.5} fill="#FFD426" stroke="#78350F" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* Top & bottom solar crest gems */}
      <Star4
        cx={74}
        cy={14}
        r={8.2}
        fill="#FFD426"
        stroke="#1E1148"
        strokeWidth={1.4}
        className={animated ? 'orias-avframe-twinkle' : undefined}
      />
      <polygon
        points="74,121.5 80.5,129 74,136.5 67.5,129"
        fill="#FFD426"
        stroke="#1E1148"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </>
  );
}

export function EclipseArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-obsidian`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1A1033" />
          <stop offset="50%" stopColor="#3C1A8C" />
          <stop offset="100%" stopColor="#140B29" />
        </linearGradient>
        <linearGradient id={`${uid}-corona`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5227CC" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="78%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#FFF7B8" />
        </linearGradient>
      </defs>

      {/* Spinning blazing solar eclipse plasma corona */}
      <g className={animated ? 'orias-avframe-spin-fast' : undefined}>
        <path
          d="M 88 15 C 118 14 139 39 135 68 C 127 52 117 34 88 22 Z"
          fill={`url(#${uid}-corona)`}
          stroke="#1E1148"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M 60 133 C 30 134 9 109 13 80 C 21 96 31 114 60 126 Z"
          fill={`url(#${uid}-corona)`}
          stroke="#1E1148"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Racing molten corona halo */}
      <circle
        cx="74"
        cy="74"
        r="59"
        fill="none"
        stroke={`url(#${uid}-corona)`}
        strokeWidth="4"
        strokeDasharray="52 24 18 24"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Heavy obsidian eclipse bezel */}
      <ThickBezel
        strokeUrl={`url(#${uid}-obsidian)`}
        outline="#FFD426"
        width={7.8}
        innerGleam="#FFD426"
      />

      {/* Rising eclipse embers */}
      <circle cx="118" cy="48" r="2.8" fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="28" cy="96" r="2.6" fill="#F59E0B" className={animated ? 'orias-fx-ember-2' : undefined} />

      {/* Dramatic eclipse diamond-ring flare at top-right */}
      <g className={animated ? 'orias-avframe-twinkle' : undefined}>
        <Star4 cx={116} cy={30} r={11.5} fill="#FFF7B8" stroke="#1E1148" strokeWidth={1.4} />
        <circle cx="116" cy="30" r="3.8" fill="#FFD426" />
      </g>
      <Star4
        cx={27}
        cy={115}
        r={7.5}
        fill="#FFD426"
        className={animated ? 'orias-avframe-twinkle-alt' : undefined}
      />
    </>
  );
}

export function YinYangArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-yy-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="3.8" />
        </filter>
        <filter id={`${uid}-yy-soft`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>
        <linearGradient id={`${uid}-yy-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#020205" />
          <stop offset="48%" stopColor="#0F172A" />
          <stop offset="52%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${uid}-yy-yin-tail`} x1="50%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#020205" stopOpacity="1" />
          <stop offset="58%" stopColor="#0F172A" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#020205" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-yy-yang-tail`} x1="50%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="60%" stopColor="#F1F5F9" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-yy-silver`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* Pure high-contrast monochrome obsidian & luminous white aura bloom */}
      <circle
        cx="74"
        cy="74"
        r="55.5"
        fill="none"
        stroke={`url(#${uid}-yy-halo)`}
        strokeWidth="12.5"
        opacity="0.7"
        filter={`url(#${uid}-yy-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Grand flowing calligraphic pure-black Yin & pure-white Yang chi ribbons chasing in balance */}
      <g className={animated ? 'orias-energy-vortex-mid' : undefined}>
        <circle cx="74" cy="74" r="69" fill="none" stroke="none" />

        {/* YIN: Sweeping calligraphic jet-black ink-chi dragon tail */}
        <path
          d="M 74 12 C 110 12 138 39 138 74 C 138 102 121 124 96 132 C 115 119 127 98 126 74 C 125 47 104 26 76 24 C 66 23 64 12 74 12 Z"
          fill={`url(#${uid}-yy-yin-tail)`}
          filter={`url(#${uid}-yy-soft)`}
        />
        <path
          d="M 76 15 C 108 16 134 42 134 74 C 134 95 123 114 106 124"
          fill="none"
          stroke={`url(#${uid}-yy-silver)`}
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* YANG: Sweeping stark-white celestial light-chi dragon tail with crisp black shadow edge */}
        <path
          d="M 74 136 C 38 136 10 109 10 74 C 10 46 27 24 52 16 C 33 29 21 50 22 74 C 23 101 44 122 72 124 C 82 125 84 136 74 136 Z"
          fill={`url(#${uid}-yy-yang-tail)`}
          stroke="#020205"
          strokeWidth="1.8"
        />
        <path
          d="M 72 133 C 40 132 14 106 14 74 C 14 53 25 34 42 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Top Yin-Head Taiji Medallion */}
        <g transform="translate(74 14)">
          <circle r="11" fill="#020205" stroke="#FFFFFF" strokeWidth="2.1" />
          <path d="M 0 -10 A 10 10 0 0 1 0 10 A 5 5 0 0 1 0 0 A 5 5 0 0 0 0 -10 Z" fill="#FFFFFF" />
          <circle cx="0" cy="-5" r="2.2" fill="#FFFFFF" />
          <circle cx="0" cy="5" r="2.2" fill="#020205" />
        </g>

        {/* Bottom Yang-Head Taiji Medallion */}
        <g transform="translate(74 134) rotate(180)">
          <circle r="11" fill="#FFFFFF" stroke="#020205" strokeWidth="2.2" />
          <path d="M 0 -10 A 10 10 0 0 1 0 10 A 5 5 0 0 1 0 0 A 5 5 0 0 0 0 -10 Z" fill="#020205" />
          <circle cx="0" cy="-5" r="2.2" fill="#020205" />
          <circle cx="0" cy="5" r="2.2" fill="#FFFFFF" />
        </g>
      </g>

      {/* Pure stark black-white split chi rim & counter-flowing monochrome energy streams */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-yy-halo)`} strokeWidth="4" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeDasharray="36 46 14 72"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.6"
        fill="none"
        stroke="#020205"
        strokeWidth="2.4"
        strokeDasharray="28 54 12 85"
        strokeLinecap="round"
        opacity="0.92"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Monochrome Yin-Yang balance stars & chi sparks */}
      <Star4 cx={20} cy={26} r={6.4} fill="#020205" stroke="#FFFFFF" strokeWidth={1.3} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={128} cy={122} r={6.4} fill="#FFFFFF" stroke="#020205" strokeWidth={1.4} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <circle cx="24" cy="110" r="2.4" fill="#FFFFFF" stroke="#020205" strokeWidth="1.1" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="124" cy="36" r="2.4" fill="#020205" stroke="#FFFFFF" strokeWidth="1.1" className={animated ? 'orias-energy-rise-2' : undefined} />
    </>
  );
}

export function ChronoArt({ uid, animated }: FrameArtProps): ReactNode {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ch-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="40%" stopColor="#F59E0B" />
          <stop offset="78%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={`${uid}-ch-sap`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#67E8F9" />
        </linearGradient>
      </defs>

      {/* Dead-center spinning giant brass clockwork gear ring */}
      <g className={animated ? 'orias-avframe-spin-rev' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke="#451A03" strokeWidth="5.4" />
        <circle cx="74" cy="74" r="64" fill="none" stroke={`url(#${uid}-ch-gold)`} strokeWidth="3.2" strokeDasharray="9 5" />
        {ticks.map((deg) => (
          <rect
            key={deg}
            x="71.5"
            y="4"
            width="5"
            height="8.5"
            rx="1.2"
            fill="#F59E0B"
            stroke="#451A03"
            strokeWidth="1.2"
            transform={`rotate(${deg} 74 74)`}
          />
        ))}
      </g>

      {/* Mechanical golden clockwork wings flanking top hourglass */}
      <g className={animated ? 'orias-fx-wing-l' : undefined}>
        <path d="M 56 22 C 36 16 24 8 18 14 C 24 22 36 27 52 29 Z" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <g className={animated ? 'orias-fx-wing-r' : undefined}>
        <path d="M 92 22 C 112 16 124 8 130 14 C 124 22 112 27 96 29 Z" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.6" strokeLinejoin="round" />
      </g>

      <ThickBezel outline="#1E140A" strokeUrl={`url(#${uid}-ch-gold)`} innerGleam="#FEF9C3" width={8.4} />

      {/* Temporal cyan time-stream swirling around rim */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#67E8F9"
        strokeWidth="2.8"
        strokeDasharray="28 52 12 52"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* Monumental sculpted Golden Hourglass Crown at Top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <rect x="61" y="2" width="26" height="4" rx="1.6" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.4" />
        <rect x="61" y="26" width="26" height="4" rx="1.6" fill={`url(#${uid}-ch-gold)`} stroke="#451A03" strokeWidth="1.4" />
        <path d="M 65 6 L 83 6 L 76.5 16 L 83 26 L 65 26 L 71.5 16 Z" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M 68 8.5 L 80 8.5 L 74 15 Z" fill="#FDE047" />
        <path d="M 74 18 L 80 24.5 L 68 24.5 Z" fill="#38BDF8" />
      </g>

      {/* Swinging temporal pendulum gem at bottom */}
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <polygon points="74,121 84,132 74,145 64,132" fill={`url(#${uid}-ch-sap)`} stroke="#FDE047" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="74" cy="132" r="3" fill="#FEF08A" />
      </g>
    </>
  );
}

export function CosmicArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-cos-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09041A" />
          <stop offset="30%" stopColor="#EC4899" />
          <stop offset="65%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={`${uid}-cos-ribbon`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="45%" stopColor="#FEF08A" />
          <stop offset="75%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <radialGradient id={`${uid}-cos-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="68%" stopColor="#581C87" stopOpacity="0" />
          <stop offset="86%" stopColor="#EC4899" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blazing supernova nebula outer glow */}
      <circle cx="74" cy="74" r="73" fill={`url(#${uid}-cos-aura)`} className={animated ? 'orias-avframe-pulse' : undefined} />

      {/* Dead-center spinning outer binary star & galaxy ring (r=64, strictly outside face!) */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="64" fill="none" stroke={`url(#${uid}-cos-ribbon)`} strokeWidth="3.2" strokeDasharray="44 18 14 18" strokeLinecap="round" />
        <circle cx="74" cy="10" r="6.5" fill="#FEF08A" stroke="#4C1D95" strokeWidth="1.8" />
        <circle cx="74" cy="138" r="5.5" fill="#22D3EE" stroke="#09041A" strokeWidth="1.6" />
      </g>

      <ThickBezel outline="#09041A" strokeUrl={`url(#${uid}-cos-ring)`} innerGleam="#FCE7F3" width={8.2} />

      {/* Sweeping 3D lower galactic stardust arm (strictly below face!) */}
      <g transform="rotate(-18 74 74)">
        <path d="M 4 74 A 70 22 0 0 0 144 74" fill="none" stroke="#09041A" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 4 74 A 70 22 0 0 0 144 74" fill="none" stroke={`url(#${uid}-cos-ribbon)`} strokeWidth="6" strokeLinecap="round" />
        <path
          d="M 14 74 A 60 18 0 0 0 134 74"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeDasharray="20 30"
          strokeLinecap="round"
          className={animated ? 'orias-fx-energy-flow-fast' : undefined}
        />
      </g>

      {/* Radiant supernova star clusters */}
      <Star4 cx={20} cy={26} r={9} fill="#FEF08A" stroke="#581C87" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={128} cy={28} r={7.5} fill="#F472B6" stroke="#FFFFFF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={124} cy={120} r={8.5} fill="#38BDF8" stroke="#09041A" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
