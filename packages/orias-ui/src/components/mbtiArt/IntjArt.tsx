import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * INTJ — Sang Arsitek (Analis · Ungu)
 * Rigged Skeleton: Waist breathing/lean, articulated chin-thinking left arm,
 * conducting right arm synchronized with floating holographic strategy board &
 * checkmate-moving Crystal King, cursor-tracking violet eyes & natural blink.
 */
export function IntjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="intj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-coat`} x1="88" y1="150" x2="205" y2="305" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D44EA" />
          <stop offset="55%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#2E1065" />
        </linearGradient>
        <linearGradient id={`${uid}-coat-hi`} x1="92" y1="152" x2="155" y2="265" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="125" y1="68" x2="180" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0E5" />
          <stop offset="72%" stopColor="#F5D3BE" />
          <stop offset="100%" stopColor="#E6B89C" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="104" y1="36" x2="196" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#43306B" />
          <stop offset="55%" stopColor="#2A1C4B" />
          <stop offset="100%" stopColor="#1A1130" />
        </linearGradient>
        <linearGradient id={`${uid}-board`} x1="176" y1="205" x2="292" y2="246" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="55%" stopColor="#DDD6FE" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </linearGradient>
        <linearGradient id={`${uid}-crystal`} x1="210" y1="150" x2="262" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#6D44EA" />
        </linearGradient>
      </defs>

      {/* Atmospheric Orias Crystal Backdrop */}
      <circle cx="152" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <circle
        cx="154"
        cy="172"
        r="102"
        fill="none"
        stroke="#8B5CF6"
        strokeOpacity="0.22"
        strokeWidth="1.4"
        strokeDasharray="6 6"
      />
      <path
        d="M52 132 Q95 96 154 96 Q220 96 266 138"
        fill="none"
        stroke="#A78BFA"
        strokeOpacity="0.26"
        strokeWidth="1.2"
      />
      <g className="orias-bone-shadow" style={pivotStyle(148, 350)}>
        <GroundShadow cx={148} cy={350} rx={78} ry={13} tint="#2E1065" />
      </g>

      {/* Grounded Lower Body: Tailored Trousers & Boots */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Coat Back Hem (Behind Legs) */}
        <path
          d="M108 242 L94 304 C118 312 172 312 196 300 L184 242 Z"
          fill="#240E4E"
        />
        {/* Back/Right Leg */}
        <path d="M150 264 L178 264 L182 326 L157 328 Z" fill="#1E1B33" />
        {/* Front/Left Leg */}
        <path d="M114 264 L148 264 L144 330 L118 330 Z" fill="#2A2545" />
        <path d="M130 274 L128 320" stroke="#4C4473" strokeWidth="1.3" strokeLinecap="round" />

        {/* Right Boot */}
        <path d="M156 322 L183 321 L188 338 C196 341 200 347 195 350 L155 350 Z" fill="#1A1429" />
        <path d="M156 346 L195 346" stroke="#7C3AED" strokeWidth="2.4" />
        {/* Left Boot */}
        <path d="M116 324 L145 324 L146 340 C152 344 155 350 148 352 L111 352 C108 349 110 342 115 338 Z" fill="#241B3D" />
        <path d="M112 348 L150 348" stroke="#8B5CF6" strokeWidth="2.4" />
        <rect x="122" y="332" width="11" height="4" rx="1.5" fill="#FFD426" strokeWidth="1" />
        <rect x="163" y="330" width="10" height="4" rx="1.5" fill="#FFD426" strokeWidth="1" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 148, 252) */}
      <g className="orias-bone-torso" style={pivotStyle(148, 252)}>
        {/* Right Conducting Arm — Upper Sleeve (Shoulder Pivot 176, 174) */}
        <g className="orias-bone-arm-r" style={pivotStyle(176, 174)}>
          <path
            d="M174 166 C194 176 206 196 212 220 L194 226 C188 208 176 196 164 188 Z"
            fill="#3B167A"
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M194 222 L213 217 L216 227 L197 232 Z"
            fill="#2E1065"
            stroke={ORIAS_INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="208" cy="224" r="2.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="0.9" />
        </g>

          {/* Torso: Turtleneck + Structured High-Collar Trench Coat */}
          <g>
            <path
              d="M126 146 L168 146 L172 246 L122 246 Z"
              fill="#22193A"
              stroke={ORIAS_INK}
              strokeWidth="2"
            />
            <path d="M134 150 L162 150" stroke="#7C5AF0" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M135 156 L161 156" stroke="#7C5AF0" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />

            {/* Coat Left Panel */}
            <path
              d="M114 156 C100 162 94 176 94 196 L88 288 C108 296 128 298 144 294 L145 210 L132 156 Z"
              fill={`url(#${uid}-coat-hi)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Coat Right Panel */}
            <path
              d="M154 156 L174 158 C185 166 190 182 190 202 L195 288 C178 296 160 297 146 294 L145 210 Z"
              fill={`url(#${uid}-coat)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />

            <path d="M102 184 L96 284" stroke="#A78BFA" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M174 226 L181 286" stroke="#1E0B42" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />

            {/* High Dramatic Trench Collar */}
            <path
              d="M118 144 L132 168 L112 178 L106 154 Z"
              fill="#7C5AF0"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M174 144 L158 168 L180 176 L184 153 Z"
              fill="#5B21B6"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Wide Lapels */}
            <path
              d="M112 178 L144 214 L130 222 L106 194 Z"
              fill="#8B5CF6"
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M179 176 L146 214 L161 221 L182 194 Z"
              fill="#6D28D9"
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />

            {/* Epaulettes */}
            <path d="M98 162 L117 156 L119 164 L100 170 Z" fill="#4C1D95" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="114" cy="161" r="2.2" fill="#FFD426" />
            <path d="M170 156 L186 162 L184 170 L168 164 Z" fill="#3B167A" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="173" cy="161" r="2.2" fill="#FFD426" />

            {/* Trench Waist Belt & Golden Buckle */}
            <path
              d="M95 232 C122 238 164 238 190 231 L190 245 C164 252 122 252 94 246 Z"
              fill="#26104C"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x="136" y="232" width="19" height="16" rx="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" />
            <rect x="141" y="236" width="9" height="8" rx="1.5" fill="#26104C" />
            <circle cx="127" cy="216" r="2.7" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
            <circle cx="163" cy="216" r="2.7" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
            <circle cx="127" cy="264" r="2.7" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
            <circle cx="163" cy="264" r="2.7" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
          </g>

          {/* Neck Base */}
          <path
            d="M138 134 L158 134 L159 154 C153 158 143 158 137 154 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2"
          />
          <path d="M139 135 Q148 147 158 140 L158 134 L139 134 Z" fill="#C98F73" opacity="0.55" />

          {/* ARTICULATED HEAD (Neck Pivot 148, 142) */}
          <g className="orias-bone-head" style={pivotStyle(148, 142)}>
            {/* Back Hair Volume (Secondary Follow-Through) */}
            <g className="orias-bone-hair" style={pivotStyle(148, 96)}>
              <path
                d="M108 86 C100 105 102 126 112 136 L186 134 C194 122 195 102 186 84 Z"
                fill="#1E1338"
                stroke={ORIAS_INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </g>

              {/* Left Ear */}
              <path
                d="M111 98 C104 98 103 113 111 116"
                fill="#F2C8AF"
                stroke={ORIAS_INK}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M108 104 C107 107 108 110 110 111" stroke="#C98F73" strokeWidth="1.3" strokeLinecap="round" fill="none" />

              {/* Face Base */}
              <path
                d="M114 76 C114 54 182 54 184 78 C186 102 184 118 175 130 C166 141 154 144 146 143 C132 142 117 131 113 114 C111 103 112 88 114 76 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="M115 96 C115 119 128 138 148 141 C132 141 118 131 114 114 Z"
                fill="#DFAD92"
                opacity="0.48"
              />
              <path
                d="M158 99 L162 111 L155 113"
                fill="none"
                stroke="#B57B62"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Eyes with Natural Blink + Fluid Gaze Tracking */}
              <g className="orias-bone-blink" style={pivotStyle(152, 102)}>
                {/* Left Eye */}
                <g>
                  <path d="M126 98 Q135 94 144 98 Q143 108 135 108 Q127 108 126 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                  <g className="orias-bone-eyes">
                    <ellipse cx="136.5" cy="102" rx="4.4" ry="4.8" fill="#4C1D95" />
                    <circle cx="137.3" cy="102.4" r="2.1" fill="#1A1429" />
                    <circle cx="134.8" cy="99.6" r="1.6" fill="#FFFFFF" />
                    <circle cx="139" cy="104.6" r="0.9" fill="#C4B5FD" />
                  </g>
                  <path d="M124 97 Q135 92 145 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
                </g>
                {/* Right Eye */}
                <g>
                  <path d="M159 98 Q168 94 176 98 Q175 107 167 107 Q160 107 159 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                  <g className="orias-bone-eyes">
                    <ellipse cx="168.5" cy="101.8" rx="4.2" ry="4.6" fill="#4C1D95" />
                    <circle cx="169.3" cy="102.2" r="2.0" fill="#1A1429" />
                    <circle cx="166.8" cy="99.4" r="1.5" fill="#FFFFFF" />
                    <circle cx="170.8" cy="104.2" r="0.9" fill="#C4B5FD" />
                  </g>
                  <path d="M158 97 Q168 92 177 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
                </g>
              </g>

              {/* Expressive Analytical Eyebrows */}
              <g className="orias-bone-brows" style={pivotStyle(152, 89)}>
                <path d="M124 88 L145 92" stroke="#1E1338" strokeWidth="2.7" strokeLinecap="round" />
                <path d="M157 92 L177 86" stroke="#1E1338" strokeWidth="2.7" strokeLinecap="round" />
              </g>

              {/* Subtle Poised Smirk */}
              <path
                d="M143 124 Q154 126 163 121"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M150 128 Q154 130 158 128" fill="none" stroke="#C98F73" strokeWidth="1.2" strokeLinecap="round" />

              {/* Sculpted Layered Hair */}
              <g>
                <path
                  d="M111 98 C101 82 103 55 122 44 C139 34 168 35 184 48 C196 58 198 78 189 96 C188 81 180 71 168 68 C160 76 150 82 136 83 C142 76 144 70 143 66 C130 72 121 82 118 96 Z"
                  fill={`url(#${uid}-hair)`}
                  stroke={ORIAS_INK}
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M148 56 C161 59 175 68 182 82 C170 76 158 75 144 77 Z"
                  fill="#35245E"
                  stroke={ORIAS_INK}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M121 54 C136 45 158 45 174 54"
                  fill="none"
                  stroke="#A78BFA"
                  strokeOpacity="0.65"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M116 66 C125 60 135 58 144 59"
                  fill="none"
                  stroke="#C4B5FD"
                  strokeOpacity="0.5"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>
            </g>

          {/* Left Arm Bent Upward — Contemplative Chin Gesture (Shoulder Pivot 108, 178) */}
          <g className="orias-bone-arm-l" style={pivotStyle(108, 178)}>
            <path
              d="M104 176 C84 192 84 218 100 226 C113 232 132 204 142 162 L127 156 C120 183 112 200 106 202 C104 198 107 186 114 176 Z"
              fill={`url(#${uid}-coat-hi)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M127 152 L143 158 L140 168 L124 162 Z"
              fill="#2E1065"
              stroke={ORIAS_INK}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M131 153 C131 144 137 137 146 136 C152 136 155 140 151 143 L145 144 C149 147 149 152 143 155 L133 157 Z"
              fill={`url(#${uid}-skin)`}
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path d="M138 147 L146 146" stroke="#C98F73" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Floating Holographic Crystal Strategy Board & Checkmate Crystal King */}
          <g className="orias-bone-prop" style={pivotStyle(242, 226)}>
              <ellipse cx="242" cy="238" rx="48" ry="12" fill="#7C3AED" opacity="0.18" />
              <polygon
                points="192,226 244,205 294,224 242,246"
                fill={`url(#${uid}-board)`}
                stroke={ORIAS_INK}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <polygon
                points="192,226 242,246 242,253 192,233"
                fill="#7C5AF0"
                stroke={ORIAS_INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <polygon
                points="294,224 242,246 242,253 294,231"
                fill="#4C1D95"
                stroke={ORIAS_INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M218 215 L268 235 M205 220 L255 240 M231 210 L281 230 M216 236 L268 214 M229 241 L281 219"
                stroke="#7C3AED"
                strokeOpacity="0.4"
                strokeWidth="1.1"
              />
              <path
                d="M222 214 Q244 176 266 208"
                fill="none"
                stroke="#FFD426"
                strokeWidth="2"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />

              {/* Animated Checkmate Crystal King Piece */}
              <g className="orias-bone-sub" style={pivotStyle(242, 212)}>
                <path
                  d="M242 180 L251 215 L233 215 Z"
                  fill={`url(#${uid}-crystal)`}
                  stroke={ORIAS_INK}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="242" cy="176" r="5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
                <path d="M242 167 L242 172 M239 169.5 L245 169.5" stroke={ORIAS_INK} strokeWidth="1.4" strokeLinecap="round" />
              </g>

              {/* Secondary Pawns */}
              <g>
                <path d="M218 205 L224 222 L212 222 Z" fill="#6D44EA" stroke={ORIAS_INK} strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="218" cy="202" r="3.4" fill="#C4B5FD" stroke={ORIAS_INK} strokeWidth="1.4" />
              </g>
              <g>
                <path d="M268 202 L274 219 L262 219 Z" fill="#49A6F2" stroke={ORIAS_INK} strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="268" cy="199" r="3.4" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
              </g>
          </g>

          {/* Poised Conducting Hand Beneath Floating Strategy Board (Locked to Right Shoulder Pivot 176, 174) */}
          <g className="orias-bone-arm-r" style={pivotStyle(176, 174)}>
            <ellipse cx="226" cy="252" rx="16" ry="5" fill="none" stroke="#A78BFA" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.72" />
            <path
              d="M202 230 C210 230 220 234 229 240 C232 242 230 247 224 246 L217 244 L224 249 C226 252 222 255 216 253 L203 246 C198 243 198 234 202 230 Z"
              fill={`url(#${uid}-skin)`}
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
      </g>

      {/* Orias Signature Sparkles & Crystal Motes */}
      <OriasSparkle cx={246} cy={146} r={9} className="orias-mbti-twinkle" />
      <OriasSparkle cx={72} cy={104} r={7} fill="#93D2FF" stroke="#5227CC" />
      <OriasSparkle cx={276} cy={176} r={5.5} fill="#FFFFFF" stroke="#6D44EA" />
      <circle cx="88" cy="144" r="3" fill="#C4B5FD" />
      <circle cx="222" cy="166" r="2.5" fill="#FFD426" />
    </g>
  );
}
