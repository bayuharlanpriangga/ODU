import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ENTJ — Sang Komandan (Analis · Imperial Royal Purple & Gold)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with broad chamfered Imperial Gold Epaulettes ('J' commanding architecture)
 * - Swept-back royal hair crest + floating 3-pronged Sovereign Gold Diadem Crown ('E' outward radiance)
 * - Outward radiant Sun-Wing Astrolabe Halo behind head/shoulders + golden chest star emblem
 * - Sculpted porcelain floating hands wielding an Imperial Crystal Command Scepter
 * - 4-phase "Komando" choreography: sovereign rise & scepter charge -> SCEPTER PLANT SLAM
 *   -> blazing golden floor shockwave + scepter solar flare -> tactical citadel beacons surge & lock formation
 * - Cursor-tracking Imperial Command Compass reticle on hover
 */
export function EntjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="entj" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="45%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#F3EEFF" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#A78BFA" stopOpacity="0.28" />
          <stop offset="80%" stopColor="#FFD426" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F5F7FB" />
          <stop offset="86%" stopColor="#E4EBF7" />
          <stop offset="100%" stopColor="#CED8EC" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="64%" stopColor="#EEF2FA" />
          <stop offset="100%" stopColor="#D2DCF0" />
        </linearGradient>

        {/* Deep Imperial Royal Purple & Bold Gold (Analis Ungu) */}
        <linearGradient id={`${uid}-coat-l`} x1="56" y1="176" x2="130" y2="332" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="48%" stopColor="#5B21B6" />
          <stop offset="100%" stopColor="#3B1478" />
        </linearGradient>

        <linearGradient id={`${uid}-coat-r`} x1="130" y1="176" x2="204" y2="332" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B21B6" />
          <stop offset="52%" stopColor="#3B1478" />
          <stop offset="100%" stopColor="#1E0B4A" />
        </linearGradient>

        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="45%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D99A00" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="84" y1="68" x2="174" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4C229E" />
          <stop offset="55%" stopColor="#2A125C" />
          <stop offset="100%" stopColor="#170A38" />
        </linearGradient>

        <linearGradient id={`${uid}-crystal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#C4B5FD" />
          <stop offset="72%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>

        <radialGradient id={`${uid}-solar-flare`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="38%" stopColor="#FFD426" stopOpacity="0.72" />
          <stop offset="72%" stopColor="#A78BFA" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#5B21B6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* =================================================================== */}
      {/* LAYER 1: ATMOSPHERIC BACKDROP & IMPERIAL FLOOR SEAL                 */}
      {/* =================================================================== */}
      <circle cx="144" cy="194" r="134" fill={`url(#${uid}-aura)`} />

      {/* Crisp Angular Command Axis Lines in Backdrop ('J' Authority) */}
      <path
        d="M36 112 L68 80 L196 80 L228 112"
        fill="none"
        stroke="#FFD426"
        strokeOpacity="0.26"
        strokeWidth="1.3"
      />
      <path
        d="M44 304 L128 318 L244 304"
        fill="none"
        stroke="#7C3AED"
        strokeOpacity="0.18"
        strokeWidth="1.2"
        strokeDasharray="6 5"
      />

      {/* Grounded Floor Shadow & Imperial Seal */}
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={76} ry={12.5} tint="#2E1065" />
        <ellipse
          cx="128"
          cy="348"
          rx="68"
          ry="11"
          fill="none"
          stroke="#FFD426"
          strokeOpacity="0.38"
          strokeWidth="1.3"
        />
      </g>

      {/* BLAZING GOLDEN COMMAND FLOOR SHOCKWAVE (Blasts outward on Scepter Plant!) */}
      <g className="orias-bone-shock" style={pivotStyle(242, 336)}>
        <ellipse cx="242" cy="336" rx="34" ry="12" fill="none" stroke="#FFD426" strokeWidth="3.2" />
        <ellipse cx="242" cy="336" rx="22" ry="8" fill="none" stroke="#A78BFA" strokeWidth="2.2" />
        <polygon points="242,320 246,324 242,328 238,324" fill="#FFD426" />
        <polygon points="274,336 279,333 284,336 279,339" fill="#FFD426" />
        <polygon points="200,336 205,333 210,336 205,339" fill="#FFD426" />
      </g>

      {/* =================================================================== */}
      {/* LAYER 2: PORCELAIN COMMANDER DOLL ROOT                              */}
      {/* =================================================================== */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* RADIANT OUTWARD SOVEREIGN SUN-BURST HALO ('E' Extrovert Radiance) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="66" fill="none" stroke="#FFD426" strokeOpacity="0.65" strokeWidth="1.7" />
          <circle cx="128" cy="134" r="54" fill="none" stroke="#7C3AED" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="8 5" />
          {/* 8 Outward Radiant Golden Compass Spikes */}
          <polygon points="128,54 133,66 128,72 123,66" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
          <polygon points="128,214 133,202 128,196 123,202" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
          <polygon points="48,134 60,129 66,134 60,139" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
          <polygon points="208,134 196,129 190,134 196,139" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
          <polygon points="73,79 83,83 84,90 77,89" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="183,79 173,83 172,90 179,89" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="73,189 83,185 84,178 77,179" fill="#C4B5FD" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="183,189 173,185 172,178 179,179" fill="#C4B5FD" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* COMMANDER HIGH-TRIM PORCELAIN BOOTS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M105 316 L123 316 L121 341 C116 346 104 346 102 340 Z" fill="#2E1065" />
          <path d="M106 322 L122 322" stroke="#FFD426" strokeWidth="2.4" />
          <path d="M103 338 L121 338" stroke="#FFD426" strokeWidth="2" />

          <path d="M133 316 L151 316 L154 340 C152 346 140 346 135 341 Z" fill="#240D52" />
          <path d="M134 322 L150 322" stroke="#FFD426" strokeWidth="2.4" />
          <path d="M135 338 L153 338" stroke="#FFD426" strokeWidth="2" />
        </g>

        {/* ARTICULATED TORSO & BROAD-SHOULDERED IMPERIAL COMMANDER COAT */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Wide Imperial Mantle Back Cape (Bold V-to-A Silhouette) */}
            <path
              d="M66 184 L190 184 L208 318 L128 332 L48 318 Z"
              fill="#210B4F"
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M52 310 L128 324 L204 310" fill="none" stroke="#FFD426" strokeWidth="2.3" strokeLinejoin="round" />

            {/* Crisp Glazed Porcelain Double-Breasted Inner Coat */}
            <path
              d="M98 182 L158 182 L170 314 L128 324 L86 314 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            {/* Structured Imperial Purple Coat Panels */}
            <path
              d="M94 180 L72 192 L58 308 L82 322 L114 314 L118 222 Z"
              fill={`url(#${uid}-coat-l)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M162 180 L184 192 L198 308 L174 322 L142 314 L138 222 Z"
              fill={`url(#${uid}-coat-r)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Ice-Violet Rim Highlight & Gold Buttons */}
            <path d="M74 198 L64 304" stroke="#C4B5FD" strokeOpacity="0.62" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="110" cy="240" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            <circle cx="146" cy="240" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            <circle cx="108" cy="264" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            <circle cx="148" cy="264" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />

            {/* Diagonal Sovereign Gold Sash & Heavy Chamfer Belt */}
            <path
              d="M84 184 L102 184 L164 252 L148 258 Z"
              fill={`url(#${uid}-gold)`}
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M84 252 L172 252 L172 266 L84 266 Z"
              fill={ORIAS_INK}
              stroke={ORIAS_INK}
              strokeWidth="2"
            />
            <polygon
              points="128,247 139,259 128,271 117,259"
              fill={`url(#${uid}-gold)`}
              stroke={ORIAS_INK}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <polygon points="128,253 133,259 128,265 123,259" fill="#5B21B6" />

            {/* SIGNATURE BROAD ANGULAR IMPERIAL GOLD EPAULETTES ('J' Broad Silhouette!) */}
            <polygon
              points="52,184 72,168 112,174 114,196 62,202"
              fill={`url(#${uid}-gold)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <polygon
              points="204,184 184,168 144,174 142,196 194,202"
              fill={`url(#${uid}-gold)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Porcelain Inlay Stripes on Epaulettes */}
            <polygon points="62,185 75,175 104,180 104,188 68,193" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="1.3" />
            <polygon points="194,185 181,175 152,180 152,188 188,193" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="1.3" />
          </g>

          {/* OUTWARD RADIANT GOLDEN CHEST STAR EMBLEM ('E' Extrovert Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 206)}>
            <circle cx="128" cy="206" r="20" fill={`url(#${uid}-solar-flare)`} opacity="0.65" />
            <OriasSparkle cx={128} cy={206} r={14} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.6} />
            <polygon points="128,198 134,206 128,214 122,206" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.1" />
          </g>

          {/* =============================================================== */}
          {/* LAYER 3: SCULPTURAL PORCELAIN HEAD & FLOATING SOVEREIGN DIADEM  */}
          {/* =============================================================== */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Sculpted Swept-Back Imperial Hair Silhouette */}
            <path
              d="M84 122 C74 102 82 76 106 72 L150 72 C174 76 182 102 172 122 L176 154 L158 168 L98 168 L80 154 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* SCULPTURAL GLAZED PORCELAIN MASK-HEAD */}
            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z"
              fill="#BCC9E4"
              opacity="0.46"
            />
            <path d="M97 120 C100 112 108 106 116 104" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.95" />

            {/* COMMANDING ORIAS DEEP-INK EYES (Sharp Confident Gaze) */}
            <g className="orias-bone-blink" style={pivotStyle(128, 136)}>
              {/* Left Eye */}
              <g>
                <path
                  d="M100 131 L121 133 C121 143 116 147 109 147 C102 147 99 140 100 131 Z"
                  fill={ORIAS_INK}
                />
                <g className="orias-bone-eyes">
                  <ellipse cx="111" cy="140" rx="5.5" ry="3.4" fill="#7C3AED" opacity="0.88" />
                  <ellipse cx="111" cy="141" rx="3.4" ry="1.8" fill="#FFD426" opacity="0.92" />
                  <OriasSparkle cx={107.5} cy={134.5} r={4.6} fill="#FFFFFF" stroke="none" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M100 136 L122 138" stroke="#FFD426" strokeWidth="3" strokeLinecap="round" />
                  <OriasSparkle cx={111} cy={137} r={6.4} fill="#FFF8D4" stroke="#FFD426" strokeWidth={0.8} />
                </g>
              </g>

              {/* Right Eye */}
              <g>
                <path
                  d="M135 133 L156 131 C157 140 154 147 147 147 C140 147 135 143 135 133 Z"
                  fill={ORIAS_INK}
                />
                <g className="orias-bone-eyes">
                  <ellipse cx="145" cy="140" rx="5.5" ry="3.4" fill="#7C3AED" opacity="0.88" />
                  <ellipse cx="145" cy="141" rx="3.4" ry="1.8" fill="#FFD426" opacity="0.92" />
                  <OriasSparkle cx={142.5} cy={134.5} r={4.6} fill="#FFFFFF" stroke="none" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M134 138 L156 136" stroke="#FFD426" strokeWidth="3" strokeLinecap="round" />
                  <OriasSparkle cx={145} cy={137} r={6.4} fill="#FFF8D4" stroke="#FFD426" strokeWidth={0.8} />
                </g>
              </g>
            </g>

            {/* Bold Authoritative Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 121)}>
              <path d="M99 120 L121 126" stroke={ORIAS_INK} strokeWidth="2.9" strokeLinecap="round" />
              <path d="M135 126 L157 120" stroke={ORIAS_INK} strokeWidth="2.9" strokeLinecap="round" />
            </g>

            {/* Confident Commander Smile + Fearless Decree Grin */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path
                d="M119 159 Q128 163 138 158"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <g className="orias-bone-smirk">
                <path
                  d="M117 157 Q128 167 140 156 Z"
                  fill="#FFFFFF"
                  stroke={ORIAS_INK}
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* SWEPT-BACK IMPERIAL ROYAL HAIR CREST */}
            <path
              d="M84 120 C82 88 102 74 128 74 C154 74 174 88 172 120 C166 106 156 98 144 96 L128 112 L112 96 C100 98 90 106 84 120 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Sleek Swept Top Hair Fin */}
            <path
              d="M100 84 Q128 66 156 84"
              fill="none"
              stroke="#A78BFA"
              strokeOpacity="0.65"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* FLOATING ANGULAR SOVEREIGN GOLD DIADEM CROWN (Plenty of top headroom!) */}
            <g className="orias-mbti-float">
              <polygon
                points="94,76 104,50 116,66 128,42 140,66 152,50 162,76 128,82"
                fill={`url(#${uid}-gold)`}
                stroke={ORIAS_INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Royal Amethyst Center Crown Gem */}
              <polygon
                points="128,53 134,64 128,74 122,64"
                fill={`url(#${uid}-crystal)`}
                stroke={ORIAS_INK}
                strokeWidth="1.5"
              />
              <circle cx="104" cy="50" r="2.8" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.1" />
              <circle cx="152" cy="50" r="2.8" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.1" />
            </g>
          </g>

          {/* =============================================================== */}
          {/* LAYER 4: FLOATING PORCELAIN HANDS                               */}
          {/* =============================================================== */}

          {/* LEFT FLOATING COMMANDING HAND */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="74" cy="224" r="2.2" fill="#FFD426" opacity="0.82" />
            <path
              d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 36 229 40 220 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="53,224 58,229 53,234 48,229" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          </g>

          {/* RIGHT FLOATING HAND WIELDING COMMAND SCEPTER */}
          <g className="orias-bone-hand-r" style={pivotStyle(224, 218)}>
            <circle cx="204" cy="218" r="2.2" fill="#FFD426" opacity="0.82" />
            <path
              d="M214 211 C222 206 234 209 236 218 C238 226 230 233 220 233 C211 232 208 223 211 215 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="224,218 229,223 224,228 219,223" fill="#7C3AED" stroke={ORIAS_INK} strokeWidth="1.1" />
          </g>
        </g>
      </g>

      {/* =================================================================== */}
      {/* LAYER 5: IMPERIAL CRYSTAL COMMAND SCEPTER & TACTICAL BEACONS        */}
      {/* =================================================================== */}

      {/* HERO IMPERIAL CRYSTAL COMMAND SCEPTER (Lifts high -> PLANTS DOWN!) */}
      <g className="orias-bone-hero" style={pivotStyle(242, 232)}>
        {/* Scepter Shaft */}
        <path d="M242 146 L242 328" stroke={ORIAS_INK} strokeWidth="8.5" strokeLinecap="round" />
        <path d="M242 146 L242 328" stroke="#4C1D95" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M240.5 152 L240.5 322" stroke="#C4B5FD" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />

        {/* Gold Shaft Collar Rings & Butt Finial */}
        <rect x="235" y="160" width="14" height="7" rx="2.5" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="1.6" />
        <polygon points="242,338 248,324 236,324" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />

        {/* Golden Winged Command Head */}
        <path
          d="M242 158 L216 142 L222 132 L242 142 L262 132 L268 142 Z"
          fill={`url(#${uid}-gold)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Sovereign Crystal Diamond Head */}
        <polygon
          points="242,108 256,134 242,158 228,134"
          fill={`url(#${uid}-crystal)`}
          stroke={ORIAS_INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <polygon points="242,108 256,134 242,134" fill="#FFFFFF" fillOpacity="0.65" />

        {/* Scepter Solar Flare VFX (Blazes on Decree Plant!) */}
        <g className="orias-bone-snap" style={pivotStyle(242, 134)}>
          <circle cx="242" cy="134" r="34" fill={`url(#${uid}-solar-flare)`} />
          <OriasSparkle cx={242} cy={134} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>

        {/* Flash Aura Along Scepter */}
        <g className="orias-bone-flash">
          <line x1="242" y1="112" x2="242" y2="334" stroke="#FFF8D4" strokeWidth="7" strokeLinecap="round" opacity="0.58" />
        </g>
      </g>

      {/* FLOATING TACTICAL CITADEL BEACONS (Surge Up & Lock Symmetric Formation on Komando!) */}
      <g className="orias-bone-target" style={pivotStyle(242, 224)}>
        <polygon points="212,216 218,224 212,232 206,224" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
        <polygon points="272,216 278,224 272,232 266,224" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
        <polygon points="242,188 248,196 242,204 236,196" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.5" />
        <path
          d="M212 224 L242 196 L272 224"
          fill="none"
          stroke="#FFD426"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          opacity="0.8"
        />
      </g>

      {/* =================================================================== */}
      {/* LAYER 6: CURSOR-TRACKING IMPERIAL COMMAND COMPASS RETICLE           */}
      {/* =================================================================== */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <polygon
          points="224,156 246,178 224,200 202,178"
          fill="none"
          stroke={ORIAS_INK}
          strokeWidth="2.8"
        />
        <polygon
          points="224,156 246,178 224,200 202,178"
          fill="none"
          stroke="#FFD426"
          strokeWidth="1.7"
        />
        <circle cx="224" cy="178" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
      </g>

      {/* Ambient Orias Sparkles */}
      <OriasSparkle cx={46} cy={98} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={118} r={6.5} fill="#C4B5FD" stroke="#4C1D95" strokeWidth={1.1} className="orias-mbti-twinkle" />
    </g>
  );
}
