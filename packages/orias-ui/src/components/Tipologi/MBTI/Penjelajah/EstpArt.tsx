import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ESTP — Sang Pengusaha (Penjelajah · High-Voltage Solar Yellow & Jet Black)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with spiky swept-back hair + Solar Yellow lightning tips
 * - Sleek angular Dark Rebel Shades with animated cyan-gold lens reflection sweep
 * - Moto-Biker Solar Yellow & Jet Black asymmetric capelet with lightning bolt emblem ('E' kinetic halo!)
 * - 4-phase "Swagger" choreography: low skater crouch -> Hover-Skateboard ROCKETS UP & does a full 360 KICK-FLIP
 *   -> blazing Solar-Yellow Kinetic Shockwave & Lightning Boost Rings -> slick landing & cocky grin
 */
export function EstpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="estp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="48%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FEFCE8" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#FDE047" stopOpacity="0.34" />
          <stop offset="82%" stopColor="#F59E0B" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#FDFBF4" />
          <stop offset="88%" stopColor="#F1ECE0" />
          <stop offset="100%" stopColor="#DFD8C6" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F7F4EC" />
          <stop offset="100%" stopColor="#E1DAC8" />
        </linearGradient>

        {/* High-Voltage Solar Yellow & Jet Black Palette (Penjelajah Kuning) */}
        <linearGradient id={`${uid}-jacket`} x1="64" y1="178" x2="192" y2="288" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="80" y1="62" x2="178" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3F3F46" />
          <stop offset="58%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>

        <linearGradient id={`${uid}-deck`} x1="216" y1="158" x2="264" y2="296" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>

        <radialGradient id={`${uid}-volt-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="42%" stopColor="#FFD426" stopOpacity="0.82" />
          <stop offset="76%" stopColor="#49A6F2" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
        </radialGradient>

        <clipPath id={`${uid}-shades-l`}>
          <path d="M94 127 L124 129 L121 146 C116 149 101 149 97 144 Z" />
        </clipPath>
        <clipPath id={`${uid}-shades-r`}>
          <path d="M132 129 L162 127 L159 144 C155 149 140 149 135 146 Z" />
        </clipPath>
      </defs>

      {/* LAYER 1: HIGH-ENERGY KINETIC BACKDROP */}
      <circle cx="146" cy="194" r="134" fill={`url(#${uid}-aura)`} />
      <path d="M36 226 Q28 148 86 92 M218 88 Q280 128 280 198" fill="none" stroke="#F59E0B" strokeOpacity="0.34" strokeWidth="2.1" strokeDasharray="9 7" strokeLinecap="round" />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={72} ry={12} tint="#854D0E" />
        <ellipse cx="128" cy="348" rx="62" ry="10.5" fill="none" stroke="#FACC15" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="8 5" />
      </g>

      {/* LAYER 2: PORCELAIN DAREDEVIL DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* OUTWARD HIGH-VOLTAGE LIGHTNING HALO ('E' Swagger Energy!) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="65" fill="none" stroke="#FACC15" strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="10 6" />
          <polygon points="62,126 70,118 67,128 74,128 64,140 67,130 60,130" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="190,126 198,118 195,128 202,128 192,140 195,130 188,130" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" strokeLinejoin="round" />
        </g>

        {/* CHUNKY YELLOW-WHITE HIGH-TOP SNEAKERS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M103 318 L124 318 L123 340 L96 341 C95 335 99 325 103 318 Z" fill="#FACC15" />
          <rect x="95" y="337" width="29" height="7" rx="3" fill="#FFFFFF" />
          <line x1="104" y1="327" x2="120" y2="327" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />

          <path d="M132 318 L153 318 C157 325 161 335 160 341 L133 340 Z" fill="#FACC15" />
          <rect x="132" y="337" width="29" height="7" rx="3" fill="#FFFFFF" />
          <line x1="136" y1="327" x2="152" y2="327" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* ARTICULATED TORSO: JET-BLACK TEE & SOLAR-YELLOW MOTO BIKER JACKET */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Dark Streetwear Denim Base + Pocket Chain */}
            <path d="M90 256 L166 256 L170 322 L86 322 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M88 262 Q78 282 98 290" fill="none" stroke="#E2E8F0" strokeWidth="2.6" strokeDasharray="3 2.5" strokeLinecap="round" />

            {/* Jet-Black Graphic Tee */}
            <path d="M98 182 L158 182 L160 260 L96 260 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="2" />

            {/* Open Solar-Yellow Moto Biker Jacket Wings */}
            <path d="M94 180 L74 190 L66 276 L114 278 L118 214 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M162 180 L182 190 L190 276 L142 278 L138 214 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Angular Black Moto Lapels & Silver Zip */}
            <polygon points="90,178 118,208 98,218 80,194" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <polygon points="166,178 138,208 158,218 176,194" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <line x1="146" y1="216" x2="146" y2="270" stroke="#E2E8F0" strokeWidth="2.3" strokeDasharray="3 2" strokeLinecap="round" />

            {/* Studded Belt */}
            <rect x="86" y="252" width="84" height="11" rx="2.5" fill="#09090B" stroke={ORIAS_INK} strokeWidth="1.9" />
            <rect x="120" y="250" width="16" height="15" rx="3" fill="#E2E8F0" stroke={ORIAS_INK} strokeWidth="1.7" />
          </g>

          {/* OUTWARD SOLAR LIGHTNING CHEST EMBLEM ('E' Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 218)}>
            <polygon points="131,200 120,219 128,219 124,236 138,215 130,215" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
          </g>

          {/* LAYER 3: PORCELAIN HEAD, REBEL SHADES & SPIKY LIGHTNING HAIR */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <path d="M84 122 C78 140 84 162 98 168 L158 168 C172 162 178 140 172 122 Z" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />

            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z" fill="#D4CBB8" opacity="0.45" />

            {/* Cocky Raised Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 118)}>
              <path d="M98 120 Q110 115 122 121" fill="none" stroke={ORIAS_INK} strokeWidth="2.8" strokeLinecap="round" />
              <path d="M134 119 Q146 112 158 117" fill="none" stroke={ORIAS_INK} strokeWidth="2.8" strokeLinecap="round" />
            </g>

            {/* SLEEK ANGULAR DARK REBEL SHADES WITH FLUID GLINT SWEEP */}
            <g>
              <path d="M94 127 L124 129 L121 146 C116 149 101 149 97 144 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M132 129 L162 127 L159 144 C155 149 140 149 135 146 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="123" y1="132" x2="133" y2="132" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
              <path d="M95 128 L123 130 M133 130 L161 128" stroke="#FACC15" strokeWidth="1.6" strokeLinecap="round" />
              <g clipPath={`url(#${uid}-shades-l)`}>
                <g className="orias-bone-glint">
                  <path d="M100 126 L108 148 M108 126 L114 146" stroke="#93D2FF" strokeOpacity="0.9" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              </g>
              <g clipPath={`url(#${uid}-shades-r)`}>
                <g className="orias-bone-glint">
                  <path d="M138 126 L146 148 M146 126 L152 146" stroke="#FEF08A" strokeOpacity="0.92" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              </g>
              {/* Shades Flash Flare on Swagger Climax */}
              <g className="orias-bone-eye-focus">
                <OriasSparkle cx={148} cy={135} r={8.5} fill="#FFD426" stroke="#FFFFFF" strokeWidth={0.9} />
              </g>
            </g>

            {/* Big Charismatic Asymmetric Rebel Grin */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <path d="M115 157 Q130 161 144 153 C142 167 124 171 115 157 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            </g>

            {/* SPIKY SWEPT-BACK REBEL HAIR + SOLAR YELLOW LIGHTNING TIPS */}
            <path
              d="M84 122 C78 100 84 82 100 76 L94 64 L114 70 L124 54 L138 68 L156 58 L154 76 C168 82 176 98 172 122 C164 106 154 100 140 98 C126 104 110 104 94 108 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <polygon points="118,65 124,55 130,66" fill="#FACC15" stroke={ORIAS_INK} strokeWidth="1.4" strokeLinejoin="round" />
            <polygon points="148,64 156,59 154,70" fill="#FACC15" stroke={ORIAS_INK} strokeWidth="1.4" strokeLinejoin="round" />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(52, 218)}>
            <circle cx="74" cy="220" r="2.2" fill="#FACC15" opacity="0.85" />
            <path d="M42 210 C48 203 60 205 63 213 C66 221 59 230 49 231 C40 232 35 223 38 214 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="51" cy="220" r="2.8" fill="#FFD426" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(208, 222)}>
            <circle cx="188" cy="222" r="2.2" fill="#FACC15" opacity="0.85" />
            <path d="M198 215 C206 210 218 213 220 221 C222 229 214 236 204 236 C195 235 192 227 195 219 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="208" cy="224" r="2.8" fill="#FFD426" />
          </g>
        </g>
      </g>

      {/* LAYER 5: GRAPHIC HOVER-SKATEBOARD (360 KICK-FLIP!) & LIGHTNING BOOST */}
      <g className="orias-bone-hero" style={pivotStyle(244, 228)}>
        <g className="orias-bone-flash">
          <circle cx="244" cy="228" r="42" fill={`url(#${uid}-volt-glow)`} />
        </g>
        <g transform="rotate(14 244 228)">
          {/* Hover Wheels */}
          <rect x="218" y="186" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
          <rect x="260" y="186" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
          <rect x="218" y="254" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
          <rect x="260" y="254" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
          {/* Graphic Street Deck */}
          <rect x="224" y="162" width="40" height="132" rx="20" fill={`url(#${uid}-deck)`} stroke={ORIAS_INK} strokeWidth="2.3" />
          <path d="M225 198 L263 184 L263 206 L225 220 Z" fill="#18181B" />
          <path d="M225 234 L263 220 L263 234 L225 248 Z" fill="#49A6F2" />
          <OriasSparkle cx={244} cy={262} r={8.5} fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth={1.3} />
        </g>

        <g className="orias-bone-snap" style={pivotStyle(244, 228)}>
          <OriasSparkle cx={244} cy={228} r={24} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* SOLAR KINETIC SHOCKWAVE */}
      <g className="orias-bone-shock" style={pivotStyle(244, 228)}>
        <circle cx="244" cy="228" r="26" fill="none" stroke="#FFD426" strokeWidth="3" />
        <circle cx="244" cy="228" r="18" fill="none" stroke="#49A6F2" strokeWidth="2.2" strokeDasharray="5 4" />
      </g>

      {/* KINETIC LIGHTNING BOOST SPARKS */}
      <g className="orias-bone-target" style={pivotStyle(244, 174)}>
        <polygon points="246,154 238,168 244,168 241,180 252,164 246,164" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" strokeLinejoin="round" />
        <OriasSparkle cx={270} cy={176} r={7.5} fill="#93D2FF" stroke={ORIAS_INK} strokeWidth={1.1} />
      </g>

      {/* LAYER 6: CURSOR-TRACKING KINETIC TARGET RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <polygon points="224,158 244,178 224,198 204,178" fill="none" stroke="#EAB308" strokeWidth="2.2" />
        <circle cx="224" cy="178" r="3.5" fill="#18181B" stroke="#FFD426" strokeWidth="1.5" />
      </g>

      <OriasSparkle cx={48} cy={104} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={120} r={6.5} fill="#93D2FF" stroke="#1D4ED8" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
