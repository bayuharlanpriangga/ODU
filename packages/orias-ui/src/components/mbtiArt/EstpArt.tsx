import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ESTP — Sang Pengusaha (Penjelajah · Kuning)
 * Rigged Skeleton: Streetwear swagger breath/lean, snappy double finger-gun pointing right arm
 * that tracks pointer aim, left arm + skateboard kick-tilt pop, cocky raised brows &
 * glossy reactive lens reflection sweep across dark rebel shades.
 */
export function EstpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="estp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#FACC15" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-jacket`} x1="94" y1="150" x2="200" y2="258" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE047" />
          <stop offset="52%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="120" y1="64" x2="184" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0E3" />
          <stop offset="70%" stopColor="#F2CCB0" />
          <stop offset="100%" stopColor="#DFAD8D" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="108" y1="30" x2="196" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3F332B" />
          <stop offset="60%" stopColor="#231B18" />
          <stop offset="100%" stopColor="#140F10" />
        </linearGradient>
        <linearGradient id={`${uid}-deck`} x1="210" y1="156" x2="262" y2="294" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>

      {/* High-Energy Kinetic Backdrop */}
      <circle cx="158" cy="182" r="134" fill={`url(#${uid}-aura)`} />
      <path
        d="M52 216 Q42 152 88 94"
        fill="none"
        stroke="#F59E0B"
        strokeOpacity="0.34"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="10 8"
      />
      <path
        d="M254 96 Q284 146 274 202"
        fill="none"
        stroke="#FACC15"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="8 8"
      />
      <g className="orias-bone-shadow" style={pivotStyle(154, 350)}>
        <GroundShadow cx={154} cy={350} rx={84} ry={13} tint="#854D0E" />
      </g>

      {/* Grounded Lower Body: Streetwear Dark Denim Joggers & Chunky High-Top Sneakers */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M114 252 L148 254 L132 326 L104 324 Z" fill="#1F2433" />
        <path d="M150 254 L186 252 L198 324 L170 326 Z" fill="#181C28" />
        <path d="M116 290 L137 291" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M168 291 L191 290" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M112 254 Q102 276 122 284"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="2.8"
          strokeDasharray="3 2.5"
          strokeLinecap="round"
        />

        {/* Left High-Top Sneaker */}
        <path d="M102 318 L134 320 L132 346 L89 348 C86 343 92 334 100 330 Z" fill="#FACC15" />
        <path d="M89 344 L133 343 L133 351 L88 351 Z" fill="#FFFFFF" />
        <path d="M104 326 L128 328" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M100 335 L118 336" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

        {/* Right High-Top Sneaker */}
        <path d="M168 320 L199 318 L206 332 C214 336 218 344 214 349 L169 349 Z" fill="#FACC15" />
        <path d="M169 343 L215 343 L215 351 L169 351 Z" fill="#FFFFFF" />
        <path d="M174 328 L197 326" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M185 335 L202 336" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 152, 248) */}
      <g className="orias-bone-torso" style={pivotStyle(152, 248)}>
        {/* Right Arm: Fluid Rebel Finger-Gun Gesture (Shoulder Pivot 116, 172) */}
        <g className="orias-bone-arm-r" style={pivotStyle(116, 172)}>
              <path
                d="M114 164 C94 176 74 188 58 192 L64 212 C86 208 106 198 122 186 Z"
                fill={`url(#${uid}-jacket)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path d="M74 191 L106 177" stroke="#18181B" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M56 192 L65 190 L70 210 L61 212 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
              <path
                d="M58 193 L35 193 C31 193 31 199 35 200 L48 201 C45 204 46 211 52 212 L62 210 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M54 193 L51 182 C50 179 56 178 58 182 L61 193 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M50 194 L61 192 L63 209 L52 210 C49 206 49 199 50 194 Z"
                fill="#18181B"
                stroke={ORIAS_INK}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <circle cx="55.5" cy="199" r="1.7" fill="#FFD426" />
              <circle cx="56.5" cy="204.5" r="1.5" fill="#FFD426" />
        </g>

          {/* Torso: Black Graphic Tee + Open Yellow-Black Moto Biker Jacket */}
          <g>
            <path
              d="M122 152 L182 152 L184 252 L118 252 Z"
              fill="#18181B"
              stroke={ORIAS_INK}
              strokeWidth="2.2"
            />
            <polygon points="153,182 145,199 152,199 148,214 161,195 154,195" fill="#FFD426" />

            <path
              d="M114 156 L138 154 L142 248 L112 246 C106 218 106 184 114 156 Z"
              fill={`url(#${uid}-jacket)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M166 154 L192 158 C200 184 200 218 194 246 L164 248 Z"
              fill={`url(#${uid}-jacket)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M112 158 L134 155 L132 169 L109 173 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M169 155 L192 158 L195 173 L172 169 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />

            <polygon points="134,158 144,186 125,192 122,172" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <polygon points="170,158 160,186 179,192 182,172" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M126 173 L135 184 M178 173 L169 184" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
            <circle cx="130" cy="184" r="2.2" fill="#E2E8F0" />
            <circle cx="174" cy="184" r="2.2" fill="#E2E8F0" />
            <path d="M172 194 L172 244" stroke="#E2E8F0" strokeWidth="2.2" strokeDasharray="3 2" strokeLinecap="round" />
            <path d="M116 184 L118 238" stroke="#FEF9C3" strokeOpacity="0.78" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M189 184 L187 238" stroke="#CA8A04" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />

            <rect x="116" y="244" width="74" height="10" rx="2.5" fill="#111115" stroke={ORIAS_INK} strokeWidth="2" />
            <rect x="145" y="243" width="16" height="12" rx="2.5" fill="#E2E8F0" stroke={ORIAS_INK} strokeWidth="1.6" />
          </g>

          {/* Left Arm + Tucked Street Skateboard (Locked to Left Shoulder Pivot 190, 172) */}
          <g className="orias-bone-arm-l" style={pivotStyle(190, 172)}>
              {/* Stylized Graphic Street Skateboard */}
              <g transform="rotate(14 236 226)">
                <rect x="210" y="182" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
                <rect x="252" y="182" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
                <rect x="210" y="254" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
                <rect x="252" y="254" width="10" height="14" rx="4" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.6" />
                <rect
                  x="216"
                  y="154"
                  width="40"
                  height="144"
                  rx="20"
                  fill={`url(#${uid}-deck)`}
                  stroke={ORIAS_INK}
                  strokeWidth="2.3"
                />
                <path d="M217 196 L255 182 L255 204 L217 218 Z" fill="#18181B" />
                <path d="M217 234 L255 220 L255 234 L217 248 Z" fill="#5227CC" />
                <OriasSparkle cx={236} cy={262} r={8.5} fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth={1.3} />
                <circle cx="231" cy="186" r="1.8" fill="#18181B" />
                <circle cx="241" cy="186" r="1.8" fill="#18181B" />
                <circle cx="231" cy="260" r="1.8" fill="#18181B" />
                <circle cx="241" cy="260" r="1.8" fill="#18181B" />
              </g>

              {/* Left Arm Wrapping Over Deck */}
              <path
                d="M190 166 C208 176 222 196 226 216 L208 224 C202 208 194 196 184 188 Z"
                fill={`url(#${uid}-jacket)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path d="M204 216 L225 209 L228 219 L207 226 Z" fill="#18181B" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
              <path
                d="M210 222 C216 219 227 219 232 224 C235 228 232 234 224 235 L212 233 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
          </g>

          {/* Neck */}
          <path
            d="M142 132 L162 132 L164 154 C157 158 147 158 141 154 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2"
          />
          <path d="M143 133 Q152 144 162 138 L162 132 L143 132 Z" fill="#C78C6E" opacity="0.52" />

          {/* ARTICULATED HEAD (Neck Pivot 152, 142) */}
          <g className="orias-bone-head" style={pivotStyle(152, 142)}>
              <path d="M116 96 C109 96 109 111 116 114" fill="#EDC1A4" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
              <circle cx="114" cy="112" r="2.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />

              <path
                d="M119 74 C119 52 186 52 188 76 C190 100 187 118 176 130 C166 140 153 143 142 140 C128 135 119 121 118 102 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path d="M158 98 L162 108 L156 110" fill="none" stroke="#B57B62" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

              {/* Cocky Raised Eyebrows */}
              <g className="orias-bone-brows" style={pivotStyle(155, 81)}>
                <path d="M126 83 Q138 78 149 84" fill="none" stroke="#1C1513" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M162 82 Q173 75 184 80" fill="none" stroke="#1C1513" strokeWidth="2.8" strokeLinecap="round" />
              </g>

              {/* Sleek Rebel Dark Shades with Fluid Glint Sweep */}
              <g>
                <path
                  d="M120 88 L153 90 L149 107 C146 110 128 110 124 106 Z"
                  fill="#18181B"
                  stroke={ORIAS_INK}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M159 90 L191 87 L188 105 C184 109 166 109 162 106 Z"
                  fill="#18181B"
                  stroke={ORIAS_INK}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M152 93 L160 93" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M121 89 L152 91 M160 91 L190 88" stroke="#FACC15" strokeWidth="1.4" strokeLinecap="round" />
                <g className="orias-bone-glint">
                  <path d="M128 92 L134 104 M136 92 L140 100" stroke="#93D2FF" strokeOpacity="0.88" strokeWidth="2.3" strokeLinecap="round" />
                  <path d="M167 92 L173 104 M175 92 L179 100" stroke="#FEF08A" strokeOpacity="0.92" strokeWidth="2.3" strokeLinecap="round" />
                </g>
              </g>

              {/* Big Charismatic Asymmetric Grin */}
              <g className="orias-bone-mouth" style={pivotStyle(157, 121)}>
                <path
                  d="M141 119 Q158 122 173 115 C171 128 153 132 141 119 Z"
                  fill="#FFFFFF"
                  stroke={ORIAS_INK}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M146 122 Q158 124 169 120" fill="none" stroke="#E2E8F0" strokeWidth="1.1" />
              </g>

              {/* Spiky Swept-Back Rebel Undercut Hair + Golden Highlight Tips */}
              <g>
                <path
                  d="M116 92 C110 74 114 54 128 46 L122 36 L142 42 L152 28 L166 40 L182 32 L180 48 C194 52 198 68 190 88 C186 74 176 66 164 64 C150 68 136 69 124 72 Z"
                  fill={`url(#${uid}-hair)`}
                  stroke={ORIAS_INK}
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path d="M146 37 L152 29 L158 38 Z" fill="#FACC15" stroke={ORIAS_INK} strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M174 37 L181 33 L179 43 Z" fill="#FACC15" stroke={ORIAS_INK} strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M132 54 Q152 47 174 52" fill="none" stroke="#FDE047" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />
              </g>
          </g>
      </g>

      {/* High-Energy Orias Sparkles & Kinetic Burst */}
      <OriasSparkle cx={48} cy={156} r={9} className="orias-mbti-twinkle" />
      <OriasSparkle cx={264} cy={120} r={7.5} fill="#FFD426" stroke="#B45309" />
      <OriasSparkle cx={94} cy={76} r={6} fill="#93D2FF" stroke="#1D4ED8" />
      <circle cx="44" cy="222" r="3.2" fill="#FACC15" />
    </g>
  );
}
