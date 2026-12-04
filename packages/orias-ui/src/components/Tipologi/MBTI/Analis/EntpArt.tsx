import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ENTP — Sang Pendebat (Analis · Electric Orchid-Violet)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with jaunty tilted Arcane Trickster Top-Hat + spiky violet hair ('P' asymmetric!)
 * - Sleek angled half-rim prism visor-specs + mischievous Orias deep-ink eyes & grin ('T' sharp wit)
 * - Tailored Porcelain-and-Electric-Violet Trickster Vest, fluttering split coattails & loose floating ribbon tie
 * - Outward crackling diamond spark halo ('E' extrovert energy) + floating porcelain hands
 * - 4-phase "Eureka" choreography: cheeky low squash wind-up -> 360-deg Prism Idea-Card launch & flick snap
 *   -> explosive golden Eureka Lightning-Bulb pop + electric shockwave -> joyful airborne hop & slick catch
 * - Cursor-tracking spinning diamond debate reticle on hover
 */
export function EntpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="entp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="48%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FAF5FF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#D8B4FE" stopOpacity="0.32" />
          <stop offset="80%" stopColor="#F0ABFC" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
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

        {/* Electric Orchid-Violet Palette (Analis Ungu) */}
        <linearGradient id={`${uid}-vest-l`} x1="76" y1="184" x2="130" y2="288" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="48%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#6B21A8" />
        </linearGradient>

        <linearGradient id={`${uid}-vest-r`} x1="128" y1="184" x2="184" y2="288" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="52%" stopColor="#7E22CE" />
          <stop offset="100%" stopColor="#581C87" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="82" y1="68" x2="176" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7E22CE" />
          <stop offset="52%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#261052" />
        </linearGradient>

        <linearGradient id={`${uid}-hat`} x1="120" y1="36" x2="182" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="55%" stopColor="#581C87" />
          <stop offset="100%" stopColor="#2E1065" />
        </linearGradient>

        <linearGradient id={`${uid}-card`} x1="214" y1="194" x2="262" y2="256" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#F5D0FE" />
          <stop offset="76%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>

        <radialGradient id={`${uid}-eureka-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="40%" stopColor="#FFD426" stopOpacity="0.82" />
          <stop offset="74%" stopColor="#E879F9" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
        </radialGradient>

        <clipPath id={`${uid}-specs-l`}>
          <path d="M97 132 L123 134 L120 146 L100 145 Z" />
        </clipPath>
        <clipPath id={`${uid}-specs-r`}>
          <path d="M133 134 L159 132 L156 145 L136 146 Z" />
        </clipPath>
      </defs>

      {/* =================================================================== */}
      {/* LAYER 1: ATMOSPHERIC BACKDROP & KINETIC SPARK ARCS                  */}
      {/* =================================================================== */}
      <circle cx="146" cy="194" r="134" fill={`url(#${uid}-aura)`} />

      {/* Playful Asymmetric Kinetic Arcs ('P' Dynamic Energy) */}
      <path
        d="M36 226 Q28 142 86 92"
        fill="none"
        stroke="#E879F9"
        strokeOpacity="0.36"
        strokeWidth="2"
        strokeDasharray="8 7"
        strokeLinecap="round"
      />
      <path
        d="M220 82 Q278 118 282 186"
        fill="none"
        stroke="#9333EA"
        strokeOpacity="0.28"
        strokeWidth="1.8"
        strokeDasharray="6 7"
        strokeLinecap="round"
      />

      {/* Floor Shadow */}
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={68} ry={12} tint="#4C1D95" />
        <ellipse
          cx="128"
          cy="348"
          rx="58"
          ry="10"
          fill="none"
          stroke="#C084FC"
          strokeOpacity="0.34"
          strokeWidth="1.3"
          strokeDasharray="4 6"
        />
      </g>

      {/* =================================================================== */}
      {/* LAYER 2: PORCELAIN TRICKSTER DEBATER DOLL ROOT                      */}
      {/* =================================================================== */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* OUTWARD SPARKLING DIAMOND HALO ('E' Extrovert Playful Energy) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle
            cx="128"
            cy="134"
            r="64"
            fill="none"
            stroke="#E879F9"
            strokeOpacity="0.48"
            strokeWidth="1.4"
            strokeDasharray="3 8"
          />
          {/* Playful Orbiting Trickster Diamonds & Stars */}
          <OriasSparkle cx={66} cy={120} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={190} cy={146} r={7} fill="#E879F9" stroke={ORIAS_INK} strokeWidth={1.1} />
          <polygon points="128,64 133,70 128,76 123,70" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="88,184 93,189 88,194 83,189" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* SLEEK PORCELAIN TRICKSTER LOAFER-BOOTS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 320 L123 320 L121 340 C116 345 103 345 101 339 Z" fill="#4C1D95" />
          <path d="M103 335 L121 335" stroke="#E879F9" strokeWidth="2.2" />
          <circle cx="111" cy="328" r="2.2" fill="#FFD426" />

          <path d="M133 320 L149 320 L155 339 C153 345 140 345 135 340 Z" fill="#3B1478" />
          <path d="M135 335 L153 335" stroke="#E879F9" strokeWidth="2.2" />
          <circle cx="145" cy="328" r="2.2" fill="#FFD426" />
        </g>

        {/* ARTICULATED TORSO: PORCELAIN SHIRT, TRICKSTER VEST & SPLIT COATTAILS */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 192)}>
            {/* Fluttering Asymmetric Split Trickster Coattails Behind ('P' Nimble Silhouette!) */}
            <path
              d="M90 226 L54 314 L88 326 L116 276 Z"
              fill="#581C87"
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M166 226 L202 308 L170 326 L140 276 Z"
              fill="#3B0764"
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M62 308 L86 317" stroke="#E879F9" strokeWidth="2" strokeLinecap="round" />
            <path d="M172 317 L194 305" stroke="#FFD426" strokeWidth="2" strokeLinecap="round" />

            {/* Crisp Glazed Porcelain Tunic/Trouser Center */}
            <path
              d="M98 182 L158 182 L164 316 C142 322 114 322 92 316 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            {/* Tailored Chamfered Electric-Violet Trickster Vest */}
            <path
              d="M94 182 L124 182 L128 242 L114 278 L86 266 C86 232 88 202 94 182 Z"
              fill={`url(#${uid}-vest-l)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M162 182 L132 182 L128 242 L142 278 L170 266 C170 232 168 202 162 182 Z"
              fill={`url(#${uid}-vest-r)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Playful Vest Rim Highlight & Diamond Buttons */}
            <path d="M96 192 L92 260" stroke="#F0ABFC" strokeOpacity="0.68" strokeWidth="2" strokeLinecap="round" />
            <polygon points="118,242 122,246 118,250 114,246" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
            <polygon points="138,242 142,246 138,250 134,246" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />

            {/* Cheeky Asymmetric Popped Collar + Loose Floating Magenta-Gold Tie */}
            <polygon
              points="96,174 124,186 114,200 84,190"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="160,174 132,186 142,200 172,190"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Jaunty Loose Wind-Swept Tie */}
            <path
              d="M124 190 L132 190 L144 246 L133 256 L124 244 Z"
              fill="#E879F9"
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path d="M127 206 L136 210 M129 224 L139 228" stroke="#FFD426" strokeWidth="1.9" strokeLinecap="round" />
          </g>

          {/* OUTWARD RADIANT SPARK-PIN AT TIE KNOT ('E' Extrovert Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 192)}>
            <OriasSparkle cx={128} cy={192} r={10} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.5} />
          </g>

          {/* =============================================================== */}
          {/* LAYER 3: PORCELAIN HEAD, SPIKY HAIR, HALF-RIM SPECS & TOP-HAT   */}
          {/* =============================================================== */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Dynamic Spiky Back Hair Silhouette */}
            <g className="orias-bone-hair" style={pivotStyle(128, 128)}>
              <path
                d="M84 120 L68 134 L82 146 L74 162 L98 168 L158 168 L182 158 L172 142 L186 128 L170 116 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
            </g>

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
            <ellipse cx="99" cy="152" rx="6" ry="3.2" fill="#F0ABFC" opacity="0.46" />
            <ellipse cx="157" cy="152" rx="6" ry="3.2" fill="#F0ABFC" opacity="0.46" />

            {/* MISCHIEVOUS WITTY ORIAS DEEP-INK EYES */}
            <g className="orias-bone-blink" style={pivotStyle(128, 138)}>
              {/* Left Eye */}
              <g>
                <path
                  d="M101 134 C104 126 119 126 121 135 C121 144 116 148 110 148 C104 148 100 141 101 134 Z"
                  fill={ORIAS_INK}
                />
                <g className="orias-bone-eyes">
                  <ellipse cx="111" cy="141" rx="5.4" ry="3.4" fill="#9333EA" opacity="0.88" />
                  <ellipse cx="111" cy="142" rx="3.4" ry="1.9" fill="#E879F9" opacity="0.92" />
                  <OriasSparkle cx={108} cy={135} r={4.8} fill="#FFFFFF" stroke="none" />
                </g>
                <g className="orias-bone-eye-focus">
                  <OriasSparkle cx={111} cy={138} r={7} fill="#FFD426" stroke="#FFF8D4" strokeWidth={0.8} />
                </g>
              </g>

              {/* Right Eye (Slightly Cheekier Tilt) */}
              <g>
                <path
                  d="M135 135 C137 126 152 126 155 134 C156 141 152 148 146 148 C140 148 135 144 135 135 Z"
                  fill={ORIAS_INK}
                />
                <g className="orias-bone-eyes">
                  <ellipse cx="145" cy="141" rx="5.4" ry="3.4" fill="#9333EA" opacity="0.88" />
                  <ellipse cx="145" cy="142" rx="3.4" ry="1.9" fill="#E879F9" opacity="0.92" />
                  <OriasSparkle cx={142} cy={135} r={4.8} fill="#FFFFFF" stroke="none" />
                </g>
                <g className="orias-bone-eye-focus">
                  <OriasSparkle cx={145} cy={138} r={7} fill="#FFD426" stroke="#FFF8D4" strokeWidth={0.8} />
                </g>
              </g>
            </g>

            {/* Cheeky Asymmetric Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 121)}>
              <path d="M100 124 Q110 119 120 124" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M136 123 Q146 115 157 121" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Sly Witty Smirk + Wide Eureka Grin */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <path
                d="M118 160 Q129 165 141 155"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <g className="orias-bone-smirk">
                <path
                  d="M116 157 Q129 170 143 154 Z"
                  fill="#FFFFFF"
                  stroke={ORIAS_INK}
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M120 160 Q129 163 139 158" fill="none" stroke="#E879F9" strokeWidth="1.5" />
              </g>
            </g>

            {/* ANGLED HALF-RIM PRISM VISOR-SPECS ('T' Sharp Analytical Style) */}
            <g>
              <path d="M97 132 L123 134 L120 146 L100 145 Z" fill="#E879F9" fillOpacity="0.18" stroke="#9333EA" strokeWidth="1.3" />
              <path d="M133 134 L159 132 L156 145 L136 146 Z" fill="#93D2FF" fillOpacity="0.18" stroke="#9333EA" strokeWidth="1.3" />
              {/* Bold Upper Half-Rim Frames */}
              <path d="M95 131 L124 134 M132 134 L161 131" stroke={ORIAS_INK} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M123 134 L133 134" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
              <g clipPath={`url(#${uid}-specs-l)`}>
                <g className="orias-bone-glint">
                  <path d="M96 129 L103 150 M102 129 L108 150" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="1.9" strokeLinecap="round" />
                </g>
              </g>
              <g clipPath={`url(#${uid}-specs-r)`}>
                <g className="orias-bone-glint">
                  <path d="M132 129 L139 150 M138 129 L144 150" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="1.9" strokeLinecap="round" />
                </g>
              </g>
            </g>

            {/* DYNAMIC SPIKY VIOLET HAIR BANGS */}
            <path
              d="M84 124 C80 100 90 84 106 82 L98 68 L120 78 L130 64 L142 78 L162 72 L156 88 C170 94 174 108 170 124 C162 110 152 106 140 106 L132 120 L124 104 L108 118 L106 106 C96 108 89 114 84 124 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M102 92 Q126 84 148 92" fill="none" stroke="#E879F9" strokeOpacity="0.62" strokeWidth="2.4" strokeLinecap="round" />

            {/* JAUNTY TILTED MINI ARCANE TRICKSTER TOP-HAT ('P' Iconic Asymmetric Silhouette!) */}
            <g transform="rotate(18 150 76)">
              {/* Sleek Curved Hat Brim */}
              <ellipse cx="148" cy="84" rx="28" ry="8" fill="#3B0764" stroke={ORIAS_INK} strokeWidth="2.2" />
              {/* Tapered Faceted Top-Hat Crown */}
              <path
                d="M128 82 L123 44 L173 44 L168 82 Z"
                fill={`url(#${uid}-hat)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              {/* Vibrant Magenta-Gold Hat Ribbon Band */}
              <path d="M127 72 L169 72 L168 81 L128 81 Z" fill="#E879F9" stroke={ORIAS_INK} strokeWidth="1.7" />
              {/* Tucked Mini Porcelain Prism Card on Hat Band! */}
              <polygon
                points="154,54 166,52 168,72 156,74"
                fill="#FFFFFF"
                stroke={ORIAS_INK}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <polygon points="161,59 164,63 161,67 158,63" fill="#FFD426" />
              {/* Golden Hat Buckle */}
              <rect x="142" y="71" width="12" height="10" rx="2.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
            </g>
          </g>

          {/* =============================================================== */}
          {/* LAYER 4: FLOATING PORCELAIN HANDS                               */}
          {/* =============================================================== */}

          {/* LEFT FLOATING "AHA!" POINTING HAND */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 222)}>
            <circle cx="76" cy="222" r="2.2" fill="#E879F9" opacity="0.78" />
            <circle cx="70" cy="224" r="1.5" fill="#FFD426" opacity="0.85" />
            <path
              d="M44 214 C50 207 62 209 65 217 C68 225 61 234 51 235 C42 236 37 227 40 218 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="53,222 57,226 53,230 49,226" fill="#E879F9" stroke={ORIAS_INK} strokeWidth="1.1" />
          </g>

          {/* RIGHT FLOATING CARD-FLICKING HAND + SNAP FLASH */}
          <g className="orias-bone-hand-r" style={pivotStyle(204, 226)}>
            <circle cx="182" cy="224" r="2.2" fill="#E879F9" opacity="0.78" />
            <circle cx="188" cy="226" r="1.6" fill="#FFD426" opacity="0.85" />
            <path
              d="M194 219 C202 214 214 217 217 225 C219 233 211 240 201 240 C192 239 188 231 191 223 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="203,226 208,230 203,234 198,230" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />

            {/* Card-Flick Snap Burst VFX */}
            <g className="orias-bone-snap" style={pivotStyle(214, 212)}>
              <circle cx="214" cy="212" r="18" fill="none" stroke="#E879F9" strokeWidth="2.4" />
              <OriasSparkle cx={214} cy={212} r={16} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
            </g>
          </g>
        </g>
      </g>

      {/* =================================================================== */}
      {/* LAYER 5: SPINNING PRISM IDEA-CARD & EUREKA LIGHTNING-BULB VFX       */}
      {/* =================================================================== */}

      {/* HERO HOLOGRAPHIC PRISM IDEA-CARD (Launches high & SPINS 360 DEG on Eureka!) */}
      <g className="orias-bone-hero" style={pivotStyle(246, 228)}>
        <g transform="rotate(14 246 228)">
          <rect
            x="224"
            y="196"
            width="44"
            height="64"
            rx="8"
            fill={`url(#${uid}-card)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
          />
          <rect
            x="229"
            y="201"
            width="34"
            height="54"
            rx="5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          {/* Bold Lightning-Star Debate Emblem on Card */}
          <OriasSparkle cx={246} cy={228} r={13} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.4} />
          <circle cx="234" cy="208" r="2.2" fill="#7C3AED" />
          <circle cx="258" cy="248" r="2.2" fill="#7C3AED" />
        </g>
      </g>

      {/* ELECTRIC EUREKA SHOCKWAVE RINGS AROUND LIGHTNING-BULB */}
      <g className="orias-bone-shock" style={pivotStyle(254, 128)}>
        <circle cx="254" cy="128" r="24" fill="none" stroke="#FFD426" strokeWidth="2.8" />
        <circle cx="254" cy="128" r="16" fill="none" stroke="#E879F9" strokeWidth="2.2" strokeDasharray="5 4" />
        {/* Jagged Electric Sparks */}
        <path d="M254 96 L250 104 L257 104 L253 111" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M284 128 L276 124 L276 131 L269 127" fill="none" stroke="#E879F9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M224 128 L232 124 L232 131 L239 127" fill="none" stroke="#93D2FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* FLOATING ARCANE EUREKA LIGHTNING-BULB (Pops Up & Blazes on Eureka!) */}
      <g className="orias-bone-target" style={pivotStyle(254, 134)}>
        {/* Explosive Glow Behind Bulb */}
        <g className="orias-bone-flash">
          <circle cx="254" cy="126" r="34" fill={`url(#${uid}-eureka-glow)`} />
        </g>
        {/* Faceted Crystal Lightbulb */}
        <path
          d="M254 106 C267 106 274 116 272 128 C270 135 264 139 262 145 L246 145 C244 139 238 135 236 128 C234 116 241 106 254 106 Z"
          fill="#FFF8D4"
          stroke={ORIAS_INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Glowing Lightning Bolt Filament Inside Bulb */}
        <polygon points="256,114 248,127 254,127 251,138 261,124 255,124" fill="#FFD426" stroke="#B45309" strokeWidth="0.9" strokeLinejoin="round" />
        {/* Brass Screw Base */}
        <rect x="247" y="145" width="14" height="7" rx="2.5" fill="#9333EA" stroke={ORIAS_INK} strokeWidth="1.7" />
        <line x1="248" y1="148.5" x2="260" y2="148.5" stroke="#FFD426" strokeWidth="1.5" />
      </g>

      {/* =================================================================== */}
      {/* LAYER 6: CURSOR-TRACKING SPINNING DIAMOND DEBATE RETICLE            */}
      {/* =================================================================== */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 180)}>
        <polygon
          points="224,160 230,174 244,180 230,186 224,200 218,186 204,180 218,174"
          fill="none"
          stroke={ORIAS_INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <polygon
          points="224,160 230,174 244,180 230,186 224,200 218,186 204,180 218,174"
          fill="none"
          stroke="#E879F9"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="224" cy="180" r="3.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
      </g>

      {/* Ambient Orias Sparkles */}
      <OriasSparkle cx={48} cy={104} r={6.5} fill="#E879F9" stroke="#581C87" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={174} r={6.5} fill="#FFD426" stroke="#B45309" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
