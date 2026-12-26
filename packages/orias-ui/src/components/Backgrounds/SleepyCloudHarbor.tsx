import type { OriasSceneBgProps } from './StarlightKingdom';

/**
 * 03. Pelabuhan Awan Langit (Sleepy Cloud Harbor) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Airy crystal-blue Ghibli-inspired sky harbor with volumetric smiling cumulus cloud seas,
 * 3D cylindrical striped star lighthouse with lantern beam, glossy pastel sky-whale airship,
 * ringed 3D Saturn planet, gliding paper airplanes, and cascading cloud-mist waterfall.
 */
export function SleepyCloudHarbor({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(205,230,255,0.22)' : 'rgba(72,102,168,0.18)';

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
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id={`${uid}-glow-md`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#0B1638' : '#4E76C2'} floodOpacity={isTwilight ? '0.45' : '0.18'} />
        </filter>

        <linearGradient id={`${uid}-sky`} x1="0.1" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#111E46' : '#C6E6FF'} />
          <stop offset="36%" stopColor={isTwilight ? '#203670' : '#E2F3FF'} />
          <stop offset="72%" stopColor={isTwilight ? '#343A84' : '#F4F4FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#463F8A' : '#FFF7E0'} />
        </linearGradient>

        <radialGradient id={`${uid}-sun-orb`} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFDF2" />
          <stop offset="52%" stopColor="#FFF0A6" />
          <stop offset="100%" stopColor="#F5C030" />
        </radialGradient>

        <radialGradient id={`${uid}-saturn-3d`} cx="34%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#E6DDFF" />
          <stop offset="82%" stopColor="#B8A3FA" />
          <stop offset="100%" stopColor="#8B9AF2" />
        </radialGradient>

        <linearGradient id={`${uid}-whale-3d`} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#C2E8FF" />
          <stop offset="38%" stopColor="#92CFFF" />
          <stop offset="76%" stopColor="#9C84F7" />
          <stop offset="100%" stopColor="#6D54D4" />
        </linearGradient>

        <linearGradient id={`${uid}-lighthouse-cyl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F4F6FF" />
          <stop offset="88%" stopColor="#D6E0FA" />
          <stop offset="100%" stopColor="#C6DEFA" />
        </linearGradient>

        <linearGradient id={`${uid}-cloud-top`} x1="0.15" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#6A7CC2' : '#FFFFFF'} />
          <stop offset="52%" stopColor={isTwilight ? '#4A5C9E' : '#F5FAFF'} />
          <stop offset="88%" stopColor={isTwilight ? '#344480' : '#DCEBFF'} />
          <stop offset="100%" stopColor={isTwilight ? '#273466' : '#CBD8FA'} />
        </linearGradient>

        <linearGradient id={`${uid}-cloud-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#3B4C8A' : '#DCEEFF'} />
          <stop offset="100%" stopColor={isTwilight ? '#232F60' : '#C8D8FA'} />
        </linearGradient>

        <linearGradient id={`${uid}-beam`} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#FFF6B8" stopOpacity={isTwilight ? '0.45' : '0.6'} />
          <stop offset="100%" stopColor="#FFF6B8" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A6E0" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#F5B8E6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. CRYSTAL SKY DOME + RADIANT SUN + 3D SATURN */}
      <rect width="1920" height="1080" fill={`url(#${uid}-sky)`} />

      {/* Warm Smiling Sun with Soft Corona Bloom */}
      <g transform="translate(1625 190)">
        <circle cx="0" cy="0" r="195" fill="#FFE680" opacity="0.34" filter={`url(#${uid}-glow-xl)`} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return (
            <line
              key={i}
              x1={Math.cos(a) * 86}
              y1={Math.sin(a) * 86}
              x2={Math.cos(a) * 116}
              y2={Math.sin(a) * 116}
              stroke="#FFE066"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.85"
            />
          );
        })}
        <circle cx="0" cy="0" r="74" fill={`url(#${uid}-sun-orb)`} stroke={edge} strokeWidth="1.2" />
        <path d="M -42 -36 A 56 56 0 0 1 28 -48" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.72" />
        <ellipse cx="-21" cy="-2" rx="4.8" ry="5.5" fill="#6E4E16" />
        <ellipse cx="21" cy="-2" rx="4.8" ry="5.5" fill="#6E4E16" />
        <circle cx="-22.6" cy="-4" r="1.8" fill="#FFFFFF" />
        <circle cx="19.4" cy="-4" r="1.8" fill="#FFFFFF" />
        <path d="M -9 10 Q 0 19 9 10" fill="none" stroke="#6E4E16" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="-34" cy="9" r="11" fill={`url(#${uid}-blush)`} />
        <circle cx="34" cy="9" r="11" fill={`url(#${uid}-blush)`} />
      </g>

      {/* Sculpted 3D Ringed Saturn in Upper Left */}
      <g transform="translate(295 215)">
        <path d="M -124 30 C -110 -8 -48 -32 16 -40 C 76 -48 122 -40 116 -12" fill="none" stroke="#FFE270" strokeWidth="11" strokeLinecap="round" />
        <circle cx="0" cy="0" r="70" fill={`url(#${uid}-saturn-3d)`} stroke={edge} strokeWidth="1.2" />
        <path d="M -124 30 C -102 58 -20 50 50 28 C 102 10 126 -6 116 -22" fill="none" stroke="#9AD6FF" strokeWidth="15" strokeLinecap="round" />
        <path d="M -116 28 C -92 50 -20 44 46 24 C 94 9 116 -5 110 -18" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        <circle cx="-18" cy="-10" r="4.5" fill="#4E4288" />
        <circle cx="18" cy="-14" r="4.5" fill="#4E4288" />
        <circle cx="-19.5" cy="-11.6" r="1.6" fill="#FFFFFF" />
        <circle cx="16.5" cy="-15.6" r="1.6" fill="#FFFFFF" />
        <path d="M -6 -2 Q 2 5 10 -3" fill="none" stroke="#4E4288" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="-32" cy="-1" r="10" fill={`url(#${uid}-blush)`} />
        <circle cx="32" cy="-6" r="10" fill={`url(#${uid}-blush)`} />
      </g>

      {/* Gliding Origami Paper Airplanes */}
      <g>
        <path d="M 470 342 Q 608 384 648 300 Q 670 248 608 260 Q 568 270 618 302 Q 698 348 798 272" fill="none" stroke="#7BA4DC" strokeWidth="2.2" strokeDasharray="6 10" strokeLinecap="round" opacity="0.58" />
        <g transform="translate(828 256) rotate(-14)" filter={`url(#${uid}-shadow)`}>
          <path d="M -34 8 L 38 -15 L 8 28 L -4 14 Z" fill="#FFFFFF" stroke={edge} strokeWidth="1.1" />
          <path d="M 38 -15 L -12 10 L -4 14 L -4 27 L 6 16" fill="#CFE8FF" />
        </g>
        <path d="M 1185 282 Q 1295 220 1378 268" fill="none" stroke="#9B8AD8" strokeWidth="2" strokeDasharray="5 9" strokeLinecap="round" opacity="0.52" />
        <g transform="translate(1398 276) rotate(16) scale(0.76)" filter={`url(#${uid}-shadow)`}>
          <path d="M -34 8 L 38 -15 L 8 28 L -4 14 Z" fill="#FFFFFF" stroke={edge} strokeWidth="1.1" />
          <path d="M 38 -15 L -12 10 L -4 14 L -4 27 L 6 16" fill="#E3D9FF" />
        </g>
      </g>

      {/* 2. TOWERING DISTANT CUMULUS CLOUD MOUNTAINS */}
      <path
        d="M -60 765 C 40 605 205 585 316 672 C 412 548 604 542 706 662 C 804 590 956 610 1046 696 C 1168 552 1370 548 1496 666 C 1608 564 1806 580 1970 708 L 1970 1080 L -60 1080 Z"
        fill={`url(#${uid}-cloud-shade)`}
        opacity="0.88"
      />

      {/* 3. HERO 3D GLOSSY SKY-WHALE AIRSHIP */}
      <g transform="translate(1165 508)" filter={`url(#${uid}-shadow)`}>
        {/* Tail Fin */}
        <path d="M 164 -14 C 208 -56 254 -48 238 -8 C 262 24 216 50 166 14 Z" fill={`url(#${uid}-whale-3d)`} stroke={edge} strokeWidth="1.2" />
        {/* 3D Sculpted Whale Hull */}
        <path
          d="M -190 8 C -190 -78 -94 -124 30 -114 C 122 -106 178 -54 178 -4 C 178 44 114 76 6 76 C -110 76 -190 54 -190 8 Z"
          fill={`url(#${uid}-whale-3d)`}
          stroke={edge}
          strokeWidth="1.3"
        />
        {/* Specular Wet-Porcelain Sheen Along Back */}
        <path d="M -130 -54 C -68 -96 42 -100 112 -64" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" opacity="0.46" />
        {/* Creamy Pleated Belly */}
        <path d="M -182 24 C -132 58 32 70 148 24 C 120 60 68 76 6 76 C -106 76 -170 58 -182 24 Z" fill="#FFFFFF" />
        <path d="M -135 50 Q -50 64 52 54" fill="none" stroke="#D8E8FA" strokeWidth="3" opacity="0.8" />
        {/* Glowing Brass Porthole Windows */}
        {[-62, -8, 46].map((wx) => (
          <g key={wx}>
            <circle cx={wx} cy="-16" r="18" fill="#8C72D8" opacity="0.35" />
            <circle cx={wx} cy="-16" r="15" fill={`url(#${uid}-sun-orb)`} stroke="#FFFFFF" strokeWidth="2" />
          </g>
        ))}
        {/* Plush Side Flipper */}
        <path d="M -52 38 C -74 86 -20 96 10 58" fill="#B8A6FF" stroke={edge} strokeWidth="1.2" />
        {/* Glossy Eye & Rosy Cheek */}
        <circle cx="-132" cy="-4" r="6" fill="#2E3668" />
        <circle cx="-134" cy="-6.2" r="2.2" fill="#FFFFFF" />
        <circle cx="-148" cy="12" r="13" fill={`url(#${uid}-blush)`} />
        <path d="M -170 20 Q -148 34 -120 25" fill="none" stroke="#455698" strokeWidth="2.5" strokeLinecap="round" />
        {/* Gondola Cabin Hanging Beneath */}
        <line x1="-38" y1="74" x2="-32" y2="112" stroke="#7E6EC0" strokeWidth="2.2" />
        <line x1="36" y1="72" x2="30" y2="112" stroke="#7E6EC0" strokeWidth="2.2" />
        <rect x="-48" y="110" width="94" height="36" rx="13" fill={`url(#${uid}-sun-orb)`} stroke={edge} strokeWidth="1.2" />
        <rect x="-34" y="118" width="26" height="18" rx="5" fill="#E6F5FF" />
        <rect x="6" y="118" width="26" height="18" rx="5" fill="#E6F5FF" />
        {/* Translucent Cloud Water Spout */}
        <path d="M -98 -108 Q -110 -142 -134 -134 M -98 -108 Q -86 -144 -62 -132" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.88" />
      </g>

      {/* 4. LEFT FLOATING CLOUD HARBOR PIER + 3D STRIPED STAR LIGHTHOUSE */}
      <g transform="translate(340 648)" filter={`url(#${uid}-shadow)`}>
        {/* Volumetric Golden Lighthouse Beam Sweeping Right */}
        <polygon points="32,-225 680,-340 680,-115 32,-188" fill={`url(#${uid}-beam)`} />

        {/* Cylindrical Shaded Striped Lighthouse Tower */}
        <path d="M -64 118 L -45 -168 L 45 -168 L 64 118 Z" fill={`url(#${uid}-lighthouse-cyl)`} stroke={edge} strokeWidth="1.3" />
        <path d="M -51 -64 L 51 -64 L 56 -4 L -56 -4 Z" fill="#B6A0FF" opacity="0.88" />
        <path d="M -59 52 L 59 52 L 64 118 L -64 118 Z" fill="#8ECFFF" opacity="0.9" />
        {/* Specular Vertical Cylinder Sheen */}
        <path d="M -30 -164 L -42 112" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.45" />

        {/* Gallery Deck, Lantern Glass & Violet Dome */}
        <rect x="-58" y="-184" width="116" height="18" rx="7" fill="#FFFFFF" stroke={edge} strokeWidth="1.1" />
        <circle cx="0" cy="-210" r="88" fill="#FFE680" opacity="0.42" filter={`url(#${uid}-glow-md)`} />
        <rect x="-37" y="-240" width="74" height="58" rx="8" fill={`url(#${uid}-sun-orb)`} />
        <path d="M -48 -238 Q 0 -302 48 -238 Z" fill="#8464F4" />
        <path d="M 0 -326 L 7.5 -306 L 27.5 -298.5 L 7.5 -291 L 0 -271 L -7.5 -291 L -27.5 -298.5 L -7.5 -306 Z" fill={`url(#${uid}-sun-orb)`} />

        {/* Arched Door & Porthole Windows */}
        <path d="M -19 118 L -19 76 A 19 19 0 0 1 19 76 L 19 118 Z" fill={`url(#${uid}-sun-orb)`} />
        <circle cx="0" cy="-116" r="15" fill="#D9EEFF" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="0" cy="-34" r="15" fill={`url(#${uid}-sun-orb)`} stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Sunlit Wooden Sky-Pier & Fluttering Pennant */}
        <rect x="52" y="102" width="220" height="22" rx="8" fill="#FFF2C8" stroke={edge} strokeWidth="1.1" />
        <line x1="100" y1="124" x2="100" y2="168" stroke="#B6A8E4" strokeWidth="8" strokeLinecap="round" />
        <line x1="176" y1="124" x2="176" y2="168" stroke="#B6A8E4" strokeWidth="8" strokeLinecap="round" />
        <line x1="244" y1="124" x2="244" y2="168" stroke="#B6A8E4" strokeWidth="8" strokeLinecap="round" />
        <line x1="254" y1="102" x2="254" y2="46" stroke="#7A6AC0" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 254 46 L 302 60 L 254 76 Z" fill="#B9A2FF" />
      </g>

      {/* 5. FOREGROUND VOLUMETRIC COTTON CLOUD SEA + CASCADING MIST WATERFALL */}
      <g>
        <path d="M 646 855 C 678 930 656 1012 678 1090 L 828 1090 C 806 1000 828 928 796 855 Z" fill="#D5ECFF" opacity="0.7" />
        <path d="M 695 860 C 712 935 700 1015 714 1090" fill="none" stroke="#FFFFFF" strokeWidth="8" opacity="0.65" />
        <path d="M 755 860 C 770 935 758 1015 772 1090" fill="none" stroke="#FFFFFF" strokeWidth="6" opacity="0.55" />

        {/* Left Giant Fluffy Cloud */}
        <path
          d="M -60 1090 L -60 802 C 30 732 168 728 250 800 C 336 728 492 740 564 824 C 646 802 720 854 704 938 C 770 954 795 1022 764 1090 Z"
          fill={`url(#${uid}-cloud-top)`}
          filter={`url(#${uid}-shadow)`}
        />
        <path
          d="M -60 1090 L -60 955 C 95 920 265 952 405 978 C 535 955 660 995 740 1090 Z"
          fill={`url(#${uid}-cloud-shade)`}
          opacity="0.48"
        />

        {/* Right Giant Fluffy Cloud */}
        <path
          d="M 1072 1090 C 1058 988 1130 926 1218 942 C 1274 838 1428 824 1516 902 C 1602 810 1768 810 1850 892 C 1910 862 1972 894 1972 1090 Z"
          fill={`url(#${uid}-cloud-top)`}
          filter={`url(#${uid}-shadow)`}
        />
        <path
          d="M 1110 1090 C 1220 998 1420 1005 1580 1025 C 1730 992 1860 1020 1955 1090 Z"
          fill={`url(#${uid}-cloud-shade)`}
          opacity="0.45"
        />

        {/* Gently Painted Smiling Cloud Faces */}
        <g transform="translate(1530 976)">
          <path d="M -38 0 Q -28 -12 -18 0 M 18 0 Q 28 -12 38 0" fill="none" stroke="#586CA8" strokeWidth="3" strokeLinecap="round" />
          <path d="M -8 10 Q 0 18 8 10" fill="none" stroke="#586CA8" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="-48" cy="10" r="14" fill={`url(#${uid}-blush)`} />
          <circle cx="48" cy="10" r="14" fill={`url(#${uid}-blush)`} />
        </g>
        <g transform="translate(328 946)">
          <ellipse cx="-26" cy="-4" rx="5.2" ry="6" fill="#465896" />
          <ellipse cx="26" cy="-4" rx="5.2" ry="6" fill="#465896" />
          <circle cx="-27.8" cy="-6" r="2" fill="#FFFFFF" />
          <circle cx="24.2" cy="-6" r="2" fill="#FFFFFF" />
          <path d="M -8 9 Q 0 18 8 9" fill="none" stroke="#465896" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="-42" cy="8" r="13" fill={`url(#${uid}-blush)`} />
          <circle cx="42" cy="8" r="13" fill={`url(#${uid}-blush)`} />
        </g>
      </g>
    </svg>
  );
}
