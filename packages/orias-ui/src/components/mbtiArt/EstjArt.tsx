import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ESTJ — Sang Eksekutif (Penjaga · Biru)
 * Fluid Rig: Sharp navy double-breasted executive blazer, crisp white shirt & royal-blue tie,
 * formal slacks & polished oxfords, crisp structured hair & executive frames with glint,
 * Charter Binder tucked on left arm, and decisive golden-trim Executive Gavel raised on right.
 */
export function EstjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="estj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.94" />
          <stop offset="56%" stopColor="#3B82F6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-suit`} x1="112" y1="152" x2="210" y2="276" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="55%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="118" y1="32" x2="200" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="58%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="68" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0E4" />
          <stop offset="72%" stopColor="#F4CEB6" />
          <stop offset="100%" stopColor="#E3B193" />
        </linearGradient>
        <linearGradient id={`${uid}-gavel`} x1="220" y1="100" x2="270" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>

      {/* Crisp Executive Grid Halo */}
      <circle cx="158" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <rect
        x="76"
        y="76"
        width="164"
        height="164"
        rx="28"
        fill="none"
        stroke="#2563EB"
        strokeOpacity="0.16"
        strokeWidth="1.4"
        strokeDasharray="6 6"
      />
      <g className="orias-bone-shadow" style={pivotStyle(158, 350)}>
        <GroundShadow cx={158} cy={350} rx={78} ry={13} tint="#0F172A" />
      </g>

      {/* Grounded Formal Navy Slacks & Polished Oxfords */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M126 250 L156 250 L151 328 L124 328 Z" fill="#172554" />
        <path d="M160 250 L190 250 L194 328 L167 328 Z" fill="#0F172A" />
        <path d="M140 264 L138 320 M176 264 L179 320" stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />

        {/* Polished Executive Oxfords */}
        <path d="M123 324 L152 324 L153 347 C146 351 118 351 112 346 C111 340 117 334 123 331 Z" fill="#0F172A" />
        <path d="M113 345 L152 345" stroke="#60A5FA" strokeWidth="1.7" />
        <path d="M166 324 L195 324 L201 334 C208 339 209 345 204 349 L166 349 Z" fill="#0F172A" />
        <path d="M166 345 L205 345" stroke="#60A5FA" strokeWidth="1.7" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 158, 248) */}
      <g className="orias-bone-torso" style={pivotStyle(158, 248)}>
        {/* Right Arm Raised Decisively with Executive Gavel (Shoulder Pivot 194, 170) */}
        <g className="orias-bone-arm-r" style={pivotStyle(194, 170)}>
          {/* Navy Suit Sleeve */}
          <path
            d="M192 164 C212 168 228 178 238 158 L250 172 C238 196 212 198 188 186 Z"
            fill={`url(#${uid}-suit)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M231 161 L245 174 L250 166 L236 154 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />

          {/* Golden-Trimmed Executive Gavel */}
          <g transform="rotate(-18 246 134)">
            {/* Gavel Handle */}
            <rect x="241" y="132" width="9" height="50" rx="4" fill="#1E3A8A" stroke={ORIAS_INK} strokeWidth="1.9" />
            {/* Gavel Head */}
            <rect x="220" y="108" width="50" height="24" rx="5" fill={`url(#${uid}-gavel)`} stroke={ORIAS_INK} strokeWidth="2.1" />
            {/* Gold Executive Bands */}
            <rect x="226" y="108" width="6" height="24" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
            <rect x="258" y="108" width="6" height="24" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
            {/* End Caps */}
            <rect x="216" y="111" width="5" height="18" rx="2" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.6" />
            <rect x="269" y="111" width="5" height="18" rx="2" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.6" />
          </g>

          {/* Hand Gripping Gavel */}
          <path
            d="M235 162 C240 156 249 158 250 164 C251 171 244 176 236 173 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Floating Authority Check-Seal (Prop Bone) */}
        <g className="orias-bone-prop" style={pivotStyle(262, 84)}>
          <circle cx="262" cy="84" r="15" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <circle cx="262" cy="84" r="11" fill="none" stroke="#FFD426" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M256 84 L260 89 L269 78" fill="none" stroke="#1D4ED8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Double-Breasted Executive Navy Suit + White Shirt + Royal-Blue Tie */}
        <g>
          {/* Crisp White Shirt V */}
          <polygon points="138,150 178,150 158,204" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Royal-Blue Executive Tie */}
          <polygon points="154,154 162,154 165,192 158,204 151,192" fill="#2563EB" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="153,152 163,152 160,160 156,160" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />

          {/* Sharp Suit Jacket Body */}
          <path
            d="M120 154 L144 154 L158 198 L172 154 L196 154 L204 256 C178 264 138 264 112 256 Z"
            fill={`url(#${uid}-suit)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Structured Peak Lapels */}
          <path d="M138 152 L158 196 L132 190 L124 168 Z" fill="#1D4ED8" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M178 152 L158 196 L184 190 L192 168 Z" fill="#1E40AF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Double-Breasted Gold Buttons */}
          <circle cx="148" cy="212" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
          <circle cx="168" cy="212" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
          <circle cx="148" cy="230" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
          <circle cx="168" cy="230" r="3" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
          {/* Crisp Pocket Square */}
          <polygon points="174,186 188,186 184,177 177,181" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="173" y1="186" x2="189" y2="186" stroke={ORIAS_INK} strokeWidth="1.9" />
        </g>

        {/* Left Arm Tucking Official Charter Binder (Shoulder Pivot 120, 170) */}
        <g className="orias-bone-arm-l" style={pivotStyle(120, 170)}>
          {/* Official Charter/Blueprint Folder */}
          <g transform="rotate(8 106 218)">
            <rect x="84" y="186" width="46" height="62" rx="6" fill="#2563EB" stroke={ORIAS_INK} strokeWidth="2.1" />
            <rect x="90" y="192" width="34" height="50" rx="3" fill="#EFF6FF" stroke={ORIAS_INK} strokeWidth="1.5" />
            <line x1="96" y1="204" x2="118" y2="204" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
            <line x1="96" y1="213" x2="114" y2="213" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="96" y1="222" x2="118" y2="222" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="100" y="182" width="16" height="8" rx="2.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
          </g>
          {/* Left Sleeve Wrapping Folder */}
          <path
            d="M118 166 C100 178 92 204 102 222 L120 218 C114 206 116 192 126 184 Z"
            fill={`url(#${uid}-suit)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M104 218 C110 214 119 214 123 220 C125 226 117 232 108 229 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Neck */}
        <path
          d="M149 132 L167 132 L168 152 C163 156 153 156 148 152 Z"
          fill={`url(#${uid}-skin)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
        />
        <path d="M150 133 Q158 143 167 138 L167 132 L150 132 Z" fill="#C98F73" opacity="0.48" />

        {/* ARTICULATED HEAD (Neck Pivot 158, 142) */}
        <g className="orias-bone-head" style={pivotStyle(158, 142)}>
          <path d="M122 96 C115 96 115 111 123 114" fill="#EFC3A8" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M194 96 C201 96 201 111 193 114" fill="#EFC3A8" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />

          {/* Sharp Determined Face */}
          <path
            d="M124 76 C124 52 192 52 192 78 C192 102 188 122 177 133 C167 141 151 141 141 135 C129 127 123 112 124 76 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M158 99 L161 108 L155 110" fill="none" stroke="#B57B62" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          {/* Focused Executive Eyes */}
          <g className="orias-bone-blink" style={pivotStyle(158, 100)}>
            <g>
              <path d="M134 97 Q142 91 151 97 Q150 107 142 107 Q134 107 134 97 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="143" cy="100.5" rx="4.5" ry="4.9" fill="#1D4ED8" />
                <circle cx="143" cy="101" r="2.2" fill="#0F172A" />
                <circle cx="141" cy="98.3" r="1.6" fill="#FFFFFF" />
              </g>
              <path d="M132 96 Q142 90 152 96" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <g>
              <path d="M165 97 Q174 91 183 97 Q182 107 174 107 Q166 107 165 97 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="174" cy="100.5" rx="4.5" ry="4.9" fill="#1D4ED8" />
                <circle cx="174" cy="101" r="2.2" fill="#0F172A" />
                <circle cx="172" cy="98.3" r="1.6" fill="#FFFFFF" />
              </g>
              <path d="M164 96 Q174 90 184 96" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>

          {/* Authoritative Structured Brows */}
          <g className="orias-bone-brows" style={pivotStyle(158, 84)}>
            <path d="M132 85 L151 88" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M165 88 L184 85" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Crisp Rectangular Executive Glasses with Silky Glint */}
          <g>
            <rect x="130" y="92" width="24" height="17" rx="4" fill="#EFF6FF" fillOpacity="0.22" stroke="#0F172A" strokeWidth="2.3" />
            <rect x="162" y="92" width="24" height="17" rx="4" fill="#EFF6FF" fillOpacity="0.22" stroke="#0F172A" strokeWidth="2.3" />
            <line x1="154" y1="99" x2="162" y2="99" stroke="#0F172A" strokeWidth="2.3" />
            <line x1="123" y1="98" x2="130" y2="98" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="186" y1="98" x2="193" y2="98" stroke="#0F172A" strokeWidth="2.2" />
            <g className="orias-bone-glint">
              <path d="M135 95 L140 106" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M167 95 L172 106" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </g>

          {/* Confident Decisive Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(158, 122)}>
            <path d="M149 122 Q158 127 168 121" fill="none" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Neat Side-Parted Executive Hair */}
          <g>
            <path
              d="M120 94 C116 66 128 40 156 38 C182 36 200 54 198 84 C196 90 194 94 191 96 C188 76 178 64 162 62 C152 68 136 72 126 78 C124 84 122 90 120 94 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M136 51 Q158 43 182 52" fill="none" stroke="#93C5FD" strokeOpacity="0.48" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={72} cy={126} r={7.5} className="orias-mbti-twinkle" />
      <OriasSparkle cx={224} cy={70} r={5.5} fill="#93C5FD" stroke="#1E3A8A" />
    </g>
  );
}
