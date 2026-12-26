import type { OriasSceneBgProps } from './StarlightKingdom';

/**
 * 04. Desa Kue & Ramuan (Sweet Potion Bakery) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Lush 3D-shaded patisserie storybook plaza featuring a whipped-cream cupcake bakery cottage,
 * translucent glass heart-potion pavilion with glossy caustics, porcelain teacup fountain,
 * candy trees, and floating pastel macaron balloons.
 */
export function SweetPotionBakery({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(228,212,255,0.22)' : 'rgba(104,76,162,0.18)';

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
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#160B36' : '#7D54C4'} floodOpacity={isTwilight ? '0.45' : '0.18'} />
        </filter>

        <linearGradient id={`${uid}-sky`} x1="0.1" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#1E1442' : '#EFE2FF'} />
          <stop offset="40%" stopColor={isTwilight ? '#312062' : '#FCF1FF'} />
          <stop offset="76%" stopColor={isTwilight ? '#452D78' : '#EBF5FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#4D367A' : '#FFF6DC'} />
        </linearGradient>

        <radialGradient id={`${uid}-frosting-3d`} cx="38%" cy="22%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor={isTwilight ? '#9E82FA' : '#F6ECFF'} />
          <stop offset="86%" stopColor={isTwilight ? '#704CD6' : '#DDD0FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#5736B8' : '#C9DDFC'} />
        </radialGradient>

        <linearGradient id={`${uid}-wrapper-cyl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#EFF8FF" />
          <stop offset="45%" stopColor="#D6EEFF" />
          <stop offset="86%" stopColor="#B8DDFB" />
          <stop offset="100%" stopColor="#D3CCFA" />
        </linearGradient>

        <radialGradient id={`${uid}-glass-dome`} cx="30%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="45%" stopColor="#F5F3FF" stopOpacity="0.86" />
          <stop offset="82%" stopColor="#D8ECFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#C4B5FA" stopOpacity="0.88" />
        </radialGradient>

        <linearGradient id={`${uid}-potion-liq`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#D6B8FF" />
          <stop offset="52%" stopColor="#A985FA" />
          <stop offset="100%" stopColor="#77B9F8" />
        </linearGradient>

        <radialGradient id={`${uid}-gold-3d`} cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFDE0" />
          <stop offset="52%" stopColor="#FFE478" />
          <stop offset="100%" stopColor="#EBB020" />
        </radialGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A4DE" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#F5B8E6" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-plaza`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#3F317A' : '#F4EDFF'} />
          <stop offset="55%" stopColor={isTwilight ? '#302462' : '#EAE6FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#22184A' : '#DCE9FF'} />
        </linearGradient>
      </defs>

      {/* 1. COTTON-CANDY PASTEL SKY */}
      <rect width="1920" height="1080" fill={`url(#${uid}-sky)`} />
      <circle cx="960" cy="400" r="420" fill="#FFFFFF" opacity={isTwilight ? '0.08' : '0.68'} filter={`url(#${uid}-glow-xl)`} />

      {/* 3D Floating Pastel Macaron Balloons */}
      {[
        { x: 255, y: 210, s: 1.0, col: '#D6C4FF', shade: '#AE94FA', cream: '#FFF6C8' },
        { x: 422, y: 308, s: 0.72, col: '#BCE4FF', shade: '#88C8FA', cream: '#FFFFFF' },
        { x: 1585, y: 226, s: 0.96, col: '#F7C2EC', shade: '#E59AD8', cream: '#FFF6C8' },
        { x: 1742, y: 342, s: 0.7, col: '#FFE894', shade: '#F2C644', cream: '#EFEAFF' },
      ].map((m, idx) => (
        <g key={idx} transform={`translate(${m.x} ${m.y}) scale(${m.s})`} filter={`url(#${uid}-shadow)`}>
          <path d="M 0 36 Q -10 76 4 118" fill="none" stroke="#9B86D4" strokeWidth="1.8" strokeDasharray="4 5" />
          <path d="M -48 -4 C -48 -30 -26 -38 0 -38 C 26 -38 48 -30 48 -4 Z" fill={m.col} stroke={edge} strokeWidth="1.1" />
          <ellipse cx="-14" cy="-22" rx="18" ry="6" fill="#FFFFFF" opacity="0.52" />
          <rect x="-50" y="-4" width="100" height="15" rx="7.5" fill={m.cream} stroke={edge} strokeWidth="1" />
          <path d="M -48 11 C -48 32 -26 38 0 38 C 26 38 48 32 48 11 Z" fill={m.shade} stroke={edge} strokeWidth="1.1" />
          <circle cx="-14" cy="-16" r="3" fill="#5A4596" />
          <circle cx="14" cy="-16" r="3" fill="#5A4596" />
          <path d="M -5 -10 Q 0 -5 5 -10" fill="none" stroke="#5A4596" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      ))}

      {/* Soft Pastel Rolling Hills & Glossy Crystal Lollipop Trees */}
      <path d="M -40 760 C 260 632 560 652 880 744 C 1220 642 1580 632 1960 754 L 1960 1080 L -40 1080 Z" fill={isTwilight ? '#2B2058' : '#E9E2FF'} />
      {[
        { x: 118, y: 690, r: 64, c: '#D6C4FF' },
        { x: 642, y: 705, r: 56, c: '#BCE4FF' },
        { x: 1245, y: 710, r: 60, c: '#F6C6EE' },
        { x: 1818, y: 685, r: 68, c: '#FFE894' },
      ].map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${t.y})`} filter={`url(#${uid}-shadow)`}>
          <rect x="-10" y="0" width="20" height="148" rx="9" fill="#FFF3D4" stroke={edge} strokeWidth="1.1" />
          <circle cx="0" cy="-24" r={t.r} fill={t.c} stroke={edge} strokeWidth="1.2" />
          <path
            d={`M ${-t.r * 0.48} ${-24} A ${t.r * 0.48} ${t.r * 0.48} 0 1 1 ${t.r * 0.36} ${-24 + t.r * 0.3}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6.5"
            strokeLinecap="round"
            opacity="0.82"
          />
        </g>
      ))}

      {/* 2. LEFT HERO 3D WHIPPED-CREAM CUPCAKE BAKERY COTTAGE */}
      <g transform="translate(385 688)" filter={`url(#${uid}-shadow)`}>
        {/* Chimney + Billowing Cotton Steam */}
        <g transform="translate(116 -236)">
          <path d="M 8 -66 C -16 -66 -20 -96 4 -100 C 12 -122 46 -122 56 -100 C 82 -96 78 -66 54 -66 Z" fill="#FFFFFF" opacity="0.92" />
          <rect x="-10" y="-44" width="46" height="92" rx="10" fill={`url(#${uid}-wrapper-cyl)`} />
          <ellipse cx="13" cy="-44" rx="28" ry="8" fill={`url(#${uid}-gold-3d)`} />
        </g>

        {/* Pleated Cylindrical Cupcake Wrapper Base */}
        <path d="M -218 -18 L -186 214 Q 0 238 186 214 L 218 -18 Z" fill={`url(#${uid}-wrapper-cyl)`} stroke={edge} strokeWidth="1.3" />
        {[-124, -62, 0, 62, 124].map((px) => (
          <line key={px} x1={px} y1="-10" x2={px * 0.88} y2="218" stroke="#99B9E8" strokeWidth="2.4" opacity="0.48" />
        ))}
        {/* Shadow Cast by Frosting Eaves */}
        <path d="M -216 -12 Q 0 28 216 -12 L 212 18 Q 0 54 -212 18 Z" fill="#8B74D6" opacity="0.18" />

        {/* Lush 3D Swirled Whipped-Cream Frosting Roof */}
        <path
          d="M -252 -14 C -264 -88 -190 -128 -148 -124 C -140 -200 -64 -242 8 -232 C 78 -222 126 -182 138 -124 C 198 -130 264 -86 252 -14 Q 192 24 132 -6 Q 66 26 0 -4 Q -66 26 -132 -6 Q -192 24 -252 -14 Z"
          fill={`url(#${uid}-frosting-3d)`}
          stroke={edge}
          strokeWidth="1.2"
        />
        {/* Creamy Top Highlight Swirl */}
        <path d="M -120 -138 Q -34 -208 66 -184" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.72" />

        {/* 3D Glossy Prism Sprinkles */}
        {[
          [-156, -62, 24, '#FFD644'],
          [-76, -138, -18, '#64B5F6'],
          [22, -165, 30, '#F5A6E0'],
          [112, -82, -26, '#FFD644'],
          [178, -52, 16, '#8E6EF7'],
          [-22, -88, -12, '#64B5F6'],
        ].map(([sx, sy, rot, c], idx) => (
          <rect
            key={idx}
            x={sx as number}
            y={sy as number}
            width="24"
            height="9"
            rx="4.5"
            transform={`rotate(${rot} ${sx} ${sy})`}
            fill={c as string}
          />
        ))}

        {/* Golden Star Cookie Topper */}
        <path d="M 0 -304 L 16 -260 L 60 -244 L 16 -228 L 0 -184 L -16 -228 L -60 -244 L -16 -260 Z" fill={`url(#${uid}-gold-3d)`} stroke={edge} strokeWidth="1.2" />
        <circle cx="-11" cy="-246" r="3.4" fill="#6E4E16" />
        <circle cx="11" cy="-246" r="3.4" fill="#6E4E16" />
        <path d="M -4 -236 Q 0 -232 4 -236" fill="none" stroke="#6E4E16" strokeWidth="2.1" strokeLinecap="round" />

        {/* Striped Awning, Illuminated Bakery Door & Pastry Display Windows */}
        <path d="M -164 54 L 164 54 L 178 90 Q 148 104 120 90 Q 92 104 64 90 Q 36 104 8 90 Q -20 104 -48 90 Q -76 104 -104 90 Q -132 104 -160 90 Z" fill="#B8A2FF" />
        <path d="M -44 218 L -44 122 A 44 44 0 0 1 44 122 L 44 218 Z" fill={`url(#${uid}-gold-3d)`} />
        <rect x="-152" y="106" width="88" height="72" rx="18" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
        <rect x="64" y="106" width="88" height="72" rx="18" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
        <circle cx="-108" cy="144" r="20" fill="#F5B5E5" />
        <circle cx="-108" cy="144" r="6.5" fill="#FFFFFF" />
        <circle cx="108" cy="146" r="18" fill="#C7B5FF" />
      </g>

      {/* 3. RIGHT HERO TRANSLUCENT CRYSTAL HEART-POTION PAVILION */}
      <g transform="translate(1525 698)" filter={`url(#${uid}-shadow)`}>
        <rect x="-48" y="-238" width="96" height="60" rx="16" fill={`url(#${uid}-gold-3d)`} stroke={edge} strokeWidth="1.2" />
        <rect x="-64" y="-184" width="128" height="30" rx="13" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
        {/* Luminous Glass Flask Dome */}
        <circle cx="0" cy="10" r="182" fill={`url(#${uid}-glass-dome)`} stroke={edge} strokeWidth="1.4" />
        {/* Swirling Iridescent Potion Liquid Inside */}
        <path
          d="M -170 28 Q -85 -18 0 26 T 170 28 A 172 172 0 1 1 -170 28 Z"
          fill={`url(#${uid}-potion-liq)`}
          opacity="0.78"
        />
        {/* Crisp Specular Glass Reflection Arcs */}
        <path d="M -124 -68 C -104 -116 -52 -142 -4 -146" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" opacity="0.86" />
        <circle cx="-132" cy="-24" r="8" fill="#FFFFFF" opacity="0.82" />
        {/* Glossy Chibi Eyes & Airbrushed Cheeks */}
        <ellipse cx="-48" cy="48" rx="9" ry="10.5" fill="#3B2B6E" />
        <ellipse cx="48" cy="48" rx="9" ry="10.5" fill="#3B2B6E" />
        <circle cx="-51.5" cy="44" r="3.6" fill="#FFFFFF" />
        <circle cx="44.5" cy="44" r="3.6" fill="#FFFFFF" />
        <circle cx="-45" cy="52" r="2" fill="#9FD6FF" />
        <circle cx="51" cy="52" r="2" fill="#9FD6FF" />
        <path d="M -16 68 Q 0 85 16 68" fill="none" stroke="#4D3796" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="-82" cy="68" r="20" fill={`url(#${uid}-blush)`} />
        <circle cx="82" cy="68" r="20" fill={`url(#${uid}-blush)`} />
        {/* Floating Glossy Heart Bubbles */}
        <path d="M -122 -148 C -144 -166 -134 -188 -122 -172 C -110 -188 -100 -166 -122 -148 Z" fill="#F5B5E5" />
        <path d="M 118 -182 C 102 -196 108 -212 118 -200 C 128 -212 134 -196 118 -182 Z" fill="#FFE47A" />
        <circle cx="90" cy="-120" r="15" fill="#DCF1FF" />
        <circle cx="85" cy="-125" r="4" fill="#FFFFFF" />
      </g>

      {/* 4. FOREGROUND PLAZA & 3D PORCELAIN TEACUP FOUNTAIN */}
      <path d="M -20 878 Q 480 832 960 874 T 1940 868 L 1940 1090 L -20 1090 Z" fill={`url(#${uid}-plaza)`} />
      <g transform="translate(960 936)" filter={`url(#${uid}-shadow)`}>
        <ellipse cx="0" cy="80" rx="152" ry="32" fill="#CDEAFF" stroke={edge} strokeWidth="1.2" />
        <ellipse cx="0" cy="73" rx="120" ry="21" fill="#FFFFFF" />
        <path d="M 88 -12 C 142 -12 142 54 80 54" fill="none" stroke="#E3DAFF" strokeWidth="16" strokeLinecap="round" />
        <path d="M 92 -10 C 134 -10 134 46 84 48" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M -94 -22 L 94 -22 L 82 44 C 76 70 46 82 0 82 C -46 82 -76 70 -82 44 Z" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
        <ellipse cx="0" cy="-22" rx="94" ry="19" fill="#D7C8FF" />
        <path d="M -38 22 Q -28 12 -18 22 M 18 22 Q 28 12 38 22" fill="none" stroke="#5E4898" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M -9 35 Q 0 44 9 35" fill="none" stroke="#5E4898" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="-50" cy="34" r="13" fill={`url(#${uid}-blush)`} />
        <circle cx="50" cy="34" r="13" fill={`url(#${uid}-blush)`} />
        <path d="M -28 -56 C -48 -56 -48 -82 -24 -86 C -14 -108 14 -108 24 -86 C 48 -82 48 -56 28 -56 Z" fill="#FFFFFF" opacity="0.92" />
      </g>
    </svg>
  );
}
