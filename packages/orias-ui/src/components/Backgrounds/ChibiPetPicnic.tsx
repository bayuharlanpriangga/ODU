import type { OriasSceneBgProps } from './StarlightKingdom';

/**
 * 07. Bukit Piknik Gemas (Chibi Pet Picnic) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Sunlit pastel meadow overlooking rolling lavender hills & fairytale windmill, framed by a
 * luminous blossoming lilac-cherry tree with layered volumetric foliage, checkered picnic
 * blanket with star cake, plush 3D bunny, floppy-eared puppy, sleeping teddy bear, and baby
 * ducklings paddling in a reflective crystal pond.
 */
export function ChibiPetPicnic({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(220,210,255,0.22)' : 'rgba(94,76,158,0.18)';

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
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#120D38' : '#6652B8'} floodOpacity={isTwilight ? '0.44' : '0.18'} />
        </filter>

        <linearGradient id={`${uid}-sky`} x1="0.1" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#171440' : '#D5EEFF'} />
          <stop offset="50%" stopColor={isTwilight ? '#2C2464' : '#F1EFFF'} />
          <stop offset="100%" stopColor={isTwilight ? '#423278' : '#FFF7E0'} />
        </linearGradient>

        <linearGradient id={`${uid}-meadow-back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#313F76' : '#D7EBF8'} />
          <stop offset="100%" stopColor={isTwilight ? '#262C5C' : '#E7E0FF'} />
        </linearGradient>

        <linearGradient id={`${uid}-meadow-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#364A7A' : '#D2F1F5'} />
          <stop offset="54%" stopColor={isTwilight ? '#343672' : '#EBE7FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#262356' : '#F4EEFF'} />
        </linearGradient>

        <radialGradient id={`${uid}-blossom-a`} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#F9E2FA" />
          <stop offset="100%" stopColor="#DFCAFA" />
        </radialGradient>

        <radialGradient id={`${uid}-blossom-b`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFF6FC" />
          <stop offset="54%" stopColor="#EBE2FF" />
          <stop offset="100%" stopColor="#C8BBF8" />
        </radialGradient>

        <radialGradient id={`${uid}-fur`} cx="36%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F6F2FF" />
          <stop offset="100%" stopColor="#DCD3FA" />
        </radialGradient>

        <radialGradient id={`${uid}-bear`} cx="36%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#F5F0FF" />
          <stop offset="62%" stopColor="#DFD3FF" />
          <stop offset="100%" stopColor="#BEA9FA" />
        </radialGradient>

        <radialGradient id={`${uid}-duck`} cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFDE0" />
          <stop offset="56%" stopColor="#FFF0A0" />
          <stop offset="100%" stopColor="#F2C848" />
        </radialGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A4DE" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#F5B8E6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. SUNLIT MEADOW SKY + SOFT CLOUDS & FLYING KITE */}
      <rect width="1920" height="1080" fill={`url(#${uid}-sky)`} />
      <circle cx="1020" cy="360" r="400" fill="#FFFFFF" opacity={isTwilight ? '0.08' : '0.72'} filter={`url(#${uid}-glow-xl)`} />

      <g fill={isTwilight ? '#4B448C' : '#FFFFFF'} opacity="0.88">
        <path d="M 646 188 C 646 150 706 136 744 156 C 774 116 856 118 892 158 C 932 146 976 170 968 200 Z" />
        <path d="M 1336 238 C 1336 202 1390 192 1426 208 C 1456 172 1532 174 1562 210 C 1598 200 1636 220 1630 248 Z" />
      </g>

      {/* Pastel Diamond Kite */}
      <g transform="translate(1158 242) rotate(14)" filter={`url(#${uid}-shadow)`}>
        <path d="M 0 48 Q -24 104 16 156 Q 44 192 18 238" fill="none" stroke="#9B8AD8" strokeWidth="1.8" strokeDasharray="4 6" />
        <polygon points="0,-48 38,0 0,48 -38,0" fill="#FFE680" stroke={edge} strokeWidth="1.2" />
        <polygon points="0,-48 38,0 0,0" fill="#C7B5FF" />
        <polygon points="0,48 -38,0 0,0" fill="#BCE4FF" />
      </g>

      {/* 2. DISTANT ROLLING HILLS + CHARMING WINDMILL */}
      <path d="M -40 726 C 260 604 640 598 980 690 C 1320 568 1640 578 1960 690 L 1960 1080 L -40 1080 Z" fill={`url(#${uid}-meadow-back)`} />
      <g transform="translate(1548 556)" filter={`url(#${uid}-shadow)`}>
        <path d="M -54 112 L -35 -64 L 35 -64 L 54 112 Z" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
        <path d="M -48 -60 Q 0 -118 48 -60 Z" fill="#9272F6" />
        <path d="M -17 112 L -17 74 A 17 17 0 0 1 17 74 L 17 112 Z" fill={`url(#${uid}-duck)`} />
        <circle cx="0" cy="14" r="15" fill="#D5ECFF" stroke="#FFFFFF" strokeWidth="2.5" />
        <g transform="translate(0 -54) rotate(22)">
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <line x1="0" y1="0" x2="0" y2="-106" stroke="#7A65BE" strokeWidth="3.5" strokeLinecap="round" />
              <rect x="2" y="-100" width="25" height="66" rx="6" fill="#F2ECFF" stroke={edge} strokeWidth="1" opacity="0.94" />
            </g>
          ))}
          <circle cx="0" cy="0" r="13" fill={`url(#${uid}-duck)`} />
        </g>
      </g>

      {/* 3. GIANT BLOSSOMING LILAC-CHERRY TREE WITH LAYERED VOLUMETRIC CANOPY */}
      <g transform="translate(188 608)" filter={`url(#${uid}-shadow)`}>
        <path d="M -48 274 C -36 150 -48 48 -80 -38 L -24 -48 C 8 24 22 -16 90 -60 L 116 -14 C 54 42 36 142 58 274 Z" fill="#DFD4FA" stroke={edge} strokeWidth="1.2" />
        <circle cx="-118" cy="-120" r="140" fill={`url(#${uid}-blossom-b)`} />
        <circle cx="48" cy="-178" r="164" fill={`url(#${uid}-blossom-a)`} />
        <circle cx="196" cy="-98" r="130" fill={`url(#${uid}-blossom-b)`} />
        <circle cx="-20" cy="-72" r="122" fill="#FFFFFF" opacity="0.62" />
        {/* Floating Blossom Petals */}
        {[
          [268, -20, 18],
          [344, 62, -22],
          [238, 118, 30],
          [424, 15, -14],
          [308, 165, 12],
        ].map(([px, py, rot], idx) => (
          <ellipse key={idx} cx={px as number} cy={py as number} rx="11" ry="6" transform={`rotate(${rot} ${px} ${py})`} fill="#F5B5E5" opacity="0.86" />
        ))}
      </g>

      {/* 4. FOREGROUND MEADOW + CRYSTAL DUCKLING POND + PICNIC BLANKET */}
      <path d="M -20 815 Q 480 754 960 818 T 1940 804 L 1940 1090 L -20 1090 Z" fill={`url(#${uid}-meadow-front)`} />

      {/* Reflective Crystal Pond & Two 3D Plush Baby Ducklings */}
      <g transform="translate(1548 946)">
        <ellipse cx="0" cy="18" rx="242" ry="70" fill="#BFE4FF" stroke={edge} strokeWidth="1.2" />
        <ellipse cx="-18" cy="14" rx="190" ry="46" fill="#E3F4FF" />
        <ellipse cx="-62" cy="18" rx="44" ry="10" fill="#FFFFFF" opacity="0.72" />
        <ellipse cx="54" cy="30" rx="34" ry="8" fill="#FFFFFF" opacity="0.72" />
        {/* Duckling 1 Wearing Sky-Blue Ribbon */}
        <g transform="translate(-62 -10)">
          <ellipse cx="0" cy="16" rx="35" ry="21" fill={`url(#${uid}-duck)`} stroke={edge} strokeWidth="1.1" />
          <circle cx="-12" cy="-14" r="25" fill={`url(#${uid}-duck)`} stroke={edge} strokeWidth="1.1" />
          <path d="M -12 -39 L -27 -47 L -25 -33 Z M -12 -39 L 3 -47 L 1 -33 Z" fill="#92D0FF" />
          <circle cx="-20" cy="-15" r="3.8" fill="#46367A" />
          <circle cx="-21.4" cy="-16.4" r="1.4" fill="#FFFFFF" />
          <ellipse cx="-35" cy="-9" rx="7.5" ry="4.4" fill="#F2B824" />
          <circle cx="-14" cy="-8" r="7" fill={`url(#${uid}-blush)`} />
        </g>
        {/* Duckling 2 */}
        <g transform="translate(54 10) scale(0.82)">
          <ellipse cx="0" cy="16" rx="35" ry="21" fill={`url(#${uid}-duck)`} stroke={edge} strokeWidth="1.1" />
          <circle cx="-12" cy="-14" r="25" fill={`url(#${uid}-duck)`} stroke={edge} strokeWidth="1.1" />
          <circle cx="-20" cy="-15" r="3.8" fill="#46367A" />
          <circle cx="-21.4" cy="-16.4" r="1.4" fill="#FFFFFF" />
          <ellipse cx="-35" cy="-9" rx="7.5" ry="4.4" fill="#F2B824" />
          <circle cx="-14" cy="-8" r="7" fill={`url(#${uid}-blush)`} />
        </g>
      </g>

      {/* Soft Pastel Gingham Picnic Blanket & Star Cake */}
      <g transform="translate(760 950)" filter={`url(#${uid}-shadow)`}>
        <polygon points="-248,-48 248,-48 314,88 -314,88" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
        <polygon points="-248,-48 248,-48 314,88 -314,88" fill="#DDD2FF" opacity="0.38" />
        <line x1="-132" y1="-48" x2="-168" y2="88" stroke="#C5B4FF" strokeWidth="16" opacity="0.52" />
        <line x1="0" y1="-48" x2="0" y2="88" stroke="#C5B4FF" strokeWidth="16" opacity="0.52" />
        <line x1="132" y1="-48" x2="168" y2="88" stroke="#C5B4FF" strokeWidth="16" opacity="0.52" />
        {/* Star Cake on Porcelain Plate */}
        <ellipse cx="0" cy="24" rx="56" ry="17" fill="#FFFFFF" stroke={edge} strokeWidth="1.1" />
        <rect x="-35" y="-12" width="70" height="35" rx="11" fill="#FFF3C2" />
        <path d="M -37 -6 Q -18 9 0 -6 Q 18 9 37 -6 L 37 -15 Q 0 -24 -37 -15 Z" fill="#F5BBE9" />
        <path d="M 0 -40 L 5.5 -27 L 18.5 -21.5 L 5.5 -16 L 0 -3 L -5.5 -16 L -18.5 -21.5 L -5.5 -27 Z" fill={`url(#${uid}-duck)`} />
      </g>

      {/* 5. 3D PLUSH PET FRIENDS WITH GROUND SHADOWS & GLOSSY EYES */}
      {/* Chubby Bunny */}
      <g transform="translate(555 882)">
        <ellipse cx="0" cy="60" rx="44" ry="11" fill="#7660C8" opacity="0.22" filter={`url(#${uid}-glow-md)`} />
        <ellipse cx="-16" cy="-58" rx="12" ry="29" transform="rotate(-12 -16 -58)" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.1" />
        <ellipse cx="-16" cy="-58" rx="5.5" ry="18" transform="rotate(-12 -16 -58)" fill="#F5B5E5" opacity="0.72" />
        <ellipse cx="22" cy="-52" rx="12" ry="27" transform="rotate(26 22 -52)" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.1" />
        <ellipse cx="0" cy="30" rx="39" ry="31" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.2" />
        <circle cx="0" cy="-14" r="35" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.2" />
        <ellipse cx="-12" cy="-15" rx="4.6" ry="5.4" fill="#3B2B6E" />
        <ellipse cx="12" cy="-15" rx="4.6" ry="5.4" fill="#3B2B6E" />
        <circle cx="-13.6" cy="-17" r="1.9" fill="#FFFFFF" />
        <circle cx="10.4" cy="-17" r="1.9" fill="#FFFFFF" />
        <path d="M -4 -7 Q 0 -3 4 -7" fill="none" stroke="#5E4898" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="-22" cy="-9" r="9" fill={`url(#${uid}-blush)`} />
        <circle cx="22" cy="-9" r="9" fill={`url(#${uid}-blush)`} />
        <path d="M 36 10 L 42 22 L 54 27 L 42 32 L 36 44 L 30 32 L 18 27 L 30 22 Z" fill={`url(#${uid}-duck)`} />
      </g>

      {/* Floppy-Eared Puppy */}
      <g transform="translate(976 888)">
        <ellipse cx="0" cy="58" rx="44" ry="11" fill="#7660C8" opacity="0.22" filter={`url(#${uid}-glow-md)`} />
        <ellipse cx="-39" cy="-14" rx="14" ry="25" transform="rotate(14 -39 -14)" fill="#DDD2FF" stroke={edge} strokeWidth="1.1" />
        <ellipse cx="39" cy="-14" rx="14" ry="25" transform="rotate(-14 39 -14)" fill="#DDD2FF" stroke={edge} strokeWidth="1.1" />
        <ellipse cx="0" cy="30" rx="39" ry="29" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.2" />
        <circle cx="0" cy="-14" r="36" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.2" />
        <circle cx="-14" cy="-18" r="13" fill="#E3F3FF" />
        <ellipse cx="-13" cy="-16" rx="4.6" ry="5.4" fill="#3B2B6E" />
        <ellipse cx="13" cy="-16" rx="4.6" ry="5.4" fill="#3B2B6E" />
        <circle cx="-14.6" cy="-18" r="1.9" fill="#FFFFFF" />
        <circle cx="11.4" cy="-18" r="1.9" fill="#FFFFFF" />
        <ellipse cx="0" cy="-8" rx="5.2" ry="3.6" fill="#46367A" />
        <path d="M -5 0 Q 0 11 5 0" fill="#F5A6E0" />
        <circle cx="-23" cy="-7" r="9" fill={`url(#${uid}-blush)`} />
        <circle cx="23" cy="-7" r="9" fill={`url(#${uid}-blush)`} />
      </g>

      {/* Sleepy Lavender Teddy Bear Under Blossom Tree */}
      <g transform="translate(274 885)">
        <ellipse cx="0" cy="64" rx="52" ry="12" fill="#7660C8" opacity="0.22" filter={`url(#${uid}-glow-md)`} />
        <circle cx="-26" cy="-42" r="15" fill={`url(#${uid}-bear)`} />
        <circle cx="26" cy="-42" r="15" fill={`url(#${uid}-bear)`} />
        <ellipse cx="0" cy="28" rx="45" ry="37" fill={`url(#${uid}-bear)`} stroke={edge} strokeWidth="1.2" />
        <circle cx="0" cy="-14" r="37" fill={`url(#${uid}-bear)`} stroke={edge} strokeWidth="1.2" />
        <ellipse cx="0" cy="-2" rx="17" ry="12.5" fill="#FFFFFF" />
        <path d="M -18 -16 Q -12 -10 -6 -16 M 6 -16 Q 12 -10 18 -16" fill="none" stroke="#53408C" strokeWidth="2.3" strokeLinecap="round" />
        <ellipse cx="0" cy="-6" rx="5" ry="3.4" fill="#46367A" />
        <circle cx="-23" cy="-8" r="9" fill={`url(#${uid}-blush)`} />
        <circle cx="23" cy="-8" r="9" fill={`url(#${uid}-blush)`} />
      </g>
    </svg>
  );
}
