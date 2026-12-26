import type { OriasSceneBgProps } from './StarlightKingdom';

/**
 * 06. Menara Pustaka Sihir (Cozy Magic Library) â€” Painterly Full-HD 1920x1080 Inline SVG
 * Grand sunlit arched observatory library with volumetric diagonal sunbeams, deeply recessed
 * porcelain bookshelves filled with 3D-shaded spellbooks & glowing potion flasks, a polished
 * brass-lavender telescope, golden crystal hourglass, flying winged letters, and a plush
 * sleeping kitten atop stacked vintage tomes.
 */
export function CozyMagicLibrary({ uid, isTwilight = false }: OriasSceneBgProps) {
  const edge = isTwilight ? 'rgba(220,210,255,0.2)' : 'rgba(92,70,158,0.18)';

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
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={isTwilight ? '#0E0928' : '#5E46B2'} floodOpacity={isTwilight ? '0.48' : '0.18'} />
        </filter>

        <linearGradient id={`${uid}-win-sky`} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#15103B' : '#CDE7FF'} />
          <stop offset="48%" stopColor={isTwilight ? '#2D2168' : '#ECE6FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#463688' : '#FFF6DA'} />
        </linearGradient>

        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#261D52' : '#F4F0FF'} />
          <stop offset="60%" stopColor={isTwilight ? '#201846' : '#ECE7FD'} />
          <stop offset="100%" stopColor={isTwilight ? '#171136' : '#E2DDF8'} />
        </linearGradient>

        <linearGradient id={`${uid}-desk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isTwilight ? '#473986' : '#FFFFFF'} />
          <stop offset="32%" stopColor={isTwilight ? '#382B6E' : '#F6F2FF'} />
          <stop offset="100%" stopColor={isTwilight ? '#251C4E' : '#E3DCFA'} />
        </linearGradient>

        <linearGradient id={`${uid}-beam`} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#FFF8CC" stopOpacity={isTwilight ? '0.14' : '0.52'} />
          <stop offset="62%" stopColor="#FFFFFF" stopOpacity={isTwilight ? '0.04' : '0.18'} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFCE0" />
          <stop offset="42%" stopColor="#FFE478" />
          <stop offset="86%" stopColor="#E6AA1E" />
          <stop offset="100%" stopColor="#C88E12" />
        </linearGradient>

        <radialGradient id={`${uid}-fur`} cx="36%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F5F0FF" />
          <stop offset="100%" stopColor="#D9CEFA" />
        </radialGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A4DE" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#F5B8E6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. OBSERVATORY WINDOW DREAMY SKY + CRESCENT MOON + SUNBEAMS */}
      <rect width="1920" height="1080" fill={`url(#${uid}-win-sky)`} />
      <g transform="translate(1155 248)">
        <circle cx="0" cy="0" r="115" fill="#FFE680" opacity="0.32" filter={`url(#${uid}-glow-xl)`} />
        <path d="M 16 -56 A 56 56 0 1 0 48 40 A 44 44 0 1 1 16 -56 Z" fill={`url(#${uid}-brass)`} />
      </g>
      <g fill={isTwilight ? '#4E4190' : '#FFFFFF'} opacity="0.86">
        <path d="M 615 436 C 615 398 672 384 712 405 C 742 364 826 364 862 405 C 902 392 944 416 936 450 Z" />
        <path d="M 1018 518 C 1018 486 1068 475 1102 492 C 1128 458 1200 460 1230 494 C 1264 484 1298 502 1292 528 Z" />
      </g>

      {/* Soft Feathered Sunbeams Streaming Through Arch */}
      <polygon points="620,100 1040,100 1380,880 760,880" fill={`url(#${uid}-beam)`} />
      <polygon points="1080,100 1240,100 1560,880 1340,880" fill={`url(#${uid}-beam)`} opacity="0.6" />

      {/* 2. SCULPTED ARCHED OBSERVATORY WALL WITH RECESSED BEVEL */}
      <path
        d="M 0 0 H 1920 V 1080 H 0 Z M 536 862 H 1384 V 450 A 424 424 0 0 0 536 450 Z"
        fill={`url(#${uid}-wall)`}
        fillRule="evenodd"
      />
      {/* Window Arch Moldings & Crystal Lattice */}
      <g fill="none">
        <path d="M 536 862 V 450 A 424 424 0 0 1 1384 450 V 862" stroke="#FFFFFF" strokeWidth="14" opacity={isTwilight ? '0.18' : '0.82'} />
        <path d="M 536 862 V 450 A 424 424 0 0 1 1384 450 V 862" stroke="#9B86D8" strokeWidth="3.5" opacity="0.55" />
        <line x1="960" y1="26" x2="960" y2="862" stroke="#9B86D8" strokeWidth="3" opacity="0.45" />
        <line x1="536" y1="450" x2="1384" y2="450" stroke="#9B86D8" strokeWidth="3" opacity="0.45" />
        <circle cx="960" cy="240" r="66" stroke="#9B86D8" strokeWidth="3" opacity="0.55" />
        <circle cx="960" cy="240" r="24" fill="#FFE680" opacity="0.32" filter={`url(#${uid}-glow-md)`} />
        <path d="M 960 212 L 967 232 L 987 240 L 967 248 L 960 268 L 953 248 L 933 240 L 953 232 Z" fill={`url(#${uid}-brass)`} />
      </g>

      {/* 3. LEFT & RIGHT RECESSED FLOOR-TO-CEILING PORCELAIN BOOKSHELVES */}
      {[
        { x: 44, w: 414 },
        { x: 1462, w: 414 },
      ].map((shelf, sIdx) => (
        <g key={sIdx} transform={`translate(${shelf.x} 82)`} filter={`url(#${uid}-shadow)`}>
          <rect x="0" y="0" width={shelf.w} height="794" rx="24" fill={isTwilight ? '#362A6A' : '#FFFFFF'} stroke={edge} strokeWidth="1.3" />
          <rect x="20" y="24" width={shelf.w - 40} height="746" rx="14" fill={isTwilight ? '#221A48' : '#ECE6FC'} />

          {[186, 366, 546, 726].map((sy, rowIdx) => (
            <g key={rowIdx}>
              {/* Top-of-niche ambient occlusion shadow */}
              <rect x="20" y={sy - 160} width={shelf.w - 40} height="18" fill="#5D46A8" opacity="0.12" />
              {[
                { bx: 34, bw: 35, bh: 116, c: '#C7B5FF' },
                { bx: 73, bw: 29, bh: 100, c: '#B5E2FF' },
                { bx: 106, bw: 39, bh: 124, c: '#FFE48A' },
                { bx: 149, bw: 27, bh: 94, c: '#F5C2EC' },
                { bx: 180, bw: 35, bh: 118, c: '#9B7BFF' },
                { bx: 248, bw: 33, bh: 108, c: '#B5E2FF' },
                { bx: 285, bw: 37, bh: 120, c: '#DDD0FF' },
                { bx: 326, bw: 28, bh: 98, c: '#FFF2B8' },
                { bx: 358, bw: 26, bh: 112, c: '#B7EFE6' },
              ].map((bk, bi) => {
                const shift = ((rowIdx + sIdx + bi) % 3) * 6;
                const h = bk.bh - shift;
                return (
                  <g key={bi}>
                    <rect x={bk.bx} y={sy - h} width={bk.bw} height={h} rx="5" fill={bk.c} stroke={edge} strokeWidth="0.9" />
                    {/* Book spine 3D highlight & gold banding */}
                    <rect x={bk.bx + 2} y={sy - h + 2} width="5" height={h - 4} rx="2" fill="#FFFFFF" opacity="0.38" />
                    <line x1={bk.bx + 6} y1={sy - h + 18} x2={bk.bx + bk.bw - 6} y2={sy - h + 18} stroke="#FFFFFF" strokeWidth="2.4" opacity="0.78" />
                    <line x1={bk.bx + 6} y1={sy - 18} x2={bk.bx + bk.bw - 6} y2={sy - 18} stroke="#FFE47A" strokeWidth="2" opacity="0.82" />
                  </g>
                );
              })}
              {/* Glowing Mini Crystal Flask on Shelf */}
              <circle cx="229" cy={sy - 19} r="15" fill="#DCF1FF" stroke={edge} strokeWidth="1" />
              <circle cx="225" cy={sy - 23} r="4" fill="#FFFFFF" opacity="0.88" />
              <rect x="224" y={sy - 39} width="10" height="8" rx="2.5" fill={`url(#${uid}-brass)`} />
              {/* Thick Beveled Porcelain Shelf Plank */}
              <rect x="14" y={sy} width={shelf.w - 28} height="18" rx="7" fill={isTwilight ? '#4E3F8A' : '#FFFFFF'} stroke={edge} strokeWidth="1.1" />
              <rect x="18" y={sy + 13} width={shelf.w - 36} height="5" rx="2" fill="#9E8CE0" opacity="0.22" />
            </g>
          ))}
        </g>
      ))}

      {/* 4. FLYING WINGED LETTERS GLIDING THROUGH THE SUNBEAMS */}
      {[
        { x: 760, y: 268, s: 1.0, rot: -10 },
        { x: 1184, y: 392, s: 0.85, rot: 12 },
      ].map((l, idx) => (
        <g key={idx} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`} filter={`url(#${uid}-shadow)`}>
          <path d="M -42 -4 C -78 -28 -90 -4 -68 12 C -80 22 -70 40 -42 26" fill="#E6F5FF" stroke={edge} strokeWidth="1.1" />
          <path d="M 42 -4 C 78 -28 90 -4 68 12 C 80 22 70 40 42 26" fill="#E6F5FF" stroke={edge} strokeWidth="1.1" />
          <rect x="-44" y="-27" width="88" height="60" rx="11" fill="#FFFFFF" stroke={edge} strokeWidth="1.2" />
          <path d="M -42 -23 L 0 9 L 42 -23" fill="none" stroke="#C8BCEE" strokeWidth="2" />
          <circle cx="0" cy="9" r="13" fill={`url(#${uid}-brass)`} />
          <path d="M 0 1 L 2.5 6.5 L 8 9 L 2.5 11.5 L 0 17 L -2.5 11.5 L -8 9 L -2.5 6.5 Z" fill="#8E6EF7" />
        </g>
      ))}

      {/* 5. FOREGROUND COZY DESK LEDGE: STACKED BOOKS + SLEEPING KITTY + HOURGLASS + TELESCOPE */}
      <rect x="-10" y="854" width="1940" height="236" fill={`url(#${uid}-desk)`} />
      <line x1="0" y1="855" x2="1920" y2="855" stroke="#FFFFFF" strokeWidth="4" opacity="0.88" />
      <line x1="0" y1="882" x2="1920" y2="882" stroke="#9B86D8" strokeWidth="1.5" opacity="0.24" />

      {/* Stacked Vintage Books + 3D Plush Sleeping Kitten */}
      <g transform="translate(360 854)" filter={`url(#${uid}-shadow)`}>
        <rect x="-128" y="-38" width="256" height="39" rx="9" fill="#BFA9FF" stroke={edge} strokeWidth="1.1" />
        <rect x="-114" y="-73" width="228" height="35" rx="9" fill="#B5E2FF" stroke={edge} strokeWidth="1.1" />
        <rect x="-100" y="-104" width="200" height="31" rx="9" fill="#FFF0B8" stroke={edge} strokeWidth="1.1" />
        <g transform="translate(0 -128)">
          <ellipse cx="0" cy="14" rx="54" ry="27" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.1" />
          <path d="M -35 -4 L -41 -29 L -13 -14 Z" fill="#E6DDFF" />
          <path d="M 10 -12 L 23 -31 L 29 -4 Z" fill="#E6DDFF" />
          <circle cx="-4" cy="4" r="29" fill={`url(#${uid}-fur)`} stroke={edge} strokeWidth="1.1" />
          <path d="M -17 4 Q -11 10 -5 4 M 3 4 Q 9 10 15 4" fill="none" stroke="#5E4898" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="-21" cy="12" r="8.5" fill={`url(#${uid}-blush)`} />
          <circle cx="19" cy="12" r="8.5" fill={`url(#${uid}-blush)`} />
        </g>
      </g>

      {/* 3D Crystal Hourglass with Glowing Golden Sand */}
      <g transform="translate(652 854)" filter={`url(#${uid}-shadow)`}>
        <rect x="-48" y="-17" width="96" height="17" rx="8" fill="#9B7BFF" />
        <rect x="-48" y="-146" width="96" height="17" rx="8" fill="#9B7BFF" />
        <path d="M -37 -129 C -37 -94 -10 -82 -10 -72 C -10 -62 -37 -50 -37 -17 L 37 -17 C 37 -50 10 -62 10 -72 C 10 -82 37 -94 37 -129 Z" fill="#FFFFFF" opacity="0.92" stroke={edge} strokeWidth="1.2" />
        <path d="M -27 -109 L 27 -109 C 21 -90 10 -84 0 -80 C -10 -84 -21 -90 -27 -109 Z" fill="#FFF0B0" />
        <path d="M -31 -18 Q 0 -56 31 -18 Z" fill={`url(#${uid}-brass)`} />
        <circle cx="-11" cy="-32" r="3.2" fill="#53408C" />
        <circle cx="11" cy="-32" r="3.2" fill="#53408C" />
        <path d="M -4 -26 Q 0 -22 4 -26" fill="none" stroke="#53408C" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Ornate 3D Polished Brass & Lavender Observatory Telescope */}
      <g transform="translate(1452 854)" filter={`url(#${uid}-shadow)`}>
        <line x1="0" y1="-118" x2="-80" y2="8" stroke="#8E72E8" strokeWidth="9" strokeLinecap="round" />
        <line x1="0" y1="-118" x2="80" y2="8" stroke="#8E72E8" strokeWidth="9" strokeLinecap="round" />
        <line x1="0" y1="-118" x2="0" y2="10" stroke="#BFA9FF" strokeWidth="7.5" strokeLinecap="round" />
        <g transform="translate(0 -130) rotate(-26)">
          <rect x="-116" y="-27" width="170" height="54" rx="15" fill={`url(#${uid}-brass)`} stroke={edge} strokeWidth="1.2" />
          <rect x="46" y="-21" width="64" height="42" rx="11" fill="#D5ECFF" stroke={edge} strokeWidth="1.1" />
          <rect x="-130" y="-33" width="25" height="66" rx="11" fill="#8E6EF7" />
          <rect x="106" y="-15" width="24" height="30" rx="7" fill="#8E6EF7" />
          <line x1="-90" y1="-14" x2="34" y2="-14" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.82" />
        </g>
        <circle cx="0" cy="-122" r="15" fill={`url(#${uid}-brass)`} />
      </g>
    </svg>
  );
}
