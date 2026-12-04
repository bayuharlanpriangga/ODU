import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * INTP — Sang Ahli Logika (Analis · Lavender Amethyst)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with oversized tilted Alchemist Beret + swinging crystal pendulum ('P' asymmetric)
 * - Huge oversized round brass-rimmed glasses with animated prism glint ('T' analytical lens)
 * - Fluffy violet-amethyst crystal bangs + phase-lagged side ponytail
 * - Asymmetric Porcelain-and-Lavender Alchemist Lab-Cloak + potion belt + glowing inner chest Core ('I' emblem)
 * - 4-phase "Eksperimen" choreography: rapid flask swirl -> cork stopper POPS off spinning -> plasma star-plume
 *   & shockwave eruption -> glowing breakthrough grin -> smooth cork drop & settle
 * - Cursor-tracking atomic-orbital reticle on hover
 */
export function IntpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="intp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5F3FF" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#C4B5FD" stopOpacity="0.3" />
          <stop offset="82%" stopColor="#93D2FF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="96" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F5F7FB" />
          <stop offset="88%" stopColor="#E6ECF8" />
          <stop offset="100%" stopColor="#D3DCF0" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EEF2FA" />
          <stop offset="100%" stopColor="#D2DCF0" />
        </linearGradient>

        {/* Soft Lavender-Amethyst Alchemist Palette (Analis Ungu) */}
        <linearGradient id={`${uid}-beret`} x1="76" y1="48" x2="174" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="52%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="84" y1="90" x2="172" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B36A8" />
          <stop offset="55%" stopColor="#3B1D7A" />
          <stop offset="100%" stopColor="#23104F" />
        </linearGradient>

        <linearGradient id={`${uid}-coat-l`} x1="60" y1="180" x2="128" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9F7AEA" />
          <stop offset="52%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>

        <linearGradient id={`${uid}-coat-r`} x1="132" y1="180" x2="198" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>

        <linearGradient id={`${uid}-elixir`} x1="210" y1="224" x2="262" y2="278" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="48%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>

        <linearGradient id={`${uid}-crystal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="38%" stopColor="#93D2FF" />
          <stop offset="76%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>

        <radialGradient id={`${uid}-core-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="40%" stopColor="#93D2FF" stopOpacity="0.72" />
          <stop offset="74%" stopColor="#A78BFA" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${uid}-plume-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8D4" stopOpacity="0.98" />
          <stop offset="44%" stopColor="#E879F9" stopOpacity="0.6" />
          <stop offset="78%" stopColor="#93D2FF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>

        <clipPath id={`${uid}-glasses-l`}>
          <circle cx="110" cy="138" r="14.5" />
        </clipPath>
        <clipPath id={`${uid}-glasses-r`}>
          <circle cx="146" cy="138" r="14.5" />
        </clipPath>
      </defs>

      {/* =================================================================== */}
      {/* LAYER 1: ATMOSPHERIC BACKDROP & ALCHEMICAL FLOOR SEAL               */}
      {/* =================================================================== */}
      <circle cx="144" cy="196" r="134" fill={`url(#${uid}-aura)`} />

      {/* Organic Curved Orbit Formulas in Background ('P' Flowing Logic) */}
      <ellipse
        cx="148"
        cy="176"
        rx="108"
        ry="52"
        transform="rotate(-16 148 176)"
        fill="none"
        stroke="#8B5CF6"
        strokeOpacity="0.18"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
      <ellipse
        cx="148"
        cy="176"
        rx="96"
        ry="42"
        transform="rotate(20 148 176)"
        fill="none"
        stroke="#49A6F2"
        strokeOpacity="0.16"
        strokeWidth="1.1"
      />

      {/* Floor Shadow & Alchemical Circle */}
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={70} ry={12} tint="#3B1899" />
        <ellipse
          cx="128"
          cy="348"
          rx="62"
          ry="10.5"
          fill="none"
          stroke="#8B5CF6"
          strokeOpacity="0.26"
          strokeWidth="1.2"
          strokeDasharray="5 5"
        />
      </g>

      {/* =================================================================== */}
      {/* LAYER 2: PORCELAIN ALCHEMIST DOLL ROOT                              */}
      {/* =================================================================== */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* ROTATING ATOMIC-ASTROLABE HALO BEHIND HEAD ('N' Intuitive Emblem) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <ellipse
            cx="128"
            cy="134"
            rx="68"
            ry="44"
            transform="rotate(-24 128 134)"
            fill="none"
            stroke="#A78BFA"
            strokeOpacity="0.52"
            strokeWidth="1.4"
          />
          <ellipse
            cx="128"
            cy="134"
            rx="68"
            ry="44"
            transform="rotate(24 128 134)"
            fill="none"
            stroke="#49A6F2"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeDasharray="5 5"
          />
          {/* Orbiting Electron Crystal Beads */}
          <circle cx="67" cy="112" r="4.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
          <circle cx="189" cy="156" r="4.5" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.3" />
          <polygon points="128,82 132,87 128,92 124,87" fill="#E879F9" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* CUTE PORCELAIN LAB SNEAKER-BOOTS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 322 L123 322 L122 340 C118 345 105 345 103 339 Z" fill={`url(#${uid}-porcelain)`} />
          <path d="M104 336 L122 336 L121 342 C117 345 106 345 104 341 Z" fill="#6D28D9" />
          <line x1="106" y1="336" x2="120" y2="336" stroke="#93D2FF" strokeWidth="1.8" />

          <path d="M133 322 L149 322 L153 339 C151 345 138 345 134 340 Z" fill={`url(#${uid}-porcelain)`} />
          <path d="M134 336 L152 336 L151 341 C148 345 138 345 135 342 Z" fill="#6D28D9" />
          <line x1="136" y1="336" x2="150" y2="336" stroke="#93D2FF" strokeWidth="1.8" />
        </g>

        {/* ARTICULATED TORSO & ASYMMETRIC PORCELAIN-LAVENDER ALCHEMIST COAT */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 192)}>
            {/* Inner Deep-Violet Underskirt / Tunic */}
            <path
              d="M88 194 L168 194 L188 318 C158 330 98 330 68 318 Z"
              fill="#2B1462"
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Soft Glazed Porcelain Lab-Apron Inner Panel */}
            <path
              d="M106 184 L150 184 L162 318 C142 326 114 326 94 318 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Playful Alchemical Formula Hem Stitch */}
            <path d="M102 308 Q128 318 154 308" fill="none" stroke="#A78BFA" strokeWidth="2.1" strokeLinecap="round" />

            {/* LEFT ASYMMETRIC ROUNDED LAVENDER LAB-COAT WING ('P' Organic Curves!) */}
            <path
              d="M102 180 C82 186 68 206 58 298 C72 318 94 324 114 316 L116 226 Z"
              fill={`url(#${uid}-coat-l)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M74 206 C67 234 65 268 66 296" fill="none" stroke="#DDD6FE" strokeOpacity="0.65" strokeWidth="2.3" strokeLinecap="round" />

            {/* RIGHT ASYMMETRIC LONGER LAB-COAT WING */}
            <path
              d="M154 180 C176 186 190 208 200 308 C184 326 164 326 144 316 L140 226 Z"
              fill={`url(#${uid}-coat-r)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M182 212 C188 242 192 276 192 304" fill="none" stroke="#C4B5FD" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />

            {/* Oversized Cozy Porcelain Lab-Coat Lapels */}
            <path
              d="M88 174 C98 172 112 178 116 202 L82 204 C76 192 80 180 88 174 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M168 174 C158 172 144 178 140 202 L174 204 C180 192 176 180 168 174 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            {/* Asymmetric Utility Potion Belt + Mini Glowing Test-Vials */}
            <path
              d="M84 252 Q128 266 174 246 L176 258 Q128 278 82 264 Z"
              fill="#3B1899"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Mini Potion Vial #1 (Ice-Blue) */}
            <g transform="rotate(-12 102 264)">
              <rect x="97" y="256" width="10" height="19" rx="5" fill="#E5F4FF" stroke={ORIAS_INK} strokeWidth="1.6" />
              <rect x="98.5" y="264" width="7" height="10" rx="3.5" fill="#49A6F2" />
              <rect x="99" y="252" width="6" height="4.5" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            </g>
            {/* Mini Potion Vial #2 (Magenta-Violet) */}
            <g transform="rotate(10 156 260)">
              <rect x="151" y="251" width="10" height="19" rx="5" fill="#FAF5FF" stroke={ORIAS_INK} strokeWidth="1.6" />
              <rect x="152.5" y="259" width="7" height="10" rx="3.5" fill="#E879F9" />
              <rect x="153" y="247" width="6" height="4.5" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            </g>
            {/* Golden Brass Buckle */}
            <circle cx="128" cy="264" r="6.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" />
            <circle cx="128" cy="264" r="2.6" fill="#5B21B6" />
          </g>

          {/* INNER CHEST SANCTUARY APERTURE & GLOWING CORE CRYSTAL ('I' Introvert Emblem) */}
          <g>
            <path
              d="M110 176 L146 176 L142 226 C136 236 120 236 114 226 Z"
              fill={ORIAS_INK}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <g className="orias-bone-core" style={pivotStyle(128, 208)}>
              <circle cx="128" cy="208" r="19" fill={`url(#${uid}-core-glow)`} />
              <circle cx="128" cy="208" r="10.5" fill={`url(#${uid}-crystal)`} stroke={ORIAS_INK} strokeWidth="1.7" />
              <ellipse cx="128" cy="208" rx="15" ry="5.5" transform="rotate(-28 128 208)" fill="none" stroke="#FFD426" strokeWidth="1.5" />
              <circle cx="125" cy="205" r="2.4" fill="#FFFFFF" />
            </g>
          </g>

          {/* =============================================================== */}
          {/* LAYER 3: SCULPTURAL PORCELAIN HEAD, BIG GLASSES & ALCHEMIST BERET*/}
          {/* =============================================================== */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Bouncy Asymmetric Side Ponytail (Phase-Lagged Secondary Motion!) */}
            <g className="orias-bone-hair" style={pivotStyle(84, 134)}>
              <path
                d="M88 124 C66 126 56 146 60 170 C64 184 78 188 86 176 C84 162 86 146 92 136 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path d="M68 156 C67 146 72 138 78 135" fill="none" stroke="#A78BFA" strokeOpacity="0.6" strokeWidth="2.2" strokeLinecap="round" />
              {/* Cute Brass Hair-Ring Clip */}
              <ellipse cx="83" cy="133" rx="4.5" ry="7.5" transform="rotate(18 83 133)" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
            </g>

            {/* Back Hair Volume */}
            <path
              d="M84 124 C78 144 84 166 98 172 L158 172 C172 166 178 144 172 124 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />

            {/* SCULPTURAL GLAZED PORCELAIN MASK-HEAD */}
            <path
              d="M88 130 C88 96 168 96 168 130 C168 159 154 176 128 178 C102 176 88 159 88 130 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M90 140 C91 161 105 174 128 176 C109 175 95 163 90 140 Z"
              fill="#BCC9E4"
              opacity="0.45"
            />
            {/* Soft Curious Rosy-Lavender Cheek Blush */}
            <ellipse cx="99" cy="152" rx="6.5" ry="3.4" fill="#D8B4FE" opacity="0.52" />
            <ellipse cx="157" cy="152" rx="6.5" ry="3.4" fill="#D8B4FE" opacity="0.52" />

            {/* INQUISITIVE ORIAS DEEP-INK STAR EYES */}
            <g className="orias-bone-blink" style={pivotStyle(128, 138)}>
              {/* Left Eye */}
              <g>
                <ellipse cx="110" cy="138" rx="9.5" ry="10.5" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="110.5" cy="141.5" rx="5.6" ry="3.6" fill="#8B5CF6" opacity="0.85" />
                  <ellipse cx="110.5" cy="142.5" rx="3.8" ry="2.0" fill="#93D2FF" opacity="0.9" />
                  <OriasSparkle cx={107} cy={134.5} r={5} fill="#FFFFFF" stroke="none" />
                  <circle cx="114" cy="141.5" r="1.4" fill="#FFD426" />
                </g>
                <g className="orias-bone-eye-focus">
                  <OriasSparkle cx={110} cy={138} r={7.5} fill="#FFD426" stroke="#FFF8D4" strokeWidth={0.9} />
                </g>
              </g>

              {/* Right Eye */}
              <g>
                <ellipse cx="146" cy="138" rx="9.5" ry="10.5" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="146.5" cy="141.5" rx="5.6" ry="3.6" fill="#8B5CF6" opacity="0.85" />
                  <ellipse cx="146.5" cy="142.5" rx="3.8" ry="2.0" fill="#93D2FF" opacity="0.9" />
                  <OriasSparkle cx={143} cy={134.5} r={5} fill="#FFFFFF" stroke="none" />
                  <circle cx="150" cy="141.5" r="1.4" fill="#FFD426" />
                </g>
                <g className="orias-bone-eye-focus">
                  <OriasSparkle cx={146} cy={138} r={7.5} fill="#FFD426" stroke="#FFF8D4" strokeWidth={0.9} />
                </g>
              </g>
            </g>

            {/* Curious Raised Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 121)}>
              <path d="M101 122 Q110 118 118 122" fill="none" stroke={ORIAS_INK} strokeWidth="2.3" strokeLinecap="round" />
              <path d="M138 122 Q146 117 155 121" fill="none" stroke={ORIAS_INK} strokeWidth="2.3" strokeLinecap="round" />
            </g>

            {/* Thoughtful ':3' / Curious Smile + Breakthrough Grin */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <path
                d="M122 160 Q128 164 134 159"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <g className="orias-bone-smirk">
                <path
                  d="M119 158 Q128 169 138 158 Z"
                  fill="#E879F9"
                  stroke={ORIAS_INK}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M121 159 Q128 162 136 159" fill="#FFFFFF" />
              </g>
            </g>

            {/* FLUFFY MESSY SCULPTED CRYSTAL BANGS */}
            <path
              d="M86 126 C86 96 106 88 128 88 C150 88 170 96 170 126 C163 112 155 108 147 109 L142 121 L133 107 L123 121 L117 107 C106 108 95 114 86 126 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M104 100 Q128 93 152 100" fill="none" stroke="#C4B5FD" strokeOpacity="0.58" strokeWidth="2.4" strokeLinecap="round" />

            {/* OVERSIZED ROUND BRASS-RIMMED ALCHEMIST GLASSES ('T' Thinking Lens) */}
            <g>
              <circle cx="110" cy="138" r="15" fill="#93D2FF" fillOpacity="0.16" stroke="#FFD426" strokeWidth="2.5" />
              <circle cx="110" cy="138" r="15" fill="none" stroke={ORIAS_INK} strokeWidth="1" />
              <circle cx="146" cy="138" r="15" fill="#93D2FF" fillOpacity="0.16" stroke="#FFD426" strokeWidth="2.5" />
              <circle cx="146" cy="138" r="15" fill="none" stroke={ORIAS_INK} strokeWidth="1" />
              <path d="M125 137 Q128 134 131 137" fill="none" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
              {/* Animated Lens Glint Sweeps (Subtle at idle so starry eyes shine through clearly!) */}
              <g clipPath={`url(#${uid}-glasses-l)`}>
                <g className="orias-bone-glint">
                  <path d="M96 122 L104 154 M102 122 L109 154" stroke="#FFFFFF" strokeOpacity="0.46" strokeWidth="1.9" strokeLinecap="round" />
                </g>
              </g>
              <g clipPath={`url(#${uid}-glasses-r)`}>
                <g className="orias-bone-glint">
                  <path d="M132 122 L140 154 M138 122 L145 154" stroke="#FFFFFF" strokeOpacity="0.46" strokeWidth="1.9" strokeLinecap="round" />
                </g>
              </g>
            </g>

            {/* OVERSIZED TILTED LAVENDER ALCHEMIST BERET + PENDULUM TASSEL ('P' Asymmetric Silhouette!) */}
            <g>
              {/* Soft Slouching Beret Dome Tilted Left */}
              <path
                d="M74 102 C68 74 92 48 132 50 C166 52 182 74 172 100 C150 92 104 92 74 102 Z"
                fill={`url(#${uid}-beret)`}
                stroke={ORIAS_INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Soft Highlight Crescent on Beret */}
              <path d="M88 74 C100 60 124 56 144 60" fill="none" stroke="#DDD6FE" strokeOpacity="0.72" strokeWidth="3" strokeLinecap="round" />
              {/* Porcelain Beret Rim Band */}
              <path
                d="M80 100 Q126 88 172 100 L169 109 Q126 98 83 109 Z"
                fill={`url(#${uid}-porcelain)`}
                stroke={ORIAS_INK}
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              {/* Cute Top Antenna Stem + Floating Star */}
              <path d="M126 51 C126 42 134 38 140 42" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              <OriasSparkle cx={143} cy={43} r={6.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} className="orias-mbti-twinkle" />
              {/* Dangling Golden Crystal Pendulum Off Left Rim */}
              <path d="M77 98 L68 118" stroke="#FFD426" strokeWidth="1.9" strokeLinecap="round" />
              <polygon points="68,116 74,125 68,134 62,125" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.5" />
            </g>
          </g>

          {/* =============================================================== */}
          {/* LAYER 4: FLOATING PORCELAIN HANDS & ATOMIC FORMULA SLATE        */}
          {/* =============================================================== */}

          {/* LEFT FLOATING HAND + Hovering Mini Crystal Atom */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="76" cy="224" r="2.2" fill="#93D2FF" opacity="0.72" />
            <circle cx="69" cy="226" r="1.5" fill="#FFD426" opacity="0.82" />
            {/* Orbiting Mini Atom Model Above Palm */}
            <g className="orias-mbti-float">
              <ellipse cx="48" cy="190" rx="14" ry="6" transform="rotate(-30 48 190)" fill="none" stroke="#8B5CF6" strokeWidth="1.6" />
              <ellipse cx="48" cy="190" rx="14" ry="6" transform="rotate(30 48 190)" fill="none" stroke="#49A6F2" strokeWidth="1.6" />
              <circle cx="48" cy="190" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
            </g>
            {/* Sculpted Porcelain Hand */}
            <path
              d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 37 229 40 220 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M46 219 C49 216 54 216 57 218" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" fill="none" />
            <circle cx="52" cy="228" r="3" fill="#A78BFA" stroke={ORIAS_INK} strokeWidth="1.1" />
          </g>

          {/* RIGHT FLOATING HAND HOLDING ERLENMEYER ALCHEMY DIORAMA */}
          <g className="orias-bone-hand-r" style={pivotStyle(204, 232)}>
            <circle cx="182" cy="230" r="2.2" fill="#93D2FF" opacity="0.72" />
            <circle cx="188" cy="232" r="1.6" fill="#FFD426" opacity="0.82" />

            {/* Sculpted Porcelain Hand Cradling Flask */}
            <path
              d="M196 226 C204 221 215 224 217 232 C219 240 211 247 202 247 C193 246 189 238 192 230 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M199 229 C203 227 208 227 211 229" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
        </g>
      </g>

      {/* =================================================================== */}
      {/* LAYER 5: FLOATING CRYSTAL ERLENMEYER FLASK & ERUPTION VFX           */}
      {/* =================================================================== */}
      <g className="orias-bone-prop" style={pivotStyle(240, 236)}>
        {/* HERO CRYSTAL ERLENMEYER FLASK (Swirls rapidly -> recoils on eruption!) */}
        <g className="orias-bone-hero" style={pivotStyle(240, 240)}>
          {/* Soft Flask Floor Shadow */}
          <ellipse cx="240" cy="278" rx="28" ry="6.5" fill="#6D28D9" opacity="0.16" />

          {/* Glass Erlenmeyer Flask Silhouette */}
          <path
            d="M232 198 L248 198 L248 218 L272 262 C275 268 270 274 263 274 L217 274 C210 274 205 268 208 262 L232 218 Z"
            fill="#F8FAFC"
            fillOpacity="0.92"
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Glowing Violet-Cyan Swirling Elixir Liquid */}
          <path
            d="M222 238 Q240 232 258 238 L270 262 C272 267 268 272 262 272 L218 272 C212 272 208 267 210 262 Z"
            fill={`url(#${uid}-elixir)`}
          />
          <ellipse cx="240" cy="238" rx="18" ry="4" fill="#F0ABFC" opacity="0.72" />
          {/* Rising Elixir Bubbles Inside Glass */}
          <circle cx="232" cy="256" r="4" fill="#FFFFFF" opacity="0.75" />
          <circle cx="248" cy="250" r="3" fill="#FFF8D4" opacity="0.82" />
          <circle cx="240" cy="264" r="2.5" fill="#93D2FF" opacity="0.85" />

          {/* Bright Alchemy Flash Inside Flask During Charge & Eruption */}
          <g className="orias-bone-flash">
            <circle cx="240" cy="250" r="32" fill={`url(#${uid}-plume-glow)`} />
          </g>

          {/* Flask Rim Collar & Glossy Specular Highlight */}
          <rect x="228" y="193" width="24" height="6.5" rx="3" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" />
          <path d="M222 256 L234 228" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.88" />
          <circle cx="219" cy="262" r="2" fill="#FFFFFF" opacity="0.9" />
        </g>

        {/* PLASMA STAR-PLUME & ERUPTION SHOCKWAVE ABOVE FLASK NECK! */}
        <g className="orias-bone-shock" style={pivotStyle(240, 178)}>
          <circle cx="240" cy="178" r="22" fill="none" stroke="#FFD426" strokeWidth="2.6" />
          <circle cx="240" cy="178" r="14" fill="none" stroke="#E879F9" strokeWidth="2.2" strokeDasharray="5 4" />
          <circle cx="222" cy="164" r="3.6" fill="#93D2FF" />
          <circle cx="258" cy="162" r="3.2" fill="#FFD426" />
          <circle cx="254" cy="192" r="2.8" fill="#E879F9" />
        </g>

        <g className="orias-bone-snap" style={pivotStyle(240, 172)}>
          <circle cx="240" cy="172" r="24" fill={`url(#${uid}-plume-glow)`} />
          {/* Breakthrough Glowing Star-Molecule Erupting Out of Flask */}
          <OriasSparkle cx={240} cy={170} r={16} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.3} />
          <OriasSparkle cx={224} cy={156} r={7.5} fill="#93D2FF" stroke={ORIAS_INK} strokeWidth={1} />
          <OriasSparkle cx={256} cy={154} r={7} fill="#E879F9" stroke={ORIAS_INK} strokeWidth={1} />
        </g>

        {/* CORK STOPPER (POPS STRAIGHT OFF SPINNING INTO THE AIR ON EKSPERIMEN!) */}
        <g className="orias-bone-target" style={pivotStyle(240, 187)}>
          <path
            d="M232 182 L248 182 L246 194 L234 194 Z"
            fill="#F59E0B"
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <ellipse cx="240" cy="182" rx="8" ry="2.6" fill="#FDE68A" stroke={ORIAS_INK} strokeWidth="1.5" />
          <line x1="236" y1="187" x2="244" y2="187" stroke="#B45309" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </g>

      {/* =================================================================== */}
      {/* LAYER 6: CURSOR-TRACKING ATOMIC-ORBITAL RETICLE (Hover Scan!)       */}
      {/* =================================================================== */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 176)}>
        <ellipse
          cx="224"
          cy="176"
          rx="22"
          ry="9"
          transform="rotate(-35 224 176)"
          fill="none"
          stroke="#7C3AED"
          strokeWidth="1.6"
        />
        <ellipse
          cx="224"
          cy="176"
          rx="22"
          ry="9"
          transform="rotate(35 224 176)"
          fill="none"
          stroke="#49A6F2"
          strokeWidth="1.6"
        />
        <circle cx="224" cy="176" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
      </g>

      {/* Ambient Orias Sparkles */}
      <OriasSparkle cx={48} cy={96} r={6.5} fill="#C4B5FD" stroke="#5B21B6" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={276} cy={126} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1} className="orias-mbti-twinkle" />
      <circle cx="64" cy="144" r="2.5" fill="#93D2FF" />
    </g>
  );
}
