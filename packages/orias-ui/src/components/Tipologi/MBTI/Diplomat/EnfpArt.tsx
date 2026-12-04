import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ENFP — Sang Juru Kampanye (Diplomat · Vibrant Mint-Lime & Sunny Citrine)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with bouncy emerald Twintails & Twin Golden Star Clips ('P' energetic!)
 * - Cropped mint-porcelain jacket, teal overalls & sunny Citrine flowing ribbon scarf
 * - Sparkling joy eyes crossfading to ecstatic happy crescents (^ ^) + outward confetti halo ('E' extrovert!)
 * - 4-phase "Konfeti" choreography: deep playful squash -> joyful airborne hop waving Confetti Star-Wand
 *   -> explosive multi-color Confetti & Ribbon Burst + starburst shockwave -> elastic landing
 */
export function EnfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="enfp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="48%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.3" />
          <stop offset="80%" stopColor="#FEF08A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="96" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F7FDF9" />
          <stop offset="88%" stopColor="#E4F5EC" />
          <stop offset="100%" stopColor="#CEE8DC" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFFAF4" />
          <stop offset="100%" stopColor="#D1EBDF" />
        </linearGradient>

        {/* Vibrant Mint-Lime Emerald Palette (Diplomat Hijau) */}
        <linearGradient id={`${uid}-jacket`} x1="76" y1="180" x2="184" y2="274" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="50%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>

        <linearGradient id={`${uid}-overalls`} x1="94" y1="210" x2="162" y2="324" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="55%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="56" y1="68" x2="202" y2="186" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="52%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>

        <radialGradient id={`${uid}-wand-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="40%" stopColor="#FFD426" stopOpacity="0.78" />
          <stop offset="74%" stopColor="#34D399" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: JOYFUL CONFETTI BACKDROP */}
      <circle cx="146" cy="194" r="134" fill={`url(#${uid}-aura)`} />
      <path d="M36 218 Q32 142 86 96 M214 90 Q276 124 278 190" fill="none" stroke="#34D399" strokeOpacity="0.3" strokeWidth="1.8" strokeDasharray="5 7" strokeLinecap="round" />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={68} ry={12} tint="#065F46" />
        <ellipse cx="128" cy="348" rx="58" ry="10" fill="none" stroke="#22C55E" strokeOpacity="0.32" strokeWidth="1.3" strokeDasharray="4 6" />
      </g>

      {/* LAYER 2: PORCELAIN CAMPAIGNER DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* OUTWARD CONFETTI STAR HALO ('E' Extrovert Joy!) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="64" fill="none" stroke="#FFD426" strokeOpacity="0.54" strokeWidth="1.4" strokeDasharray="3 8" />
          <OriasSparkle cx={64} cy={112} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={192} cy={146} r={7} fill="#F472B6" stroke={ORIAS_INK} strokeWidth={1.1} />
          <circle cx="128" cy="68" r="4.5" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1.2" />
        </g>

        {/* CHUNKY MINT-WHITE PORCELAIN SNEAKERS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M104 320 L124 320 L123 340 L98 341 C97 335 100 326 104 320 Z" fill="#10B981" />
          <rect x="97" y="337" width="27" height="7" rx="3" fill="#FFFFFF" />
          <line x1="106" y1="328" x2="119" y2="328" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />

          <path d="M132 320 L152 320 C156 326 159 335 158 341 L133 340 Z" fill="#059669" />
          <rect x="132" y="337" width="27" height="7" rx="3" fill="#FFFFFF" />
          <line x1="137" y1="328" x2="150" y2="328" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* ARTICULATED TORSO: CROPPED MINT JACKET, TEAL OVERALLS & SUNNY SCARF */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Porcelain Inner Tee + Playful Teal Overalls */}
            <path d="M94 182 L162 182 L166 318 C142 324 114 324 90 318 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M98 220 L158 220 L166 318 C142 324 114 324 90 318 Z" fill={`url(#${uid}-overalls)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            {/* Overall Straps & Golden Star Buttons */}
            <rect x="104" y="186" width="9" height="36" fill="#0F766E" stroke={ORIAS_INK} strokeWidth="1.7" />
            <rect x="143" y="186" width="9" height="36" fill="#0F766E" stroke={ORIAS_INK} strokeWidth="1.7" />
            <circle cx="108.5" cy="224" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
            <circle cx="147.5" cy="224" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
            {/* Front Bib Pocket */}
            <rect x="114" y="236" width="28" height="22" rx="6" fill="#2DD4BF" stroke={ORIAS_INK} strokeWidth="1.8" />
            <OriasSparkle cx={128} cy={247} r={6.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />

            {/* Cropped Bouncy Mint Jacket Wings */}
            <path d="M94 182 L76 190 L68 258 L98 264 L102 214 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M162 182 L180 190 L188 258 L158 264 L154 214 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M78 198 L74 252" stroke="#D1FAE5" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />

            {/* Sunny Citrine Flowing Scarf */}
            <path
              d="M90 176 Q128 196 166 176 C172 186 170 202 156 208 Q128 218 100 208 C86 202 84 186 90 176 Z"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M142 204 L160 202 L172 246 L154 250 Z" fill="#FDE047" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
          </g>

          {/* OUTWARD STAR SCARF PIN ('E' Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 198)}>
            <OriasSparkle cx={128} cy={198} r={9.5} fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth={1.5} />
          </g>

          {/* LAYER 3: SCULPTURAL PORCELAIN HEAD & BOUNCY TWINTAILS */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Bouncy Swishing Twintails (Phase-Lagged Secondary Motion!) */}
            <g className="orias-bone-hair" style={pivotStyle(128, 114)}>
              <path
                d="M90 100 C60 94 42 118 46 150 C48 168 62 178 56 194 C78 190 92 168 92 138 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M166 100 C196 94 214 118 210 150 C208 168 194 178 200 194 C178 190 164 168 164 138 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path d="M56 144 C58 128 66 116 78 112" fill="none" stroke="#6EE7B7" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M200 144 C198 128 190 116 178 112" fill="none" stroke="#6EE7B7" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Porcelain Face */}
            <path
              d="M88 130 C88 96 168 96 168 130 C168 159 154 176 128 178 C102 176 88 159 88 130 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 140 C91 161 105 174 128 176 C109 175 95 163 90 140 Z" fill="#B9DFCE" opacity="0.45" />
            <ellipse cx="99" cy="152" rx="7.2" ry="3.8" fill="#FB7185" opacity="0.52" />
            <ellipse cx="157" cy="152" rx="7.2" ry="3.8" fill="#FB7185" opacity="0.52" />

            {/* SPARKLING JOY EYES (Crossfade to Ecstatic Happy Crescents ^ ^!) */}
            <g className="orias-bone-eyes-open">
              <g className="orias-bone-blink" style={pivotStyle(128, 138)}>
                <g>
                  <ellipse cx="110" cy="138" rx="9.6" ry="10.6" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="110" cy="141.5" rx="5.6" ry="3.6" fill="#22C55E" opacity="0.9" />
                    <ellipse cx="110" cy="142.5" rx="3.8" ry="2.1" fill="#FFD426" opacity="0.95" />
                    <OriasSparkle cx={107} cy={134} r={5.2} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
                <g>
                  <ellipse cx="146" cy="138" rx="9.6" ry="10.6" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="146" cy="141.5" rx="5.6" ry="3.6" fill="#22C55E" opacity="0.9" />
                    <ellipse cx="146" cy="142.5" rx="3.8" ry="2.1" fill="#FFD426" opacity="0.95" />
                    <OriasSparkle cx={143} cy={134} r={5.2} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
              </g>
            </g>

            <g className="orias-bone-eyes-happy">
              <path d="M99 140 Q110 127 121 140" fill="none" stroke={ORIAS_INK} strokeWidth="3.1" strokeLinecap="round" />
              <path d="M135 140 Q146 127 157 140" fill="none" stroke={ORIAS_INK} strokeWidth="3.1" strokeLinecap="round" />
            </g>

            <g className="orias-bone-brows" style={pivotStyle(128, 120)}>
              <path d="M100 121 Q110 115 119 120" fill="none" stroke="#064E3B" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M137 120 Q146 115 156 121" fill="none" stroke="#064E3B" strokeWidth="2.3" strokeLinecap="round" />
            </g>

            {/* Big Joyful Open Laugh */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path d="M117 156 Q128 171 139 156 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
              <path d="M119 157 Q128 161 137 157" fill="#FFFFFF" />
            </g>

            {/* PLAYFUL FLUFFY EMERALD BANGS + TWIN GOLDEN STAR HAIR CLIPS ('P'!) */}
            <path
              d="M84 126 C80 90 98 68 128 66 C158 68 176 90 172 126 C166 110 156 102 144 100 L135 114 L126 100 L114 114 L110 100 C98 102 89 110 84 126 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M102 80 Q128 72 154 80" fill="none" stroke="#A7F3D0" strokeOpacity="0.65" strokeWidth="2.8" strokeLinecap="round" />
            {/* Twin Iconic Golden Star Hair Clips */}
            <OriasSparkle cx={88} cy={98} r={11} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.6} />
            <OriasSparkle cx={168} cy={98} r={11} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.6} />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(50, 218)}>
            <circle cx="72" cy="220" r="2.2" fill="#FFD426" opacity="0.82" />
            <path
              d="M40 210 C46 203 58 205 61 213 C64 221 57 230 47 231 C38 232 33 223 36 214 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <OriasSparkle cx={48} cy={220} r={5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={0.9} />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(212, 218)}>
            <circle cx="192" cy="220" r="2.2" fill="#FFD426" opacity="0.82" />
            <path
              d="M204 211 C212 206 224 209 226 217 C228 225 220 232 210 232 C201 231 198 223 201 215 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>

      {/* LAYER 5: CONFETTI STAR-WAND & EXPLOSIVE RIBBON BURST */}
      <g className="orias-bone-hero" style={pivotStyle(242, 206)}>
        <g className="orias-bone-flash">
          <circle cx="246" cy="150" r="38" fill={`url(#${uid}-wand-glow)`} />
        </g>
        <g transform="rotate(14 242 206)">
          <line x1="242" y1="234" x2="242" y2="152" stroke="#FFFBEB" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="242" y1="234" x2="242" y2="152" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
          {/* Flowing Colorful Ribbons */}
          <path d="M242 166 C226 176 222 194 234 206" fill="none" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
          <path d="M242 166 C258 174 262 192 250 204" fill="none" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
          {/* Radiant 5-Point Star Head */}
          <polygon
            points="242,124 249,141 267,142 253,153 257,170 242,160 227,170 231,153 217,142 235,141"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="242" cy="149" r="5" fill="#FFFBEB" />
        </g>

        <g className="orias-bone-snap" style={pivotStyle(248, 146)}>
          <OriasSparkle cx={248} cy={146} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* CONFETTI STARBURST SHOCKWAVE */}
      <g className="orias-bone-shock" style={pivotStyle(248, 148)}>
        <circle cx="248" cy="148" r="24" fill="none" stroke="#FFD426" strokeWidth="2.8" />
        <circle cx="248" cy="148" r="16" fill="none" stroke="#F472B6" strokeWidth="2.2" strokeDasharray="4 4" />
      </g>

      {/* EXPLOSIVE CONFETTI & RIBBON CLUSTER (Shoots Upward on Konfeti!) */}
      <g className="orias-bone-target" style={pivotStyle(248, 148)}>
        <rect x="224" y="122" width="9" height="9" rx="2" transform="rotate(24 228 126)" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.3" />
        <rect x="262" y="126" width="9" height="9" rx="2" transform="rotate(-18 266 130)" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1.3" />
        <OriasSparkle cx={246} cy={112} r={9} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        <circle cx="222" cy="154" r="4.5" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.2" />
        <circle cx="274" cy="150" r="4.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING CONFETTI STAR RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="19" fill="none" stroke="#22C55E" strokeWidth="1.8" strokeDasharray="4 5" />
        <OriasSparkle cx={224} cy={178} r={8.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
      </g>

      <OriasSparkle cx={48} cy={92} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={104} r={6.5} fill="#F472B6" stroke="#9D174D" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
