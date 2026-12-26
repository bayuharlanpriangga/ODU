import type { OriasSceneBgProps } from './StarlightKingdom';

/**
 * 02. Desa Kucing Penyihir (Witch Cat Village) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Luminous lavender-dusk fairy village bathed in giant moonbeam glow, crooked 3D-shaded
 * witch-hat cottages with warm window light spill, glowing lantern garlands, sleeping
 * plush rooftop kitten, crystal owl perched on a signpost, and cobblestone courtyard.
 */
export function WitchCatVillage({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(220,210,255,0.2)' : 'rgba(88,66,158,0.18)';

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
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id={`${uid}-glow-md`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#0E0826' : '#583EB0'} floodOpacity={isTwilight ? '0.46' : '0.18'} />
        </filter>

        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0.1" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#140E34' : '#CFC3FF'} />
          <stop offset="36%" stopColor={isTwilight ? '#251B5A' : '#E3DBFF'} />
          <stop offset="72%" stopColor={isTwilight ? '#3F2F82' : '#F4ECFF'} />
          <stop offset="100%" stopColor={isTwilight ? '#544098' : '#FFF1D6'} />
        </linearGradient>

        <radialGradient id={`${uid}-moon-sphere`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFDF2" />
          <stop offset="56%" stopColor="#FFF5CC" />
          <stop offset="88%" stopColor="#F2DB96" />
          <stop offset="100%" stopColor="#DFC6EE" />
        </radialGradient>

        <linearGradient id={`${uid}-roof-violet`} x1="0.1" y1="0" x2="0.9" y2="0.95">
          <stop offset="0%" stopColor={isTwilight ? '#A88CFF' : '#A688FF'} />
          <stop offset="45%" stopColor={isTwilight ? '#7D5CF0' : '#805FF2'} />
          <stop offset="86%" stopColor={isTwilight ? '#4E31B8' : '#5B3CD2'} />
          <stop offset="100%" stopColor={isTwilight ? '#6278E0' : '#718AF2'} />
        </linearGradient>

        <linearGradient id={`${uid}-roof-ice`} x1="0.1" y1="0" x2="0.9" y2="0.95">
          <stop offset="0%" stopColor="#B8E4FF" />
          <stop offset="48%" stopColor="#77C0FA" />
          <stop offset="88%" stopColor="#6560E0" />
          <stop offset="100%" stopColor="#8472F5" />
        </linearGradient>

        <linearGradient id={`${uid}-stucco`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={isTwilight ? '#6050A4' : '#FFFFFF'} />
          <stop offset="58%" stopColor={isTwilight ? '#463882' : '#F6F1FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#322664' : '#DFD5FA'} />
        </linearGradient>

        <radialGradient id={`${uid}-warm-win`} cx="50%" cy="45%" r="58%">
          <stop offset="0%" stopColor="#FFFDE4" />
          <stop offset="58%" stopColor="#FFE680" />
          <stop offset="100%" stopColor="#F2B838" />
        </radialGradient>

        <radialGradient id={`${uid}-fur`} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F4EFFF" />
          <stop offset="100%" stopColor="#D9CEFA" />
        </radialGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A6E0" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#F5B8E6" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-hill-fg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#3F327A' : '#ECE6FF'} />
          <stop offset="58%" stopColor={isTwilight ? '#2C215C' : '#DDD6FA'} />
          <stop offset="100%" stopColor={isTwilight ? '#1D1542' : '#CFD2F8'} />
        </linearGradient>
      </defs>

      {/* 1. LAVENDER DUSK SKY + GIANT LUMINOUS FULL MOON */}
      <rect width="1920" height="1080" fill={`url(#${uid}-sky)`} />

      {/* Giant Painted Full Moon with Volumetric Corona & Lunar Maria Shading */}
      <g transform="translate(960 320)">
        <circle cx="0" cy="0" r="295" fill="#FFF4BF" opacity={isTwilight ? '0.24' : '0.52'} filter={`url(#${uid}-glow-xl)`} />
        <circle cx="0" cy="0" r="206" fill="none" stroke="#FFF7CE" strokeWidth="2" strokeDasharray="7 12" opacity="0.6" />
        <circle cx="0" cy="0" r="158" fill={`url(#${uid}-moon-sphere)`} stroke={edge} strokeWidth="1.4" />
        {/* Soft Painted Lunar Craters */}
        <circle cx="-48" cy="-34" r="28" fill="#EBD392" opacity="0.42" />
        <circle cx="52" cy="-46" r="16" fill="#EBD392" opacity="0.34" />
        <circle cx="28" cy="52" r="34" fill="#EBD392" opacity="0.38" />
        <circle cx="-62" cy="44" r="18" fill="#EBD392" opacity="0.32" />
        <path d="M -112 -84 A 144 144 0 0 1 82 -118" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.58" />
      </g>

      {/* Soft Glowing Starfield */}
      {[
        [165, 130, 14, '#FFE57A'],
        [385, 185, 9, '#FFFFFF'],
        [605, 112, 11, '#FFE57A'],
        [1315, 120, 12, '#FFE57A'],
        [1560, 182, 10, '#9FD6FF'],
        [1765, 125, 14, '#FFE57A'],
        [245, 315, 8, '#A6D8FF'],
        [1695, 325, 10, '#FFFFFF'],
      ].map(([x, y, r, col], idx) => {
        const cx = x as number;
        const cy = y as number;
        const rad = r as number;
        const ir = rad * 0.26;
        return (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={rad * 2} fill={col as string} opacity="0.24" filter={`url(#${uid}-glow-md)`} />
            <path
              d={`M ${cx} ${cy - rad} Q ${cx + ir} ${cy - ir} ${cx + rad} ${cy} Q ${cx + ir} ${cy + ir} ${cx} ${cy + rad} Q ${cx - ir} ${cy + ir} ${cx - rad} ${cy} Q ${cx - ir} ${cy - ir} ${cx} ${cy - rad} Z`}
              fill={col as string}
            />
          </g>
        );
      })}

      {/* Translucent Feathered Clouds Drifting Across Moon */}
      <g opacity={isTwilight ? '0.52' : '0.82'}>
        <path d="M 520 385 C 520 350 578 338 614 355 C 642 322 718 322 748 358 C 786 346 824 368 818 394 Z" fill="#FFFFFF" />
        <path d="M 1055 296 C 1055 268 1104 258 1138 272 C 1165 244 1234 246 1262 276 C 1296 266 1326 284 1320 306 Z" fill="#FFFFFF" />
      </g>

      {/* 2. MISTY DISTANT VILLAGE HORIZON & SILHOUETTE SPIRES */}
      <path
        d="M -20 742 Q 330 618 680 726 T 1360 698 T 1940 735 L 1940 1080 L -20 1080 Z"
        fill={isTwilight ? '#271D56' : '#DBD1FA'}
      />
      <g fill={isTwilight ? '#352870' : '#C9BCF7'} opacity="0.86">
        <rect x="642" y="618" width="78" height="114" rx="6" />
        <path d="M 622 622 Q 681 512 740 622 Z" />
        <rect x="674" y="646" width="14" height="22" rx="7" fill="#FFF3B8" opacity="0.8" />
        <rect x="734" y="644" width="66" height="88" rx="6" />
        <path d="M 718 648 L 767 568 L 816 648 Z" />
        <rect x="1116" y="628" width="74" height="104" rx="6" />
        <path d="M 1098 632 Q 1153 532 1208 632 Z" />
        <rect x="1208" y="606" width="88" height="126" rx="6" />
        <path d="M 1188 610 L 1252 504 L 1316 610 Z" />
        <circle cx="1252" cy="644" r="10" fill="#FFF3B8" opacity="0.8" />
      </g>

      {/* 3. LEFT HERO CROOKED WITCH-HAT COTTAGE WITH ROOF SHINGLES & WINDOW GLOW */}
      <g transform="translate(275 688)" filter={`url(#${uid}-shadow)`}>
        {/* Chimney + Soft Luminous Star Smoke */}
        <rect x="104" y="-238" width="44" height="94" rx="6" fill={`url(#${uid}-stucco)`} stroke={edge} strokeWidth="1.2" />
        <circle cx="132" cy="-272" r="20" fill="#FFFFFF" opacity="0.82" />
        <circle cx="154" cy="-308" r="26" fill="#EFEAFF" opacity="0.68" />
        <circle cx="128" cy="-346" r="16" fill="#E6F4FF" opacity="0.58" />

        {/* Sculpted Cottage Stucco Walls + Timber Framing */}
        <path d="M -188 -50 L 188 -50 L 204 224 L -204 224 Z" fill={`url(#${uid}-stucco)`} stroke={edge} strokeWidth="1.3" />
        {/* Under-Eave Cast Shadow on Wall */}
        <path d="M -190 -50 Q 0 -16 190 -50 L 194 -18 Q 0 12 -194 -18 Z" fill="#8C74D6" opacity="0.22" />

        {/* Crooked 3D Witch-Hat Roof with Highlight Ridge & Shingle Texture Lines */}
        <path
          d="M -242 -42 C -174 -96 -116 -232 20 -318 C 64 -344 98 -304 64 -258 C 126 -182 190 -98 244 -42 Q 0 -8 -242 -42 Z"
          fill={`url(#${uid}-roof-violet)`}
        />
        {/* Sunlit/Moonlit Roof Rim Highlight */}
        <path d="M -212 -52 C -152 -104 -96 -222 22 -306" fill="none" stroke="#DFD2FF" strokeWidth="7" strokeLinecap="round" opacity="0.48" />
        <path d="M -146 -112 Q 0 -92 146 -112 M -108 -168 Q 4 -152 108 -168" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.22" strokeDasharray="16 14" />
        {/* Golden Hat Ribbon Band */}
        <path d="M -198 -58 Q 0 -26 198 -58" fill="none" stroke="#FFE26E" strokeWidth="11" strokeLinecap="round" />
        <path d="M -194 -60 Q 0 -29 194 -60" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />

        {/* Warm Illuminated Windows with Radial Glow Spill */}
        <circle cx="0" cy="-122" r="48" fill="#FFE680" opacity="0.32" filter={`url(#${uid}-glow-md)`} />
        <circle cx="0" cy="-122" r="35" fill="#7D62CC" />
        <circle cx="0" cy="-122" r="29" fill={`url(#${uid}-warm-win)`} />
        <line x1="0" y1="-151" x2="0" y2="-93" stroke="#7D62CC" strokeWidth="2.5" />
        <line x1="-29" y1="-122" x2="29" y2="-122" stroke="#7D62CC" strokeWidth="2.5" />

        {/* Arched Wooden Door & Glowing Side Windows */}
        <path d="M -54 224 L -54 94 A 54 54 0 0 1 54 94 L 54 224 Z" fill="#B69EFF" />
        <path d="M -46 224 L -46 98 A 46 46 0 0 1 46 98 L 46 224 Z" fill="#C9B7FF" />
        <circle cx="0" cy="112" r="19" fill={`url(#${uid}-warm-win)`} />
        <circle cx="32" cy="158" r="5.5" fill="#FFD426" />

        <rect x="-158" y="26" width="74" height="78" rx="37" fill="#8C74D6" />
        <rect x="-152" y="32" width="62" height="66" rx="31" fill={`url(#${uid}-warm-win)`} />
        <rect x="84" y="26" width="74" height="78" rx="37" fill="#8C74D6" />
        <rect x="90" y="32" width="62" height="66" rx="31" fill={`url(#${uid}-warm-win)`} />
        <rect x="-164" y="98" width="88" height="20" rx="8" fill="#9B7BFF" />
        <rect x="76" y="98" width="88" height="20" rx="8" fill="#9B7BFF" />

        {/* Plush 3D Sleeping Kitten Curled on Roof Eave */}
        <g transform="translate(-114 -72)">
          <ellipse cx="4" cy="28" rx="44" ry="9" fill="#5A3EC4" opacity="0.3" filter={`url(#${uid}-glow-md)`} />
          <ellipse cx="0" cy="10" rx="40" ry="25" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.1" />
          <path d="M -27 -5 L -33 -25 L -11 -12 Z" fill="#E6DDFF" />
          <path d="M 8 -9 L 17 -26 L 23 -4 Z" fill="#E6DDFF" />
          <circle cx="-4" cy="4" r="23" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.1" />
          <path d="M -14 4 Q -9 9 -4 4 M 2 4 Q 7 9 12 4" fill="none" stroke="#5E4898" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-16" cy="10" r="7" fill={`url(#${uid}-blush)`} />
          <circle cx="14" cy="10" r="7" fill={`url(#${uid}-blush)`} />
          <path d="M 30 14 Q 54 8 46 -12" fill="none" stroke="#EDE7FF" strokeWidth="9" strokeLinecap="round" />
        </g>
      </g>

      {/* 4. RIGHT HERO CRYSTAL APOTHECARY TOWER + PLUSH OWL */}
      <g transform="translate(1635 656)" filter={`url(#${uid}-shadow)`}>
        <rect x="-158" y="-112" width="316" height="368" rx="18" fill={`url(#${uid}-stucco)`} stroke={edge} strokeWidth="1.3" />
        <path d="M -200 -104 Q 0 -354 200 -104 Q 0 -76 -200 -104 Z" fill={`url(#${uid}-roof-ice)`} />
        <path d="M -145 -114 Q -46 -275 0 -322" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.38" />
        <circle cx="0" cy="-282" r="28" fill="#FFE680" opacity="0.35" filter={`url(#${uid}-glow-md)`} />
        <path d="M 0 -314 L 8 -292 L 30 -284 L 8 -276 L 0 -254 L -8 -276 L -30 -284 L -8 -292 Z" fill="#FFE47A" />

        {/* Glowing Round Apothecary Rose-Window */}
        <circle cx="0" cy="24" r="84" fill="#FFE680" opacity="0.28" filter={`url(#${uid}-glow-md)`} />
        <circle cx="0" cy="24" r="68" fill="#A6C8FA" />
        <circle cx="0" cy="24" r="56" fill={`url(#${uid}-warm-win)`} />
        <line x1="0" y1="-32" x2="0" y2="80" stroke="#7D62CC" strokeWidth="2.8" />
        <line x1="-56" y1="24" x2="56" y2="24" stroke="#7D62CC" strokeWidth="2.8" />

        {/* Wrought-Iron Hanging Sign + 3D Plush Crystal Owl */}
        <line x1="-158" y1="-22" x2="-234" y2="-22" stroke="#6E58AD" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-198" cy="16" r="30" fill="#FFFFFF" stroke={edge} strokeWidth="1.3" />
        <circle cx="-198" cy="20" r="16" fill="#9B7BFF" opacity="0.82" />
        <g transform="translate(-198 -50)">
          <ellipse cx="0" cy="4" rx="23" ry="27" fill="#E3DBFF" stroke={edge} strokeWidth="1.1" />
          <path d="M -17 -16 L -23 -29 L -6 -20 M 17 -16 L 23 -29 L 6 -20" fill="#C7B5FF" />
          <ellipse cx="0" cy="14" rx="14" ry="13" fill="#FFFFFF" />
          <circle cx="-8.5" cy="-4" r="8" fill="#FFFFFF" />
          <circle cx="8.5" cy="-4" r="8" fill="#FFFFFF" />
          <circle cx="-8" cy="-3.5" r="3.8" fill="#3B2B6E" />
          <circle cx="8" cy="-3.5" r="3.8" fill="#3B2B6E" />
          <circle cx="-9.2" cy="-5" r="1.4" fill="#FFFFFF" />
          <circle cx="6.8" cy="-5" r="1.4" fill="#FFFFFF" />
          <path d="M -3.5 1 L 3.5 1 L 0 7 Z" fill="#FFD426" />
        </g>
      </g>

      {/* 5. LUMINOUS STAR LANTERN GARLAND ARCHING ACROSS PLAZA */}
      <g>
        <path d="M 472 648 Q 960 768 1478 626" fill="none" stroke="#7A65B8" strokeWidth="2.4" opacity="0.7" />
        {[
          [602, 690, '#FFE47A'],
          [742, 718, '#9FD6FF'],
          [892, 732, '#F6B8E8'],
          [1042, 730, '#FFE47A'],
          [1192, 712, '#C7B5FF'],
          [1336, 680, '#FFE47A'],
        ].map(([lx, ly, col], idx) => (
          <g key={idx} transform={`translate(${lx} ${ly})`}>
            <line x1="0" y1="0" x2="0" y2="18" stroke="#7A65B8" strokeWidth="1.6" />
            <circle cx="0" cy="31" r="34" fill={col as string} opacity="0.34" filter={`url(#${uid}-glow-md)`} />
            <circle cx="0" cy="31" r="14" fill={col as string} />
            <circle cx="-4" cy="27" r="4.5" fill="#FFFFFF" opacity="0.82" />
          </g>
        ))}
      </g>

      {/* 6. FOREGROUND COBBLESTONE HILL, GLOWING STREETLAMP & 3D WITCH CAT */}
      <path d="M -20 888 Q 480 828 960 884 T 1940 874 L 1940 1090 L -20 1090 Z" fill={`url(#${uid}-hill-fg)`} />
      <path d="M 775 1090 Q 915 958 978 884 L 1068 886 Q 1034 975 1196 1090 Z" fill={isTwilight ? '#4A3B8A' : '#FAF7FF'} />
      {/* Subtle Perspective Cobblestones on Path */}
      <g fill={isTwilight ? '#5F4FA6' : '#E2DAF8'} opacity="0.65">
        <ellipse cx="955" cy="952" rx="22" ry="6" />
        <ellipse cx="1028" cy="988" rx="28" ry="7.5" />
        <ellipse cx="912" cy="1022" rx="34" ry="8.5" />
        <ellipse cx="1064" cy="1044" rx="36" ry="9" />
      </g>

      {/* Wrought-Iron Crescent Streetlamp Casting Warm Golden Pool */}
      <g transform="translate(1312 768)">
        <ellipse cx="-48" cy="222" rx="76" ry="18" fill="#FFE680" opacity="0.28" filter={`url(#${uid}-glow-md)`} />
        <line x1="0" y1="224" x2="0" y2="10" stroke="#6852A8" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 0 12 C 0 -24 -48 -24 -50 8" fill="none" stroke="#6852A8" strokeWidth="4.8" strokeLinecap="round" />
        <circle cx="-50" cy="26" r="48" fill="#FFE680" opacity="0.42" filter={`url(#${uid}-glow-md)`} />
        <circle cx="-50" cy="26" r="17" fill={`url(#${uid}-warm-win)`} />
      </g>

      {/* 3D Plush Witch Cat Waving Sparkling Star Wand */}
      <g transform="translate(1126 942)">
        <ellipse cx="0" cy="54" rx="46" ry="11" fill="#5D44B2" opacity="0.24" filter={`url(#${uid}-glow-md)`} />
        <ellipse cx="0" cy="24" rx="39" ry="31" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.2" />
        <path d="M -25 -40 L -32 -65 L -7 -48 Z" fill="#E6DEFF" />
        <path d="M 25 -40 L 32 -65 L 7 -48 Z" fill="#E6DEFF" />
        <circle cx="0" cy="-22" r="33" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.2" />
        <ellipse cx="0" cy="-49" rx="46" ry="10.5" fill="#9B7BFF" />
        <path d="M -24 -52 L 6 -108 L 30 -49 Z" fill={`url(#${uid}-roof-violet)`} />
        <ellipse cx="-11" cy="-22" rx="4.5" ry="5.2" fill="#3B2B6E" />
        <ellipse cx="11" cy="-22" rx="4.5" ry="5.2" fill="#3B2B6E" />
        <circle cx="-12.4" cy="-24" r="1.8" fill="#FFFFFF" />
        <circle cx="9.6" cy="-24" r="1.8" fill="#FFFFFF" />
        <path d="M -4 -14 Q 0 -10 4 -14" fill="none" stroke="#5E4898" strokeWidth="2" strokeLinecap="round" />
        <circle cx="-20" cy="-16" r="8.5" fill={`url(#${uid}-blush)`} />
        <circle cx="20" cy="-16" r="8.5" fill={`url(#${uid}-blush)`} />
        {/* Sparkling Wand */}
        <line x1="30" y1="12" x2="66" y2="-18" stroke="#8C72D8" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="70" cy="-18" r="24" fill="#FFE680" opacity="0.45" filter={`url(#${uid}-glow-md)`} />
        <path d="M 70 -31 L 73.5 -21 L 83.5 -18 L 73.5 -15 L 70 -5 L 66.5 -15 L 56.5 -18 L 66.5 -21 Z" fill="#FFF3B0" />
      </g>
    </svg>
  );
}
