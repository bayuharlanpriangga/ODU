import type { OriasSceneBgProps } from './StarlightKingdom';

/**
 * 05. Lembah Taman Kristal (Crystal Garden Meadow) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Lush sunlit pastel botanical valley with volumetric glowing mushroom cottages, faceted
 * glass greenhouse conservatory with sunlit refraction, shimmering winding brook with soft
 * shore reflections, smiling lilypad frog, potted star-cactus, tulips, and fuzzy bumblebees.
 */
export function CrystalGardenMeadow({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(212,228,255,0.22)' : 'rgba(82,94,158,0.18)';

  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <filter id={`${uid}-glow-xl`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id={`${uid}-glow-md`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#0E1A3C' : '#586EC2'} floodOpacity={isTwilight ? '0.44' : '0.18'} />
        </filter>

        <linearGradient id={`${uid}-sky`} x1="0.1" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#122042' : '#D4F3F6'} />
          <stop offset="44%" stopColor={isTwilight ? '#203264' : '#ECF6FF'} />
          <stop offset="80%" stopColor={isTwilight ? '#343072' : '#F8F4FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#274066' : '#FFFBE4'} />
        </linearGradient>

        <linearGradient id={`${uid}-hill-far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#294872' : '#CBEFF5'} />
          <stop offset="100%" stopColor={isTwilight ? '#23335E' : '#E3E0FA'} />
        </linearGradient>

        <linearGradient id={`${uid}-hill-near`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#2D547B' : '#C3EEF3'} />
          <stop offset="56%" stopColor={isTwilight ? '#303F74' : '#E3E0FC'} />
          <stop offset="100%" stopColor={isTwilight ? '#242A5B' : '#EFEAFF'} />
        </linearGradient>

        <linearGradient id={`${uid}-brook`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#4482CE' : '#A9DEFF'} />
          <stop offset="48%" stopColor={isTwilight ? '#6274E0' : '#D5EEFF'} />
          <stop offset="100%" stopColor={isTwilight ? '#3C54A8' : '#EBE6FF'} />
        </linearGradient>

        <radialGradient id={`${uid}-mush-cap`} cx="36%" cy="24%" r="74%">
          <stop offset="0%" stopColor="#DDD0FF" />
          <stop offset="46%" stopColor="#B59BFF" />
          <stop offset="86%" stopColor="#8664EE" />
          <stop offset="100%" stopColor="#6D72E0" />
        </radialGradient>

        <radialGradient id={`${uid}-mush-blue`} cx="36%" cy="24%" r="74%">
          <stop offset="0%" stopColor="#DCF2FF" />
          <stop offset="52%" stopColor="#94D2FF" />
          <stop offset="100%" stopColor="#6EA0F2" />
        </radialGradient>

        <linearGradient id={`${uid}-stem-cyl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F8F6FF" />
          <stop offset="100%" stopColor="#DCD5FA" />
        </linearGradient>

        <radialGradient id={`${uid}-glass-dome`} cx="32%" cy="22%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#DEF4FF" stopOpacity="0.78" />
          <stop offset="88%" stopColor="#BCE4FF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#C4B8FA" stopOpacity="0.82" />
        </radialGradient>

        <radialGradient id={`${uid}-mint-3d`} cx="34%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#E6FBF8" />
          <stop offset="52%" stopColor="#B7EFE6" />
          <stop offset="100%" stopColor="#7FD2D8" />
        </radialGradient>

        <radialGradient id={`${uid}-gold-3d`} cx="36%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFDE0" />
          <stop offset="52%" stopColor="#FFE478" />
          <stop offset="100%" stopColor="#EBB020" />
        </radialGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A4DE" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#F5B8E6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. SUNLIT BOTANICAL SKY + VOLUMETRIC CLOUDS & FUZZY BUMBLEBEES */}
      <rect width="1920" height="1080" fill={`url(#${uid}-sky)`} />
      <circle cx="960" cy="360" r="420" fill="#FFFFFF" opacity={isTwilight ? '0.08' : '0.72'} filter={`url(#${uid}-glow-xl)`} />

      <g fill={isTwilight ? '#455794' : '#FFFFFF'} opacity="0.86">
        <path d="M 150 228 C 150 192 206 178 242 198 C 270 158 346 158 378 198 C 416 184 456 208 448 236 Z" />
        <path d="M 1335 198 C 1335 166 1386 154 1420 172 C 1448 136 1524 138 1554 174 C 1592 162 1628 184 1622 210 Z" />
      </g>

      {/* 3D Fuzzy Pastel Bumblebees */}
      {[
        { x: 562, y: 295, s: 1.0, flip: 1 },
        { x: 1278, y: 340, s: 0.85, flip: -1 },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s * b.flip} ${b.s})`} filter={`url(#${uid}-shadow)`}>
          <path d="M -40 22 Q -80 46 -108 16 Q -126 -4 -98 -16" fill="none" stroke="#8C9FD8" strokeWidth="2" strokeDasharray="5 8" opacity="0.58" />
          <ellipse cx="-6" cy="-24" rx="15" ry="19" transform="rotate(-18 -6 -24)" fill="#E6F5FF" opacity="0.92" stroke={edge} strokeWidth="1.1" />
          <ellipse cx="10" cy="-22" rx="14" ry="17" transform="rotate(18 10 -22)" fill="#FFFFFF" opacity="0.92" stroke={edge} strokeWidth="1.1" />
          <ellipse cx="0" cy="4" rx="35" ry="27" fill={`url(#${uid}-gold-3d)`} stroke={edge} strokeWidth="1.2" />
          <path d="M 4 -22 Q 10 4 4 30 M 18 -17 Q 24 4 18 25" fill="none" stroke="#8565EE" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="-18" cy="2" r="4" fill="#3B2B6E" />
          <circle cx="-6" cy="2" r="4" fill="#3B2B6E" />
          <circle cx="-19.4" cy="0.6" r="1.4" fill="#FFFFFF" />
          <circle cx="-7.4" cy="0.6" r="1.4" fill="#FFFFFF" />
          <path d="M -14 10 Q -11 14 -8 10" fill="none" stroke="#53408C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="-25" cy="9" r="7" fill={`url(#${uid}-blush)`} />
        </g>
      ))}

      {/* 2. ROLLING FAR PASTEL VALLEY HILLS */}
      <path d="M -40 726 C 260 578 610 594 960 694 C 1280 584 1620 574 1960 694 L 1960 1080 L -40 1080 Z" fill={`url(#${uid}-hill-far)`} />

      {/* 3. RIGHT-CENTER FACETED GLASS GREENHOUSE CONSERVATORY DOME */}
      <g transform="translate(1480 628)" filter={`url(#${uid}-shadow)`}>
        <rect x="-220" y="18" width="440" height="148" rx="16" fill={`url(#${uid}-stem-cyl)`} stroke={edge} strokeWidth="1.3" />
        {/* Luminous Translucent Glass Dome with Sunlit Reflection */}
        <path d="M -210 18 C -210 -162 -118 -232 0 -232 C 118 -232 210 -162 210 18 Z" fill={`url(#${uid}-glass-dome)`} stroke={edge} strokeWidth="1.4" />
        <path d="M -154 -36 C -140 -128 -86 -188 -24 -208" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" opacity="0.68" />
        {/* Fine Architectural Iron Mullions */}
        <path d="M -114 18 C -114 -132 -64 -220 0 -232 C 64 -220 114 -132 114 18" fill="none" stroke="#8E9ED8" strokeWidth="2.2" opacity="0.65" />
        <line x1="0" y1="-232" x2="0" y2="18" stroke="#8E9ED8" strokeWidth="2.2" opacity="0.65" />
        <path d="M -192 -64 Q 0 -46 192 -64 M -144 -146 Q 0 -132 144 -146" fill="none" stroke="#8E9ED8" strokeWidth="1.8" opacity="0.52" />

        {/* Glowing Botanical Sprout & Star Inside Dome */}
        <path d="M 0 18 L 0 -94" stroke="#62A8B8" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 0 -48 C -60 -52 -76 -104 -32 -114 C -6 -120 0 -80 0 -48 Z" fill={`url(#${uid}-mint-3d)`} />
        <path d="M 0 -64 C 60 -68 76 -120 32 -130 C 6 -136 0 -96 0 -64 Z" fill={`url(#${uid}-mint-3d)`} />
        <circle cx="0" cy="-142" r="34" fill="#FFE680" opacity="0.38" filter={`url(#${uid}-glow-md)`} />
        <path d="M 0 -178 L 9 -152 L 35 -143 L 9 -134 L 0 -108 L -9 -134 L -35 -143 L -9 -152 Z" fill={`url(#${uid}-gold-3d)`} />
        <path d="M 0 -264 L 8 -242 L 30 -234 L 8 -226 L 0 -204 L -8 -226 L -30 -234 L -8 -242 Z" fill={`url(#${uid}-gold-3d)`} />

        {/* Arched Glass Portal & Side Windows */}
        <path d="M -48 166 L -48 72 A 48 48 0 0 1 48 72 L 48 166 Z" fill="#C9E7FF" />
        <path d="M -38 166 L -38 78 A 38 38 0 0 1 38 78 L 38 166 Z" fill="#FFF4C2" />
        <rect x="-172" y="62" width="86" height="76" rx="20" fill="#ECE6FF" />
        <rect x="86" y="62" width="86" height="76" rx="20" fill="#ECE6FF" />
      </g>

      {/* 4. LEFT HERO 3D GLOWING POLKA-DOT MUSHROOM COTTAGES */}
      <g transform="translate(362 658)" filter={`url(#${uid}-shadow)`}>
        {/* Companion Sky-Blue Mushroom House */}
        <g transform="translate(218 86)">
          <path d="M -54 128 L -45 10 L 45 10 L 54 128 Z" fill={`url(#${uid}-stem-cyl)`} stroke={edge} strokeWidth="1.2" />
          <path d="M -102 18 C -102 -70 -50 -102 0 -102 C 50 -102 102 -70 102 18 Q 0 36 -102 18 Z" fill={`url(#${uid}-mush-blue)`} />
          <circle cx="-42" cy="-38" r="15" fill="#FFFFFF" opacity="0.9" />
          <circle cx="34" cy="-54" r="12" fill="#FFF6C4" opacity="0.92" />
          <circle cx="56" cy="-14" r="14" fill="#FFFFFF" opacity="0.88" />
          <path d="M -23 128 L -23 72 A 23 23 0 0 1 23 72 L 23 128 Z" fill="#E6DEFF" />
        </g>

        {/* Main Giant Lavender Mushroom Cottage */}
        <path d="M -116 194 L -94 -20 L 94 -20 L 116 194 Q 0 216 -116 194 Z" fill={`url(#${uid}-stem-cyl)`} stroke={edge} strokeWidth="1.3" />
        {/* Under-Cap Cast Shadow onto Stem */}
        <path d="M -98 -18 Q 0 22 98 -18 L 102 16 Q 0 46 -102 16 Z" fill="#7C5EC8" opacity="0.22" />
        {/* Sculpted 3D Mushroom Cap */}
        <path d="M -224 -10 C -224 -176 -120 -234 0 -234 C 120 -234 224 -176 224 -10 Q 0 30 -224 -10 Z" fill={`url(#${uid}-mush-cap)`} />
        <path d="M -165 -112 C -126 -184 -54 -216 24 -214" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.34" />
        {/* Soft Luminous Polka Dots */}
        <circle cx="-114" cy="-86" r="32" fill="#FFFFFF" opacity="0.92" />
        <circle cx="-14" cy="-154" r="26" fill="#FFF4C2" opacity="0.94" />
        <circle cx="98" cy="-108" r="30" fill="#FFFFFF" opacity="0.9" />
        <circle cx="148" cy="-42" r="20" fill="#E6F4FF" opacity="0.9" />
        <circle cx="-156" cy="-24" r="17" fill="#FFF4C2" opacity="0.9" />
        {/* Warm Glowing Round Windows & Arched Door */}
        <path d="M -44 198 L -44 102 A 44 44 0 0 1 44 102 L 44 198 Z" fill={`url(#${uid}-gold-3d)`} />
        <circle cx="19" cy="146" r="5.5" fill="#8E6EF7" />
        <circle cx="-55" cy="48" r="36" fill="#FFE680" opacity="0.28" filter={`url(#${uid}-glow-md)`} />
        <circle cx="-55" cy="48" r="25" fill={`url(#${uid}-gold-3d)`} stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="55" cy="48" r="36" fill="#FFE680" opacity="0.28" filter={`url(#${uid}-glow-md)`} />
        <circle cx="55" cy="48" r="25" fill={`url(#${uid}-gold-3d)`} stroke="#FFFFFF" strokeWidth="3" />
      </g>

      {/* 5. FOREGROUND MEADOW + WINDING BROOK + 3D SMILING LILYPAD FROG */}
      <path d="M -20 820 Q 480 764 960 828 T 1940 814 L 1940 1090 L -20 1090 Z" fill={`url(#${uid}-hill-near)`} />
      <path d="M 876 818 C 980 875 786 952 924 1090 L 1232 1090 C 1072 960 1168 880 1026 824 Z" fill={`url(#${uid}-brook)`} />
      {/* Shimmering Water Highlights */}
      <g stroke="#FFFFFF" strokeLinecap="round" opacity="0.72">
        <line x1="948" y1="868" x2="1042" y2="868" strokeWidth="3" />
        <line x1="910" y1="922" x2="1015" y2="922" strokeWidth="2.6" />
        <line x1="945" y1="1038" x2="1120" y2="1038" strokeWidth="3.2" />
      </g>

      {/* 3D Plush Frog Resting on Crystal Lilypad */}
      <g transform="translate(1036 972)">
        <ellipse cx="0" cy="28" rx="82" ry="22" fill="#5A88D6" opacity="0.22" filter={`url(#${uid}-glow-md)`} />
        <ellipse cx="0" cy="24" rx="76" ry="21" fill="#A6E6EE" stroke={edge} strokeWidth="1.2" />
        <circle cx="-24" cy="-24" r="16" fill={`url(#${uid}-mint-3d)`} stroke={edge} strokeWidth="1.1" />
        <circle cx="24" cy="-24" r="16" fill={`url(#${uid}-mint-3d)`} stroke={edge} strokeWidth="1.1" />
        <ellipse cx="0" cy="0" rx="44" ry="31" fill={`url(#${uid}-mint-3d)`} stroke={edge} strokeWidth="1.2" />
        <circle cx="-24" cy="-24" r="6.8" fill="#2E3668" />
        <circle cx="24" cy="-24" r="6.8" fill="#2E3668" />
        <circle cx="-26.2" cy="-26.4" r="2.6" fill="#FFFFFF" />
        <circle cx="21.8" cy="-26.4" r="2.6" fill="#FFFFFF" />
        <path d="M -14 2 Q 0 15 14 2" fill="none" stroke="#456A78" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="-27" cy="4" r="10" fill={`url(#${uid}-blush)`} />
        <circle cx="27" cy="4" r="10" fill={`url(#${uid}-blush)`} />
      </g>

      {/* 3D Potted Star-Cactus on Left & Blooming Pastel Tulips on Right */}
      <g transform="translate(178 948)" filter={`url(#${uid}-shadow)`}>
        <path d="M 30 -32 L 48 -32 C 59 -32 59 -64 44 -64 C 34 -64 34 -46 34 -42" fill={`url(#${uid}-mint-3d)`} />
        <path d="M -30 -24 L -48 -24 C -59 -24 -59 -54 -44 -54 C -34 -54 -34 -38 -34 -34" fill={`url(#${uid}-mint-3d)`} />
        <path d="M -34 0 L -34 -68 C -34 -90 -18 -100 0 -100 C 18 -100 34 -90 34 -68 L 34 0 Z" fill={`url(#${uid}-mint-3d)`} stroke={edge} strokeWidth="1.2" />
        <path d="M 0 -126 L 7.5 -107 L 26.5 -99.5 L 7.5 -92 L 0 -73 L -7.5 -92 L -26.5 -99.5 L -7.5 -107 Z" fill={`url(#${uid}-gold-3d)`} />
        <rect x="-44" y="-6" width="88" height="19" rx="8" fill="#B9A2FF" />
        <path d="M -36 13 L -27 58 L 27 58 L 36 13 Z" fill="#E6DEFF" />
        <circle cx="-11" cy="-52" r="4.2" fill="#2E3668" />
        <circle cx="11" cy="-52" r="4.2" fill="#2E3668" />
        <circle cx="-12.4" cy="-53.6" r="1.5" fill="#FFFFFF" />
        <circle cx="9.6" cy="-53.6" r="1.5" fill="#FFFFFF" />
        <path d="M -5 -42 Q 0 -37 5 -42" fill="none" stroke="#456A78" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="-20" cy="-44" r="8" fill={`url(#${uid}-blush)`} />
        <circle cx="20" cy="-44" r="8" fill={`url(#${uid}-blush)`} />
      </g>

      {[
        { x: 1642, y: 940, s: 1.0, col: '#D4C2FF' },
        { x: 1738, y: 970, s: 0.86, col: '#FFE68A' },
        { x: 1828, y: 935, s: 0.96, col: '#B5E2FF' },
      ].map((fl, i) => (
        <g key={i} transform={`translate(${fl.x} ${fl.y}) scale(${fl.s})`} filter={`url(#${uid}-shadow)`}>
          <path d="M 0 0 L 0 88" stroke="#76B8C4" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 0 58 C -36 58 -48 34 -36 20 C -18 28 -8 42 0 58 Z" fill={`url(#${uid}-mint-3d)`} />
          <path d="M 0 64 C 36 64 48 40 36 26 C 18 34 8 48 0 64 Z" fill={`url(#${uid}-mint-3d)`} />
          <path d="M -30 -22 C -30 8 -14 16 0 16 C 14 16 30 8 30 -22 L 24 -54 L 11 -35 L 0 -60 L -11 -35 L -24 -54 Z" fill={fl.col} stroke={edge} strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}
