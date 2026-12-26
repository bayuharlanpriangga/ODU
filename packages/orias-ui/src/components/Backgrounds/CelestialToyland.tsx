import type { OriasSceneBgProps } from './StarlightKingdom';

/**
 * 08. Kota Mainan & Kapsul (Celestial Toyland) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Luminous 3D-toy pastel amusement island featuring a giant crystalline gacha Ferris wheel
 * with glossy transparent star capsules, sunlit viaduct bridge with chubby star train,
 * glossy ceramic toy rocket with glowing flame & cotton clouds, pennant garlands, and a
 * smiling porcelain mini-robot buddy.
 */
export function CelestialToyland({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(220,210,255,0.22)' : 'rgba(88,72,158,0.18)';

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
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#120C38' : '#5E4CB8'} floodOpacity={isTwilight ? '0.45' : '0.18'} />
        </filter>

        <linearGradient id={`${uid}-sky`} x1="0.1" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#16123C' : '#DFE5FF'} />
          <stop offset="48%" stopColor={isTwilight ? '#272060' : '#EDF6FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#3C3076' : '#FFF8E2'} />
        </linearGradient>

        <linearGradient id={`${uid}-hill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#392D72' : '#ECE6FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#241B50' : '#D8E8FF'} />
        </linearGradient>

        <linearGradient id={`${uid}-rocket-cyl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#F6F3FF" />
          <stop offset="100%" stopColor="#D6CEFA" />
        </linearGradient>

        <linearGradient id={`${uid}-violet-3d`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#C4B0FF" />
          <stop offset="52%" stopColor="#9272F6" />
          <stop offset="100%" stopColor="#6546D4" />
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
      </defs>

      {/* 1. CARNIVAL SKY + FESTIVE PENNANT GARLANDS */}
      <rect width="1920" height="1080" fill={`url(#${uid}-sky)`} />
      <circle cx="960" cy="390" r="420" fill="#FFFFFF" opacity={isTwilight ? '0.08' : '0.7'} filter={`url(#${uid}-glow-xl)`} />

      <g opacity="0.88">
        <path d="M -20 94 Q 320 206 680 94" fill="none" stroke="#8C78CA" strokeWidth="2.2" />
        <path d="M 1240 94 Q 1580 206 1940 94" fill="none" stroke="#8C78CA" strokeWidth="2.2" />
        {[
          [90, 128, '#C7B5FF'],
          [185, 148, '#FFE47A'],
          [285, 156, '#9FD6FF'],
          [385, 152, '#F5B5E5'],
          [485, 138, '#C7B5FF'],
          [580, 118, '#FFE47A'],
          [1340, 118, '#9FD6FF'],
          [1440, 138, '#F5B5E5'],
          [1540, 152, '#FFE47A'],
          [1640, 156, '#C7B5FF'],
          [1740, 148, '#9FD6FF'],
          [1835, 128, '#FFE47A'],
        ].map(([px, py, c], i) => (
          <polygon
            key={i}
            points={`${(px as number) - 18},${py} ${(px as number) + 18},${py} ${px},${(py as number) + 35}`}
            fill={c as string}
            stroke={edge}
            strokeWidth="1"
          />
        ))}
      </g>

      {/* 2. LEFT HERO 3D CRYSTAL GACHA FERRIS WHEEL */}
      <g transform="translate(415 512)" filter={`url(#${uid}-shadow)`}>
        <line x1="0" y1="0" x2="-158" y2="360" stroke="#C5B4FF" strokeWidth="14" strokeLinecap="round" />
        <line x1="0" y1="0" x2="158" y2="360" stroke="#C5B4FF" strokeWidth="14" strokeLinecap="round" />
        <circle cx="0" cy="0" r="248" fill="none" stroke="#9B7BFF" strokeWidth="10" />
        <circle cx="0" cy="0" r="248" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.65" />
        <circle cx="0" cy="0" r="198" fill="none" stroke="#9AD5FF" strokeWidth="5" />

        {Array.from({ length: 8 }).map((_, idx) => {
          const rad = ((idx * 45) * Math.PI) / 180;
          const gx = Math.cos(rad) * 248;
          const gy = Math.sin(rad) * 248;
          const capCol = idx % 3 === 0 ? '#B9A2FF' : idx % 3 === 1 ? '#8ED0FF' : '#FFE270';
          return (
            <g key={idx}>
              <line x1="0" y1="0" x2={gx} y2={gy} stroke="#9B8AD8" strokeWidth="2.4" opacity="0.55" />
              <g transform={`translate(${gx} ${gy})`}>
                <circle cx="0" cy="18" r="27" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
                <path d="M -27 18 A 27 27 0 0 0 27 18 Z" fill={capCol} />
                <ellipse cx="-9" cy="7" rx="7" ry="4" transform="rotate(-24 -9 7)" fill="#FFFFFF" opacity="0.9" />
                <circle cx="0" cy="18" r="5.5" fill="#FFFFFF" stroke={edge} strokeWidth="1" />
                <path d="M 0 1 L 2.5 7 L 8.5 9.5 L 2.5 12 L 0 18 L -2.5 12 L -8.5 9.5 L -2.5 7 Z" fill={`url(#${uid}-gold-3d)`} />
              </g>
            </g>
          );
        })}

        <circle cx="0" cy="0" r="46" fill="#FFE680" opacity="0.34" filter={`url(#${uid}-glow-md)`} />
        <circle cx="0" cy="0" r="35" fill={`url(#${uid}-gold-3d)`} stroke="#FFFFFF" strokeWidth="3" />
        <path d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" fill="#8464F4" />
      </g>

      {/* 3. RIGHT HERO 3D CERAMIC TOY ROCKET LAUNCHPAD + BLOCK TOWERS */}
      <g transform="translate(1525 562)" filter={`url(#${uid}-shadow)`}>
        <rect x="-224" y="94" width="96" height="178" rx="14" fill="#ECE6FF" stroke={edge} strokeWidth="1.2" />
        <polygon points="-236,94 -176,16 -116,94" fill="#A6D9FF" />
        <rect x="134" y="114" width="90" height="158" rx="14" fill="#FFF2C2" stroke={edge} strokeWidth="1.2" />
        <polygon points="122,114 179,42 236,114" fill="#B9A2FF" />

        {/* Glossy 3D Toy Rocket */}
        <g transform="translate(0 -26)">
          <path d="M -78 130 L -128 188 L -66 180 Z" fill={`url(#${uid}-violet-3d)`} />
          <path d="M 78 130 L 128 188 L 66 180 Z" fill={`url(#${uid}-violet-3d)`} />
          <path d="M 0 -174 C 80 -112 98 -12 84 180 L -84 180 C -98 -12 -80 -112 0 -174 Z" fill={`url(#${uid}-rocket-cyl)`} stroke={edge} strokeWidth="1.3" />
          <path d="M -54 -98 Q 0 -72 54 -98 C 40 -136 20 -158 0 -174 C -20 -158 -40 -136 -54 -98 Z" fill={`url(#${uid}-violet-3d)`} />
          {/* Glossy Vertical Ceramic Highlight */}
          <path d="M -42 -78 C -56 -10 -56 80 -50 156" fill="none" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" opacity="0.72" />
          {/* Smiling Porthole Window */}
          <circle cx="0" cy="-6" r="46" fill="#B5A4FA" opacity="0.35" />
          <circle cx="0" cy="-6" r="41" fill="#D5EEFF" stroke="#FFFFFF" strokeWidth="4" />
          <ellipse cx="-13" cy="-8" rx="4.6" ry="5.4" fill="#3B2B6E" />
          <ellipse cx="13" cy="-8" rx="4.6" ry="5.4" fill="#3B2B6E" />
          <circle cx="-14.6" cy="-10" r="1.9" fill="#FFFFFF" />
          <circle cx="11.4" cy="-10" r="1.9" fill="#FFFFFF" />
          <path d="M -6 4 Q 0 11 6 4" fill="none" stroke="#4D3A94" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="-22" cy="2" r="8" fill={`url(#${uid}-blush)`} />
          <circle cx="22" cy="2" r="8" fill={`url(#${uid}-blush)`} />
          {/* Golden Band & Glowing Thruster Flame */}
          <rect x="-80" y="98" width="160" height="27" rx="9" fill={`url(#${uid}-gold-3d)`} />
          <circle cx="0" cy="202" r="44" fill="#FFE680" opacity="0.45" filter={`url(#${uid}-glow-md)`} />
          <path d="M -38 180 Q 0 252 38 180 Z" fill={`url(#${uid}-gold-3d)`} />
        </g>

        {/* Fluffy Volumetric Cotton-Cloud Exhaust Puffs */}
        <path
          d="M -190 270 C -210 232 -166 202 -132 216 C -114 178 -52 176 -32 212 C -8 184 50 186 70 216 C 104 200 156 220 150 270 Z"
          fill="#FFFFFF"
        />
      </g>

      {/* 4. CURVED VIADUCT BRIDGE + 3D CHUBBY STAR TRAIN */}
      <g filter={`url(#${uid}-shadow)`}>
        <path d="M -20 790 Q 960 724 1940 790 L 1940 896 L -20 896 Z" fill={isTwilight ? '#3F347C' : '#F3EEFF'} stroke={edge} strokeWidth="1.2" />
        {[180, 440, 700, 960, 1220, 1480, 1740].map((ax) => (
          <path key={ax} d={`M ${ax - 70} 896 L ${ax - 70} 835 A 70 52 0 0 1 ${ax + 70} 835 L ${ax + 70} 896 Z`} fill={`url(#${uid}-sky)`} />
        ))}

        {/* Chubby Pastel Star Train */}
        <g transform="translate(865 730)">
          <circle cx="-122" cy="-86" r="18" fill="#FFFFFF" opacity="0.92" />
          <circle cx="-156" cy="-112" r="24" fill="#EFEAFF" opacity="0.82" />
          <circle cx="-196" cy="-124" r="15" fill="#E6F4FF" opacity="0.74" />
          <rect x="-136" y="-60" width="23" height="34" rx="7" fill={`url(#${uid}-gold-3d)`} />
          <rect x="-150" y="-32" width="138" height="60" rx="18" fill={`url(#${uid}-violet-3d)`} />
          <rect x="-66" y="-72" width="60" height="48" rx="13" fill="#FFFFFF" stroke={edge} strokeWidth="1.1" />
          <rect x="-56" y="-62" width="40" height="28" rx="7" fill="#D5EEFF" />
          <circle cx="-116" cy="30" r="16" fill={`url(#${uid}-gold-3d)`} />
          <circle cx="-68" cy="30" r="16" fill={`url(#${uid}-gold-3d)`} />
          <circle cx="-26" cy="30" r="16" fill={`url(#${uid}-gold-3d)`} />

          <line x1="-10" y1="12" x2="18" y2="12" stroke="#7A65C0" strokeWidth="5" />
          <rect x="18" y="-44" width="124" height="72" rx="18" fill="#A6DAFF" stroke={edge} strokeWidth="1.1" />
          <rect x="34" y="-28" width="38" height="29" rx="8" fill="#FFF6C8" />
          <rect x="86" y="-28" width="38" height="29" rx="8" fill="#FFF6C8" />
          <circle cx="46" cy="30" r="15" fill="#B9A2FF" />
          <circle cx="112" cy="30" r="15" fill="#B9A2FF" />

          <line x1="142" y1="12" x2="170" y2="12" stroke="#7A65C0" strokeWidth="5" />
          <rect x="170" y="-44" width="120" height="72" rx="18" fill="#FFE89C" stroke={edge} strokeWidth="1.1" />
          <rect x="188" y="-28" width="36" height="29" rx="8" fill="#FFFFFF" />
          <rect x="236" y="-28" width="36" height="29" rx="8" fill="#FFFFFF" />
          <circle cx="198" cy="30" r="15" fill="#8FD0FF" />
          <circle cx="260" cy="30" r="15" fill="#8FD0FF" />
        </g>
      </g>

      {/* 5. FOREGROUND HILLS + 3D PORCELAIN ROBOT BUDDY & RETRO CONSOLE */}
      <path d="M -20 880 Q 480 834 960 884 T 1940 874 L 1940 1090 L -20 1090 Z" fill={`url(#${uid}-hill)`} />

      {/* 3D Porcelain Mini-Robot Waving */}
      <g transform="translate(1252 930)" filter={`url(#${uid}-shadow)`}>
        <line x1="0" y1="-52" x2="0" y2="-80" stroke="#8C74D6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="0" cy="-80" r="22" fill="#FFE680" opacity="0.4" filter={`url(#${uid}-glow-md)`} />
        <path d="M 0 -98 L 5.5 -85 L 18.5 -79.5 L 5.5 -74 L 0 -61 L -5.5 -74 L -18.5 -79.5 L -5.5 -85 Z" fill={`url(#${uid}-gold-3d)`} />
        <rect x="-38" y="14" width="76" height="60" rx="20" fill="#E8E0FF" stroke={edge} strokeWidth="1.2" />
        <path d="M -38 32 Q -64 24 -66 4 M 38 32 Q 64 20 68 -2" fill="none" stroke="#BFA9FF" strokeWidth="12" strokeLinecap="round" />
        <path d="M 0 55 C -15 43 -10 30 0 38 C 10 30 15 43 0 55 Z" fill="#F5A6E0" />
        <rect x="-56" y="-54" width="112" height="74" rx="24" fill={`url(#${uid}-rocket-cyl)`} stroke={edge} strokeWidth="1.3" />
        <rect x="-40" y="-37" width="80" height="42" rx="15" fill="#D4EEFF" />
        <path d="M -22 -14 Q -16 -23 -10 -14 M 10 -14 Q 16 -23 22 -14" fill="none" stroke="#455698" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M -6 -6 Q 0 1 6 -6" fill="none" stroke="#455698" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Cute 3D Handheld Console & Crystal Die on Left Hill */}
      <g transform="translate(650 960) rotate(-12)" filter={`url(#${uid}-shadow)`}>
        <rect x="-44" y="-58" width="88" height="116" rx="18" fill="#EAE2FF" stroke={edge} strokeWidth="1.2" />
        <rect x="-31" y="-45" width="62" height="44" rx="9" fill="#D5EEFF" />
        <path d="M 0 -14 C -13 -25 -8 -36 0 -28 C 8 -36 13 -25 0 -14 Z" fill="#F5A6E0" />
        <path d="M -25 22 H -5 M -15 12 V 32" stroke={`url(#${uid}-gold-3d)`} strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="21" cy="18" r="6.5" fill="#8E6EF7" />
        <circle cx="8" cy="31" r="6.5" fill="#5CB2F8" />
      </g>
      <g transform="translate(758 986) rotate(14)" filter={`url(#${uid}-shadow)`}>
        <rect x="-29" y="-29" width="58" height="58" rx="15" fill="#D5EEFF" stroke={edge} strokeWidth="1.2" />
        <circle cx="-12" cy="-12" r="4.2" fill="#8E6EF7" />
        <circle cx="12" cy="-12" r="4.2" fill="#8E6EF7" />
        <path d="M 0 -9 L 2.8 -2.8 L 9 0 L 2.8 2.8 L 0 9 L -2.8 2.8 L -9 0 L -2.8 -2.8 Z" fill={`url(#${uid}-gold-3d)`} />
        <circle cx="-12" cy="12" r="4.2" fill="#8E6EF7" />
        <circle cx="12" cy="12" r="4.2" fill="#8E6EF7" />
      </g>
    </svg>
  );
}
