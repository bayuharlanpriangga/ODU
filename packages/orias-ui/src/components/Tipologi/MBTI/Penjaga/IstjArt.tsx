import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ISTJ — Sang Ahli Logistik (Penjaga · Steel Cobalt & Crisp Navy)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with neat side-part navy hair & crisp square silver-frame glasses ('T')
 * - Symmetrical Steward Horology Coat-Vest with starch-white porcelain shirt, navy tie & sapphire pocket-watch core ('I')
 * - Rotating Horology Clock-Dial Halo behind head ('J' precision order!)
 * - 4-phase "Verifikasi" choreography: lifts Holo-Audit Clipboard -> raises Golden Verified Stamp Seal
 *   -> CRISP STAMP SLAM onto clipboard -> golden shockwave + beaming Verified Checkmark Seal (✓)
 */
export function IstjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="istj" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#93C5FD" stopOpacity="0.28" />
          <stop offset="82%" stopColor="#BFDBFE" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F5F8FC" />
          <stop offset="88%" stopColor="#E3ECF8" />
          <stop offset="100%" stopColor="#CCD9EE" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF5FC" />
          <stop offset="100%" stopColor="#D0DFF2" />
        </linearGradient>

        {/* Crisp Steel-Cobalt & Navy Palette (Penjaga Biru) */}
        <linearGradient id={`${uid}-coat-l`} x1="60" y1="178" x2="130" y2="328" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="52%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>

        <linearGradient id={`${uid}-coat-r`} x1="130" y1="178" x2="196" y2="328" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="54%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="84" y1="68" x2="174" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="55%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <radialGradient id={`${uid}-stamp-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="44%" stopColor="#FFD426" stopOpacity="0.72" />
          <stop offset="76%" stopColor="#60A5FA" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>

        <clipPath id={`${uid}-sq-l`}>
          <rect x="96" y="128" width="26" height="18" rx="4" />
        </clipPath>
        <clipPath id={`${uid}-sq-r`}>
          <rect x="134" y="128" width="26" height="18" rx="4" />
        </clipPath>
      </defs>

      {/* LAYER 1: STRUCTURED BLUEPRINT BACKDROP */}
      <circle cx="144" cy="196" r="134" fill={`url(#${uid}-aura)`} />
      <path d="M40 124 L68 96 L192 96 L220 124" fill="none" stroke="#3B82F6" strokeOpacity="0.2" strokeWidth="1.2" />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={70} ry={12} tint="#1E3A8A" />
        <ellipse cx="128" cy="348" rx="62" ry="10.5" fill="none" stroke="#3B82F6" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="8 4" />
      </g>

      {/* LAYER 2: PORCELAIN STEWARD DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* PRECISION HOROLOGY CLOCK-DIAL HALO BEHIND HEAD ('J' Order) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="64" fill="none" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="128" cy="134" r="55" fill="none" stroke="#93C5FD" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="2 7" />
          {/* 4 Cardinal Precision Dial Ticks */}
          <rect x="126" y="64" width="4" height="10" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
          <rect x="126" y="194" width="4" height="10" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
          <rect x="58" y="132" width="10" height="4" rx="1.5" fill="#60A5FA" stroke={ORIAS_INK} strokeWidth="1" />
          <rect x="188" y="132" width="10" height="4" rx="1.5" fill="#60A5FA" stroke={ORIAS_INK} strokeWidth="1" />
        </g>

        {/* POLISHED OXFORD PORCELAIN SHOES */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 322 L123 322 L121 341 C117 346 105 346 103 340 Z" fill="#0F172A" />
          <line x1="106" y1="336" x2="120" y2="336" stroke="#60A5FA" strokeWidth="1.8" />
          <path d="M133 322 L149 322 L153 340 C151 346 139 346 135 341 Z" fill="#0F172A" />
          <line x1="136" y1="336" x2="150" y2="336" stroke="#60A5FA" strokeWidth="1.8" />
        </g>

        {/* ARTICULATED TORSO: STRUCTURED STEWARD COAT-VEST & CRISP TIE */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Pressed Navy Trousers Base */}
            <path d="M94 252 L162 252 L166 322 L90 322 Z" fill="#1E3A8A" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
            <line x1="128" y1="264" x2="128" y2="320" stroke="#0F172A" strokeWidth="1.8" />

            {/* Crisp Starch-White Porcelain Shirt Center */}
            <path d="M98 182 L158 182 L160 264 L96 264 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2" />

            {/* Structured Symmetrical Steel-Cobalt Steward Coat Wings */}
            <path d="M96 180 L76 190 L66 312 L88 320 L114 314 L116 226 Z" fill={`url(#${uid}-coat-l)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M160 180 L180 190 L190 312 L168 320 L142 314 L140 226 Z" fill={`url(#${uid}-coat-r)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M78 196 L72 306" stroke="#93C5FD" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />

            {/* Crisp Collar & Straight Navy Tie */}
            <polygon points="104,178 128,194 114,202 94,186" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <polygon points="152,178 128,194 142,202 162,186" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <polygon points="124,192 132,192 136,246 128,256 120,246" fill="#172554" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="123" y1="226" x2="133" y2="226" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />

            {/* Structured Belt + Silver Buckle */}
            <rect x="86" y="252" width="84" height="11" rx="2.5" fill="#0F172A" stroke={ORIAS_INK} strokeWidth="1.9" />
            <rect x="120" y="250" width="16" height="15" rx="3" fill="#E2E8F0" stroke={ORIAS_INK} strokeWidth="1.7" />
          </g>

          {/* RECESSED SAPPHIRE POCKET-WATCH CORE PIN ('I' Introvert Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(102, 224)}>
            <circle cx="102" cy="224" r="9" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" />
            <circle cx="102" cy="224" r="5.5" fill="#EFF6FF" stroke={ORIAS_INK} strokeWidth="1.2" />
            <path d="M102 220 L102 224 L105 224" fill="none" stroke="#1E3A8A" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* LAYER 3: PORCELAIN HEAD, NEAT SIDE-PART & SQUARE GLASSES */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <path d="M84 122 C78 140 84 162 98 168 L158 168 C172 162 178 140 172 122 Z" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />

            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z" fill="#B8CAE5" opacity="0.46" />

            {/* COMPOSED STEADY SAPPHIRE EYES */}
            <g className="orias-bone-blink" style={pivotStyle(128, 137)}>
              <g>
                <ellipse cx="109" cy="137" rx="8.6" ry="9.4" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="109" cy="140" rx="5.2" ry="3.2" fill="#2563EB" opacity="0.88" />
                  <ellipse cx="109" cy="141" rx="3.2" ry="1.8" fill="#93C5FD" opacity="0.92" />
                  <circle cx="106.5" cy="134" r="2.6" fill="#FFFFFF" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M100 137 L118 137" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
                </g>
              </g>
              <g>
                <ellipse cx="147" cy="137" rx="8.6" ry="9.4" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="147" cy="140" rx="5.2" ry="3.2" fill="#2563EB" opacity="0.88" />
                  <ellipse cx="147" cy="141" rx="3.2" ry="1.8" fill="#93C5FD" opacity="0.92" />
                  <circle cx="144.5" cy="134" r="2.6" fill="#FFFFFF" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M138 137 L156 137" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
                </g>
              </g>
            </g>

            {/* Level Dependable Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 121)}>
              <line x1="99" y1="122" x2="119" y2="122" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
              <line x1="137" y1="122" x2="157" y2="122" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            </g>

            {/* Composed Expression + Approving Smile */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <line x1="121" y1="160" x2="135" y2="160" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinecap="round" />
              <g className="orias-bone-smirk">
                <path d="M120 159 Q128 165 137 158" fill="none" stroke="#1D4ED8" strokeWidth="2.3" strokeLinecap="round" />
              </g>
            </g>

            {/* CRISP SQUARE SILVER-FRAME GLASSES ('T' Precision!) */}
            <g>
              <rect x="96" y="128" width="26" height="18" rx="4" fill="#93C5FD" fillOpacity="0.16" stroke="#475569" strokeWidth="2.3" />
              <rect x="134" y="128" width="26" height="18" rx="4" fill="#93C5FD" fillOpacity="0.16" stroke="#475569" strokeWidth="2.3" />
              <line x1="122" y1="136" x2="134" y2="136" stroke="#475569" strokeWidth="2.3" />
              <g clipPath={`url(#${uid}-sq-l)`}>
                <g className="orias-bone-glint">
                  <path d="M98 126 L104 148" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>
              <g clipPath={`url(#${uid}-sq-r)`}>
                <g className="orias-bone-glint">
                  <path d="M136 126 L142 148" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>
            </g>

            {/* ULTRA-NEAT ARCHITECTURAL SIDE-PART NAVY HAIR + STEWARD CREST */}
            <path
              d="M84 122 C82 88 100 68 128 68 C156 68 174 88 172 122 C168 106 156 96 138 96 L114 96 C98 100 88 108 84 122 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Clean Side-Part Line */}
            <path d="M106 74 L112 96" stroke="#93C5FD" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            <path d="M114 82 Q136 76 156 84" fill="none" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="75" cy="224" r="2.2" fill="#60A5FA" opacity="0.78" />
            <path d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 37 229 40 220 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(206, 214)}>
            <circle cx="186" cy="216" r="2.2" fill="#60A5FA" opacity="0.78" />
            <path d="M196 207 C204 202 216 205 218 213 C220 221 212 228 202 228 C193 227 190 219 193 211 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* LAYER 5: HOLO-AUDIT CLIPBOARD & GOLDEN VERIFIED STAMP SEAL */}
      <g className="orias-bone-hero" style={pivotStyle(242, 240)}>
        {/* Clipboard Frame */}
        <rect x="210" y="198" width="64" height="84" rx="10" fill="#1E3A8A" stroke={ORIAS_INK} strokeWidth="2.2" />
        <rect x="216" y="206" width="52" height="68" rx="5" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.6" />
        {/* Brass Clipboard Clip */}
        <rect x="230" y="192" width="24" height="12" rx="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" />
        {/* Audit Checklist Lines */}
        <path d="M224 222 L228 226 L234 218 M240 222 L260 222" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M224 238 L228 242 L234 234 M240 238 L260 238" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M224 254 L228 258 L234 250 M240 254 L256 254" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        <g className="orias-bone-flash">
          <rect x="216" y="206" width="52" height="68" rx="5" fill={`url(#${uid}-stamp-glow)`} />
        </g>
      </g>

      {/* STAMP SHOCKWAVE & SNAP VFX */}
      <g className="orias-bone-shock" style={pivotStyle(242, 240)}>
        <circle cx="242" cy="240" r="24" fill="none" stroke="#FFD426" strokeWidth="2.8" />
        <circle cx="242" cy="240" r="16" fill="none" stroke="#3B82F6" strokeWidth="2.1" strokeDasharray="4 4" />
      </g>

      <g className="orias-bone-snap" style={pivotStyle(242, 240)}>
        <OriasSparkle cx={242} cy={240} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
      </g>

      {/* GOLDEN VERIFIED CHECKMARK SEAL (Slams onto Clipboard on Verifikasi!) */}
      <g className="orias-bone-target" style={pivotStyle(242, 240)}>
        <circle cx="242" cy="240" r="19" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="2.2" />
        <circle cx="242" cy="240" r="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 2" />
        <path d="M234 240 L240 246 L251 234" fill="none" stroke="#1E3A8A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING PRECISION RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <rect x="208" y="162" width="32" height="32" rx="4" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="6 4" />
        <circle cx="224" cy="178" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
      </g>

      <OriasSparkle cx={48} cy={104} r={6.5} fill="#93C5FD" stroke="#1D4ED8" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={126} r={6.5} fill="#FFD426" stroke="#B45309" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
