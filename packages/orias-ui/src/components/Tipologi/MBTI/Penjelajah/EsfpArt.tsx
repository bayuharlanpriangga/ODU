import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ESFP — Sang Penghibur (Penjelajah · Spotlight Gold-Yellow & Festive Starlight)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with glamorous wavy honey-gold hair & Iconic Oversized Star-Shaped Sunglasses!
 * - Dazzling Star-Studded Spotlight Gold & Porcelain Stage Bomber Cape + festive coral-magenta accents
 * - Outward spotlight starburst halo ('E' showstopper!) + big radiant stage smile
 * - 4-phase "Panggung" choreography: rhythmic stage dip -> Encore Jump tossing Crystal Stage Microphone 360 deg
 *   -> dazzling Golden Spotlight Shockwave & Dancing Musical Notes exploding skyward
 */
export function EsfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="esfp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="48%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FEFCE8" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#FDE047" stopOpacity="0.34" />
          <stop offset="80%" stopColor="#F472B6" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#FDFBF4" />
          <stop offset="88%" stopColor="#F4EDE0" />
          <stop offset="100%" stopColor="#E5D9C4" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#FAF6EE" />
          <stop offset="100%" stopColor="#E6DCC8" />
        </linearGradient>

        {/* Spotlight Gold-Yellow & Festive Coral Palette (Penjelajah Kuning) */}
        <linearGradient id={`${uid}-bomber`} x1="60" y1="178" x2="196" y2="288" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="68" y1="68" x2="188" y2="206" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="52%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>

        <radialGradient id={`${uid}-stage-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="42%" stopColor="#FFD426" stopOpacity="0.82" />
          <stop offset="76%" stopColor="#F472B6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: SPOTLIGHT STAGE BACKDROP */}
      <circle cx="146" cy="194" r="134" fill={`url(#${uid}-aura)`} />
      <polygon points="88,20 168,20 218,354 38,354" fill="#FEF08A" fillOpacity="0.16" />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={72} ry={12} tint="#B45309" />
        <ellipse cx="128" cy="348" rx="64" ry="11" fill="none" stroke="#FFD426" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 5" />
      </g>

      {/* LAYER 2: PORCELAIN STAGE STAR DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* OUTWARD SPOTLIGHT STARBURST HALO ('E' Showstopper!) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="66" fill="none" stroke="#FFD426" strokeOpacity="0.62" strokeWidth="1.6" strokeDasharray="4 7" />
          <OriasSparkle cx={62} cy={120} r={8} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={194} cy={146} r={8} fill="#F472B6" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={128} cy={64} r={8.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
        </g>

        {/* PLATFORM STAGE SNEAKERS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M104 316 L124 316 L123 340 L97 341 C96 334 100 324 104 316 Z" fill="#F472B6" />
          <rect x="96" y="335" width="28" height="9" rx="3.5" fill="#FFFFFF" />
          <line x1="100" y1="339.5" x2="120" y2="339.5" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />

          <path d="M132 316 L152 316 C156 324 160 334 159 341 L133 340 Z" fill="#F472B6" />
          <rect x="132" y="335" width="28" height="9" rx="3.5" fill="#FFFFFF" />
          <line x1="136" y1="339.5" x2="156" y2="339.5" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* ARTICULATED TORSO: STAR-STUDDED SPOTLIGHT GOLD STAGE BOMBER CAPE */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Glamorous Wavy Honey-Gold Hair Back */}
            <g className="orias-bone-hair" style={pivotStyle(128, 134)}>
              <path
                d="M78 124 C60 152 62 194 82 222 C104 232 152 232 174 222 C194 194 196 152 178 124 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
            </g>

            {/* Stage Joggers / Pleated Gold-Trimmed Skirt Base */}
            <path d="M90 250 L166 250 L176 320 C148 328 108 328 80 320 Z" fill="#1E1B4B" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M84 310 Q128 318 172 310" fill="none" stroke="#FFD426" strokeWidth="2.4" />

            {/* Porcelain Crop Tee + Dazzling Gold Stage Bomber Wings */}
            <path d="M98 182 L158 182 L160 258 L96 258 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2" />
            <path d="M94 180 L72 190 L64 268 L114 272 L118 216 Z" fill={`url(#${uid}-bomber)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M162 180 L184 190 L192 268 L142 272 L138 216 Z" fill={`url(#${uid}-bomber)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Festive Coral-Magenta Collar & Star Patches */}
            <path d="M90 176 Q128 194 166 176 L160 192 Q128 206 96 192 Z" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <OriasSparkle cx={86} cy={236} r={7} fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth={1.2} />
            <OriasSparkle cx={170} cy={236} r={7} fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth={1.2} />
          </g>

          {/* OUTWARD STAR STAGE EMBLEM ('E' Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 218)}>
            <OriasSparkle cx={128} cy={218} r={12} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.6} />
          </g>

          {/* LAYER 3: PORCELAIN HEAD & ICONIC OVERSIZED STAR SUNGLASSES */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z" fill="#DFCEB4" opacity="0.45" />
            <ellipse cx="98" cy="152" rx="7.2" ry="3.8" fill="#FB7185" opacity="0.54" />
            <ellipse cx="158" cy="152" rx="7.2" ry="3.8" fill="#FB7185" opacity="0.54" />

            {/* Glamorous Raised Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 116)}>
              <path d="M99 118 Q110 112 120 117" fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M136 117 Q146 112 157 118" fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* ICONIC OVERSIZED STAR-SHAPED STAGE SUNGLASSES! */}
            <g>
              {/* Left Star Lens */}
              <polygon
                points="108,118 113,129 125,130 116,138 119,150 108,143 97,150 100,138 91,130 103,129"
                fill="#F472B6"
                stroke="#FFD426"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <polygon
                points="108,118 113,129 125,130 116,138 119,150 108,143 97,150 100,138 91,130 103,129"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              {/* Right Star Lens */}
              <polygon
                points="148,118 153,129 165,130 156,138 159,150 148,143 137,150 140,138 131,130 143,129"
                fill="#F472B6"
                stroke="#FFD426"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <polygon
                points="148,118 153,129 165,130 156,138 159,150 148,143 137,150 140,138 131,130 143,129"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <line x1="123" y1="133" x2="133" y2="133" stroke="#FFD426" strokeWidth="3" strokeLinecap="round" />
              {/* Star Shades Flash Sparkle */}
              <g className="orias-bone-glint">
                <circle cx="105" cy="131" r="2.6" fill="#FFFFFF" opacity="0.9" />
                <circle cx="145" cy="131" r="2.6" fill="#FFFFFF" opacity="0.9" />
              </g>
              <g className="orias-bone-eye-focus">
                <OriasSparkle cx={108} cy={135} r={8.5} fill="#FFF8D4" stroke="#FFD426" strokeWidth={0.9} />
                <OriasSparkle cx={148} cy={135} r={8.5} fill="#FFF8D4" stroke="#FFD426" strokeWidth={0.9} />
              </g>
            </g>

            {/* Big Dazzling Stage Laugh */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <path d="M116 156 Q128 172 140 156 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
              <path d="M118 157 Q128 161 138 157" fill="#FFFFFF" />
            </g>

            {/* GLAMOROUS WAVY HONEY-GOLD HAIR + STAGE STAR HEADBAND */}
            <path
              d="M82 122 C78 86 98 66 128 64 C158 66 178 86 174 122 C166 104 156 96 142 94 C132 106 118 106 108 94 C96 98 88 108 82 122 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M100 78 Q128 68 156 78" fill="none" stroke="#FEF08A" strokeOpacity="0.72" strokeWidth="2.8" strokeLinecap="round" />
            <OriasSparkle cx={128} cy={62} r={10} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.6} />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(50, 214)}>
            <circle cx="72" cy="218" r="2.2" fill="#FFD426" opacity="0.85" />
            <path d="M40 206 C46 199 58 201 61 209 C64 217 57 226 47 227 C38 228 33 219 36 210 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(212, 218)}>
            <circle cx="192" cy="220" r="2.2" fill="#FFD426" opacity="0.85" />
            <path d="M202 211 C210 206 222 209 224 217 C226 225 218 232 208 232 C199 231 196 223 199 215 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* LAYER 5: CRYSTAL STAGE MICROPHONE (360 ENCORE TOSS!) & DANCING MUSICAL NOTES */}
      <g className="orias-bone-hero" style={pivotStyle(242, 210)}>
        <g className="orias-bone-flash">
          <circle cx="242" cy="184" r="40" fill={`url(#${uid}-stage-glow)`} />
        </g>
        <g transform="rotate(16 242 210)">
          {/* Sleek Stage Mic Handle */}
          <path d="M236 194 L248 194 L245 246 L239 246 Z" fill="#1E1B4B" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
          <rect x="235" y="192" width="14" height="7" rx="2.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" />
          {/* Sparkling Crystal Mic Mesh Head */}
          <circle cx="242" cy="178" r="15" fill="#F8FAFC" stroke={ORIAS_INK} strokeWidth="2.2" />
          <path d="M228 178 L256 178 M234 166 L250 190 M250 166 L234 190" stroke="#F472B6" strokeWidth="1.6" />
          <circle cx="238" cy="173" r="3" fill="#FFFFFF" />
        </g>

        <g className="orias-bone-snap" style={pivotStyle(242, 178)}>
          <OriasSparkle cx={242} cy={178} r={24} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* SPOTLIGHT ENCORE SHOCKWAVE */}
      <g className="orias-bone-shock" style={pivotStyle(242, 178)}>
        <circle cx="242" cy="178" r="26" fill="none" stroke="#FFD426" strokeWidth="3" />
        <circle cx="242" cy="178" r="18" fill="none" stroke="#F472B6" strokeWidth="2.2" strokeDasharray="5 4" />
      </g>

      {/* DANCING MUSICAL NOTES EXPLOSION (Soar Skyward on Panggung!) */}
      <g className="orias-bone-target" style={pivotStyle(248, 138)}>
        {/* Eighth Note #1 */}
        <path d="M232 146 L232 124 L246 120 L246 142" fill="none" stroke={ORIAS_INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M232 146 L232 124 L246 120 L246 142" fill="none" stroke="#FFD426" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="228" cy="147" r="4.8" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.6" />
        <circle cx="242" cy="143" r="4.8" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" />
        {/* Single Note #2 */}
        <path d="M266 138 L266 118 L274 122" fill="none" stroke={ORIAS_INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="262" cy="139" r="4.5" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.6" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING SPOTLIGHT STAR RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="20" fill="none" stroke="#FFD426" strokeWidth="2" strokeDasharray="4 5" />
        <OriasSparkle cx={224} cy={178} r={8.5} fill="#F472B6" stroke={ORIAS_INK} strokeWidth={1.1} />
      </g>

      <OriasSparkle cx={48} cy={96} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={104} r={7} fill="#F472B6" stroke="#9D174D" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
