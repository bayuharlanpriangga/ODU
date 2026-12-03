import type { ReactNode } from 'react';
import { SPIN_CENTER, Star4, ThickBezel, type FrameArtProps } from './shared';

export function UmbraArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-umb-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.4" />
        </filter>
        <filter id={`${uid}-umb-plume`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <linearGradient id={`${uid}-umb-halo`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4C1D95" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </linearGradient>
        <linearGradient id={`${uid}-umb-wing`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#1B0A38" />
          <stop offset="38%" stopColor="#5B21B6" />
          <stop offset="76%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#DDD6FE" />
        </linearGradient>
        <linearGradient id={`${uid}-umb-shadow`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#090314" />
          <stop offset="52%" stopColor="#2E1065" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
      </defs>

      {/* Blazing royal abyssal-violet aura bloom synced 1:1 with Umbra BubbleChat & NameSkin */}
      <circle
        cx="74"
        cy="74"
        r="56.5"
        fill="none"
        stroke={`url(#${uid}-umb-halo)`}
        strokeWidth="14"
        opacity="0.72"
        filter={`url(#${uid}-umb-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Inward-collapsing violet singularity gravity rings (pulls abyssal purple energy INWARD!) */}
      <circle
        cx="74"
        cy="74"
        r="58"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="2.8"
        strokeDasharray="34 20 14 22"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-1' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="58"
        fill="none"
        stroke="#C4B5FD"
        strokeWidth="2"
        strokeDasharray="22 28 10 30"
        strokeLinecap="round"
        className={animated ? 'orias-energy-implode-2' : undefined}
      />

      {/* Grand sweeping royal-purple shadow-flame wings & obsidian under-wisps flanking both sides */}
      <g filter={`url(#${uid}-umb-plume)`} className={animated ? 'orias-energy-phantom-drift-1' : undefined}>
        {/* Left grand royal-violet shadow plume */}
        <path
          d="M 52 126 C 18 119 2 89 6 54 C 10 30 25 14 46 8 C 36 22 32 34 39 28 C 28 46 21 66 25 88 C 29 107 42 119 60 126 Z"
          fill={`url(#${uid}-umb-wing)`}
        />
        {/* Right grand royal-violet shadow plume */}
        <path
          d="M 96 126 C 130 119 146 89 142 54 C 138 30 123 14 102 8 C 112 22 116 34 109 28 C 120 46 127 66 123 88 C 119 107 106 119 88 126 Z"
          fill={`url(#${uid}-umb-wing)`}
        />
      </g>

      {/* Deep obsidian-violet shadow-smoke inner accents carving majestic depth */}
      <g className={animated ? 'orias-energy-phantom-drift-2' : undefined}>
        <path d="M 21 90 C 12 72 14 48 27 32 C 24 50 23 70 28 88 Z" fill="#120526" opacity="0.82" />
        <path d="M 127 90 C 136 72 134 48 121 32 C 124 50 125 70 120 88 Z" fill="#120526" opacity="0.82" />
        <path d="M 15 58 C 17 42 25 28 38 19" fill="none" stroke="#DDD6FE" strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
        <path d="M 133 58 C 131 42 123 28 110 19" fill="none" stroke="#DDD6FE" strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
      </g>

      {/* Rich obsidian-purple eclipse rim & blazing lavender-violet rift energy streams */}
      <circle cx="74" cy="74" r="52.6" fill="none" stroke={`url(#${uid}-umb-shadow)`} strokeWidth="6.4" />
      <circle cx="74" cy="74" r="51.6" fill="none" stroke={`url(#${uid}-umb-halo)`} strokeWidth="2.8" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke="#EDE9FE"
        strokeWidth="2.3"
        strokeDasharray="36 42 14 76"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />
      <circle
        cx="74"
        cy="74"
        r="55.6"
        fill="none"
        stroke="#A78BFA"
        strokeWidth="2"
        strokeDasharray="24 56 12 87"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-rev' : undefined}
      />

      {/* Grand crowning Void Eclipse Crescent Crest at top (matches Umbra BubbleChat & NameSkin!) */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <path d="M 52 22 C 56 11 64 5 74 3 C 84 5 92 11 96 22 Q 74 16 52 22 Z" fill="#5B21B6" opacity="0.85" />
        <circle cx="74" cy="14" r="10.5" fill="#090314" stroke="#C4B5FD" strokeWidth="2.1" />
        <path d="M 76.5 5.5 A 8.8 8.8 0 1 0 82 18.5 A 7 7 0 1 1 76.5 5.5 Z" fill="#8B5CF6" />
      </g>

      {/* Bottom abyssal amethyst keystone flare */}
      <polygon points="74,122 83,133 74,144 65,133" fill="#2E1065" stroke="#A78BFA" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="74,126 78.5,133 74,140 69.5,133" fill="#DDD6FE" />

      {/* Rising glowing royal-purple & lavender shadow-flame embers */}
      <circle cx="15" cy="48" r="3" fill="#C4B5FD" stroke="#4C1D95" strokeWidth="0.9" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="133" cy="50" r="3.2" fill="#A78BFA" stroke="#2E1065" strokeWidth="0.9" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="24" cy="106" r="2.4" fill="#8B5CF6" className={animated ? 'orias-energy-rise-3' : undefined} />
      <circle cx="124" cy="106" r="2.5" fill="#DDD6FE" className={animated ? 'orias-energy-rise-1' : undefined} />
      <Star4 cx={34} cy={20} r={5.2} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={0.9} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={114} cy={20} r={5.2} fill="#C4B5FD" stroke="#4C1D95" strokeWidth={0.9} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function NightmareArt({ uid, animated }: FrameArtProps): ReactNode {
  const thornAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-nm-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0A0208" />
          <stop offset="35%" stopColor="#7F1D1D" />
          <stop offset="70%" stopColor="#4C0519" />
          <stop offset="100%" stopColor="#0A0208" />
        </linearGradient>
        <radialGradient id={`${uid}-nm-iris`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>
      </defs>

      {/* Razor-sharp iron & crimson briar thorns spiking outward all around */}
      <g>
        {thornAngles.map((deg, idx) => (
          <path
            key={deg}
            d={idx % 2 === 0 ? 'M 70 18 Q 74 9 79 1 Q 80 12 78 20 Z' : 'M 71 19 Q 74 12 71 5 Q 78 13 77 20 Z'}
            fill="#0A0208"
            stroke="#EF4444"
            strokeWidth="1.4"
            strokeLinejoin="round"
            transform={`rotate(${deg} 74 74)`}
          />
        ))}
      </g>

      {/* Creeping dark-crimson nightmare mist flanks */}
      <g className={animated ? 'orias-fx-flame-l' : undefined}>
        <path d="M 22 104 C 6 88 6 58 20 38 C 22 58 25 80 28 100 Z" fill="#4C0519" fillOpacity="0.88" stroke="#0A0208" strokeWidth="1.6" />
      </g>
      <g className={animated ? 'orias-fx-flame-r' : undefined}>
        <path d="M 126 104 C 142 88 142 58 128 38 C 126 58 123 80 120 100 Z" fill="#4C0519" fillOpacity="0.88" stroke="#0A0208" strokeWidth="1.6" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-nm-ring)`} outline="#050104" width={8.2} innerGleam="#FB7185" />

      {/* Pulsing arterial fear-vein flowing around bezel */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#EF4444"
        strokeWidth="2.6"
        strokeDasharray="18 34 8 34"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* Terrifying wide Abyssal Eye crowning top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path d="M 48 16 Q 74 1 100 16 Q 74 31 48 16 Z" fill="#090208" stroke="#EF4444" strokeWidth="2.2" />
        <path d="M 55 16 Q 74 6 93 16 Q 74 26 55 16 Z" fill="#1F0410" />
        <circle cx="74" cy="16" r="7.2" fill={`url(#${uid}-nm-iris)`} stroke="#450A0A" strokeWidth="1.2" />
        <ellipse cx="74" cy="16" rx="2" ry="6.2" fill="#050104" />
        <circle cx="76.5" cy="13.5" r="1.6" fill="#FFFFFF" />
      </g>

      {/* Smaller watching sinister eyes on left, right & bottom */}
      {[
        { x: 14, y: 74 },
        { x: 134, y: 74 },
        { x: 74, y: 135 },
      ].map((pt, i) => (
        <g key={i} transform={`translate(${pt.x} ${pt.y})`}>
          <path d="M -10 0 Q 0 -6 10 0 Q 0 6 -10 0 Z" fill="#090208" stroke="#DC2626" strokeWidth="1.5" />
          <circle r="3.4" fill="#EF4444" />
          <ellipse rx="1" ry="3" fill="#050104" />
        </g>
      ))}
    </>
  );
}

export function PhantomArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-ph-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="4.2" />
        </filter>
        <filter id={`${uid}-ph-mist`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <linearGradient id={`${uid}-ph-shroud`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#0E7490" stopOpacity="0.86" />
          <stop offset="78%" stopColor="#22D3EE" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#ECFEFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-ph-rim`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#164E63" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#CCFBF1" />
        </linearGradient>
        <linearGradient id={`${uid}-ph-flame`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#0E7490" />
          <stop offset="55%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Cold spectral twilight aura mist bloom */}
      <circle
        cx="74"
        cy="74"
        r="55"
        fill="none"
        stroke="#0891B2"
        strokeWidth="11"
        opacity="0.54"
        filter={`url(#${uid}-ph-bloom)`}
        className={animated ? 'orias-energy-breathe' : undefined}
      />

      {/* Weightless upward-drifting ghostly mist curtains rising along left & right flanks (NO spinning!) */}
      <g filter={`url(#${uid}-ph-mist)`} className={animated ? 'orias-energy-phantom-drift-1' : undefined}>
        <path
          d="M 50 124 C 22 118 8 94 11 64 C 13 42 20 26 26 8 C 30 22 30 34 25 48 C 21 62 23 82 32 99 C 40 112 52 120 64 124 Z"
          fill={`url(#${uid}-ph-shroud)`}
        />
        <path
          d="M 98 124 C 126 118 140 94 137 64 C 135 42 128 26 122 8 C 118 22 118 34 123 48 C 127 62 125 82 116 99 C 108 112 96 120 84 124 Z"
          fill={`url(#${uid}-ph-shroud)`}
        />
      </g>

      {/* Secondary gossamer ectoplasm wisps dissolving gently above the top */}
      <g filter={`url(#${uid}-ph-mist)`} className={animated ? 'orias-energy-phantom-drift-2' : undefined}>
        <path
          d="M 38 30 C 44 16 56 6 66 2 C 58 14 55 20 58 26 Z M 110 30 C 104 16 92 6 82 2 C 90 14 93 20 90 26 Z"
          fill="#67E8F9"
          opacity="0.78"
        />
      </g>

      {/* Crisp deep-twilight-to-cyan ghostly anchor ring so contrast stays sharp */}
      <circle cx="74" cy="74" r="51.6" fill="none" stroke="#164E63" strokeWidth="3.6" opacity="0.9" />
      <circle
        cx="74"
        cy="74"
        r="51.6"
        fill="none"
        stroke={`url(#${uid}-ph-rim)`}
        strokeWidth="2.2"
        strokeDasharray="36 44 14 74"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream' : undefined}
      />

      {/* 4 Independent floating Hitodama ghostly spirit-flames with wavy upward tails (zero cartoon face!) */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        {/* Top-left Hitodama */}
        <path
          d="M 22 44 C 17 44 15 39 17 34 C 19 29 22 26 21 19 C 25 25 27 30 27 36 C 27 41 25 44 22 44 Z"
          fill={`url(#${uid}-ph-flame)`}
        />
        <circle cx="21.8" cy="38.5" r="2.1" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-energy-levitate-2' : undefined}>
        {/* Top-right Hitodama */}
        <path
          d="M 126 42 C 121 42 119 37 121 32 C 123 27 126 24 125 17 C 129 23 131 28 131 34 C 131 39 129 42 126 42 Z"
          fill={`url(#${uid}-ph-flame)`}
        />
        <circle cx="125.8" cy="36.5" r="2.1" fill="#FFFFFF" />
      </g>
      <g className={animated ? 'orias-energy-levitate-3' : undefined}>
        {/* Crown wispy spirit-flame */}
        <path
          d="M 74 22 C 69.5 22 67.5 17.5 69.5 13 C 71.5 8.5 74.5 6 73.5 1 C 77.5 6 79.5 10.5 79.5 15.5 C 79.5 19.5 77.5 22 74 22 Z"
          fill={`url(#${uid}-ph-flame)`}
        />
        <circle cx="74" cy="16.8" r="2.2" fill="#FFFFFF" />
      </g>

      {/* Rising cold moonlight soul sparks */}
      <circle cx="28" cy="108" r="2.2" fill="#67E8F9" className={animated ? 'orias-energy-rise-1' : undefined} />
      <circle cx="120" cy="104" r="2.4" fill="#CCFBF1" className={animated ? 'orias-energy-rise-2' : undefined} />
      <circle cx="48" cy="18" r="1.9" fill="#FFFFFF" className={animated ? 'orias-energy-rise-3' : undefined} />
    </>
  );
}

export function CrimsonArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-crm-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="3.6" />
        </filter>
        <linearGradient id={`${uid}-crm-whip`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2A0308" />
          <stop offset="38%" stopColor="#991B1B" />
          <stop offset="76%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <linearGradient id={`${uid}-crm-dark`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#7F1D1D" />
          <stop offset="60%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#450A0A" />
        </linearGradient>
        <radialGradient id={`${uid}-crm-drop`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FECACA" />
          <stop offset="38%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#3B040A" />
        </radialGradient>
      </defs>

      {/* Biological lub-dub arterial heartbeat glow pulse (NO uniform spinning!) */}
      <circle
        cx="74"
        cy="74"
        r="54.5"
        fill="none"
        stroke="#B91C1C"
        strokeWidth="11"
        opacity="0.68"
        filter={`url(#${uid}-crm-bloom)`}
        className={animated ? 'orias-energy-heartbeat' : undefined}
      />

      {/* Dramatic asymmetric diagonal liquid-blood whip-splash sweeping bottom-left -> top-right */}
      <g>
        {/* Main pressurized arterial splash wave arcing up the left & whipping past top-right */}
        <path
          d="M 88 126 C 46 135 10 105 9 64 C 8 36 28 14 58 11 C 79 9 102 15 121 26 C 129 22 136 16 141 10 C 136 24 128 34 119 41 C 102 25 81 19 59 22 C 34 26 19 46 21 71 C 23 99 48 121 78 122 C 83 122 86 124 88 126 Z"
          fill={`url(#${uid}-crm-whip)`}
        />
        {/* Counter-splash wave surging up lower-right flank */}
        <path
          d="M 122 52 C 138 72 136 104 114 121 C 103 129 88 133 74 132 C 88 126 104 118 114 104 C 124 89 126 70 122 52 Z"
          fill={`url(#${uid}-crm-dark)`}
        />
        {/* Crisp wet liquid specular highlight gliding along the whipped splash crest */}
        <path
          d="M 19 58 C 20 35 38 19 64 16 C 84 14 104 20 118 29"
          fill="none"
          stroke="#FECACA"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M 24 98 C 36 116 56 126 78 126"
          fill="none"
          stroke="#FCA5A5"
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* Deep coagulated arterial core rim & surging bloodline pulse */}
      <circle cx="74" cy="74" r="51.4" fill="none" stroke="#450A0A" strokeWidth="3.2" />
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke="#EF4444"
        strokeWidth="2.2"
        strokeDasharray="32 48 14 74"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream' : undefined}
      />

      {/* Mid-air flung liquid blood splatter droplets off the upper-right whip & lower-left splash */}
      <g className={animated ? 'orias-energy-heartbeat' : undefined}>
        <circle cx="136" cy="24" r="3.6" fill={`url(#${uid}-crm-drop)`} />
        <circle cx="143" cy="34" r="2.2" fill="#DC2626" />
        <circle cx="127" cy="11" r="2.4" fill="#EF4444" />
        <circle cx="11" cy="36" r="2.8" fill={`url(#${uid}-crm-drop)`} />
        <circle cx="6" cy="48" r="1.9" fill="#991B1B" />
        <circle cx="137" cy="96" r="2.5" fill={`url(#${uid}-crm-drop)`} />
      </g>

      {/* Heavy arterial blood threads stretching & dripping downward under gravity */}
      <path d="M 52 123 C 51 129 52 133 54 134 C 56 133 56 128 55 123 Z" fill="#7F1D1D" />
      <path d="M 74 125 C 73 132 73.5 137 76 138 C 78.5 137 78 131 77 125 Z" fill="#991B1B" />
      <path
        d="M 54 128 C 54 134 50.5 139 54 142.5 C 57.5 139 54 134 54 128 Z"
        fill={`url(#${uid}-crm-drop)`}
        className={animated ? 'orias-energy-drip-1' : undefined}
      />
      <path
        d="M 76 131 C 76 137.5 72 143.5 76 147 C 80 143.5 76 137.5 76 131 Z"
        fill={`url(#${uid}-crm-drop)`}
        className={animated ? 'orias-energy-drip-2' : undefined}
      />
      <path
        d="M 100 122 C 100 128 96.8 133 100 136 C 103.2 133 100 128 100 122 Z"
        fill={`url(#${uid}-crm-drop)`}
        className={animated ? 'orias-energy-drip-3' : undefined}
      />
    </>
  );
}

export function MirageArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <filter id={`${uid}-mrg-bloom`} filterUnits="userSpaceOnUse" x="-16" y="-16" width="180" height="180">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <linearGradient id={`${uid}-mrg-anchor`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="48%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
        <linearGradient id={`${uid}-mrg-facet`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#DB2777" />
        </linearGradient>
        <linearGradient id={`${uid}-mrg-gold`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Deep indigo optical halo for crisp prism contrast */}
      <circle
        cx="74"
        cy="74"
        r="54"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="9"
        opacity="0.42"
        filter={`url(#${uid}-mrg-bloom)`}
      />

      {/* True RGB / CMY Chromatic Aberration Phantom Echo Rings shifting out of phase (NO spinning!) */}
      <g className={animated ? 'orias-energy-mirage-c' : undefined}>
        <circle
          cx="74"
          cy="74"
          r="54.2"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="3"
          strokeDasharray="68 22 44 18"
          strokeLinecap="round"
        />
        <polygon points="15,44 25,36 22,52" fill="#06B6D4" opacity="0.72" />
      </g>

      <g className={animated ? 'orias-energy-mirage-m' : undefined}>
        <circle
          cx="74"
          cy="74"
          r="54.2"
          fill="none"
          stroke="#DB2777"
          strokeWidth="3"
          strokeDasharray="52 24 60 16"
          strokeLinecap="round"
        />
        <polygon points="133,104 123,112 126,96" fill="#DB2777" opacity="0.72" />
      </g>

      <g className={animated ? 'orias-energy-mirage-y' : undefined}>
        <circle
          cx="74"
          cy="74"
          r="57.2"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="40 36 24 44"
          strokeLinecap="round"
        />
      </g>

      {/* Crisp fractured deep-indigo optical mirror anchor rim */}
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke={`url(#${uid}-mrg-anchor)`}
        strokeWidth="3.4"
      />
      <circle
        cx="74"
        cy="74"
        r="51.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeDasharray="24 48 12 64"
        strokeLinecap="round"
        className={animated ? 'orias-energy-stream-fast' : undefined}
      />

      {/* Hovering asymmetric shattered prism-glass diamond & triangle facets levitating independently */}
      <g className={animated ? 'orias-energy-levitate-1' : undefined}>
        <polygon points="74,2 84,15 74,23 64,15" fill={`url(#${uid}-mrg-facet)`} stroke="#1E1B4B" strokeWidth="1.2" />
        <polygon points="74,5 79,15 74,20" fill="#FFFFFF" opacity="0.75" />
        <polygon points="74,145 82,133 74,126 66,133" fill={`url(#${uid}-mrg-gold)`} stroke="#312E81" strokeWidth="1.1" />
      </g>

      <g className={animated ? 'orias-energy-levitate-2' : undefined}>
        <polygon points="138,34 146,54 129,48" fill={`url(#${uid}-mrg-facet)`} stroke="#312E81" strokeWidth="1.1" />
        <polygon points="9,92 22,88 18,108" fill={`url(#${uid}-mrg-gold)`} stroke="#312E81" strokeWidth="1.1" />
      </g>

      <g className={animated ? 'orias-energy-levitate-3' : undefined}>
        <polygon points="10,36 24,31 19,49" fill="#F0ABFC" stroke="#1E1B4B" strokeWidth="1.1" />
        <polygon points="139,94 127,108 124,90" fill="#67E8F9" stroke="#1E1B4B" strokeWidth="1.1" />
      </g>

      {/* Sharp optical refraction starlight glints */}
      <Star4 cx={29} cy={22} r={6.8} fill="#FFFFFF" stroke="#DB2777" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <Star4 cx={121} cy={125} r={6.8} fill="#67E8F9" stroke="#1E1B4B" strokeWidth={1.1} className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

export function DemonArt({ uid, animated }: FrameArtProps): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-dem-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#09090B" />
          <stop offset="38%" stopColor="#991B1B" />
          <stop offset="72%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#18181B" />
        </linearGradient>
        <linearGradient id={`${uid}-dem-horn`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#09090B" />
          <stop offset="50%" stopColor="#7F1D1D" />
          <stop offset="88%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>
        <linearGradient id={`${uid}-dem-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#18181B" />
          <stop offset="60%" stopColor="#7F1D1D" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>

      {/* Flapping demonic bat-wing flanges left & right */}
      <g className={animated ? 'orias-fx-bat-l' : undefined}>
        <path
          d="M 26 88 C 8 84 1 68 3 52 C 10 56 14 52 10 42 C 18 45 24 44 26 52 L 26 88 Z"
          fill={`url(#${uid}-dem-wing)`}
          stroke="#09090B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M 6 58 L 22 68 M 12 46 L 23 58" stroke="#F97316" strokeWidth="1.2" opacity="0.85" />
      </g>
      <g className={animated ? 'orias-fx-bat-r' : undefined}>
        <path
          d="M 122 88 C 140 84 147 68 145 52 C 138 56 134 52 138 42 C 130 45 124 44 122 52 L 122 88 Z"
          fill={`url(#${uid}-dem-wing)`}
          stroke="#09090B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M 142 58 L 126 68 M 136 46 L 125 58" stroke="#F97316" strokeWidth="1.2" opacity="0.85" />
      </g>

      {/* Forged molten hellfire chain ring */}
      <g className={animated ? 'orias-avframe-spin' : undefined} style={SPIN_CENTER}>
        <circle cx="74" cy="74" r="63" fill="none" stroke="#EA580C" strokeWidth="4" strokeDasharray="10 6" />
      </g>

      <ThickBezel strokeUrl={`url(#${uid}-dem-ring)`} outline="#09090B" width={8.6} innerGleam="#FDBA74" />

      {/* Surging brimstone lava stream */}
      <circle
        cx="74"
        cy="74"
        r="53.2"
        fill="none"
        stroke="#FDE047"
        strokeWidth="3"
        strokeDasharray="24 54 10 54"
        strokeLinecap="round"
        className={animated ? 'orias-fx-energy-flow-fast' : undefined}
      />

      {/* MASSIVE curved ribbed obsidian Oni / Demon horns crowning the top */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 54 25 C 32 23 12 15 10 1 C 21 9 32 10 43 13 C 50 15 56 18 61 23 Z"
          fill={`url(#${uid}-dem-horn)`}
          stroke="#09090B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M 24 11 L 28 19 M 34 13 L 37 21 M 44 15 L 47 22" stroke="#09090B" strokeWidth="1.4" />
        <path
          d="M 94 25 C 116 23 136 15 138 1 C 127 9 116 10 105 13 C 98 15 92 18 87 23 Z"
          fill={`url(#${uid}-dem-horn)`}
          stroke="#09090B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M 124 11 L 120 19 M 114 13 L 111 21 M 104 15 L 101 22" stroke="#09090B" strokeWidth="1.4" />
      </g>

      {/* Blazing demonic seal fang at bottom & rising brimstone embers */}
      <polygon points="74,120 85,132 74,146 63,132" fill="#DC2626" stroke="#09090B" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="74,125 79,132 74,139 69,132" fill="#FDE047" />
      <circle cx="20" cy="34" r="3.2" fill="#F97316" className={animated ? 'orias-fx-ember-1' : undefined} />
      <circle cx="128" cy="34" r="3.2" fill="#FDE047" className={animated ? 'orias-fx-ember-2' : undefined} />
      <circle cx="30" cy="116" r="2.8" fill="#EF4444" className={animated ? 'orias-fx-ember-3' : undefined} />
      <circle cx="118" cy="116" r="2.8" fill="#F97316" className={animated ? 'orias-fx-ember-4' : undefined} />
    </>
  );
}
