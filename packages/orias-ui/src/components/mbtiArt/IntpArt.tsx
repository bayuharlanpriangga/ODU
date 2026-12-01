import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * INTP — Sang Ahli Logika (Analis · Ungu)
 * Fluid Rig: Lavender-white open lab coat, tousled plum hair with trailing ponytail,
 * oversized round glasses with glint, contemplative chin hand, and raised glowing Erlenmeyer flask.
 */
export function IntpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="intp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#EDE9FE" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#A78BFA" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-elixir-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#93D2FF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-labcoat`} x1="100" y1="154" x2="210" y2="308" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#DDD6FE" />
        </linearGradient>
        <linearGradient id={`${uid}-sweater`} x1="126" y1="156" x2="186" y2="256" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="126" y1="68" x2="188" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF1E6" />
          <stop offset="72%" stopColor="#F4D3BE" />
          <stop offset="100%" stopColor="#E4B69A" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="96" y1="36" x2="196" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B3B8C" />
          <stop offset="58%" stopColor="#3B2463" />
          <stop offset="100%" stopColor="#241542" />
        </linearGradient>
        <linearGradient id={`${uid}-liquid`} x1="210" y1="142" x2="246" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="55%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>
      </defs>

      {/* Atmospheric Orbital Atom Backdrop */}
      <circle cx="158" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <ellipse
        cx="160"
        cy="168"
        rx="106"
        ry="46"
        transform="rotate(-22 160 168)"
        fill="none"
        stroke="#8B5CF6"
        strokeOpacity="0.2"
        strokeWidth="1.4"
        strokeDasharray="6 6"
      />
      <ellipse
        cx="160"
        cy="168"
        rx="106"
        ry="46"
        transform="rotate(24 160 168)"
        fill="none"
        stroke="#93D2FF"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />
      <g className="orias-bone-shadow" style={pivotStyle(156, 350)}>
        <GroundShadow cx={156} cy={350} rx={76} ry={13} tint="#3B2463" />
      </g>

      {/* Grounded Lower Body: Relaxed Plum Chinos & Violet-White Casual Sneakers */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Lab Coat Back Hem */}
        <path d="M114 242 L100 302 C126 310 182 310 206 300 L192 242 Z" fill="#DDD6FE" />
        {/* Legs */}
        <path d="M124 256 L154 256 L150 326 L124 326 Z" fill="#3D315B" />
        <path d="M158 256 L188 256 L192 326 L166 326 Z" fill="#30264A" />
        <path d="M138 268 L136 318" stroke="#6D5E96" strokeWidth="1.4" strokeLinecap="round" />

        {/* Left Sneaker */}
        <path d="M122 322 L151 322 L152 343 L112 345 C110 340 115 332 121 329 Z" fill="#7C3AED" />
        <path d="M112 343 L153 342 L153 351 L111 351 Z" fill="#FFFFFF" />
        <path d="M126 330 L144 330" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

        {/* Right Sneaker */}
        <path d="M166 322 L194 322 L201 334 C208 338 210 345 205 349 L165 349 Z" fill="#6D28D9" />
        <path d="M165 342 L206 342 L206 351 L165 351 Z" fill="#FFFFFF" />
        <path d="M174 330 L191 330" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 156, 250) */}
      <g className="orias-bone-torso" style={pivotStyle(156, 250)}>
        {/* Right Arm Raised Holding Glowing Erlenmeyer Flask (Shoulder Pivot 186, 174) */}
        <g className="orias-bone-arm-r" style={pivotStyle(186, 174)}>
          {/* Lab Coat Sleeve Reaching Upward */}
          <path
            d="M184 166 C204 172 222 186 232 162 L246 170 C234 198 210 202 184 188 Z"
            fill={`url(#${uid}-labcoat)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Sleeve Cuff */}
          <path d="M226 164 L244 173 L248 164 L230 156 Z" fill="#EDE9FE" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />

          {/* Glowing Aura Behind Flask */}
          <circle
            cx="244"
            cy="144"
            r="34"
            fill={`url(#${uid}-elixir-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(244, 144)}
          />

          {/* Erlenmeyer Flask with Bubbling Violet-Cyan Elixir */}
          <g transform="rotate(-10 244 146)">
            {/* Glass Body */}
            <path
              d="M237 116 L251 116 L251 132 L266 160 C268 165 264 169 258 169 L230 169 C224 169 220 165 222 160 L237 132 Z"
              fill="#FFFFFF"
              fillOpacity="0.86"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Glowing Liquid Inside */}
            <path
              d="M231 146 Q244 142 257 146 L264 160 C265 164 262 167 257 167 L231 167 C226 167 223 164 224 160 Z"
              fill={`url(#${uid}-liquid)`}
            />
            <path d="M231 146 Q244 143 257 146" fill="none" stroke="#EDE9FE" strokeWidth="1.6" strokeLinecap="round" />
            {/* Flask Rim */}
            <rect x="234" y="112" width="20" height="5" rx="2.5" fill="#E9D5FF" stroke={ORIAS_INK} strokeWidth="1.7" />
            {/* Glass Specular Highlight */}
            <path d="M231 154 L238 138" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          </g>

          {/* Rising Experiment Bubbles & Spark */}
          <g className="orias-bone-sub" style={pivotStyle(244, 114)}>
            <circle cx="242" cy="102" r="4.5" fill="#C4B5FD" stroke={ORIAS_INK} strokeWidth="1.3" />
            <circle cx="253" cy="92" r="3" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.1" />
            <circle cx="235" cy="90" r="2.3" fill="#FFD426" />
          </g>

          {/* Hand Gripping Flask Neck */}
          <path
            d="M229 156 C233 149 243 149 247 154 C250 158 247 166 239 167 L230 164 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </g>

        {/* Torso: Cozy Violet Sweater + Open Flowing Lab Coat */}
        <g>
          {/* Inner Violet Sweater */}
          <path
            d="M126 154 L186 154 L188 256 L124 256 Z"
            fill={`url(#${uid}-sweater)`}
            stroke={ORIAS_INK}
            strokeWidth="2.1"
          />
          {/* Subtle Knit Hem & Pocket Badge */}
          <path d="M125 246 L187 246" stroke="#C4B5FD" strokeOpacity="0.6" strokeWidth="2" />
          <polygon points="156,184 162,193 156,202 150,193" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />

          {/* Lab Coat Left Panel */}
          <path
            d="M116 156 C104 164 100 184 98 212 L94 294 C112 300 128 300 142 294 L144 214 L134 156 Z"
            fill={`url(#${uid}-labcoat)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Lab Coat Right Panel */}
          <path
            d="M178 156 L194 158 C202 168 206 186 208 212 L212 294 C196 300 180 300 168 294 L168 214 Z"
            fill={`url(#${uid}-labcoat)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Coat Lapels */}
          <path d="M126 154 L144 196 L124 192 L116 164 Z" fill="#EDE9FE" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M186 154 L168 196 L188 192 L196 164 Z" fill="#DDD6FE" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Lab Coat Pockets + Pens */}
          <rect x="104" y="242" width="26" height="24" rx="5" fill="#EDE9FE" stroke={ORIAS_INK} strokeWidth="1.7" />
          <line x1="112" y1="234" x2="112" y2="244" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="118" y1="236" x2="118" y2="244" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="180" y="242" width="24" height="24" rx="5" fill="#EDE9FE" stroke={ORIAS_INK} strokeWidth="1.7" />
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
          {/* Expressive High Ponytail (Silky Phase-Lagged Secondary Follow-Through!) */}
          <g className="orias-bone-hair" style={pivotStyle(114, 72)}>
            <path
              d="M116 66 C92 64 74 84 74 108 C74 122 82 132 72 146 C94 146 112 130 116 106 C118 92 120 78 116 66 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M84 104 C86 90 95 80 106 76" fill="none" stroke="#A78BFA" strokeOpacity="0.6" strokeWidth="2.4" strokeLinecap="round" />
            {/* Hair Tie */}
            <ellipse cx="114" cy="74" rx="6" ry="9" transform="rotate(-18 114 74)" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" />
          </g>

          {/* Left Ear + Cute Wireless Earbud Detail */}
          <path d="M120 98 C113 98 113 113 121 116" fill="#F0C6AC" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          <rect x="115" y="106" width="4" height="9" rx="2" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.2" />

          {/* Face Shape */}
          <path
            d="M122 76 C122 52 190 52 192 78 C194 102 191 120 180 131 C170 140 158 143 148 140 C134 136 123 122 121 104 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="136" cy="114" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.38" />
          <ellipse cx="180" cy="114" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.38" />
          <path d="M161 101 L164 110 L158 112" fill="none" stroke="#B57B62" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Curious Wide Violet Eyes (Natural Blink + Fluid Gaze Tracking) */}
          <g className="orias-bone-blink" style={pivotStyle(158, 101)}>
            <g>
              <path d="M133 98 Q142 91 151 98 Q150 109 142 109 Q134 109 133 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="143" cy="102" rx="4.7" ry="5.1" fill="#6D28D9" />
                <circle cx="143.5" cy="102.2" r="2.2" fill="#1A1429" />
                <circle cx="141" cy="99.4" r="1.7" fill="#FFFFFF" />
                <circle cx="145.5" cy="104.5" r="0.9" fill="#DDD6FE" />
              </g>
              <path d="M131 97 Q142 90 152 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.3" strokeLinecap="round" />
            </g>
            <g>
              <path d="M164 98 Q173 91 182 98 Q181 109 173 109 Q165 109 164 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="174" cy="102" rx="4.7" ry="5.1" fill="#6D28D9" />
                <circle cx="174.5" cy="102.2" r="2.2" fill="#1A1429" />
                <circle cx="172" cy="99.4" r="1.7" fill="#FFFFFF" />
                <circle cx="176.5" cy="104.5" r="0.9" fill="#DDD6FE" />
              </g>
              <path d="M163 97 Q173 90 183 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.3" strokeLinecap="round" />
            </g>
          </g>

          {/* Inquisitive Brows */}
          <g className="orias-bone-brows" style={pivotStyle(158, 86)}>
            <path d="M132 87 Q142 82 150 86" fill="none" stroke="#241542" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M164 85 Q174 80 183 84" fill="none" stroke="#241542" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Oversized Round Scientist Glasses with Silky Glint */}
          <g>
            <circle cx="142" cy="102" r="14" fill="#EDE9FE" fillOpacity="0.25" stroke="#3B2463" strokeWidth="2.4" />
            <circle cx="174" cy="102" r="14" fill="#EDE9FE" fillOpacity="0.25" stroke="#3B2463" strokeWidth="2.4" />
            <path d="M156 101 Q158 99 160 101" fill="none" stroke="#3B2463" strokeWidth="2.3" />
            <path d="M122 99 L128 100 M188 100 L193 98" stroke="#3B2463" strokeWidth="2.2" />
            <g className="orias-bone-glint">
              <path d="M134 95 L139 107" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M166 95 L171 107" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2.3" strokeLinecap="round" />
            </g>
          </g>

          {/* Thoughtful Inquisitive Little Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(159, 124)}>
            <path d="M151 124 Q159 127 167 122" fill="none" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Tousled Fluffy Bangs & Crown Hair */}
          <g>
            <path
              d="M119 96 C113 74 122 46 146 39 C168 33 190 44 196 64 C200 76 198 90 192 98 C191 82 184 72 174 68 C166 78 154 83 142 82 C147 75 149 68 147 64 C135 71 125 82 119 96 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Playful Stray Ahoge Strand */}
            <path d="M158 38 C162 28 174 26 178 33 C171 33 166 36 164 41" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M134 52 Q158 43 180 53" fill="none" stroke="#C4B5FD" strokeOpacity="0.6" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </g>

        {/* Left Arm Bent Upward in Contemplation (Shoulder Pivot 118, 176) */}
        <g className="orias-bone-arm-l" style={pivotStyle(118, 176)}>
          <path
            d="M114 174 C96 190 96 218 112 224 C124 228 142 200 150 162 L136 156 C130 180 122 198 117 200 C115 196 118 184 124 174 Z"
            fill={`url(#${uid}-labcoat)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M135 154 L151 159 L148 168 L132 163 Z" fill="#EDE9FE" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path
            d="M140 154 C140 146 146 139 154 138 C160 138 163 142 159 145 L153 146 C157 149 156 154 150 157 L141 158 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={268} cy={104} r={8.5} className="orias-mbti-twinkle" />
      <OriasSparkle cx={72} cy={166} r={6.5} fill="#93D2FF" stroke="#5B21B6" />
      <OriasSparkle cx={206} cy={78} r={5.5} fill="#FFFFFF" stroke="#7C3AED" />
    </g>
  );
}
