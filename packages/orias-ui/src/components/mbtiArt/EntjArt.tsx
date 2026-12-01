import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ENTJ — Sang Komandan (Analis · Ungu)
 * Fluid Rig: Royal purple commander blazer with golden epaulettes & crest, tall gold-trimmed boots,
 * confident hand-on-hip stance, and raised Crystal Command Baton with tactical directive arc.
 */
export function EntjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="entj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.9" />
          <stop offset="56%" stopColor="#7C3AED" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-baton-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#FFD426" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-blazer`} x1="104" y1="152" x2="210" y2="278" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="55%" stopColor="#5B21B6" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="126" y1="68" x2="188" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCE7D4" />
          <stop offset="72%" stopColor="#ECC2A2" />
          <stop offset="100%" stopColor="#D7A17E" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="112" y1="34" x2="196" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2362" />
          <stop offset="60%" stopColor="#26173F" />
          <stop offset="100%" stopColor="#140B24" />
        </linearGradient>
      </defs>

      {/* Atmospheric Royal Command Halo */}
      <circle cx="158" cy="180" r="132" fill={`url(#${uid}-aura)`} />
      <polygon
        points="158,54 252,180 158,306 64,180"
        fill="none"
        stroke="#7C3AED"
        strokeOpacity="0.16"
        strokeWidth="1.5"
        strokeDasharray="7 6"
      />
      <g className="orias-bone-shadow" style={pivotStyle(158, 350)}>
        <GroundShadow cx={158} cy={350} rx={82} ry={13} tint="#2E1065" />
      </g>

      {/* Grounded Lower Body: Tailored Formal Slacks & Tall Gold-Trimmed Commander Boots */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Structured Cape Back Tail */}
        <path d="M110 236 L92 308 C126 318 192 318 224 306 L204 236 Z" fill="#2E1065" />
        <path d="M98 302 C128 310 188 310 218 300" fill="none" stroke="#FFD426" strokeWidth="2.2" />

        {/* Confident Wide Stance Legs */}
        <path d="M122 252 L154 254 L144 314 L114 314 Z" fill="#23163B" />
        <path d="M160 254 L194 252 L204 314 L174 314 Z" fill="#1A102E" />

        {/* Tall Commander Boots with Gold Cuff */}
        <path d="M112 302 L145 304 L144 342 C148 346 146 351 138 351 L102 351 C99 347 104 338 110 334 Z" fill="#2E1065" />
        <path d="M113 308 L144 309" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M103 347 L144 347" stroke="#FFD426" strokeWidth="2.2" />

        <path d="M172 304 L205 302 L208 334 C215 338 218 346 213 351 L172 351 Z" fill="#1F0B47" />
        <path d="M173 309 L204 308" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M172 347 L213 347" stroke="#FFD426" strokeWidth="2.2" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 158, 248) */}
      <g className="orias-bone-torso" style={pivotStyle(158, 248)}>
        {/* Right Arm Raised Holding Crystal Command Baton (Shoulder Pivot 192, 172) */}
        <g className="orias-bone-arm-r" style={pivotStyle(192, 172)}>
          {/* Blazer Sleeve Reaching Confidently Out & Up */}
          <path
            d="M190 164 C214 170 232 162 246 146 L256 162 C238 182 214 192 188 186 Z"
            fill={`url(#${uid}-blazer)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M240 150 L252 164 L258 158 L246 144 Z" fill="#2E1065" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M244 152 L254 162" stroke="#FFD426" strokeWidth="2.2" />

          {/* Glowing Command Aura */}
          <circle
            cx="266"
            cy="112"
            r="34"
            fill={`url(#${uid}-baton-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(266, 112)}
          />

          {/* Crystal Command Baton */}
          <g transform="rotate(24 256 138)">
            <rect x="252" y="106" width="7.5" height="68" rx="3.5" fill="#2E1065" stroke={ORIAS_INK} strokeWidth="1.9" />
            <rect x="252" y="120" width="7.5" height="6" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            <rect x="252" y="160" width="7.5" height="6" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            {/* Crystal Finial */}
            <polygon
              points="255.8,86 266,102 255.8,116 245.5,102"
              fill="#FFFBEB"
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <polygon points="255.8,86 266,102 255.8,102" fill="#FFD426" />
            <polygon points="255.8,102 266,102 255.8,116" fill="#A78BFA" />
          </g>

          {/* Commanding Hand */}
          <path
            d="M244 146 C249 140 258 142 261 148 C263 154 259 160 251 160 L244 156 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </g>

        {/* Torso: Structured Double-Breasted Commander Blazer + Gold Epaulettes */}
        <g>
          {/* Crisp White Shirt + Deep Royal Tie */}
          <path d="M138 150 L178 150 L176 218 L140 218 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.9" />
          <polygon points="154,158 162,158 165,198 158,208 151,198" fill="#4C1D95" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="151" y="176" width="14" height="3.5" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />

          {/* Blazer Body */}
          <path
            d="M122 154 L145 154 L158 206 L171 154 L194 154 C202 174 202 222 198 258 L160 264 L118 258 C114 222 114 174 122 154 Z"
            fill={`url(#${uid}-blazer)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Sharp Peak Lapels */}
          <path d="M134 152 L156 206 L136 204 L120 174 Z" fill="#8B5CF6" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M182 152 L160 206 L180 204 L196 174 Z" fill="#6D28D9" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Golden Epaulettes with Tassel Trim */}
          <path d="M110 158 L136 151 L138 161 L112 168 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M180 151 L206 158 L204 168 L178 161 Z" fill="#F59E0B" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Double-Breasted Gold Buttons & Command Belt */}
          <circle cx="143" cy="216" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <circle cx="173" cy="216" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <circle cx="143" cy="233" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <circle cx="173" cy="233" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          {/* Gold Waist Belt */}
          <rect x="118" y="244" width="80" height="10" rx="2.5" fill="#2E1065" stroke={ORIAS_INK} strokeWidth="1.9" />
          <rect x="148" y="242" width="20" height="14" rx="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" />
          <polygon points="158,245 162,249 158,253 154,249" fill="#4C1D95" />
        </g>

        {/* Left Arm Confidently Resting on Hip (Shoulder Pivot 120, 172) */}
        <g className="orias-bone-arm-l" style={pivotStyle(120, 172)}>
          <path
            d="M118 164 C94 176 86 202 96 222 C104 236 122 246 134 246 L136 229 C124 226 116 218 112 210 C110 202 115 190 124 182 Z"
            fill={`url(#${uid}-blazer)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M126 226 L136 228 L134 246 L124 244 Z" fill="#2E1065" stroke={ORIAS_INK} strokeWidth="1.7" />
          <path
            d="M132 232 C138 231 144 235 144 241 C143 246 136 248 131 246 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.8"
          />
        </g>

        {/* Neck */}
        <path
          d="M148 134 L168 134 L169 154 C163 158 153 158 147 154 Z"
          fill={`url(#${uid}-skin)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
        />
        <path d="M149 135 Q158 146 168 140 L168 134 L149 134 Z" fill="#C4886A" opacity="0.52" />

        {/* ARTICULATED HEAD (Neck Pivot 158, 142) */}
        <g className="orias-bone-head" style={pivotStyle(158, 142)}>
          <path d="M120 98 C113 98 113 112 120 115" fill="#E6B898" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M194 98 C201 98 201 112 194 115" fill="#E0AF8E" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />

          {/* Sharp Strong Jawline Face */}
          <path
            d="M122 76 C122 54 192 54 194 78 C195 102 191 120 180 132 C170 141 157 144 146 141 C132 136 122 122 121 102 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M159 98 L163 110 L156 112" fill="none" stroke="#B57B62" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          {/* Sharp Determined Amethyst Eyes */}
          <g className="orias-bone-blink" style={pivotStyle(158, 101)}>
            <g>
              <path d="M132 98 Q141 94 150 98 Q149 107 141 107 Q133 107 132 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
              <g className="orias-bone-eyes">
                <ellipse cx="142" cy="101.8" rx="4.2" ry="4.5" fill="#5B21B6" />
                <circle cx="142.5" cy="102" r="2" fill="#1A1429" />
                <circle cx="140.2" cy="99.4" r="1.5" fill="#FFFFFF" />
              </g>
              <path d="M130 96 L151 98" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            </g>
            <g>
              <path d="M165 98 Q174 94 183 98 Q182 107 174 107 Q166 107 165 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
              <g className="orias-bone-eyes">
                <ellipse cx="174.5" cy="101.8" rx="4.2" ry="4.5" fill="#5B21B6" />
                <circle cx="175" cy="102" r="2" fill="#1A1429" />
                <circle cx="172.7" cy="99.4" r="1.5" fill="#FFFFFF" />
              </g>
              <path d="M164 98 L185 96" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </g>

          {/* Bold Commanding Brows */}
          <g className="orias-bone-brows" style={pivotStyle(158, 86)}>
            <path d="M129 85 L150 90" stroke="#140B24" strokeWidth="3" strokeLinecap="round" />
            <path d="M165 90 L186 84" stroke="#140B24" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Confident Leader Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(158, 123)}>
            <path d="M146 123 Q158 128 171 120" fill="none" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Slicked-Back Commander Hair + Golden Crest */}
          <g>
            <path
              d="M119 96 C113 76 116 50 134 40 C154 29 182 34 194 49 C202 60 200 82 193 96 C191 80 184 68 172 64 C156 60 140 62 128 70 C123 78 121 86 119 96 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M132 48 Q158 38 184 48" fill="none" stroke="#A78BFA" strokeOpacity="0.65" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M138 56 Q158 49 178 56" fill="none" stroke="#C4B5FD" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
            {/* Golden Commander Crest Emblem */}
            <polygon points="158,42 165,51 158,60 151,51" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </g>

        {/* Floating Tactical Directive Arc */}
        <g className="orias-bone-prop" style={pivotStyle(248, 86)}>
          <OriasSparkle cx={248} cy={74} r={9} className="orias-mbti-twinkle" />
          <path d="M222 92 Q246 64 276 80" fill="none" stroke="#FFD426" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={74} cy={112} r={7.5} fill="#C4B5FD" stroke="#5B21B6" />
      <OriasSparkle cx={278} cy={170} r={6} fill="#FFFFFF" stroke="#6D28D9" />
    </g>
  );
}
