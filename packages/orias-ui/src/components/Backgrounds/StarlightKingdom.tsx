export interface OriasSceneBgProps {
  uid: string;
  isTwilight?: boolean;
}

/**
 * 01. Istana Awan Orias (Starlight Kingdom) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Volumetric multi-layered cumulus clouds, sunlit floating crystal palace with mirrored
 * lagoon reflection, feathered light shafts, gilded hot-air balloons, and a plush 3D-shaded
 * witch kitten watching from the foreground cloud balcony. Zero flat cartoon outlines.
 */
export function StarlightKingdom({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(220,210,255,0.22)' : 'rgba(92,68,162,0.18)';

  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Atmospheric Soft Glow & Depth Filters */}
        <filter id={`${uid}-glow-xl`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id={`${uid}-glow-md`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${uid}-soft-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#120A2E' : '#6A4FC4'} floodOpacity={isTwilight ? '0.42' : '0.18'} />
        </filter>
        <filter id={`${uid}-reflect-blur`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>

        {/* Rich 5-Stop Painterly Sky Dome */}
        <linearGradient id={`${uid}-sky`} x1="0.1" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#140F34' : '#D9D0FF'} />
          <stop offset="28%" stopColor={isTwilight ? '#241B58' : '#E3F0FF'} />
          <stop offset="56%" stopColor={isTwilight ? '#382B78' : '#F3EEFF'} />
          <stop offset="80%" stopColor={isTwilight ? '#4B3E8E' : '#FDF5F7'} />
          <stop offset="100%" stopColor={isTwilight ? '#2E4374' : '#FFF3D4'} />
        </linearGradient>

        {/* Sunlit Atmospheric Bloom Behind Castle */}
        <radialGradient id={`${uid}-sun-bloom`} cx="68%" cy="42%" r="46%">
          <stop offset="0%" stopColor={isTwilight ? '#9B7BFF' : '#FFFDF0'} stopOpacity={isTwilight ? '0.42' : '0.96'} />
          <stop offset="35%" stopColor={isTwilight ? '#569CE8' : '#FFEFA8'} stopOpacity={isTwilight ? '0.24' : '0.48'} />
          <stop offset="72%" stopColor={isTwilight ? '#6E42EE' : '#D9ECFF'} stopOpacity="0.14" />
          <stop offset="100%" stopColor="#93D2FF" stopOpacity="0" />
        </radialGradient>

        {/* Volumetric God-Ray Shaft */}
        <linearGradient id={`${uid}-ray`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFF9D6" stopOpacity={isTwilight ? '0.12' : '0.46'} />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity={isTwilight ? '0.04' : '0.16'} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* 3D Painted Cumulus Cloud Lighting (Warm Top -> Porcelain -> Lavender Shade) */}
        <linearGradient id={`${uid}-cloud-lit`} x1="0.2" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#7B6BC4' : '#FFFFFF'} />
          <stop offset="46%" stopColor={isTwilight ? '#58489E' : '#F9F6FF'} />
          <stop offset="82%" stopColor={isTwilight ? '#3F327C' : '#E3DCFA'} />
          <stop offset="100%" stopColor={isTwilight ? '#2E2360' : '#CEE0FA'} />
        </linearGradient>

        <linearGradient id={`${uid}-cloud-shadow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#4B3C8C' : '#E7E1FA'} />
          <stop offset="100%" stopColor={isTwilight ? '#281F54' : '#C9D6F8'} />
        </linearGradient>

        {/* Sculpted Castle Porcelain Wall (Side-Lit 3D Cylinder Shading) */}
        <linearGradient id={`${uid}-tower-cyl`} x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor={isTwilight ? '#6C5BB8' : '#FFFFFF'} />
          <stop offset="42%" stopColor={isTwilight ? '#524396' : '#F6F3FF'} />
          <stop offset="78%" stopColor={isTwilight ? '#3B2F74' : '#DFD7FA'} />
          <stop offset="100%" stopColor={isTwilight ? '#5362AE' : '#C9DCFA'} />
        </linearGradient>

        {/* Faceted Crystal Roof Cone */}
        <linearGradient id={`${uid}-roof-cone`} x1="0.1" y1="0" x2="0.95" y2="0.85">
          <stop offset="0%" stopColor={isTwilight ? '#B79EFF' : '#B498FF'} />
          <stop offset="38%" stopColor={isTwilight ? '#8564F0' : '#8A67F5'} />
          <stop offset="76%" stopColor={isTwilight ? '#583EC4' : '#6544D8'} />
          <stop offset="100%" stopColor={isTwilight ? '#5AA8F5' : '#68B4F6'} />
        </linearGradient>

        {/* Floating Rock Crystal Island Facets */}
        <linearGradient id={`${uid}-rock-lit`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#5C4EA2' : '#EBE4FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#362A6A' : '#C9BFFA'} />
        </linearGradient>
        <linearGradient id={`${uid}-rock-dark`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#43357E' : '#D5CEFA'} />
          <stop offset="100%" stopColor={isTwilight ? '#251D4E' : '#B5C5F5'} />
        </linearGradient>

        {/* Shimmering Starlight Lagoon */}
        <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#2C3D7A' : '#CFE6FF'} />
          <stop offset="38%" stopColor={isTwilight ? '#39327C' : '#DFDAFF'} />
          <stop offset="78%" stopColor={isTwilight ? '#2A2360' : '#EAE4FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#1D1746' : '#F4ECFF'} />
        </linearGradient>

        {/* Plush 3D Spherical Gradients for Witch Kitten & Moon */}
        <radialGradient id={`${uid}-fur-3d`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="62%" stopColor="#F6F2FF" />
          <stop offset="88%" stopColor="#E1D8FA" />
          <stop offset="100%" stopColor="#D2DDF8" />
        </radialGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A6E0" stopOpacity="0.88" />
          <stop offset="60%" stopColor="#F5B8E6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F5B8E6" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${uid}-gold-orb`} cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFDE0" />
          <stop offset="48%" stopColor="#FFE478" />
          <stop offset="88%" stopColor="#F2B824" />
          <stop offset="100%" stopColor="#D99814" />
        </radialGradient>

        <radialGradient id={`${uid}-slime-3d`} cx="34%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#DCF1FF" />
          <stop offset="74%" stopColor="#A6D8FF" />
          <stop offset="100%" stopColor="#8F96F4" />
        </radialGradient>

        <linearGradient id={`${uid}-rainbow`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#B89CFF" stopOpacity="0.15" />
          <stop offset="28%" stopColor="#A98BFF" stopOpacity="0.82" />
          <stop offset="54%" stopColor="#8BD2FF" stopOpacity="0.88" />
          <stop offset="78%" stopColor="#FFE57F" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFE57F" stopOpacity="0.15" />
        </linearGradient>

        <linearGradient id={`${uid}-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#4A3D8C' : '#FFFFFF'} stopOpacity="0" />
          <stop offset="100%" stopColor={isTwilight ? '#4A3D8C' : '#FFFFFF'} stopOpacity={isTwilight ? '0.26' : '0.72'} />
        </linearGradient>
      </defs>

      {/* 1. ATMOSPHERIC SKY DOME + VOLUMETRIC GOD RAYS */}
      <rect width="1920" height="1080" fill={`url(#${uid}-sky)`} />
      <rect width="1920" height="1080" fill={`url(#${uid}-sun-bloom)`} />

      <g opacity="0.85">
        <polygon points="1080,-20 1280,-20 1560,820 1120,820" fill={`url(#${uid}-ray)`} />
        <polygon points="1340,-20 1490,-20 1840,820 1540,820" fill={`url(#${uid}-ray)`} />
        <polygon points="820,-20 940,-20 1120,820 880,820" fill={`url(#${uid}-ray)`} opacity="0.55" />
      </g>

      {/* Luminous Soft Bokeh & Distant Starlight Motes */}
      {[
        [185, 130, 14, '#FFE57A'],
        [490, 92, 10, '#8BCFFF'],
        [740, 155, 8, '#FFE57A'],
        [1140, 118, 12, '#FFFFFF'],
        [1560, 162, 15, '#FFE57A'],
        [1785, 118, 10, '#A6D8FF'],
        [1680, 315, 11, '#B498FF'],
        [98, 355, 9, '#FFE57A'],
      ].map(([cx, cy, r, col], idx) => {
        const x = cx as number;
        const y = cy as number;
        const rad = r as number;
        const ir = rad * 0.26;
        return (
          <g key={idx}>
            <circle cx={x} cy={y} r={rad * 1.9} fill={col as string} opacity="0.22" filter={`url(#${uid}-glow-md)`} />
            <path
              d={`M ${x} ${y - rad} Q ${x + ir} ${y - ir} ${x + rad} ${y} Q ${x + ir} ${y + ir} ${x} ${y + rad} Q ${x - ir} ${y + ir} ${x - rad} ${y} Q ${x - ir} ${y - ir} ${x} ${y - rad} Z`}
              fill={col as string}
            />
          </g>
        );
      })}

      {/* 3D Sculpted Crescent Moon Cradle in Upper Left with Soft Rim Glow */}
      <g transform="translate(225 190)">
        <circle cx="0" cy="0" r="108" fill="#FFE680" opacity="0.26" filter={`url(#${uid}-glow-xl)`} />
        <path
          d="M 22 -68 A 68 68 0 1 0 60 46 A 53 53 0 1 1 22 -68 Z"
          fill={`url(#${uid}-gold-orb)`}
          stroke={edge}
          strokeWidth="1.4"
        />
        {/* Inner crescent rim highlight */}
        <path
          d="M 10 -60 A 58 58 0 0 0 -46 36"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Cozy sleeping face softly painted */}
        <path d="M -34 2 Q -27 9 -20 2" fill="none" stroke="#805C22" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="-32" cy="14" r="11" fill={`url(#${uid}-blush)`} />
        <path d="M -18 13 Q -12 18 -6 13" fill="none" stroke="#805C22" strokeWidth="2" strokeLinecap="round" />
        {/* Golden pendant star hanging by filament */}
        <line x1="50" y1="38" x2="50" y2="82" stroke="#E8B938" strokeWidth="1.5" strokeDasharray="3 4" />
        <path d="M 50 70 L 54 80 L 64 84 L 54 88 L 50 98 L 46 88 L 36 84 L 46 80 Z" fill={`url(#${uid}-gold-orb)`} />
      </g>

      {/* Distant Painted Cumulus Cloud Banks (Aerial Perspective) */}
      <g opacity={isTwilight ? 0.55 : 0.88}>
        <path
          d="M -60 730 C 40 615 170 600 280 658 C 360 568 510 558 610 645 C 720 578 880 582 975 660 C 1105 568 1280 565 1410 648 C 1540 558 1740 568 1970 675 L 1970 860 L -60 860 Z"
          fill={`url(#${uid}-cloud-shadow)`}
        />
        <path
          d="M 540 420 C 540 376 602 362 642 382 C 674 334 762 332 802 378 C 846 364 892 392 882 426 Z"
          fill={`url(#${uid}-cloud-lit)`}
          opacity="0.82"
        />
        <path
          d="M 1590 320 C 1590 284 1642 272 1676 288 C 1704 248 1780 248 1812 288 C 1852 276 1892 298 1884 326 Z"
          fill={`url(#${uid}-cloud-lit)`}
          opacity="0.8"
        />
      </g>

      {/* Volumetric 3D Hot-Air Lantern Balloons with Specular Lighting */}
      {[
        { x: 1625, y: 245, s: 1.0, c1: '#D5C4FF', c2: '#BCE4FF', c3: '#FFFFFF' },
        { x: 1765, y: 382, s: 0.68, c1: '#FFE999', c2: '#E4D8FF', c3: '#FFFDF0' },
        { x: 435, y: 315, s: 0.72, c1: '#BCE4FF', c2: '#F6CEF0', c3: '#FFFFFF' },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`} filter={`url(#${uid}-soft-shadow)`}>
          <path d="M 0 -58 C 38 -58 54 -22 45 12 C 38 36 22 48 16 56 L -16 56 C -22 48 -38 36 -45 12 C -54 -22 -38 -58 0 -58 Z" fill={b.c1} stroke={edge} strokeWidth="1.2" />
          <path d="M 0 -58 C 18 -54 22 -14 14 56 L -14 56 C -22 -14 -18 -54 0 -58 Z" fill={b.c2} opacity="0.85" />
          {/* Lit highlight sheen on upper-left quadrant */}
          <ellipse cx="-18" cy="-28" rx="12" ry="20" transform="rotate(-18 -18 -28)" fill={b.c3} opacity="0.52" />
          {/* Golden decorative belt */}
          <path d="M -42 5 Q 0 18 42 5" fill="none" stroke="#FFD644" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="-11" y1="56" x2="-9" y2="74" stroke="#8A76C2" strokeWidth="1.5" />
          <line x1="11" y1="56" x2="9" y2="74" stroke="#8A76C2" strokeWidth="1.5" />
          <rect x="-14" y="73" width="28" height="19" rx="6" fill={`url(#${uid}-gold-orb)`} stroke={edge} strokeWidth="1.1" />
          {/* Subtle cute face */}
          <circle cx="-11" cy="-12" r="2.5" fill="#5D489C" />
          <circle cx="11" cy="-12" r="2.5" fill="#5D489C" />
          <path d="M -4 -5 Q 0 -1 4 -5" fill="none" stroke="#5D489C" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ))}

      {/* 2. SHIMMERING STARLIGHT LAGOON + REAL MIRRORED CASTLE REFLECTION */}
      <path d="M -20 795 Q 480 778 960 800 T 1940 792 L 1940 1090 L -20 1090 Z" fill={`url(#${uid}-water)`} />

      {/* Upside-Down Blurred Reflection of Crystal Palace in Lagoon Water */}
      <g transform="translate(1315 845) scale(1 -0.46)" opacity={isTwilight ? '0.32' : '0.34'} filter={`url(#${uid}-reflect-blur)`}>
        <rect x="-112" y="-92" width="224" height="170" fill="#B5A4FA" />
        <path d="M -62 -180 L 0 -305 L 62 -180 Z" fill="#8C6AF6" />
        <path d="M -187 -56 L -142 -152 L -97 -56 Z" fill="#9E82FA" />
        <path d="M 96 -46 L 141 -140 L 186 -46 Z" fill="#8CCBFF" />
        <circle cx="0" cy="-42" r="24" fill="#FFE88A" />
      </g>

      {/* Luminous Specular Water Ripples & Horizon Mist */}
      <g stroke="#FFFFFF" strokeLinecap="round" opacity={isTwilight ? '0.36' : '0.72'}>
        <line x1="650" y1="836" x2="880" y2="836" strokeWidth="3" />
        <line x1="720" y1="864" x2="1010" y2="864" strokeWidth="2.4" />
        <line x1="1120" y1="846" x2="1460" y2="846" strokeWidth="3.4" />
        <line x1="1190" y1="878" x2="1490" y2="878" strokeWidth="2.6" />
        <line x1="1250" y1="912" x2="1410" y2="912" strokeWidth="2" />
        <line x1="590" y1="926" x2="770" y2="926" strokeWidth="2.2" />
      </g>
      <rect x="0" y="730" width="1920" height="80" fill={`url(#${uid}-mist)`} />

      {/* 3. HERO FLOATING CRYSTAL PALACE (3D Cylindrical Shading, Faceted Spires, Glowing Windows) */}
      <g transform="translate(1315 548)" filter={`url(#${uid}-soft-shadow)`}>
        {/* Faceted Floating Crystal Under-Island with Light & Shadow Planes */}
        <polygon points="-240,86 -152,196 -86,154 -8,236 86,162 174,198 242,86" fill={`url(#${uid}-rock-dark)`} />
        <polygon points="-240,86 -152,196 -110,86" fill={`url(#${uid}-rock-lit)`} />
        <polygon points="-86,154 -8,236 16,86 -64,86" fill={`url(#${uid}-rock-lit)`} />
        <polygon points="86,162 174,198 140,86 72,86" fill="#C9E7FF" opacity="0.55" />
        {/* Tiny Floating Crystal Shards Orbiting Beneath Island */}
        <polygon points="-192,216 -178,200 -168,218 -180,242" fill="#D5ECFF" />
        <polygon points="145,222 162,204 172,226 156,246" fill="#DDD0FF" />
        <polygon points="22,258 34,244 42,262 30,278" fill="#FFE999" />

        {/* Back Secondary Spires for Architectural Depth */}
        <rect x="-92" y="-176" width="44" height="110" rx="6" fill={`url(#${uid}-tower-cyl)`} opacity="0.9" />
        <path d="M -100 -174 L -70 -244 L -40 -174 Z" fill={`url(#${uid}-roof-cone)`} />
        <rect x="48" y="-168" width="44" height="104" rx="6" fill={`url(#${uid}-tower-cyl)`} opacity="0.9" />
        <path d="M 40 -166 L 70 -234 L 100 -166 Z" fill={`url(#${uid}-roof-cone)`} />

        {/* Left & Right Flanking Turrets */}
        <rect x="-180" y="-62" width="70" height="148" rx="8" fill={`url(#${uid}-tower-cyl)`} stroke={edge} strokeWidth="1.2" />
        <path d="M -194 -60 L -145 -162 L -96 -60 Z" fill={`url(#${uid}-roof-cone)`} />
        <path d="M -166 -60 L -145 -162 L -132 -60 Z" fill="#FFFFFF" opacity="0.22" />
        <line x1="-145" y1="-162" x2="-145" y2="-194" stroke="#E6B830" strokeWidth="2.4" />
        <path d="M -145 -194 Q -128 -188 -114 -184 Q -128 -178 -145 -172 Z" fill={`url(#${uid}-gold-orb)`} />

        <rect x="110" y="-52" width="70" height="138" rx="8" fill={`url(#${uid}-tower-cyl)`} stroke={edge} strokeWidth="1.2" />
        <path d="M 96 -50 L 145 -148 L 194 -50 Z" fill={`url(#${uid}-roof-cone)`} />
        <path d="M 124 -50 L 145 -148 L 158 -50 Z" fill="#FFFFFF" opacity="0.22" />
        <line x1="145" y1="-148" x2="145" y2="-178" stroke="#E6B830" strokeWidth="2.4" />
        <path d="M 145 -178 Q 162 -172 176 -168 Q 162 -162 145 -156 Z" fill="#9FD6FF" />

        {/* Grand Central Citadel Keep */}
        <rect x="-118" y="-96" width="236" height="182" rx="12" fill={`url(#${uid}-tower-cyl)`} stroke={edge} strokeWidth="1.3" />
        {/* Delicate Balcony Archway Cornice */}
        <rect x="-124" y="-104" width="248" height="14" rx="6" fill="#FFFFFF" opacity="0.92" />
        <rect x="-124" y="-92" width="248" height="6" fill="#C9BFF8" opacity="0.55" />

        {/* Tallest Royal Observatory Spire */}
        <rect x="-50" y="-194" width="100" height="96" rx="8" fill={`url(#${uid}-tower-cyl)`} stroke={edge} strokeWidth="1.2" />
        <path d="M -68 -192 L 0 -326 L 68 -192 Z" fill={`url(#${uid}-roof-cone)`} />
        <path d="M -28 -192 L 0 -326 L 14 -192 Z" fill="#FFFFFF" opacity="0.28" />
        {/* Gilded Roof Trim Rings */}
        <path d="M -60 -192 Q 0 -180 60 -192" fill="none" stroke="#FFE47A" strokeWidth="5" strokeLinecap="round" />
        {/* Radiant Golden Crown Star Finial */}
        <circle cx="0" cy="-330" r="32" fill="#FFE680" opacity="0.34" filter={`url(#${uid}-glow-md)`} />
        <path d="M 0 -358 L 8 -338 L 28 -330 L 8 -322 L 0 -302 L -8 -322 L -28 -330 L -8 -338 Z" fill={`url(#${uid}-gold-orb)`} />

        {/* Warm Glowing Recessed Windows with Soft Light Halos */}
        <circle cx="0" cy="-44" r="36" fill="#FFE88A" opacity="0.28" filter={`url(#${uid}-glow-md)`} />
        <circle cx="0" cy="-44" r="26" fill="#C7B7FA" />
        <circle cx="0" cy="-44" r="21" fill={`url(#${uid}-gold-orb)`} />
        <circle cx="0" cy="-44" r="13" fill="none" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.7" />
        <line x1="0" y1="-65" x2="0" y2="-23" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.65" />
        <line x1="-21" y1="-44" x2="21" y2="-44" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.65" />

        {/* Grand Illuminated Palace Portal */}
        <path d="M -36 86 L -36 22 A 36 36 0 0 1 36 22 L 36 86 Z" fill="#B9D9FF" />
        <path d="M -26 86 L -26 26 A 26 26 0 0 1 26 26 L 26 86 Z" fill="#FFF4BF" />
        <path d="M -158 22 L -158 -10 A 13 13 0 0 1 -132 -10 L -132 22 Z" fill="#FFF3B8" />
        <path d="M 132 24 L 132 -6 A 13 13 0 0 1 158 -6 L 158 24 Z" fill="#FFF3B8" />
        <path d="M -15 -132 L -15 -158 A 15 15 0 0 1 15 -158 L 15 -132 Z" fill="#FFF4BF" />

        {/* Lush Multi-Layer Volumetric Cotton Cloud Cushion Under Palace */}
        <path
          d="M -278 102 C -306 102 -316 62 -282 48 C -272 14 -226 4 -194 30 C -164 -8 -102 -10 -70 28 C -36 -4 30 -6 64 28 C 102 -6 168 -2 198 32 C 234 10 282 26 286 58 C 316 68 304 102 270 102 Z"
          fill={`url(#${uid}-cloud-lit)`}
        />
        <path
          d="M -262 102 C -170 76 -60 88 20 82 C 110 74 202 82 264 102 Z"
          fill={`url(#${uid}-cloud-shadow)`}
          opacity="0.6"
        />
      </g>

      {/* 4. LUMINOUS TRANSLUCENT PRISM RAINBOW ARCH */}
      <g fill="none" strokeLinecap="round">
        <path d="M 355 868 Q 785 510 1168 654" stroke={`url(#${uid}-rainbow)`} strokeWidth="42" opacity="0.34" filter={`url(#${uid}-glow-md)`} />
        <path d="M 365 868 Q 788 525 1164 658" stroke="#B69BFF" strokeWidth="14" opacity="0.72" />
        <path d="M 374 873 Q 792 542 1158 670" stroke="#8BD2FF" strokeWidth="13" opacity="0.78" />
        <path d="M 384 878 Q 796 558 1152 682" stroke="#FFE578" strokeWidth="11" opacity="0.82" />
        <path d="M 365 866 Q 788 523 1164 656" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
      </g>

      {/* 5. FOREGROUND LEFT VOLUMETRIC CLOUD BALCONY + 3D PLUSH WITCH KITTEN */}
      <g transform="translate(0 690)">
        {/* Back Cloud Rim Highlight */}
        <path
          d="M -60 398 L -60 160 C 20 96 135 98 202 154 C 266 84 402 86 464 166 C 542 124 652 154 684 234 C 758 228 812 292 780 398 Z"
          fill={`url(#${uid}-cloud-lit)`}
          filter={`url(#${uid}-soft-shadow)`}
        />
        {/* Sculpted Soft Underside Cloud Shading */}
        <path
          d="M -50 398 L -50 285 C 65 250 185 268 275 305 C 395 268 535 288 645 335 C 712 332 762 362 758 398 Z"
          fill={`url(#${uid}-cloud-shadow)`}
          opacity="0.58"
        />

        {/* Soft Cast Shadow Under Witch Kitten */}
        <ellipse cx="268" cy="202" rx="68" ry="18" fill="#8C74D4" opacity="0.24" filter={`url(#${uid}-glow-md)`} />

        {/* Cute Painted Cloud Smile on Right Puff */}
        <g transform="translate(520 278)">
          <path d="M -28 0 Q -20 -9 -12 0 M 12 0 Q 20 -9 28 0" fill="none" stroke="#6E5AA8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M -6 9 Q 0 16 6 9" fill="none" stroke="#6E5AA8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-34" cy="9" r="12" fill={`url(#${uid}-blush)`} />
          <circle cx="34" cy="9" r="12" fill={`url(#${uid}-blush)`} />
        </g>

        {/* 3D Plush-Shaded Witch Kitten Sitting on the Cloud Terrace */}
        <g transform="translate(268 122)">
          {/* Curled Plush Tail */}
          <path d="M -50 64 C -98 56 -104 16 -76 12 C -58 10 -54 28 -68 35" fill="none" stroke="#DDD2FA" strokeWidth="14" strokeLinecap="round" />
          <path d="M -50 62 C -94 54 -100 18 -76 14" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
          {/* Chubby 3D Plush Body */}
          <ellipse cx="0" cy="48" rx="48" ry="40" fill={`url(#${uid}-fur-3d)`} stroke={edge} strokeWidth="1.2" />
          {/* Velvet Lavender Cape with Soft Fold Highlights */}
          <path d="M -40 26 Q 0 46 40 26 L 52 68 Q 0 80 -52 68 Z" fill={`url(#${uid}-roof-cone)`} />
          <path d="M -22 36 L -30 70 M 18 36 L 26 70" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.28" />
          {/* Gilded Star Clasp */}
          <path d="M 0 32 L 3.8 40 L 12 43.5 L 3.8 47 L 0 55 L -3.8 47 L -12 43.5 L -3.8 40 Z" fill={`url(#${uid}-gold-orb)`} />
          {/* Plush Spherical Kitten Head & Inner-Pink Ears */}
          <path d="M -32 -28 L -40 -58 L -11 -40 Z" fill="#E6DEFF" />
          <path d="M -30 -32 L -35 -49 L -18 -38 Z" fill="#F5B8E6" opacity="0.7" />
          <path d="M 32 -28 L 40 -58 L 11 -40 Z" fill="#E6DEFF" />
          <path d="M 30 -32 L 35 -49 L 18 -38 Z" fill="#F5B8E6" opacity="0.7" />
          <circle cx="0" cy="-6" r="40" fill={`url(#${uid}-fur-3d)`} stroke={edge} strokeWidth="1.2" />
          {/* Sculpted Tilted Witch Hat with Velvet Specular Curve */}
          <ellipse cx="4" cy="-38" rx="56" ry="13.5" transform="rotate(8 4 -38)" fill="#8E6EF7" />
          <path d="M -44 -42 Q 4 -30 52 -36" fill="none" stroke="#C7B5FF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <path d="M -28 -42 L 16 -112 Q 36 -116 38 -86 L 40 -34 Z" fill={`url(#${uid}-roof-cone)`} />
          <path d="M -14 -48 L 16 -104" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.26" />
          <path d="M -26 -44 Q 6 -33 38 -38" fill="none" stroke={`url(#${uid}-gold-orb)`} strokeWidth="7" strokeLinecap="round" />
          <circle cx="36" cy="-86" r="7.5" fill={`url(#${uid}-gold-orb)`} />
          {/* Glossy Anime Chibi Eyes with Dual Catchlights + Airbrushed Cheeks */}
          <ellipse cx="-14" cy="-7" rx="5.5" ry="6.2" fill="#3B2B6E" />
          <ellipse cx="15" cy="-7" rx="5.5" ry="6.2" fill="#3B2B6E" />
          <circle cx="-15.8" cy="-9.2" r="2.2" fill="#FFFFFF" />
          <circle cx="13.2" cy="-9.2" r="2.2" fill="#FFFFFF" />
          <circle cx="-12.4" cy="-4.4" r="1.2" fill="#9FD6FF" />
          <circle cx="16.6" cy="-4.4" r="1.2" fill="#9FD6FF" />
          <path d="M -5 3 Q 0 8 5 3" fill="none" stroke="#5E4898" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-25" cy="2" r="11" fill={`url(#${uid}-blush)`} />
          <circle cx="26" cy="2" r="11" fill={`url(#${uid}-blush)`} />
          {/* Soft Paws */}
          <ellipse cx="-17" cy="80" rx="12" ry="8.5" fill={`url(#${uid}-fur-3d)`} stroke={edge} strokeWidth="1.1" />
          <ellipse cx="17" cy="80" rx="12" ry="8.5" fill={`url(#${uid}-fur-3d)`} stroke={edge} strokeWidth="1.1" />
        </g>
      </g>

      {/* 6. FOREGROUND RIGHT CLOUD BANK + 3D TRANSLUCENT JELLY SLIME BUDDY */}
      <g transform="translate(1465 812)">
        <path
          d="M -65 278 C -45 162 45 122 142 146 C 206 80 336 88 402 152 C 464 132 520 172 510 278 Z"
          fill={`url(#${uid}-cloud-lit)`}
          filter={`url(#${uid}-soft-shadow)`}
        />
        <ellipse cx="230" cy="158" rx="46" ry="12" fill="#7C64C4" opacity="0.22" filter={`url(#${uid}-glow-md)`} />
        <g transform="translate(230 118)">
          <path d="M -38 22 C -38 -12 -20 -28 0 -28 C 20 -28 38 -12 38 22 C 38 36 22 40 0 40 C -22 40 -38 36 -38 22 Z" fill={`url(#${uid}-slime-3d)`} stroke={edge} strokeWidth="1.2" />
          <path d="M -22 -5 Q -17 -17 -6 -19" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.92" />
          <circle cx="-23" cy="6" r="2.6" fill="#FFFFFF" opacity="0.88" />
          {/* Tiny Golden Crown */}
          <path d="M -12 -27 L -14 -42 L -4 -33 L 0 -46 L 4 -33 L 14 -42 L 12 -27 Z" fill={`url(#${uid}-gold-orb)`} />
          {/* Glossy Eyes & Airbrushed Cheeks */}
          <circle cx="-12" cy="11" r="4" fill="#3B2B6E" />
          <circle cx="12" cy="11" r="4" fill="#3B2B6E" />
          <circle cx="-13.4" cy="9.5" r="1.5" fill="#FFFFFF" />
          <circle cx="10.6" cy="9.5" r="1.5" fill="#FFFFFF" />
          <path d="M -4 17 Q 0 21 4 17" fill="none" stroke="#53408C" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="-21" cy="16" r="8.5" fill={`url(#${uid}-blush)`} />
          <circle cx="21" cy="16" r="8.5" fill={`url(#${uid}-blush)`} />
        </g>
      </g>
    </svg>
  );
}
