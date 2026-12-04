import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ESFJ — Sang Konsul (Penjaga · Cheerful Cerulean-Azure & Porcelain)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with polished Sapphire Bob & Golden Crown-Ribbon Bow
 * - Cheerful Azure-Porcelain Blazer Capelet with flowing sky-blue scarf & pleated sapphire skirt
 * - Radiant warm eyes crossfading to happy crescents (^ ^) + outward community star halo ('E' extrovert!)
 * - 4-phase "Harmoni" choreography: warm cheerful bounce presenting Star-Flower Community Bouquet
 *   -> Harmony Blossom Wave radiates outward + 3 glowing Heart-Star Lanterns drift joyfully skyward
 */
export function EsfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="esfj" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.3" />
          <stop offset="80%" stopColor="#FEF08A" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F5F9FF" />
          <stop offset="88%" stopColor="#E3EEFC" />
          <stop offset="100%" stopColor="#CCE0F8" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#CFE2FA" />
        </linearGradient>

        {/* Cheerful Cerulean-Azure Palette (Penjaga Biru) */}
        <linearGradient id={`${uid}-blazer`} x1="64" y1="178" x2="192" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        <linearGradient id={`${uid}-skirt`} x1="80" y1="246" x2="176" y2="326" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="58%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="80" y1="68" x2="176" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="56%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <radialGradient id={`${uid}-bouquet-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="42%" stopColor="#FFD426" stopOpacity="0.72" />
          <stop offset="76%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: CHEERFUL COMMUNITY BACKDROP */}
      <circle cx="144" cy="194" r="134" fill={`url(#${uid}-aura)`} />
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={70} ry={12} tint="#1E40AF" />
        <ellipse cx="128" cy="348" rx="60" ry="10" fill="none" stroke="#38BDF8" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="5 5" />
      </g>

      {/* LAYER 2: PORCELAIN CONSUL DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* OUTWARD RADIANT COMMUNITY STAR HALO ('E' Warmth!) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="65" fill="none" stroke="#38BDF8" strokeOpacity="0.54" strokeWidth="1.5" strokeDasharray="4 7" />
          <OriasSparkle cx={64} cy={120} r={7} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={192} cy={146} r={7} fill="#7DD3FC" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={128} cy={66} r={7} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
        </g>

        {/* SMART BLUE-WHITE PORCELAIN LOAFERS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 322 L123 322 L122 340 C117 345 104 345 102 339 Z" fill="#1E40AF" />
          <line x1="106" y1="335" x2="120" y2="335" stroke="#DBEAFE" strokeWidth="2" />
          <path d="M133 322 L149 322 L154 339 C152 345 139 345 134 340 Z" fill="#1E40AF" />
          <line x1="136" y1="335" x2="150" y2="335" stroke="#DBEAFE" strokeWidth="2" />
        </g>

        {/* ARTICULATED TORSO: AZURE BLAZER-CAPE, FLOWING SCARF & PLEATED SKIRT */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Pleated Sapphire Skirt */}
            <path d="M88 248 L168 248 L186 322 C154 330 102 330 70 322 Z" fill={`url(#${uid}-skirt)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M78 312 Q128 320 178 312" fill="none" stroke="#7DD3FC" strokeWidth="2.2" />
            <path d="M108 256 L102 320 M148 256 L154 320" stroke="#172554" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />

            {/* Ivory Inner Blouse & Azure Blazer-Capelet */}
            <path d="M102 182 L154 182 L156 260 L100 260 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2" />
            <path d="M94 180 L74 190 L66 268 L116 274 L122 214 Z" fill={`url(#${uid}-blazer)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M162 180 L182 190 L190 268 L140 274 L134 214 Z" fill={`url(#${uid}-blazer)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M76 198 L72 260" stroke="#BAE6FD" strokeOpacity="0.7" strokeWidth="2.1" strokeLinecap="round" />

            {/* Cheerful Flowing Sky-Blue & Gold Neck Scarf */}
            <path d="M92 176 Q128 196 164 176 C170 186 168 202 154 208 Q128 218 102 208 C88 202 86 186 92 176 Z" fill="#7DD3FC" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M138 204 L156 202 L166 242 L148 246 Z" fill="#BAE6FD" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          </g>

          {/* OUTWARD RADIANT GOLDEN STAR BROOCH ('E' Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 200)}>
            <OriasSparkle cx={128} cy={200} r={10} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.5} />
          </g>

          {/* LAYER 3: PORCELAIN HEAD, POLISHED BOB & GOLDEN CROWN-RIBBON */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <g className="orias-bone-hair" style={pivotStyle(128, 134)}>
              <path d="M78 122 C68 148 74 176 92 184 L164 184 C182 176 188 148 178 122 Z" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            </g>

            <path
              d="M88 130 C88 96 168 96 168 130 C168 159 154 176 128 178 C102 176 88 159 88 130 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 140 C91 161 105 174 128 176 C109 175 95 163 90 140 Z" fill="#B8CEE8" opacity="0.45" />
            <ellipse cx="99" cy="152" rx="7.2" ry="3.8" fill="#FB7185" opacity="0.52" />
            <ellipse cx="157" cy="152" rx="7.2" ry="3.8" fill="#FB7185" opacity="0.52" />

            {/* RADIANT CHEERFUL AZURE EYES (Crossfade to Happy Crescents ^ ^!) */}
            <g className="orias-bone-eyes-open">
              <g className="orias-bone-blink" style={pivotStyle(128, 138)}>
                <g>
                  <ellipse cx="110" cy="138" rx="9.5" ry="10.5" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="110" cy="141.5" rx="5.6" ry="3.6" fill="#38BDF8" opacity="0.92" />
                    <ellipse cx="110" cy="142.5" rx="3.8" ry="2" fill="#FFD426" opacity="0.92" />
                    <OriasSparkle cx={107} cy={134} r={5} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
                <g>
                  <ellipse cx="146" cy="138" rx="9.5" ry="10.5" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="146" cy="141.5" rx="5.6" ry="3.6" fill="#38BDF8" opacity="0.92" />
                    <ellipse cx="146" cy="142.5" rx="3.8" ry="2" fill="#FFD426" opacity="0.92" />
                    <OriasSparkle cx={143} cy={134} r={5} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
              </g>
            </g>

            <g className="orias-bone-eyes-happy">
              <path d="M99 140 Q110 128 121 140" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
              <path d="M135 140 Q146 128 157 140" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
            </g>

            <g className="orias-bone-brows" style={pivotStyle(128, 120)}>
              <path d="M100 122 Q110 116 119 121" fill="none" stroke="#1E3A8A" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M137 121 Q146 116 156 122" fill="none" stroke="#1E3A8A" strokeWidth="2.3" strokeLinecap="round" />
            </g>

            {/* Warm Cheerful Open Smile */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path d="M118 157 Q128 169 138 157 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
              <path d="M120 158 Q128 161 136 158" fill="#FFFFFF" />
            </g>

            {/* POLISHED SAPPHIRE BOB + GOLDEN CROWN-RIBBON TOP BOW */}
            <path
              d="M84 126 C80 90 98 68 128 66 C158 68 176 90 172 126 C166 108 156 100 144 98 C134 110 122 110 112 98 C100 100 90 108 84 126 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Big Cheerful Golden Ribbon Crown-Bow on Top! */}
            <path d="M128 68 L104 50 L108 74 Z M128 68 L152 50 L148 74 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="128" cy="66" r="6" fill="#7DD3FC" stroke={ORIAS_INK} strokeWidth="1.8" />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(52, 220)}>
            <circle cx="74" cy="222" r="2.2" fill="#7DD3FC" opacity="0.82" />
            <path d="M42 212 C48 205 60 207 63 215 C66 223 59 232 49 233 C40 234 35 225 38 216 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(208, 224)}>
            <circle cx="188" cy="224" r="2.2" fill="#7DD3FC" opacity="0.82" />
            <path d="M198 217 C206 212 218 215 220 223 C222 231 214 238 204 238 C195 237 192 229 195 221 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* LAYER 5: STAR-FLOWER COMMUNITY BOUQUET & HEART-STAR LANTERNS */}
      <g className="orias-bone-hero" style={pivotStyle(242, 218)}>
        <g className="orias-bone-flash">
          <circle cx="242" cy="196" r="38" fill={`url(#${uid}-bouquet-glow)`} />
        </g>
        {/* Porcelain Cone Bouquet Wrapper */}
        <polygon points="222,202 262,202 246,256 238,256" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M229 226 L255 226" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
        {/* Blooming Star-Flowers */}
        <OriasSparkle cx={242} cy={186} r={16} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.6} />
        <OriasSparkle cx={224} cy={196} r={11} fill="#7DD3FC" stroke={ORIAS_INK} strokeWidth={1.4} />
        <OriasSparkle cx={260} cy={196} r={11} fill="#60A5FA" stroke={ORIAS_INK} strokeWidth={1.4} />
        <circle cx="242" cy="186" r="4.5" fill="#FFFFFF" />

        <g className="orias-bone-snap" style={pivotStyle(242, 186)}>
          <OriasSparkle cx={242} cy={186} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* HARMONY BLOSSOM WAVE SHOCKWAVE */}
      <g className="orias-bone-shock" style={pivotStyle(242, 192)}>
        <circle cx="242" cy="192" r="24" fill="none" stroke="#FFD426" strokeWidth="2.7" />
        <circle cx="242" cy="192" r="16" fill="none" stroke="#38BDF8" strokeWidth="2.1" strokeDasharray="5 4" />
      </g>

      {/* FLOATING HEART-STAR COMMUNITY LANTERNS (Drift Skyward on Harmoni!) */}
      <g className="orias-bone-target" style={pivotStyle(242, 152)}>
        <path d="M235 152 C235 145 241 144 242 150 C243 144 249 145 249 152 C249 158 242 164 242 164 C242 164 235 158 235 152 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" strokeLinejoin="round" />
        <OriasSparkle cx={220} cy={160} r={7.5} fill="#7DD3FC" stroke={ORIAS_INK} strokeWidth={1.2} />
        <OriasSparkle cx={264} cy={156} r={7.5} fill="#BAE6FD" stroke={ORIAS_INK} strokeWidth={1.2} />
      </g>

      {/* LAYER 6: CURSOR-TRACKING HARMONY RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="19" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="4 5" />
        <OriasSparkle cx={224} cy={178} r={8} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
      </g>

      <OriasSparkle cx={48} cy={98} r={6.5} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={112} r={6.5} fill="#7DD3FC" stroke="#1D4ED8" strokeWidth={1.1} className="orias-mbti-twinkle" />
    </g>
  );
}
