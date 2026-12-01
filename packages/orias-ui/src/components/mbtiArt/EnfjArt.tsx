import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ENFJ — Sang Protagonis (Diplomat · Hijau)
 * Fluid Rig: Radiant emerald diplomat tunic with diagonal golden sash & flowing sage capelet,
 * ivory trousers & gold-trimmed boots, charismatic beaming smile, heroic Light-Sword held high,
 * welcoming open hand, and orbiting harmony stars.
 */
export function EnfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="enfj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#D1FAE5" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#34D399" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-blade-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#34D399" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-tunic`} x1="114" y1="152" x2="204" y2="274" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="52%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${uid}-cape`} x1="88" y1="158" x2="220" y2="288" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="116" y1="32" x2="204" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="58%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="66" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0E4" />
          <stop offset="72%" stopColor="#F5D0B8" />
          <stop offset="100%" stopColor="#E4B395" />
        </linearGradient>
        <linearGradient id={`${uid}-blade`} x1="230" y1="54" x2="264" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      {/* Heroic Radiant Sunburst Halo */}
      <circle cx="158" cy="180" r="132" fill={`url(#${uid}-aura)`} />
      <circle
        cx="158"
        cy="148"
        r="88"
        fill="none"
        stroke="#FFD426"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <g className="orias-bone-shadow" style={pivotStyle(158, 350)}>
        <GroundShadow cx={158} cy={350} rx={80} ry={13} tint="#064E3B" />
      </g>

      {/* Grounded Heroic Stance: Ivory Trousers & Gold-Trimmed Emerald Boots */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Ivory Trousers */}
        <path d="M128 248 L156 248 L149 306 L122 306 Z" fill="#FFFBEB" />
        <path d="M160 248 L188 248 L195 306 L168 306 Z" fill="#F1F5F9" />
        {/* Left Emerald Boot */}
        <path d="M120 300 L150 300 L151 344 C146 350 120 351 112 346 C111 340 116 334 120 330 Z" fill="#047857" />
        <path d="M119 302 L151 302 L151 312 L119 312 Z" fill="#FFD426" />
        <path d="M113 343 L150 343" stroke="#FFD426" strokeWidth="1.9" />
        {/* Right Emerald Boot */}
        <path d="M167 300 L196 300 L202 332 C209 337 211 344 205 349 L167 349 Z" fill="#065F46" />
        <path d="M166 302 L197 302 L198 312 L166 312 Z" fill="#FFD426" />
        <path d="M167 344 L206 344" stroke="#FFD426" strokeWidth="1.9" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 158, 246) */}
      <g className="orias-bone-torso" style={pivotStyle(158, 246)}>
        {/* Flowing Diplomat Capelet Behind Shoulders (Follow-Through Hair/Cloth Bone) */}
        <g className="orias-bone-hair" style={pivotStyle(158, 162)}>
          <path
            d="M120 158 C98 178 86 220 94 274 C118 286 196 286 218 268 C222 218 214 176 196 158 Z"
            fill={`url(#${uid}-cape)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M98 260 C126 270 188 270 214 256" fill="none" stroke="#FFD426" strokeWidth="2.4" />
        </g>

        {/* Right Arm Raised Heroically Holding Crystal Light-Sword (Shoulder Pivot 192, 170) */}
        <g className="orias-bone-arm-r" style={pivotStyle(192, 170)}>
          {/* Radiant Glow Behind Blade */}
          <circle
            cx="248"
            cy="118"
            r="42"
            fill={`url(#${uid}-blade-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(248, 118)}
          />
          {/* Heroic Light-Sword (Protagonist Emblem) */}
          <g transform="rotate(14 240 162)">
            {/* Crystal Blade */}
            <polygon
              points="240,56 249,78 246,158 234,158 231,78"
              fill={`url(#${uid}-blade)`}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="240" y1="62" x2="240" y2="156" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            {/* Winged Golden Crossguard */}
            <path
              d="M220 156 Q240 148 260 156 L254 166 Q240 160 226 166 Z"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <polygon points="240,152 245,158 240,164 235,158" fill="#10B981" stroke={ORIAS_INK} strokeWidth="1.3" />
            {/* Wrapped Hilt & Pommel */}
            <rect x="236" y="164" width="8" height="22" rx="3" fill="#064E3B" stroke={ORIAS_INK} strokeWidth="1.8" />
            <circle cx="240" cy="190" r="5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" />
          </g>

          {/* Tunic Right Sleeve Reaching Up */}
          <path
            d="M192 164 C212 168 228 178 238 164 L249 178 C236 198 212 198 188 186 Z"
            fill="#10B981"
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M229 166 L243 181 L250 174 L236 159 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Hand Gripping Hilt */}
          <path
            d="M234 166 C239 160 248 162 249 168 C250 175 243 179 235 177 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Emerald Diplomat Tunic + Diagonal Golden Sash */}
        <g>
          <path
            d="M122 154 L194 154 L202 256 C178 264 138 264 114 256 Z"
            fill={`url(#${uid}-tunic)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* High Heroic Collar */}
          <path d="M138 148 L158 166 L178 148 L184 162 L158 178 L132 162 Z" fill="#ECFDF5" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Diagonal Golden Sash */}
          <path
            d="M180 156 L195 162 L134 244 L118 238 Z"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M182 164 L128 236" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          {/* Waist Belt + Emerald Crest Buckle */}
          <path d="M118 236 C144 242 172 242 198 236 L198 248 C172 254 144 254 118 248 Z" fill="#064E3B" stroke={ORIAS_INK} strokeWidth="2" />
          <rect x="150" y="236" width="16" height="13" rx="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" />
          {/* Gold Shoulder Epaulettes */}
          <path d="M114 156 C120 148 134 148 138 156 L134 164 L114 164 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M178 156 C182 148 196 148 202 156 L202 164 L182 164 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Star Crest on Chest */}
          <OriasSparkle cx={142} cy={186} r={7} fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth={1.3} />
        </g>

        {/* Left Arm Welcoming Open Gesture (Shoulder Pivot 122, 170) */}
        <g className="orias-bone-arm-l" style={pivotStyle(122, 170)}>
          <path
            d="M120 166 C102 178 86 194 74 188 L68 204 C88 214 110 202 126 186 Z"
            fill="#059669"
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M74 186 L68 205 L78 208 L83 189 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Warm Welcoming Hand */}
          <path
            d="M72 190 C64 184 56 185 53 189 C52 193 56 196 61 196 L55 200 C55 204 61 206 67 203 L74 200 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Golden Harmony Stars Above Open Left Hand (Prop Bone) */}
        <g className="orias-bone-prop" style={pivotStyle(64, 152)}>
          <OriasSparkle cx={64} cy={156} r={10} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.5} />
          <OriasSparkle cx={48} cy={138} r={6} fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth={1.2} />
          <circle cx="78" cy="142" r="3" fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth="1.1" />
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
          <path d="M122 96 C115 96 115 111 123 114" fill="#EFC3A8" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M194 96 C201 96 201 111 193 114" fill="#EFC3A8" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />

          {/* Confident Warm Face */}
          <path
            d="M124 76 C124 52 192 52 192 78 C192 102 188 120 177 132 C167 141 153 142 143 136 C130 128 123 112 124 76 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="137" cy="112" rx="6" ry="3.2" fill="#FDA4AF" opacity="0.42" />
          <ellipse cx="179" cy="112" rx="6" ry="3.2" fill="#FDA4AF" opacity="0.42" />
          <path d="M158 100 L160 109 L155 110" fill="none" stroke="#C58B70" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Bright Inspiring Emerald Eyes */}
          <g className="orias-bone-eyes-open">
            <g className="orias-bone-blink" style={pivotStyle(158, 100)}>
              <g>
                <path d="M134 96 Q142 89 151 96 Q150 108 142 108 Q134 108 134 96 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="143" cy="100.5" rx="4.9" ry="5.3" fill="#059669" />
                  <circle cx="143" cy="101" r="2.4" fill="#022C22" />
                  <circle cx="141" cy="97.8" r="1.9" fill="#FFFFFF" />
                  <circle cx="145.3" cy="103.2" r="1.1" fill="#FEF08A" />
                </g>
                <path d="M132 95 Q142 87 152 95" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <g>
                <path d="M165 96 Q174 89 183 96 Q182 108 174 108 Q166 108 165 96 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="174" cy="100.5" rx="4.9" ry="5.3" fill="#059669" />
                  <circle cx="174" cy="101" r="2.4" fill="#022C22" />
                  <circle cx="172" cy="97.8" r="1.9" fill="#FFFFFF" />
                  <circle cx="176.3" cy="103.2" r="1.1" fill="#FEF08A" />
                </g>
                <path d="M164 95 Q174 87 184 95" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>
          </g>

          {/* Radiant Joyful Crescents on Action */}
          <g className="orias-bone-eyes-happy">
            <path d="M134 101 Q142 91 151 101" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M165 101 Q174 91 183 101" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Expressive Heroic Brows */}
          <g className="orias-bone-brows" style={pivotStyle(158, 84)}>
            <path d="M133 85 Q142 80 151 84" fill="none" stroke="#022C22" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M165 84 Q174 80 183 85" fill="none" stroke="#022C22" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Charismatic Beaming Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(158, 121)}>
            <path d="M148 119 Q158 131 168 119 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          </g>

          {/* Swept Heroic Emerald-Pine Hair */}
          <g>
            <path
              d="M120 96 C114 70 124 42 152 36 C176 30 202 44 202 72 C202 84 198 94 192 100 C190 80 182 68 168 64 C162 76 148 80 136 78 C140 70 142 64 139 60 C128 68 122 82 120 96 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M134 50 Q158 40 184 52" fill="none" stroke="#6EE7B7" strokeOpacity="0.58" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={268} cy={78} r={8.5} className="orias-mbti-twinkle" />
      <OriasSparkle cx={88} cy={104} r={6} fill="#A7F3D0" stroke="#059669" />
      <circle cx="232" cy="236" r="3" fill="#FFD426" />
    </g>
  );
}
