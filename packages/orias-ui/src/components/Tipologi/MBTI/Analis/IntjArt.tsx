import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * INTJ — Sang Arsitek (Analis · Royal Amethyst)
 * Orias Porcelain Arcane Doll V2 (Sculpted Art-Toy Edition):
 * - Designer collectible proportions (wider sculpted porcelain mask-face, dramatic sweeping A-line chamfered cape)
 * - Crowned Origami Architect Hood-Mantle + sculpted crystal bangs & levitating Sovereign Crown Spire (zero nun-habit look!)
 * - Rotating Celestial Astrolabe Halo ('N' emblem) + suspended inner Amethyst Core Crystal ('I' emblem)
 * - Sleek floating octagonal brass prism monocle ('T' emblem) + deep-ink Orias eyes with 4-point star catchlights
 * - Sculpted tapered porcelain floating hands with orbiting crystal cuffs & telekinetic snap burst
 * - Full 4-phase "Skakmat" choreography: anticipation squash -> levitation & Crystal King ascent
 *   -> finger-snap SLAM -> dual isometric shockwave + opposing pawn parabolic knockback -> elastic settle
 */
export function IntjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="intj" data-style="porcelain-doll-v2">
      <defs>
        {/* Atmospheric Orias Amethyst-Ice Sanctuary Glow */}
        <radialGradient id={`${uid}-aura`} cx="45%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EFEAFE" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#C4B5FD" stopOpacity="0.26" />
          <stop offset="82%" stopColor="#93D2FF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>

        {/* Glazed Silver-Porcelain Ceramic Material */}
        <linearGradient id={`${uid}-porcelain`} x1="88" y1="92" x2="174" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#F5F7FB" />
          <stop offset="85%" stopColor="#E5ECF8" />
          <stop offset="100%" stopColor="#D0DAEE" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="64%" stopColor="#EEF2FA" />
          <stop offset="100%" stopColor="#D2DCF0" />
        </linearGradient>

        {/* Sculpted Crystal-Hair / Crowned Hat Facets */}
        <linearGradient id={`${uid}-crown-l`} x1="80" y1="44" x2="132" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B6CF7" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#3B1899" />
        </linearGradient>

        <linearGradient id={`${uid}-crown-r`} x1="132" y1="44" x2="184" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5E33DC" />
          <stop offset="58%" stopColor="#35158B" />
          <stop offset="100%" stopColor="#1E0B4E" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="88" y1="88" x2="168" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3F228A" />
          <stop offset="55%" stopColor="#261257" />
          <stop offset="100%" stopColor="#160B36" />
        </linearGradient>

        {/* Dramatic Sweeping A-Line Architectural Cloak Planes */}
        <linearGradient id={`${uid}-cloak-lit`} x1="56" y1="174" x2="130" y2="332" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="50%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#381692" />
        </linearGradient>

        <linearGradient id={`${uid}-cloak-mid`} x1="102" y1="176" x2="162" y2="332" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A21BA" />
          <stop offset="58%" stopColor="#31127E" />
          <stop offset="100%" stopColor="#1C0A4A" />
        </linearGradient>

        <linearGradient id={`${uid}-cloak-dark`} x1="136" y1="174" x2="202" y2="332" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5D35D4" />
          <stop offset="48%" stopColor="#3B1899" />
          <stop offset="100%" stopColor="#1E0B4D" />
        </linearGradient>

        {/* Luminous Ice-Amethyst Core & Crystal King */}
        <linearGradient id={`${uid}-crystal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="36%" stopColor="#93D2FF" />
          <stop offset="76%" stopColor="#7C5AF0" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>

        <radialGradient id={`${uid}-core-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="38%" stopColor="#93D2FF" stopOpacity="0.72" />
          <stop offset="72%" stopColor="#7C5AF0" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>

        {/* Chamfered Crystal Strategy Board */}
        <linearGradient id={`${uid}-board-top`} x1="180" y1="224" x2="292" y2="268" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#EEF5FF" />
          <stop offset="100%" stopColor="#DCD2FF" />
        </linearGradient>

        <linearGradient id={`${uid}-holo-cone`} x1="236" y1="252" x2="236" y2="306" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#7C5AF0" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={`${uid}-flash-grad`} cx="58%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFF8D4" stopOpacity="0.96" />
          <stop offset="46%" stopColor="#FFD426" stopOpacity="0.54" />
          <stop offset="100%" stopColor="#93D2FF" stopOpacity="0" />
        </radialGradient>

        {/* Monocle Prism Lens Clip */}
        <clipPath id={`${uid}-monocle-clip`}>
          <polygon points="145,123 160,123 165,128 165,143 160,148 145,148 140,143 140,128" />
        </clipPath>
      </defs>

      {/* =================================================================== */}
      {/* LAYER 1: ATMOSPHERIC BACKDROP & FLOOR ASTROLABE SEAL                */}
      {/* =================================================================== */}
      <circle cx="140" cy="196" r="134" fill={`url(#${uid}-aura)`} />

      {/* Subtle Architectural Blueprint Arcs in Background */}
      <path
        d="M28 176 Q72 94 134 90 Q206 86 266 132"
        fill="none"
        stroke="#7C5AF0"
        strokeOpacity="0.16"
        strokeWidth="1.2"
        strokeDasharray="5 6"
      />
      <path
        d="M44 302 Q132 320 236 304"
        fill="none"
        stroke="#49A6F2"
        strokeOpacity="0.16"
        strokeWidth="1.1"
      />

      {/* Grounded Floor Shadow & Arcane Astrolabe Floor Ring */}
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={72} ry={12} tint="#241059" />
        <ellipse
          cx="128"
          cy="348"
          rx="66"
          ry="11"
          fill="none"
          stroke="#7C5AF0"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeDasharray="7 5"
        />
        <ellipse
          cx="128"
          cy="348"
          rx="44"
          ry="7.5"
          fill="none"
          stroke="#FFD426"
          strokeOpacity="0.36"
          strokeWidth="1"
        />
      </g>

      {/* =================================================================== */}
      {/* LAYER 2: PORCELAIN ARCANE DOLL ROOT (Squash/Stretch + Levitation)   */}
      {/* =================================================================== */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* ROTATING CELESTIAL ASTROLABE HALO BEHIND HEAD ('N' Intuitive Emblem) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 130)}>
          <circle
            cx="128"
            cy="130"
            r="68"
            fill="none"
            stroke="#FFD426"
            strokeOpacity="0.62"
            strokeWidth="1.5"
          />
          <circle
            cx="128"
            cy="130"
            r="57"
            fill="none"
            stroke="#49A6F2"
            strokeOpacity="0.42"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          {/* 4 Cardinal Chamfered Compass Diamonds */}
          <polygon points="128,57 132,62 128,67 124,62" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="128,193 132,198 128,203 124,198" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="55,130 60,126 65,130 60,134" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="191,130 196,126 201,130 196,134" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.1" />
          {/* Diagonal Horology Ticks */}
          <line x1="80" y1="82" x2="86" y2="88" stroke="#FFD426" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="176" y1="82" x2="170" y2="88" stroke="#FFD426" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="80" y1="178" x2="86" y2="172" stroke="#7C5AF0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="176" y1="178" x2="170" y2="172" stroke="#7C5AF0" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* DAINTY TUCKED PORCELAIN DOLL BOOTS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 322 L123 322 L121 341 C117 346 106 346 104 340 Z" fill={`url(#${uid}-porcelain)`} />
          <path d="M105 336 L121 336 L120 342 C116 345 107 345 105 341 Z" fill={ORIAS_INK} />
          <line x1="107" y1="336" x2="120" y2="336" stroke="#FFD426" strokeWidth="1.8" />
          <path d="M133 322 L149 322 L152 340 C150 346 139 346 135 341 Z" fill={`url(#${uid}-porcelain)`} />
          <path d="M135 336 L151 336 L151 341 C149 345 140 345 136 342 Z" fill={ORIAS_INK} />
          <line x1="136" y1="336" x2="149" y2="336" stroke="#FFD426" strokeWidth="1.8" />
        </g>

        {/* ARTICULATED TORSO & SWEEPING A-LINE CHAMFERED ARCHITECT CLOAK */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          {/* Secondary Cloak Hem Sway Layer */}
          <g className="orias-bone-cloak" style={pivotStyle(128, 192)}>
            {/* Inner Dark Sanctuary Under-Cloak */}
            <path
              d="M84 196 L172 196 L198 320 L128 334 L58 320 Z"
              fill="#170B38"
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Crisp Putih Perak Glazed Porcelain Inner Tunic (60% Orias Porcelain Contrast) */}
            <path
              d="M106 184 L150 184 L168 318 L128 329 L88 318 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Porcelain Inner Center Pleat & Gold Chevron Filigree */}
            <line x1="128" y1="230" x2="128" y2="326" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M104 308 L128 318 L152 308" fill="none" stroke="#FFD426" strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="128,286 133,294 128,302 123,294" fill="#93D2FF" fillOpacity="0.65" stroke="#5227CC" strokeWidth="1.1" />

            {/* LEFT SWEEPING A-LINE FACETED CLOAK WING */}
            <path
              d="M102 180 L74 196 L48 308 L68 326 L106 318 L116 226 Z"
              fill={`url(#${uid}-cloak-lit)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Left Facet Bevel & Ice-Blue Rim Specular */}
            <polygon points="74,196 89,210 74,320 48,308" fill="#93D2FF" fillOpacity="0.2" />
            <path d="M75 202 L54 304" stroke="#93D2FF" strokeOpacity="0.72" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M68 315 L101 309" stroke="#FFD426" strokeWidth="2.1" strokeLinecap="round" />

            {/* RIGHT SWEEPING A-LINE FACETED CLOAK WING */}
            <path
              d="M154 180 L182 196 L206 308 L186 326 L150 318 L140 226 Z"
              fill={`url(#${uid}-cloak-dark)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Right Deep Shadow Facet & Gold Trim */}
            <polygon points="182,196 167,210 182,320 206,308" fill="#1A1429" fillOpacity="0.24" />
            <path d="M180 202 L199 302" stroke="#A78BFA" strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M155 309 L186 315" stroke="#FFD426" strokeWidth="2.1" strokeLinecap="round" />

            {/* Sculpted Porcelain Chamfer Shoulder Mantle (45-deg Orias Cuts) */}
            <polygon
              points="84,174 114,174 116,198 70,204 66,190"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="172,174 142,174 140,198 186,204 190,190"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Citrine Chamfer Shoulder Pins */}
            <polygon points="75,191 81,185 86,190 80,196" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
            <polygon points="181,191 175,185 170,190 176,196" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          </g>

          {/* DRAMATIC FLARED HIGH ARCHITECT COLLAR & INNER AMETHYST CORE ('I' Emblem) */}
          <g>
            {/* Flared Standing Collar Wings Behind Jawline */}
            <polygon
              points="82,154 112,174 116,206 78,184"
              fill={`url(#${uid}-cloak-mid)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <polygon
              points="174,154 144,174 140,206 178,184"
              fill={`url(#${uid}-cloak-mid)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M85 158 L108 175" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />
            <path d="M171 158 L148 175" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />

            {/* Dark Chest Sanctuary Aperture */}
            <polygon
              points="108,176 148,176 142,232 128,243 114,232"
              fill={ORIAS_INK}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Horology Brass Clasp Chain */}
            <path
              d="M104 198 Q128 210 152 198"
              fill="none"
              stroke="#FFD426"
              strokeWidth="2.2"
              strokeDasharray="3.2 2.4"
              strokeLinecap="round"
            />
            <circle cx="104" cy="198" r="3.6" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
            <circle cx="152" cy="198" r="3.6" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />

            {/* SUSPENDED INNER CORE CRYSTAL (Radiates from within — 'I' Introvert signature) */}
            <g className="orias-bone-core" style={pivotStyle(128, 214)}>
              <circle cx="128" cy="214" r="21" fill={`url(#${uid}-core-glow)`} />
              <polygon
                points="128,198 139,214 128,231 117,214"
                fill={`url(#${uid}-crystal)`}
                stroke={ORIAS_INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <polygon points="128,198 139,214 128,214" fill="#FFFFFF" fillOpacity="0.72" />
              <polygon points="128,214 117,214 128,231" fill="#3B1899" fillOpacity="0.4" />
              <circle cx="128" cy="212" r="2.3" fill="#FFFFFF" />
            </g>
          </g>

          {/* =============================================================== */}
          {/* LAYER 3: SCULPTURAL PORCELAIN ART-TOY HEAD & ORIGAMI CROWN HAT  */}
          {/* =============================================================== */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Sculpted Dark-Amethyst Back Hair Wings (Breaks the nun-oval completely!) */}
            <path
              d="M84 122 C74 140 78 164 94 172 L162 172 C178 164 182 140 172 122 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Angular Geometric Hair Side-Locks */}
            <path
              d="M86 122 L76 154 L94 164 Z"
              fill="#2B1462"
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M170 122 L180 154 L162 164 Z"
              fill="#1E0D48"
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            {/* WIDER SCULPTURAL GLAZED PORCELAIN MASK-HEAD (Designer Vinyl Toy Silhouette) */}
            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Glazed Ceramic Rim Shadow & Specular Gloss */}
            <path
              d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z"
              fill="#BCC9E4"
              opacity="0.46"
            />
            <path
              d="M97 122 C100 113 107 107 115 104"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.4"
              strokeLinecap="round"
              opacity="0.95"
            />

            {/* Subtle Porcelain Cheek Flush (Soft Cool Lavender-Rose — Playful Warmth) */}
            <ellipse cx="101" cy="148" rx="6.5" ry="3.2" fill="#C4B5FD" opacity="0.42" />
            <ellipse cx="155" cy="148" rx="6.5" ry="3.2" fill="#C4B5FD" opacity="0.42" />

            {/* SIGNATURE ORIAS DEEP-INK DOLL EYES (Rich, Expressive, Charismatic) */}
            <g className="orias-bone-blink" style={pivotStyle(128, 136)}>
              {/* Left Eye Well */}
              <g>
                <path
                  d="M101 132 C103 123 119 123 121 133 C121 143 116 147 110 147 C103 147 100 140 101 132 Z"
                  fill={ORIAS_INK}
                />
                <g className="orias-bone-eyes">
                  <ellipse cx="111.5" cy="139.5" rx="5.6" ry="3.6" fill="#7C5AF0" opacity="0.82" />
                  <ellipse cx="111.5" cy="140.5" rx="3.8" ry="2.1" fill="#93D2FF" opacity="0.88" />
                  {/* 'N' Intuitive 4-Point Star Catchlight */}
                  <OriasSparkle cx={108} cy={133} r={4.8} fill="#FFFFFF" stroke="none" />
                  <circle cx="115" cy="140" r="1.4" fill="#FFD426" />
                </g>
                {/* Sharp Focused Prism Slit Ignition (Skakmat!) */}
                <g className="orias-bone-eye-focus">
                  <path d="M100 135 L122 137" stroke="#FFD426" strokeWidth="2.8" strokeLinecap="round" />
                  <OriasSparkle cx={111} cy={136} r={6.2} fill="#FFF8D4" stroke="#FFD426" strokeWidth={0.8} />
                </g>
              </g>

              {/* Right Eye Well */}
              <g>
                <path
                  d="M135 133 C137 123 153 123 155 132 C156 140 153 147 146 147 C140 147 135 143 135 133 Z"
                  fill={ORIAS_INK}
                />
                <g className="orias-bone-eyes">
                  <ellipse cx="144.5" cy="139.5" rx="5.6" ry="3.6" fill="#7C5AF0" opacity="0.82" />
                  <ellipse cx="144.5" cy="140.5" rx="3.8" ry="2.1" fill="#93D2FF" opacity="0.88" />
                  <OriasSparkle cx={142} cy={133} r={4.8} fill="#FFFFFF" stroke="none" />
                  <circle cx="148.5" cy="140" r="1.4" fill="#FFD426" />
                </g>
                {/* Sharp Focused Prism Slit Ignition */}
                <g className="orias-bone-eye-focus">
                  <path d="M134 137 L156 135" stroke="#FFD426" strokeWidth="2.8" strokeLinecap="round" />
                  <OriasSparkle cx={145} cy={136} r={6.2} fill="#FFF8D4" stroke="#FFD426" strokeWidth={0.8} />
                </g>
              </g>
            </g>

            {/* Analytical Sculpted Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 120)}>
              <path d="M101 121 L120 125" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M136 125 L155 120" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Poised Porcelain Smile + Victorious Checkmate Smirk */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path
                d="M121 159 Q128 161 136 157"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <g className="orias-bone-smirk">
                <path
                  d="M119 158 Q130 165 142 154"
                  fill="none"
                  stroke="#5227CC"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="144" cy="152" r="1.8" fill="#FFD426" />
              </g>
            </g>

            {/* SLEEK SCULPTED GEOMETRIC CRYSTAL BANGS (Framing Forehead) */}
            <path
              d="M87 124 C87 96 105 88 128 88 C151 88 169 96 169 124 C162 110 153 105 143 104 L134 118 L128 103 L115 117 L112 104 C101 106 93 113 87 124 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M104 99 Q128 93 152 99" fill="none" stroke="#8B6CF7" strokeOpacity="0.6" strokeWidth="2.4" strokeLinecap="round" />

            {/* ICONIC MONUMENT-ORIGAMI ARCHITECT'S CROWN-HAT ('J' Symmetric Architecture) */}
            {/* Sits jauntily atop the head like a regal chess-spire crown — 28px top headroom so NEVER clips! */}
            <g>
              {/* Flared Chamfered Hat Brim (Porcelain & Gold Rim) */}
              <polygon
                points="74,104 96,90 160,90 182,104 166,112 128,104 90,112"
                fill={`url(#${uid}-porcelain)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="M78 104 L128 96 L178 104"
                fill="none"
                stroke="#FFD426"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Tall Faceted Origami Spire Mitre (Left Lit & Right Deep Facet) */}
              <polygon
                points="128,49 92,94 128,100"
                fill={`url(#${uid}-crown-l)`}
                stroke={ORIAS_INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <polygon
                points="128,49 164,94 128,100"
                fill={`url(#${uid}-crown-r)`}
                stroke={ORIAS_INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Crisp Ice-Blue Specular Edge & Center Porcelain Crest */}
              <line x1="125" y1="55" x2="98" y2="91" stroke="#93D2FF" strokeOpacity="0.72" strokeWidth="2.2" strokeLinecap="round" />
              <polygon
                points="128,49 136,81 128,96 120,81"
                fill={`url(#${uid}-porcelain)`}
                stroke={ORIAS_INK}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <polygon points="128,49 128,96 120,81" fill="#E5F4FF" fillOpacity="0.7" />
              {/* Center Sapphire-Citrine Crown Jewel */}
              <polygon
                points="128,75 133,83 128,91 123,83"
                fill="#FFD426"
                stroke={ORIAS_INK}
                strokeWidth="1.4"
              />

              {/* Split Brass Spire Prongs & Levitating Sovereign Star (Safe top headroom during levitation!) */}
              <path
                d="M119 57 L114 42 L124 50 M137 57 L142 42 L132 50"
                fill="#FFD426"
                stroke={ORIAS_INK}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <OriasSparkle
                cx={128}
                cy={38}
                r={7.8}
                fill="#FFD426"
                stroke={ORIAS_INK}
                strokeWidth={1.3}
                className="orias-mbti-twinkle"
              />
            </g>

            {/* FLOATING OCTAGONAL PRISM MONOCLE ('T' Thinking Analytical Lens) */}
            <g>
              <polygon
                points="145,123 160,123 165,128 165,143 160,148 145,148 140,143 140,128"
                fill="#93D2FF"
                fillOpacity="0.2"
                stroke="#FFD426"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <polygon
                points="145,123 160,123 165,128 165,143 160,148 145,148 140,143 140,128"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <g clipPath={`url(#${uid}-monocle-clip)`}>
                <g className="orias-bone-glint">
                  <path
                    d="M142 121 L152 151 M150 121 L158 151"
                    stroke="#FFFFFF"
                    strokeOpacity="0.86"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </g>
              </g>
              <line x1="165" y1="135.5" x2="173" y2="135.5" stroke="#FFD426" strokeWidth="2" strokeLinecap="round" />
              <circle cx="173" cy="135.5" r="2.1" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="0.9" />
              <path
                d="M173 138 Q179 156 168 172"
                fill="none"
                stroke="#FFD426"
                strokeWidth="1.4"
                strokeDasharray="2.5 2.5"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* =============================================================== */}
          {/* LAYER 4: SCULPTED FLOATING PORCELAIN HANDS (Zero Stiff Limbs)   */}
          {/* =============================================================== */}

          {/* LEFT FLOATING PORCELAIN HAND + Orbiting Mini Prism Shard */}
          <g className="orias-bone-hand-l" style={pivotStyle(56, 224)}>
            <circle cx="78" cy="224" r="2.2" fill="#93D2FF" opacity="0.72" />
            <circle cx="71" cy="226" r="1.5" fill="#FFD426" opacity="0.82" />
            {/* Orbiting Mini Tactical Prism Above Palm */}
            <polygon
              points="48,184 55,196 48,207 41,196"
              fill={`url(#${uid}-crystal)`}
              stroke={ORIAS_INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
              className="orias-mbti-float"
            />
            {/* Tapered Sculpted Porcelain Mitten-Palm Hand */}
            <path
              d="M46 216 C51 209 63 211 66 219 C69 227 63 236 53 237 C44 238 38 230 41 221 L44 214 C45 212 48 213 46 216 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Porcelain Wrist Ring Cuff */}
            <ellipse cx="62" cy="228" rx="4.5" ry="8" transform="rotate(24 62 228)" fill="none" stroke="#FFD426" strokeWidth="1.7" />
            <path d="M47 219 C50 216 55 216 58 218" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" fill="none" />
            <polygon points="53,225 57,229 53,233 49,229" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
          </g>

          {/* RIGHT FLOATING CONDUCTING HAND + TELEKINETIC SNAP BURST VFX */}
          <g className="orias-bone-hand-r" style={pivotStyle(192, 214)}>
            <circle cx="174" cy="216" r="2.2" fill="#93D2FF" opacity="0.72" />
            <circle cx="180" cy="216" r="1.6" fill="#FFD426" opacity="0.82" />

            {/* Delicate Floating Casting Ring Around Right Hand */}
            <ellipse
              cx="196"
              cy="216"
              rx="19"
              ry="7"
              transform="rotate(-18 196 216)"
              fill="none"
              stroke="#93D2FF"
              strokeOpacity="0.68"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Sculpted Tapered Conducting Hand (Graceful Pointing Silhouette) */}
            <path
              d="M184 209 C190 202 203 203 212 209 C215 212 212 218 205 220 C200 225 190 226 184 221 C180 218 180 212 184 209 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M188 209 C193 206 199 206 204 209" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" fill="none" />
            <polygon points="195,214 199,218 195,222 191,218" fill="#7C5AF0" stroke={ORIAS_INK} strokeWidth="1" />

            {/* TELEKINETIC FINGER-SNAP BURST VFX (Fires at p = 0.25-0.45!) */}
            <g className="orias-bone-snap" style={pivotStyle(206, 206)}>
              <circle cx="206" cy="206" r="19" fill="none" stroke="#FFD426" strokeWidth="2.5" />
              <circle cx="206" cy="206" r="11" fill="#FFF8D4" fillOpacity="0.7" />
              <OriasSparkle cx={206} cy={206} r={16} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
              <line x1="206" y1="181" x2="206" y2="189" stroke="#93D2FF" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="224" y1="191" x2="218" y2="196" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="227" y1="210" x2="219" y2="209" stroke="#93D2FF" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>

      {/* =================================================================== */}
      {/* LAYER 5: FLOATING CHAMFERED STRATEGY BOARD & CHECKMATE DIORAMA      */}
      {/* =================================================================== */}
      <g className="orias-bone-prop" style={pivotStyle(236, 252)}>
        {/* Holographic Projection Beam & Base Emitter */}
        <polygon points="192,260 280,260 250,308 222,308" fill={`url(#${uid}-holo-cone)`} />
        <ellipse cx="236" cy="308" rx="18" ry="4.5" fill="none" stroke="#93D2FF" strokeOpacity="0.52" strokeWidth="1.2" />
        <circle cx="236" cy="308" r="3" fill="#FFD426" />

        {/* Chamfered Octagonal Isometric Crystal Strategy Board */}
        <polygon
          points="182,250 194,262 236,277 236,285 192,270 182,258"
          fill="#5227CC"
          stroke={ORIAS_INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <polygon
          points="290,250 278,262 236,277 236,285 280,270 290,258"
          fill="#2E1065"
          stroke={ORIAS_INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <polygon
          points="194,238 236,223 278,238 290,250 278,262 236,277 194,262 182,250"
          fill={`url(#${uid}-board-top)`}
          stroke={ORIAS_INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Crisp Tactical Isometric Grid & Checkered Highlights */}
        <polygon points="222,244 236,238 250,244 236,250" fill="#DDD6FE" opacity="0.72" />
        <polygon points="236,250 250,244 264,250 250,256" fill="#93D2FF" opacity="0.58" />
        <polygon points="208,250 222,244 236,250 222,256" fill="#93D2FF" opacity="0.46" />
        <path
          d="M207 233 L265 266 M221 228 L279 261 M195 242 L251 272 M207 266 L265 233 M221 272 L279 239 M195 258 L251 228"
          stroke="#5227CC"
          strokeOpacity="0.28"
          strokeWidth="1.05"
        />
        <path d="M188 250 L196 242 M284 250 L276 242" stroke="#FFD426" strokeWidth="2.1" strokeLinecap="round" />

        {/* BOARD IMPACT ILLUMINATION FLASH (Fires on Checkmate Slam!) */}
        <g className="orias-bone-flash">
          <polygon
            points="194,238 236,223 278,238 290,250 278,262 236,277 194,262 182,250"
            fill={`url(#${uid}-flash-grad)`}
          />
        </g>

        {/* Golden Checkmate Tactical Trajectory Arc */}
        <path
          d="M222 244 Q238 196 250 244"
          fill="none"
          stroke="#FFD426"
          strokeWidth="2"
          strokeDasharray="4 3.5"
          strokeLinecap="round"
          opacity="0.88"
        />

        {/* DUAL ISOMETRIC SHOCKWAVE RINGS (Blasts outward on Checkmate Slam!) */}
        <g className="orias-bone-shock" style={pivotStyle(250, 248)}>
          <ellipse
            cx="250"
            cy="248"
            rx="24"
            ry="11"
            fill="none"
            stroke="#FFD426"
            strokeWidth="2.9"
          />
          <ellipse
            cx="250"
            cy="248"
            rx="16"
            ry="7.5"
            fill="none"
            stroke="#49A6F2"
            strokeWidth="2.1"
          />
          <polygon points="250,232 253,236 250,240 247,236" fill="#FFD426" />
          <polygon points="272,248 276,245 280,248 276,251" fill="#49A6F2" />
          <polygon points="220,248 224,245 228,248 224,251" fill="#49A6F2" />
        </g>

        {/* OPPOSING OBSIDIAN-SILVER PAWN (GETS KNOCKED OFF THE BOARD ON SKAKMAT!) */}
        <g className="orias-bone-target" style={pivotStyle(250, 242)}>
          <ellipse cx="250" cy="250" rx="8" ry="3.4" fill="#1A1429" opacity="0.24" />
          <polygon
            points="243,249 250,224 257,249"
            fill="#27213C"
            stroke={ORIAS_INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <polygon points="250,224 257,249 250,249" fill="#473D66" />
          <circle cx="250" cy="221" r="4.6" fill="#E2E8F0" stroke={ORIAS_INK} strokeWidth="1.6" />
          <circle cx="248.8" cy="219.8" r="1.4" fill="#FFFFFF" />
        </g>

        {/* HERO CRYSTAL KING PIECE (Ascends high -> SLAMS with squash & stretch!) */}
        <g className="orias-bone-hero" style={pivotStyle(222, 246)}>
          <ellipse cx="222" cy="248" rx="11" ry="4.4" fill="#5227CC" opacity="0.22" />
          <polygon
            points="211,246 217,210 222,204 227,210 233,246 222,250"
            fill={`url(#${uid}-crystal)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <polygon points="222,204 217,210 211,246 222,250" fill="#FFFFFF" fillOpacity="0.52" />
          <polygon points="222,204 227,210 233,246 222,250" fill="#5227CC" fillOpacity="0.34" />
          <ellipse cx="222" cy="210" rx="7.5" ry="2.6" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
          <polygon
            points="215,205 217,196 222,200 227,196 229,205"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M222 187 L222 196 M218 191.5 L226 191.5" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M222 187.5 L222 195.5 M218.5 191.5 L225.5 191.5" stroke="#FFD426" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      </g>

      {/* =================================================================== */}
      {/* LAYER 6: CURSOR-TRACKING HOLOGRAPHIC TACTICAL RETICLE (Hover Scan!) */}
      {/* =================================================================== */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 184)}>
        <circle
          cx="224"
          cy="184"
          r="21"
          fill="none"
          stroke="#49A6F2"
          strokeOpacity="0.72"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <circle
          cx="224"
          cy="184"
          r="12"
          fill="none"
          stroke="#5227CC"
          strokeOpacity="0.45"
          strokeWidth="1.1"
        />
        {/* 4 High-Contrast Orias Chamfer Corner Target Brackets */}
        <path
          d="M207 173 L213 167 L218 167 M241 173 L235 167 L230 167 M207 195 L213 201 L218 201 M241 195 L235 201 L230 201"
          fill="none"
          stroke={ORIAS_INK}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M207 173 L213 167 L218 167 M241 173 L235 167 L230 167 M207 195 L213 201 L218 201 M241 195 L235 201 L230 201"
          fill="none"
          stroke="#FFD426"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="224" cy="184" r="2.6" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
      </g>

      {/* Ambient Orias Crystal Motes */}
      <OriasSparkle cx={48} cy={104} r={6.5} fill="#93D2FF" stroke="#5227CC" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={276} cy={142} r={7.5} fill="#FFD426" stroke="#B45309" strokeWidth={1} className="orias-mbti-twinkle" />
      <circle cx="62" cy="148" r="2.6" fill="#C4B5FD" />
      <circle cx="252" cy="172" r="2.4" fill="#93D2FF" />
    </g>
  );
}
