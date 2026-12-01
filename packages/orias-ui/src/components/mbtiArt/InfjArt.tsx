import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * INFJ — Sang Advokat (Diplomat · Hijau)
 * Rigged Skeleton: Waist breathing/lean, articulated lantern-lifting right arm & glowing staff,
 * graceful palm-blessing left arm, orbiting mystic spirit-leaf, cursor-tracking emerald eyes
 * that crossfade into serene happy crescents (^ ^) on emote.
 */
export function InfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="infj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#D1FAE5" stopOpacity="0.9" />
          <stop offset="56%" stopColor="#34D399" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-lantern-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FFD426" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cloak`} x1="100" y1="152" x2="215" y2="315" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="52%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>
        <linearGradient id={`${uid}-robe`} x1="120" y1="164" x2="205" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="65%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#6EE7B7" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="115" y1="36" x2="215" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="55%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="138" y1="68" x2="195" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2E8" />
          <stop offset="72%" stopColor="#F6D5C0" />
          <stop offset="100%" stopColor="#E6B89D" />
        </linearGradient>
      </defs>

      {/* Atmospheric Mystic Sanctuary Halo */}
      <circle cx="164" cy="180" r="132" fill={`url(#${uid}-aura)`} />
      <circle
        cx="164"
        cy="132"
        r="74"
        fill="none"
        stroke="#10B981"
        strokeOpacity="0.22"
        strokeWidth="1.4"
      />
      <circle
        cx="164"
        cy="132"
        r="86"
        fill="none"
        stroke="#FFD426"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeDasharray="4 7"
      />
      <g className="orias-bone-shadow" style={pivotStyle(162, 350)}>
        <GroundShadow cx={162} cy={350} rx={78} ry={13} tint="#064E3B" />
      </g>

      {/* Grounded Lower Boots & Skirt Base */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M138 320 L158 320 L159 344 C159 349 144 352 132 349 C129 346 132 338 137 334 Z" fill="#064E3B" />
        <path d="M170 320 L191 320 L196 340 C202 344 202 350 194 351 L170 350 Z" fill="#043B2C" />
        <path d="M133 345 L158 345" stroke="#FFD426" strokeWidth="1.8" />
        <path d="M170 346 L197 346" stroke="#FFD426" strokeWidth="1.8" />

        <path
          d="M134 226 L194 226 L208 328 C184 336 144 336 120 326 Z"
          fill={`url(#${uid}-robe)`}
        />
        <path
          d="M122 316 C146 324 182 324 206 317"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.4"
        />
        <path d="M150 240 L144 320" stroke="#34D399" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M176 240 L184 320" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 164, 244) */}
      <g className="orias-bone-torso" style={pivotStyle(164, 244)}>
        {/* Flowing Long Hair Back Layer (Silky Phase-Lagged Secondary Follow-Through) */}
        <g className="orias-bone-head" style={pivotStyle(164, 142)}>
          <g className="orias-bone-hair" style={pivotStyle(164, 96)}>
            <path
              d="M126 78 C114 116 112 174 126 218 C144 228 192 228 212 212 C222 172 218 118 202 78 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Tall Crystal Lantern Staff (Locked to Right Shoulder Pivot 124, 174) */}
        <g className="orias-bone-arm-r" style={pivotStyle(124, 174)}>
          {/* Warm Lantern Glow Behind Staff Head */}
          <circle
            cx="84"
            cy="126"
            r="42"
            fill={`url(#${uid}-lantern-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(84, 126)}
          />
            {/* Wooden-Emerald Staff Pole */}
            <path d="M84 148 L96 346" stroke="#064E3B" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M84 148 L96 346" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />
            <path d="M84 148 L96 346" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
            <ellipse cx="86" cy="154" rx="8" ry="3.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" />
            {/* Crescent Cradle Holding Crystal Lantern */}
            <path
              d="M84 150 C60 144 58 106 84 94 C106 102 108 134 94 148"
              fill="none"
              stroke="#FFD426"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M84 150 C60 144 58 106 84 94 C106 102 108 134 94 148"
              fill="none"
              stroke={ORIAS_INK}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Floating Crystal Lantern Diamond */}
            <g className="orias-mbti-float">
              <polygon
                points="83,106 96,125 83,144 70,125"
                fill="#FFFBEB"
                stroke={ORIAS_INK}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <polygon points="83,106 96,125 83,125" fill="#FDE68A" />
              <polygon points="83,125 96,125 83,144" fill="#34D399" opacity="0.5" />
              <OriasSparkle cx={83} cy={125} r={7.5} fill="#FFD426" stroke="#B45309" strokeWidth={0.9} />
            </g>
          </g>

          {/* Flowing Sage-Emerald Mystic Mantle / Cloak */}
          <g>
            <path
              d="M128 156 C112 164 102 188 96 226 L112 314 C124 318 134 312 140 296 L146 230 L184 230 L190 298 C196 314 208 318 220 310 L214 218 C210 184 202 164 188 156 Z"
              fill={`url(#${uid}-cloak)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M114 176 C106 202 104 236 112 296" fill="none" stroke="#6EE7B7" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M144 234 L138 298" fill="none" stroke="#FFD426" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M186 234 L192 298" fill="none" stroke="#FFD426" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M204 182 C210 212 212 248 210 294" fill="none" stroke="#022C22" strokeOpacity="0.38" strokeWidth="3" strokeLinecap="round" />

            {/* Draped Cream-White Scarf & Golden Leaf Brooch */}
            <path
              d="M132 148 C144 166 184 166 196 148 C202 158 202 174 190 182 C172 192 148 190 134 180 C124 172 124 158 132 148 Z"
              fill="#FFFFFF"
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M156 184 L174 184 L180 246 L165 256 L152 246 Z"
              fill="#F8FAFC"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M155 236 L177 236" stroke="#FFD426" strokeWidth="2.2" />
            <polygon
              points="164,167 173,176 164,185 155,176"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <polygon points="164,171 169,176 164,181 159,176" fill="#10B981" />

            {/* Sash Belt */}
            <path
              d="M134 222 C154 228 176 228 196 222 L196 234 C176 240 154 240 134 234 Z"
              fill="#047857"
              stroke={ORIAS_INK}
              strokeWidth="2"
            />
          </g>

          {/* Right Arm Holding Lantern Staff (Locked to Same Shoulder Pivot 124, 174 as Staff!) */}
          <g className="orias-bone-arm-r" style={pivotStyle(124, 174)}>
            <path
              d="M128 166 C112 178 98 192 92 212 L109 220 C116 206 126 196 138 188 Z"
              fill="#10B981"
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M84 209 C82 204 89 201 97 204 C103 206 105 213 102 219 C97 223 86 221 84 215 Z"
              fill={`url(#${uid}-skin)`}
              stroke={ORIAS_INK}
              strokeWidth="1.9"
            />
            <path d="M88 211 L97 212 M88 216 L96 216" stroke="#C98F73" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Left Arm Gracefully Extended Palm-Open (Shoulder Pivot 194, 174) */}
          <g className="orias-bone-arm-l" style={pivotStyle(194, 174)}>
            <path
              d="M196 168 C214 180 228 196 240 206 L228 220 C214 210 200 198 188 188 Z"
              fill="#059669"
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M226 218 L240 204 L247 211 L233 225 Z"
              fill="#ECFDF5"
              stroke={ORIAS_INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M238 208 C246 205 256 203 263 205 C266 207 264 211 259 212 L252 213 L260 216 C262 218 258 221 253 220 L240 218 Z"
              fill={`url(#${uid}-skin)`}
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>

          {/* Floating Luminous Spirit-Leaf & Starlight Above Open Palm */}
          <g className="orias-bone-prop" style={pivotStyle(270, 176)}>
              <circle cx="268" cy="176" r="22" fill={`url(#${uid}-lantern-glow)`} opacity="0.55" />
              <path d="M248 190 Q254 186 258 182" fill="none" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinecap="round" />
              <path
                d="M256 184 C256 168 272 158 290 158 C288 176 276 190 256 184 Z"
                fill="#6EE7B7"
                stroke={ORIAS_INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M258 182 C260 170 272 162 287 160 C278 170 268 177 258 182 Z"
                fill="#ECFDF5"
                opacity="0.72"
              />
              <path d="M257 183 Q272 172 286 161" fill="none" stroke="#065F46" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M268 175 L269 167 M276 169 L278 176" fill="none" stroke="#065F46" strokeWidth="1.1" strokeLinecap="round" />
              <OriasSparkle cx={256} cy={156} r={7.5} className="orias-mbti-twinkle" />
            <circle cx="288" cy="182" r="2.2" fill="#FFD426" />
          </g>

          {/* Neck */}
          <path
            d="M155 132 L173 132 L174 152 C169 156 159 156 154 152 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2"
          />
          <path d="M156 133 Q164 144 173 138 L173 132 L156 132 Z" fill="#C98F73" opacity="0.5" />

          {/* ARTICULATED HEAD (Neck Pivot 164, 142) */}
          <g className="orias-bone-head" style={pivotStyle(164, 142)}>
              {/* Face Shape */}
              <path
                d="M130 78 C130 54 198 54 198 80 C198 104 194 120 183 132 C173 141 159 143 149 138 C136 131 129 114 130 78 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <ellipse cx="143" cy="113" rx="6.5" ry="3.6" fill="#FDA4AF" opacity="0.45" />
              <ellipse cx="184" cy="113" rx="6.5" ry="3.6" fill="#FDA4AF" opacity="0.45" />
              <path d="M161 102 L159 111 L164 112" fill="none" stroke="#C58B70" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

              {/* Warm Soulful Emerald Eyes (Smooth Continuous Crossfade to Happy Crescents!) */}
              <g className="orias-bone-eyes-open">
                <g className="orias-bone-blink" style={pivotStyle(163, 102)}>
                  {/* Left Eye */}
                  <g>
                    <path d="M139 98 Q147 91 156 97 Q155 109 147 109 Q139 109 139 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                    <g className="orias-bone-eyes">
                      <ellipse cx="147.5" cy="102" rx="5.0" ry="5.5" fill="#059669" />
                      <circle cx="147.5" cy="102.4" r="2.4" fill="#022C22" />
                      <circle cx="145.4" cy="99.3" r="1.8" fill="#FFFFFF" />
                      <circle cx="149.8" cy="104.8" r="1.1" fill="#A7F3D0" />
                    </g>
                    <path d="M137 97 Q147 89 157 96" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
                  </g>
                  {/* Right Eye */}
                  <g>
                    <path d="M170 97 Q179 91 188 98 Q187 109 179 109 Q171 109 170 97 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                    <g className="orias-bone-eyes">
                      <ellipse cx="178.5" cy="102" rx="5.0" ry="5.5" fill="#059669" />
                      <circle cx="178.5" cy="102.4" r="2.4" fill="#022C22" />
                      <circle cx="176.4" cy="99.3" r="1.8" fill="#FFFFFF" />
                      <circle cx="180.8" cy="104.8" r="1.1" fill="#A7F3D0" />
                    </g>
                    <path d="M169 96 Q179 89 190 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
                  </g>
                </g>
              </g>

              {/* Serene Happy Crescent Eyes (^ ^) */}
              <g className="orias-bone-eyes-happy">
                <path d="M139 103 Q147 93 156 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
                <path d="M170 103 Q179 93 188 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
              </g>

              {/* Gentle Arched Empathetic Brows */}
              <g className="orias-bone-brows" style={pivotStyle(163, 85)}>
                <path d="M138 87 Q147 82 155 86" fill="none" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M171 86 Q179 82 188 87" fill="none" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Serene Compassionate Smile */}
              <path
                d="M155 123 Q164 129 173 123"
                fill="none"
                stroke={ORIAS_INK}
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Layered Sage-Emerald Hair + Golden Circlet */}
              <g>
                <path
                  d="M126 106 C122 72 134 42 164 40 C196 40 208 68 204 108 C201 86 192 74 180 68 C172 78 158 84 146 82 C150 75 152 69 151 66 C138 72 130 86 126 106 Z"
                  fill={`url(#${uid}-hair)`}
                  stroke={ORIAS_INK}
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M128 84 C121 108 122 138 134 156 C138 142 136 116 136 92 Z"
                  fill="#065F46"
                  stroke={ORIAS_INK}
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M200 84 C208 110 208 140 194 160 C190 144 192 118 192 92 Z"
                  fill="#064E3B"
                  stroke={ORIAS_INK}
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M132 68 Q164 58 197 68"
                  fill="none"
                  stroke="#FFD426"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <polygon
                  points="164,55 170,63 164,71 158,63"
                  fill="#34D399"
                  stroke={ORIAS_INK}
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M142 52 Q164 46 186 53"
                  fill="none"
                  stroke="#6EE7B7"
                  strokeOpacity="0.6"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </g>
          </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={226} cy={78} r={8} className="orias-mbti-twinkle" />
      <OriasSparkle cx={64} cy={76} r={6} fill="#A7F3D0" stroke="#059669" />
      <OriasSparkle cx={114} cy={170} r={5} fill="#FFFFFF" stroke="#10B981" />
      <circle cx="240" cy="134" r="3" fill="#6EE7B7" />
    </g>
  );
}
