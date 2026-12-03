import type { ReactNode } from 'react';
import { Star4, ThickBezel, type FrameArtProps } from './shared';

export function NekoArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-neko`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#431BA8" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-ear-in`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE4F1" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      {/* Playfully twitching left & right crystal cat ears */}
      <g className={animated ? 'orias-fx-ear-l' : undefined}>
        <path d="M 24 46 L 17 11 C 16.5 7.8 20.2 5.8 23.2 7.5 L 54 24 Z" fill={`url(#${uid}-neko)`} stroke="#1E1148" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 29 38 L 24.5 16 L 46 27 Z" fill={`url(#${uid}-ear-in)`} />
        <circle cx="19" cy="24" r="3" fill="none" stroke="#FFD426" strokeWidth="2.2" />
      </g>

      <g className={animated ? 'orias-fx-ear-r' : undefined}>
        <path d="M 124 46 L 131 11 C 131.5 7.8 127.8 5.8 124.8 7.5 L 94 24 Z" fill={`url(#${uid}-neko)`} stroke="#1E1148" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 119 38 L 123.5 16 L 102 27 Z" fill={`url(#${uid}-ear-in)`} />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-neko)`} width={8} />

      {/* Bold playful whiskers on both sides */}
      <g stroke="#1E1148" strokeWidth="2.6" strokeLinecap="round">
        <line x1="6" y1="68" x2="19" y2="71" />
        <line x1="5" y1="78" x2="19" y2="76" />
        <line x1="142" y1="68" x2="129" y2="71" />
        <line x1="143" y1="78" x2="129" y2="76" />
      </g>

      {/* Cute ice-blue collar bow & swinging pendulum golden jingle bell */}
      <path d="M 74 127 L 57 120 L 60 133 Z M 74 127 L 91 120 L 88 133 Z" fill="#93D2FF" stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <circle cx="74" cy="133.5" r="7.5" fill="#FFD426" stroke="#1E1148" strokeWidth="1.8" />
        <circle cx="71.6" cy="131" r="2.2" fill="#FFFDF0" />
        <line x1="68" y1="134.8" x2="80" y2="134.8" stroke="#1E1148" strokeWidth="1.4" />
        <circle cx="74" cy="135.8" r="1.8" fill="#1E1148" />
      </g>

      <Star4 cx={74} cy={15} r={6.2} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={128} cy={46} r={4.2} fill="#F9A8D4" stroke="#1E1148" className={animated ? 'orias-fx-ember-2' : undefined} />
    </>
  );
}

export function SeraphArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <linearGradient id={`${uid}-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>

      {/* Gracefully flapping Left & Right 4-tier angelic wings */}
      <g className={animated ? 'orias-fx-wing-l' : undefined}>
        <g transform="translate(148 0) scale(-1 1)">
          <path d="M 121 54 C 134 33 146 33 145 46 C 144 55 133 63 123 66 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M 123 65 C 138 58 146 64 141 74 C 136 81 127 80 122 77 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 121 77 C 134 76 139 83 133 91 C 128 96 120 92 118 87 Z" fill="#FFFFFF" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 117 88 C 126 91 127 98 121 103 C 117 105 113 100 113 96 Z" fill="#BAE6FD" stroke="#1E1148" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      </g>

      <g className={animated ? 'orias-fx-wing-r' : undefined}>
        <path d="M 121 54 C 134 33 146 33 145 46 C 144 55 133 63 123 66 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.65" strokeLinejoin="round" />
        <path d="M 123 65 C 138 58 146 64 141 74 C 136 81 127 80 122 77 Z" fill={`url(#${uid}-wing)`} stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 121 77 C 134 76 139 83 133 91 C 128 96 120 92 118 87 Z" fill="#FFFFFF" stroke="#1E1148" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M 117 88 C 126 91 127 98 121 103 C 117 105 113 100 113 96 Z" fill="#BAE6FD" stroke="#1E1148" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-halo)`} outline="#3B159E" width={7.4} />

      {/* Drifting pearlescent angel feathers floating downward */}
      <path d="M 20 92 C 13 90 12 97 19 99 C 24 98 24 93 20 92 Z" fill="#FFFFFF" stroke="#3B159E" strokeWidth="1.1" className={animated ? 'orias-fx-petal-1' : undefined} />
      <path d="M 128 96 C 135 94 136 101 129 103 C 124 102 124 97 128 96 Z" fill="#E0F2FE" stroke="#3B159E" strokeWidth="1.1" className={animated ? 'orias-fx-petal-2' : undefined} />

      {/* Thick tilted radiant golden angel halo overhead */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <ellipse cx="74" cy="13.5" rx="23" ry="6.6" fill="none" stroke="#3B2100" strokeWidth="6.4" />
        <ellipse cx="74" cy="13.5" rx="23" ry="6.6" fill="none" stroke="#FFD426" strokeWidth="4.2" />
        <ellipse cx="74" cy="13.5" rx="23" ry="6.6" fill="none" stroke="#FFFDF0" strokeWidth="1.4" />
      </g>

      <polygon points="74,121 80.5,129 74,137 67.5,129" fill="#FFD426" stroke="#1E1148" strokeWidth="1.45" />
      <Star4 cx={41} cy={15} r={5.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={107} cy={15} r={5} fill="#7DD3FC" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function NimbusArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-rainbow`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#7C5CFF" />
          <stop offset="48%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
        <linearGradient id={`${uid}-cloud`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#C7D2FE" />
        </linearGradient>
      </defs>

      <ThickBezel strokeUrl={`url(#${uid}-rainbow)`} outline="#3B159E" width={7.8} />

      {/* Pastel rainbow light shimmer gliding along the arc */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeDasharray="36 80"
        strokeLinecap="round"
        opacity="0.85"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Swinging golden moon mobile on right */}
      <g className={animated ? 'orias-fx-pendulum' : undefined}>
        <line x1="117" y1="31" x2="124" y2="42" stroke="#1E1148" strokeWidth="1.8" />
        <path d="M 130 39 A 9.5 9.5 0 1 0 120 54 A 7 7 0 1 1 130 39 Z" fill="#FFD426" stroke="#1E1148" strokeWidth="1.6" strokeLinejoin="round" />
      </g>

      {/* Gently billowing pearlescent clouds banking across bottom */}
      <g className={animated ? 'orias-fx-cloud-sway' : undefined}>
        <path
          d="M 32 133 C 23 133 18 127 20 120 C 21.5 113.5 28 110.5 34.5 112.5 C 38.5 105.5 48.5 104.5 54.5 110 C 60 105.5 68.5 108 71 115 C 75.5 111.5 82.5 112.5 85.5 117 C 89.5 110 99 107.5 106 112 C 112 106.5 121.5 108 124.5 115 C 130.5 114.5 135 120 133.5 126 C 132 131.5 127.5 134 122 134 L 34 134 Z"
          fill={`url(#${uid}-cloud)`}
          stroke="#3B159E"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
        <path d="M 37 128 Q 74 123 117 128" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      </g>

      <Star4 cx={22} cy={33} r={7.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={74} cy={13} r={6.6} fill="#FFFFFF" stroke="#5227CC" strokeWidth={1.3} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <Star4 cx={124} cy={98} r={5.4} fill="#FFD426" className={animated ? 'orias-fx-ember-1' : undefined} />
    </>
  );
}

export function ImpArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-imp-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1148" />
          <stop offset="48%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-horn`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="55%" stopColor="#C026D3" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      {/* Snappy fluttering twin bat wings at sides */}
      <g className={animated ? 'orias-fx-bat-l' : undefined}>
        <g transform="translate(148 0) scale(-1 1)">
          <path d="M 122 57 C 134 46 144 48 143 59 C 138 61 137 66 140 72 C 134 73 131 77 132 84 C 125 82 121 82 119 79 Z" fill="#4C1D95" stroke="#1E1148" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 123 63 L 138 58 M 123 70 L 135 69" stroke="#F472B6" strokeWidth="1.2" opacity="0.7" />
        </g>
      </g>

      <g className={animated ? 'orias-fx-bat-r' : undefined}>
        <path d="M 122 57 C 134 46 144 48 143 59 C 138 61 137 66 140 72 C 134 73 131 77 132 84 C 125 82 121 82 119 79 Z" fill="#4C1D95" stroke="#1E1148" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M 123 63 L 138 58 M 123 70 L 135 69" stroke="#F472B6" strokeWidth="1.2" opacity="0.7" />
      </g>

      {/* Bold curved crystal demon/dragon horns */}
      <g>
        <path d="M 33 38 C 19 29 14 14 25 5 C 24 14 31 19 46 25 Z" fill={`url(#${uid}-horn)`} stroke="#1E1148" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M 24 22 Q 29 19 34 23" fill="none" stroke="#1E1148" strokeWidth="1.3" />
        <path d="M 27 29 Q 33 26 39 29" fill="none" stroke="#1E1148" strokeWidth="1.3" />

        <path d="M 115 38 C 129 29 134 14 123 5 C 124 14 117 19 102 25 Z" fill={`url(#${uid}-horn)`} stroke="#1E1148" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M 124 22 Q 119 19 114 23" fill="none" stroke="#1E1148" strokeWidth="1.3" />
        <path d="M 121 29 Q 115 26 109 29" fill="none" stroke="#1E1148" strokeWidth="1.3" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-imp-ring)`} outline="#14082E" width={8} innerGleam="#F9A8D4" />

      {/* Racing magenta dark-magic plasma stream */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#F472B6"
        strokeWidth="2.8"
        strokeDasharray="34 62"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow' : undefined}
      />

      {/* Rising arcane magenta/citrine fire sparks */}
      <circle cx="24" cy="46" r="3" fill="#F472B6" stroke="#14082E" strokeWidth="0.9" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="124" cy="46" r="3" fill="#FFD426" stroke="#14082E" strokeWidth="0.9" className={animated ? 'orias-fx-ember-2' : undefined} />
      <circle cx="74" cy="24" r="2.6" fill="#F472B6" className={animated ? 'orias-fx-ember-3' : undefined} />

      {/* Playful pointed imp arrow-tail gem */}
      <polygon points="74,119 84,129 74,142 64,129" fill="#EC4899" stroke="#1E1148" strokeWidth="1.75" strokeLinejoin="round" />
      <polygon points="74,123 79,129 74,136 69,129" fill="#FFD426" />
      <Star4 cx={74} cy={14} r={5.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

export function ArcadeArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-arc-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <linearGradient id={`${uid}-arc-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="50%" stopColor="#0E0826" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-arc-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="48%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      {/* Retro Synthwave Neon Teal & Hot Arcade Pink Bloom (1:1 synced with BubbleChat & NameSkin!) */}
      <circle
        cx="74"
        cy="74"
        r="56"
        fill="none"
        stroke={`url(#${uid}-arc-halo)`}
        strokeWidth="12.5"
        opacity="0.7"
        filter={`url(#${uid}-arc-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Offset neon pink retro arcade drop-rim + dark navy cabinet core + blazing neon teal trim */}
      <circle cx="76.5" cy="76.5" r="53.5" fill="none" stroke="#EC4899" strokeWidth="4.2" opacity="0.92" />
      <circle cx="74" cy="74" r="53" fill="none" stroke="#0E0826" strokeWidth="6.4" />
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-arc-rim)`} strokeWidth="3.2" />

      {/* Crisp stepped 8-bit neon arcade data pulse racing around core */}
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeDasharray="10 22 6 22"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="57.4"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="2"
        strokeDasharray="12 20 6 26"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Grand Neon Synthwave 8-Bit Pixel Corner Clusters (Teal, Hot Pink, Gold, White) */}
      <g>
        {/* Top-left */}
        <rect x="18" y="18" width="9" height="9" fill="#2DD4BF" />
        <rect x="27" y="12" width="7" height="7" fill="#EC4899" />
        <rect x="12" y="27" width="7" height="7" fill="#0E0826" stroke="#2DD4BF" strokeWidth="1.3" />
        <rect x="10" y="10" width="5" height="5" fill="#FACC15" />
        {/* Top-right pixel cross star (matches BubbleChat emblem!) */}
        <rect x="122" y="14" width="6" height="6" fill="#FACC15" />
        <rect x="122" y="20" width="6" height="6" fill="#FFFFFF" />
        <rect x="122" y="26" width="6" height="6" fill="#2DD4BF" />
        <rect x="116" y="20" width="6" height="6" fill="#EC4899" />
        <rect x="128" y="20" width="6" height="6" fill="#22C55E" />
        {/* Bottom-left */}
        <rect x="18" y="121" width="9" height="9" fill="#EC4899" />
        <rect x="27" y="129" width="7" height="7" fill="#2DD4BF" />
        <rect x="12" y="114" width="7" height="7" fill="#0E0826" stroke="#EC4899" strokeWidth="1.3" />
        {/* Bottom-right */}
        <rect x="121" y="121" width="9" height="9" fill="#2DD4BF" />
        <rect x="114" y="129" width="7" height="7" fill="#EC4899" />
        <rect x="129" y="114" width="7" height="7" fill="#FACC15" />
      </g>

      {/* Smooth rising neon 8-bit pixel spark particles */}
      <rect x="7" y="66" width="5.5" height="5.5" fill="#2DD4BF" className={animated ? 'orias-energy-rise-1' : undefined} />
      <rect x="135.5" y="68" width="5.5" height="5.5" fill="#EC4899" className={animated ? 'orias-energy-rise-2' : undefined} />
      <rect x="16" y="96" width="4.5" height="4.5" fill="#FACC15" className={animated ? 'orias-energy-rise-3' : undefined} />
      <rect x="128" y="94" width="4.5" height="4.5" fill="#FFFFFF" className={animated ? 'orias-energy-rise-1' : undefined} />

      {/* Levitating Neon 8-Bit Arcade Crown Crest at Top (smooth hover, zero choppy bounce!) */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <path
          d="M 54 22 L 54 10 L 61 10 L 61 15 L 69 15 L 69 6 L 79 6 L 79 15 L 87 15 L 87 10 L 94 10 L 94 22 Z"
          fill="#0E0826"
          stroke="#2DD4BF"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <rect x="57" y="16" width="34" height="4" fill="#EC4899" />
        <rect x="71" y="10" width="6" height="6" fill="#FACC15" />
      </g>

      {/* Sleek Neon Synthwave Arcade Power Bar Badge at Bottom */}
      <rect x="46" y="125" width="56" height="12" rx="2" fill="#0E0826" stroke="#2DD4BF" strokeWidth="1.6" />
      <rect x="50" y="128.5" width="11" height="5" fill="#2DD4BF" />
      <rect x="63" y="128.5" width="11" height="5" fill="#38BDF8" />
      <rect x="76" y="128.5" width="11" height="5" fill="#EC4899" />
      <rect x="89" y="128.5" width="9" height="5" fill="#FACC15" />
    </>
  );
}
