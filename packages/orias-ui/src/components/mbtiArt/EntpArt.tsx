import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ENTP — Sang Pendebat (Analis · Ungu)
 * Fluid Rig: Modern violet waistcoat over rolled white shirt & loose magenta-violet tie,
 * spiky dynamic hair, sleek half-rim glasses, witty smirk, expressive debating hand,
 * and glowing Prism Idea Card with levitating Eureka spark orb.
 */
export function EntpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="entp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#F3E8FF" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#C084FC" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-eureka-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#E879F9" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-vest`} x1="120" y1="156" x2="196" y2="254" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="55%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="126" y1="68" x2="188" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF1E6" />
          <stop offset="72%" stopColor="#F4D0B8" />
          <stop offset="100%" stopColor="#E1AF90" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="108" y1="30" x2="202" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D3BB5" />
          <stop offset="55%" stopColor="#4C2A85" />
          <stop offset="100%" stopColor="#2B1554" />
        </linearGradient>
      </defs>

      {/* Atmospheric Kinetic Debate Backdrop */}
      <circle cx="158" cy="180" r="132" fill={`url(#${uid}-aura)`} />
      <path d="M58 194 Q48 134 94 94" fill="none" stroke="#C084FC" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="7 7" strokeLinecap="round" />
      <path d="M250 104 Q276 150 264 206" fill="none" stroke="#E879F9" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
      <g className="orias-bone-shadow" style={pivotStyle(156, 350)}>
        <GroundShadow cx={156} cy={350} rx={78} ry={13} tint="#4C1D95" />
      </g>

      {/* Grounded Lower Body: Slim Dark-Violet Denim & Smart Loafers */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M122 254 L154 256 L144 326 L116 324 Z" fill="#312352" />
        <path d="M158 256 L190 254 L198 324 L170 326 Z" fill="#261A42" />
        <path d="M136 268 L131 318" stroke="#5B4491" strokeWidth="1.4" strokeLinecap="round" />

        {/* Smart Loafers */}
        <path d="M114 322 L144 322 L144 342 C148 346 146 351 138 351 L104 351 C102 346 108 336 114 332 Z" fill="#4C1D95" />
        <path d="M105 346 L144 346" stroke="#E9D5FF" strokeWidth="2.2" />
        <rect x="118" y="332" width="12" height="4" rx="1.5" fill="#E9D5FF" strokeWidth="1" />

        <path d="M170 322 L199 322 L205 334 C212 338 214 346 209 351 L169 351 Z" fill="#3B1478" />
        <path d="M169 346 L210 346" stroke="#E9D5FF" strokeWidth="2.2" />
        <rect x="180" y="332" width="12" height="4" rx="1.5" fill="#E9D5FF" strokeWidth="1" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 156, 250) */}
      <g className="orias-bone-torso" style={pivotStyle(156, 250)}>
        {/* Right Arm Gesturing Playfully Outward ("Gotcha!" Debate Point) (Shoulder Pivot 120, 170) */}
        <g className="orias-bone-arm-r" style={pivotStyle(120, 170)}>
          {/* Rolled White Shirt Sleeve */}
          <path
            d="M118 164 C96 174 80 186 68 192 L76 210 C94 204 112 194 126 184 Z"
            fill="#FFFFFF"
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M80 185 L88 205 L78 210 L70 190 Z" fill="#EDE9FE" stroke={ORIAS_INK} strokeWidth="1.7" />
          {/* Expressive Open-Palm / Index Point Hand */}
          <path
            d="M72 192 L52 186 C48 185 46 190 50 193 L62 198 C57 202 58 210 66 211 L78 208 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M68 192 L65 182 C64 178 70 178 72 182 L75 192 Z" fill={`url(#${uid}-skin)`} stroke={ORIAS_INK} strokeWidth="1.7" />
        </g>

        {/* Torso: Crisp White Shirt + Modern Violet Waistcoat + Loose Playful Tie */}
        <g>
          <path d="M126 154 L186 154 L188 250 L124 250 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Modern Waistcoat */}
          <path
            d="M124 158 C132 156 138 156 144 158 L156 198 L168 158 C174 156 182 156 188 158 C192 178 193 220 192 252 L168 258 L156 248 L144 258 L120 252 C119 220 120 178 124 158 Z"
            fill={`url(#${uid}-vest)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Open Collar & Playfully Loose Magenta-Violet Tie */}
          <path d="M140 148 L156 164 L142 170 L134 156 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M172 148 L156 164 L170 170 L178 156 Z" fill="#F5F3FF" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path
            d="M153 163 L161 163 L168 198 L160 208 L154 196 Z"
            fill="#E879F9"
            stroke={ORIAS_INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="156" cy="214" r="2.5" fill="#E9D5FF" stroke={ORIAS_INK} strokeWidth="1.1" />
          <circle cx="156" cy="230" r="2.5" fill="#E9D5FF" stroke={ORIAS_INK} strokeWidth="1.1" />
          {/* Belt */}
          <rect x="122" y="252" width="68" height="8" rx="2" fill="#1F1638" stroke={ORIAS_INK} strokeWidth="1.7" />
          <rect x="150" y="251" width="12" height="10" rx="2" fill="#E9D5FF" stroke={ORIAS_INK} strokeWidth="1.4" />
        </g>

        {/* Left Arm Presenting Prism Argument Card (Shoulder Pivot 188, 170) */}
        <g className="orias-bone-arm-l" style={pivotStyle(188, 170)}>
          <path
            d="M188 164 C208 176 220 194 228 190 L234 208 C216 214 198 202 184 186 Z"
            fill="#FFFFFF"
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M216 188 L226 208 L235 204 L225 184 Z" fill="#EDE9FE" stroke={ORIAS_INK} strokeWidth="1.7" />

          {/* Glowing Prism Argument Card */}
          <g transform="rotate(12 246 184)">
            <rect x="224" y="156" width="44" height="58" rx="8" fill="#FAF5FF" stroke={ORIAS_INK} strokeWidth="2.1" />
            <rect x="230" y="162" width="32" height="46" rx="4" fill="#EDE9FE" stroke="#8B5CF6" strokeWidth="1.3" />
            <polygon points="246,170 256,185 246,200 236,185" fill="#E879F9" stroke={ORIAS_INK} strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="246,170 256,185 246,185" fill="#FFD426" />
          </g>

          {/* Hand Gripping Card */}
          <path
            d="M224 194 C228 188 238 189 241 195 C243 200 239 207 231 207 L223 204 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Floating Eureka Idea Spark Orb Above Argument Card */}
        <g className="orias-bone-prop" style={pivotStyle(248, 128)}>
          <circle cx="248" cy="128" r="24" fill={`url(#${uid}-eureka-glow)`} className="orias-bone-glow" style={pivotStyle(248, 128)} />
          <g className="orias-bone-sub" style={pivotStyle(248, 128)}>
            <circle cx="248" cy="126" r="11" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.8" />
            <path d="M244 136 L252 136 L251 142 L245 142 Z" fill="#94A3B8" stroke={ORIAS_INK} strokeWidth="1.5" />
            <path d="M248 120 L245 127 L249 127 L247 132" fill="none" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* Neck */}
        <path
          d="M146 134 L166 134 L167 154 C161 158 151 158 145 154 Z"
          fill={`url(#${uid}-skin)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
        />
        <path d="M147 135 Q156 146 166 140 L166 134 L147 134 Z" fill="#C98F73" opacity="0.48" />

        {/* ARTICULATED HEAD (Neck Pivot 156, 142) */}
        <g className="orias-bone-head" style={pivotStyle(156, 142)}>
          <path d="M119 98 C112 98 112 112 119 115" fill="#EFC3A8" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M193 98 C200 98 200 112 193 115" fill="#E8BA9D" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />

          {/* Face */}
          <path
            d="M121 76 C121 53 190 53 192 78 C193 102 190 120 179 131 C169 140 156 143 145 140 C131 136 121 122 120 103 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M158 99 L162 110 L155 112" fill="none" stroke="#B57B62" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Clever Sparkly Violet Eyes */}
          <g className="orias-bone-blink" style={pivotStyle(156, 101)}>
            <g>
              <path d="M131 98 Q140 93 149 98 Q148 108 140 108 Q132 108 131 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="141" cy="101.8" rx="4.4" ry="4.7" fill="#7C3AED" />
                <circle cx="141.5" cy="102" r="2.1" fill="#1A1429" />
                <circle cx="139.2" cy="99.4" r="1.6" fill="#FFFFFF" />
              </g>
              <path d="M130 97 Q140 91 150 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
            </g>
            <g>
              <path d="M163 98 Q172 93 181 98 Q180 108 172 108 Q164 108 163 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="173" cy="101.8" rx="4.4" ry="4.7" fill="#7C3AED" />
                <circle cx="173.5" cy="102" r="2.1" fill="#1A1429" />
                <circle cx="171.2" cy="99.4" r="1.6" fill="#FFFFFF" />
              </g>
              <path d="M162 97 Q172 91 182 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>

          {/* Playful Asymmetric Debater Brows */}
          <g className="orias-bone-brows" style={pivotStyle(156, 85)}>
            <path d="M129 87 Q139 83 149 87" fill="none" stroke="#2B1554" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M163 85 Q173 78 184 82" fill="none" stroke="#2B1554" strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Sleek Modern Half-Rim Glasses with Silky Glint */}
          <g>
            <path d="M126 93 L152 93 L151 108 Q139 111 127 108 Z" fill="#F3E8FF" fillOpacity="0.22" stroke="#C4B5FD" strokeWidth="1.2" />
            <path d="M160 93 L186 93 L185 108 Q173 111 161 108 Z" fill="#F3E8FF" fillOpacity="0.22" stroke="#C4B5FD" strokeWidth="1.2" />
            <path d="M124 93 L153 93 M159 93 L188 93" stroke="#2B1554" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M153 96 L159 96" stroke="#2B1554" strokeWidth="2.2" />
            <g className="orias-bone-glint">
              <path d="M132 96 L136 106" stroke="#FFFFFF" strokeOpacity="0.86" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M166 96 L170 106" stroke="#FFFFFF" strokeOpacity="0.86" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </g>

          {/* Witty Asymmetric Grin */}
          <g className="orias-bone-mouth" style={pivotStyle(158, 123)}>
            <path d="M145 123 Q158 128 173 118 C170 128 155 131 145 123 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          </g>

          {/* Dynamic Spiky-Swept Violet Hair */}
          <g className="orias-bone-hair" style={pivotStyle(156, 62)}>
            <path
              d="M118 94 C110 74 114 52 130 44 L126 32 L146 40 L158 26 L170 39 L188 32 L185 48 C198 54 202 72 193 92 C188 76 178 68 164 66 C152 72 138 74 126 78 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M134 52 Q158 43 182 52" fill="none" stroke="#E879F9" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={66} cy={138} r={8} className="orias-mbti-twinkle" />
      <OriasSparkle cx={274} cy={104} r={6.5} fill="#E879F9" stroke="#5B21B6" />
      <OriasSparkle cx={104} cy={72} r={5.5} fill="#FFFFFF" stroke="#7C3AED" />
    </g>
  );
}
