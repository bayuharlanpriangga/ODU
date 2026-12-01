import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ISFJ — Sang Pembela (Penjaga · Biru)
 * Fluid Rig: Sky-blue knit cardigan with crisp white collar, cobalt midi skirt,
 * gentle navy bob with sky-blue ribbon headband, warm empathetic eyes (crossfade to crescents),
 * cradling a luminous Crystal Heart-Shield and extending a reassuring right hand.
 */
export function IsfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="isfj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#60A5FA" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-shield-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#60A5FA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cardigan`} x1="112" y1="154" x2="206" y2="256" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="55%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={`${uid}-skirt`} x1="116" y1="232" x2="208" y2="324" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="60%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="112" y1="36" x2="210" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="58%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-shield`} x1="208" y1="168" x2="266" y2="236" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="68" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2E8" />
          <stop offset="72%" stopColor="#F6D6C2" />
          <stop offset="100%" stopColor="#E6B89D" />
        </linearGradient>
      </defs>

      {/* Gentle Protective Sanctuary Halo */}
      <circle cx="158" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <circle
        cx="158"
        cy="154"
        r="88"
        fill="none"
        stroke="#3B82F6"
        strokeOpacity="0.22"
        strokeWidth="1.4"
      />
      <g className="orias-bone-shadow" style={pivotStyle(158, 350)}>
        <GroundShadow cx={158} cy={350} rx={72} ry={13} tint="#1E3A8A" />
      </g>

      {/* Grounded Lower Skirt, White Tights & Navy Ballet Flats */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Soft Tights */}
        <path d="M136 306 L150 306 L150 338 L136 338 Z" fill="#F8FAFC" />
        <path d="M166 306 L180 306 L181 338 L167 338 Z" fill="#EFF6FF" />
        {/* Soft Navy Flats */}
        <path d="M134 335 L152 335 L153 348 C144 352 126 351 123 346 C122 341 128 337 134 335 Z" fill="#1E3A8A" />
        <path d="M165 335 L183 335 C189 338 195 342 193 347 C189 352 172 352 164 348 Z" fill="#1E40AF" />
        <circle cx="136" cy="341" r="2.2" fill="#93C5FD" />
        <circle cx="181" cy="341" r="2.2" fill="#93C5FD" />

        {/* Cobalt Midi Skirt */}
        <path
          d="M126 234 L190 234 L204 316 C178 326 138 326 112 316 Z"
          fill={`url(#${uid}-skirt)`}
        />
        <path d="M115 307 C140 315 176 315 201 307" fill="none" stroke="#93C5FD" strokeWidth="2.2" />
        <path d="M144 244 L138 314 M172 244 L178 314" stroke="#1E3A8A" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 158, 240) */}
      <g className="orias-bone-torso" style={pivotStyle(158, 240)}>
        {/* Soft Navy Bob Back Layer (Phase-Lagged Secondary Motion) */}
        <g className="orias-bone-head" style={pivotStyle(158, 142)}>
          <g className="orias-bone-hair" style={pivotStyle(158, 94)}>
            <path
              d="M120 82 C110 108 112 140 124 156 C142 162 176 162 192 156 C204 140 206 108 196 82 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Sky-Blue Knit Cardigan + Crisp White Blouse & Buttons */}
        <g>
          {/* White Inner Blouse */}
          <path d="M138 152 L178 152 L180 242 L136 242 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Sky-Blue Cardigan Left & Right Fronts */}
          <path
            d="M122 154 L148 154 L154 182 L154 244 L118 242 C114 208 116 172 122 154 Z"
            fill={`url(#${uid}-cardigan)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M168 154 L194 154 C200 172 202 208 198 242 L162 244 L162 182 Z"
            fill={`url(#${uid}-cardigan)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Crisp Peter Pan Collar */}
          <path
            d="M140 148 C142 162 150 168 158 162 C166 168 174 162 176 148 C170 156 146 156 140 148 Z"
            fill="#FFFFFF"
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Pearl Buttons & Ribbon Bow */}
          <circle cx="158" cy="186" r="2.6" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
          <circle cx="158" cy="204" r="2.6" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
          <circle cx="158" cy="222" r="2.6" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
          {/* Cardigan Pockets */}
          <rect x="124" y="210" width="20" height="18" rx="5" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.6" />
          <rect x="172" y="210" width="20" height="18" rx="5" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.6" />
          {/* Gentle Heart Pin */}
          <path
            d="M137 182 C137 178 142 177 144 181 C146 177 151 178 151 182 C151 186 144 191 144 191 C144 191 137 186 137 182 Z"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>

        {/* Right Arm Warm Reassuring Gesture (Shoulder Pivot 120, 172) */}
        <g className="orias-bone-arm-r" style={pivotStyle(120, 172)}>
          <path
            d="M120 168 C102 180 88 198 78 194 L72 210 C90 218 112 206 126 188 Z"
            fill={`url(#${uid}-cardigan)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M78 193 L72 211 L82 214 L87 196 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path
            d="M75 196 C67 192 59 193 56 197 C55 200 59 203 64 203 L59 207 C60 210 66 211 71 208 L77 205 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </g>

        {/* Left Arm Cradling Luminous Crystal Heart-Shield (Shoulder Pivot 194, 172) */}
        <g className="orias-bone-arm-l" style={pivotStyle(194, 172)}>
          {/* Cardigan Sleeve */}
          <path
            d="M194 168 C212 180 222 198 214 214 L198 208 C202 198 196 188 186 182 Z"
            fill={`url(#${uid}-cardigan)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Radiant Shield Halo */}
          <circle
            cx="236"
            cy="200"
            r="40"
            fill={`url(#${uid}-shield-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(236, 200)}
          />
          {/* Crystal Heart-Shield */}
          <g transform="rotate(8 236 202)">
            <path
              d="M236 164 L266 176 L262 214 C258 228 248 238 236 244 C224 238 214 228 210 214 L206 176 Z"
              fill={`url(#${uid}-shield)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Inner Sapphire Trim */}
            <path
              d="M236 172 L258 181 L255 211 C252 222 244 230 236 235 C228 230 220 222 217 211 L214 181 Z"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Glowing Golden Heart Emblem Inside Shield */}
            <path
              d="M225 198 C225 190 233 188 236 195 C239 188 247 190 247 198 C247 206 236 216 236 216 C236 216 225 206 225 198 Z"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M218 182 L230 176" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Hand Gently Holding Shield Edge */}
          <path
            d="M202 204 C206 198 215 198 217 204 C218 210 212 215 204 213 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Floating Protective Light Sparks Above Shield (Sub Bone) */}
        <g className="orias-bone-sub" style={pivotStyle(242, 148)}>
          <OriasSparkle cx={244} cy={148} r={8} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.3} />
          <circle cx="262" cy="158" r="3" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* Neck */}
        <path
          d="M149 132 L167 132 L168 152 C163 156 153 156 148 152 Z"
          fill={`url(#${uid}-skin)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
        />
        <path d="M150 133 Q158 143 167 138 L167 132 L150 132 Z" fill="#C98F73" opacity="0.45" />

        {/* ARTICULATED HEAD (Neck Pivot 158, 142) */}
        <g className="orias-bone-head" style={pivotStyle(158, 142)}>
          {/* Kind Gentle Face */}
          <path
            d="M124 78 C124 54 192 54 192 80 C192 104 188 120 177 131 C167 140 153 142 143 137 C130 130 123 113 124 78 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="137" cy="113" rx="6.8" ry="3.6" fill="#FDA4AF" opacity="0.48" />
          <ellipse cx="179" cy="113" rx="6.8" ry="3.6" fill="#FDA4AF" opacity="0.48" />
          <path d="M157 102 L156 110 L160 111" fill="none" stroke="#C58B70" strokeWidth="1.4" strokeLinecap="round" />

          {/* Warm Loyal Sapphire Eyes (Crossfade to Happy Crescents) */}
          <g className="orias-bone-eyes-open">
            <g className="orias-bone-blink" style={pivotStyle(158, 102)}>
              <g>
                <path d="M133 98 Q142 91 151 98 Q150 109 142 109 Q134 109 133 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="142.5" cy="102" rx="4.9" ry="5.4" fill="#2563EB" />
                  <circle cx="142.5" cy="102.5" r="2.4" fill="#0F172A" />
                  <circle cx="140.4" cy="99.3" r="1.9" fill="#FFFFFF" />
                  <circle cx="144.8" cy="104.8" r="1.1" fill="#BAE6FD" />
                </g>
                <path d="M131 97 Q142 89 152 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <g>
                <path d="M165 98 Q174 91 183 98 Q182 109 174 109 Q166 109 165 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="173.5" cy="102" rx="4.9" ry="5.4" fill="#2563EB" />
                  <circle cx="173.5" cy="102.5" r="2.4" fill="#0F172A" />
                  <circle cx="171.4" cy="99.3" r="1.9" fill="#FFFFFF" />
                  <circle cx="175.8" cy="104.8" r="1.1" fill="#BAE6FD" />
                </g>
                <path d="M164 97 Q174 89 185 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>
          </g>

          <g className="orias-bone-eyes-happy">
            <path d="M133 103 Q142 93 151 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M165 103 Q174 93 183 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Soft Caring Brows */}
          <g className="orias-bone-brows" style={pivotStyle(158, 85)}>
            <path d="M133 87 Q142 82 150 86" fill="none" stroke="#1E3A8A" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M166 86 Q174 82 183 87" fill="none" stroke="#1E3A8A" strokeWidth="2.1" strokeLinecap="round" />
          </g>

          {/* Reassuring Gentle Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(158, 123)}>
            <path d="M150 123 Q158 129 166 123" fill="none" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Neat Navy Bob + Sky-Blue Ribbon Headband */}
          <g>
            <path
              d="M120 104 C118 70 130 42 158 40 C186 40 198 68 196 104 C192 86 184 74 172 68 C164 78 152 82 140 78 C144 72 145 66 144 63 C132 70 124 84 120 104 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M122 86 C116 106 118 128 128 142 C131 130 130 110 130 92 Z" fill="#1E3A8A" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M194 86 C200 106 198 128 188 142 C185 130 186 110 186 92 Z" fill="#1E3A8A" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Sky-Blue Headband + Side Ribbon */}
            <path d="M125 66 Q158 51 191 66" fill="none" stroke="#60A5FA" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M125 66 Q158 51 191 66" fill="none" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M180 56 L192 48 L194 60 Z M180 56 L174 44 L186 46 Z" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="180" cy="56" r="3.4" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
            <path d="M138 50 Q158 43 176 50" fill="none" stroke="#93C5FD" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={82} cy={136} r={7.5} className="orias-mbti-twinkle" />
      <OriasSparkle cx={228} cy={92} r={6} fill="#93C5FD" stroke="#1D4ED8" />
    </g>
  );
}
