import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ISTJ — Sang Ahli Logistik (Penjaga · Biru)
 * Rigged Skeleton: Waist breath/lean, articulated fountain-pen check-off right arm,
 * clipboard-presenting left arm with pulsing golden verified seal, cursor-tracking eyes
 * behind spectacles with animated specular glint sweep, and crisp approving head nod.
 */
export function IstjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="istj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#60A5FA" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-shirt`} x1="115" y1="150" x2="195" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id={`${uid}-vest`} x1="118" y1="158" x2="198" y2="255" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="52%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="126" y1="68" x2="188" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF1E6" />
          <stop offset="72%" stopColor="#F4D2BC" />
          <stop offset="100%" stopColor="#E2B295" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="112" y1="38" x2="196" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="58%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-board`} x1="176" y1="192" x2="256" y2="274" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      {/* Precision Blueprint Aura */}
      <circle cx="158" cy="180" r="132" fill={`url(#${uid}-aura)`} />
      <rect
        x="74"
        y="84"
        width="172"
        height="172"
        rx="28"
        fill="none"
        stroke="#3B82F6"
        strokeOpacity="0.18"
        strokeWidth="1.4"
        strokeDasharray="6 6"
      />
      <g className="orias-bone-shadow" style={pivotStyle(158, 350)}>
        <GroundShadow cx={158} cy={350} rx={74} ry={13} tint="#1E3A8A" />
      </g>

      {/* Grounded Lower Body: Tailored Slate Trousers & Polished Oxfords */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M158 258 L188 258 L190 328 L164 328 Z" fill="#1E293B" />
        <path d="M124 258 L156 258 L152 330 L126 330 Z" fill="#334155" />
        <path d="M140 266 L138 322" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M174 266 L176 322" stroke="#475569" strokeWidth="1.3" strokeLinecap="round" />

        <path d="M124 324 L152 324 L154 340 C159 344 160 350 153 351 L118 351 C116 348 118 342 123 338 Z" fill="#0F172A" />
        <path d="M164 324 L191 324 L196 340 C203 343 205 349 198 351 L162 351 Z" fill="#0B1220" />
        <path d="M122 344 Q130 342 138 344" stroke="#93D2FF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M182 344 Q189 342 195 345" stroke="#93D2FF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 157, 252) */}
      <g className="orias-bone-torso" style={pivotStyle(157, 252)}>
        {/* Right Arm Holding Upright Fountain Pen (Shoulder Pivot 122, 168) */}
        <g className="orias-bone-arm-r" style={pivotStyle(122, 168)}>
              <path
                d="M118 164 C98 176 86 196 86 218 C86 226 96 228 103 222 L116 202 L126 184 Z"
                fill={`url(#${uid}-shirt)`}
                stroke={ORIAS_INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M84 206 L104 214 L99 225 L80 218 Z"
                fill="#FFFFFF"
                stroke={ORIAS_INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="96" cy="219" r="2.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="0.9" />
              <g transform="rotate(-14 88 186)">
                <rect x="83" y="156" width="8.5" height="52" rx="3" fill="#1D4ED8" stroke={ORIAS_INK} strokeWidth="1.8" />
                <polygon points="83,156 91.5,156 87.2,143" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
                <rect x="83" y="170" width="8.5" height="4.5" fill="#93D2FF" stroke={ORIAS_INK} strokeWidth="1.1" />
              </g>
              <path
                d="M82 204 C79 198 86 193 94 196 C100 198 102 206 99 212 C94 216 84 214 82 204 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="1.9"
            />
        </g>

          {/* Torso: Crisp Ice-Blue Formal Shirt + Tailored Cobalt Waistcoat + Tie */}
          <g>
            <path
              d="M126 156 L188 156 L190 250 L124 250 Z"
              fill={`url(#${uid}-shirt)`}
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M124 158 C131 156 138 156 143 158 L157 198 L171 158 C176 156 183 156 190 158 C194 176 195 218 194 252 L169 258 L157 250 L145 258 L120 252 C119 218 120 176 124 158 Z"
              fill={`url(#${uid}-vest)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M127 170 L125 244" stroke="#93D2FF" strokeOpacity="0.52" strokeWidth="2" strokeLinecap="round" />
            <path d="M140 162 L157 202 L174 162" fill="none" stroke="#93D2FF" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M131 232 L147 234" stroke="#93D2FF" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M167 234 L183 232" stroke="#1E3A8A" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M142 148 L157 162 L144 169 L136 156 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M172 148 L157 162 L170 169 L178 156 Z" fill="#E0F2FE" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="153,160 161,160 164,190 157,198 150,190" fill="#0F172A" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="150" y="176" width="14" height="3.6" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1" />
            <circle cx="157" cy="212" r="2.6" fill="#E0F2FE" stroke={ORIAS_INK} strokeWidth="1.1" />
            <circle cx="157" cy="227" r="2.6" fill="#E0F2FE" stroke={ORIAS_INK} strokeWidth="1.1" />
            <circle cx="157" cy="242" r="2.6" fill="#E0F2FE" stroke={ORIAS_INK} strokeWidth="1.1" />
            <rect x="123" y="253" width="68" height="8" rx="2" fill="#0F172A" stroke={ORIAS_INK} strokeWidth="1.7" />
            <rect x="151" y="252" width="12" height="10" rx="2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
          </g>

          {/* Left Arm + Architectural Ledger / Clipboard (Shoulder Pivot 188, 168) */}
          <g className="orias-bone-arm-l" style={pivotStyle(188, 168)}>
              <path
                d="M189 162 C207 174 217 195 215 218 L196 220 C196 204 191 190 185 180 Z"
                fill={`url(#${uid}-shirt)`}
                stroke={ORIAS_INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <g transform="rotate(-7 216 232)">
                <rect x="180" y="190" width="72" height="86" rx="10" fill={`url(#${uid}-board)`} stroke={ORIAS_INK} strokeWidth="2.2" />
                <rect x="187" y="201" width="58" height="67" rx="5" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.5" />
                <rect x="202" y="185" width="28" height="13" rx="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" />
                <circle cx="216" cy="191.5" r="2.4" fill="#1E3A8A" />
                <path d="M194 214 L197 217 L203 210" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="208" y1="214" x2="236" y2="214" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />

                <path d="M194 228 L197 231 L203 224" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="208" y1="228" x2="232" y2="228" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />

                <path d="M194 242 L197 245 L203 238" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="208" y1="242" x2="237" y2="242" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />

                {/* Golden Verified Star Seal */}
                <g className="orias-bone-sub" style={pivotStyle(230, 256)}>
                  <circle cx="230" cy="256" r="8" fill="#FFF8D4" stroke="#E5B800" strokeWidth="1.4" />
                  <OriasSparkle cx={230} cy={256} r={5} strokeWidth={0.7} />
                </g>
              </g>
              <path
                d="M174 228 C176 221 186 220 192 224 C196 228 195 236 189 239 L177 238 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
          </g>

          {/* Neck */}
          <path
            d="M148 134 L167 134 L168 154 C162 158 153 158 147 154 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2"
          />
          <path d="M149 135 Q158 146 167 140 L167 134 L149 134 Z" fill="#C98F73" opacity="0.52" />

          {/* ARTICULATED HEAD (Neck Pivot 157, 142) */}
          <g className="orias-bone-head" style={pivotStyle(157, 142)}>
              <path d="M120 98 C113 98 113 112 120 115" fill="#F0C5AA" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
              <path d="M192 98 C199 98 199 112 192 115" fill="#EBBF9F" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />

              <path
                d="M122 76 C122 54 190 54 192 78 C193 102 190 120 179 131 C169 140 156 143 145 140 C131 136 122 122 121 104 Z"
                fill={`url(#${uid}-skin)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path d="M123 104 C124 123 134 136 150 140 C135 138 123 125 121 106 Z" fill="#DFAD92" opacity="0.45" />
              <path d="M158 99 L160 111 L154 113" fill="none" stroke="#B57B62" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

              {/* Calm Dependable Cobalt Eyes (Natural Blink + Fluid Gaze Tracking) */}
              <g className="orias-bone-blink" style={pivotStyle(156, 102)}>
                <g>
                  <path d="M132 98 Q140 94 148 98 Q148 107 140 107 Q132 107 132 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
                  <g className="orias-bone-eyes">
                    <circle cx="140.5" cy="101.8" r="4.1" fill="#1D4ED8" />
                    <circle cx="140.5" cy="102" r="2.0" fill="#0F172A" />
                    <circle cx="138.8" cy="99.6" r="1.4" fill="#FFFFFF" />
                  </g>
                  <path d="M131 97 Q140 92 149 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
                </g>
                <g>
                  <path d="M164 98 Q172 94 180 98 Q180 107 172 107 Q164 107 164 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
                  <g className="orias-bone-eyes">
                    <circle cx="171.5" cy="101.8" r="4.1" fill="#1D4ED8" />
                    <circle cx="171.5" cy="102" r="2.0" fill="#0F172A" />
                    <circle cx="169.8" cy="99.6" r="1.4" fill="#FFFFFF" />
                  </g>
                  <path d="M163 97 Q172 92 181 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
                </g>
              </g>

              {/* Neat Straight Brows */}
              <g className="orias-bone-brows" style={pivotStyle(156, 86)}>
                <path d="M130 86 L149 87" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M163 87 L182 86" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
              </g>

              {/* Structured Rectangular Spectacles with Silky Glint Sweep */}
              <g>
                <rect x="126" y="92" width="26" height="19" rx="4.5" fill="#E0F2FE" fillOpacity="0.28" stroke="#1E3A8A" strokeWidth="2.5" />
                <rect x="160" y="92" width="26" height="19" rx="4.5" fill="#E0F2FE" fillOpacity="0.28" stroke="#1E3A8A" strokeWidth="2.5" />
                <path d="M152 100 L160 100" stroke="#1E3A8A" strokeWidth="2.4" />
                <path d="M121 98 L126 98 M186 98 L192 98" stroke="#1E3A8A" strokeWidth="2.2" />
                <g className="orias-bone-glint">
                  <path d="M131 96 L136 107" stroke="#FFFFFF" strokeOpacity="0.84" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M165 96 L170 107" stroke="#FFFFFF" strokeOpacity="0.84" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              </g>

              {/* Composed Trustworthy Slight Smile */}
              <path d="M148 124 Q157 128 166 123" fill="none" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />

              {/* Impeccably Combed Side-Part Hair */}
              <g>
                <path
                  d="M119 96 C114 76 118 52 138 44 C156 37 180 41 192 54 C200 64 198 84 192 98 C191 82 184 72 174 68 C162 72 146 74 134 72 C128 77 123 86 119 96 Z"
                  fill={`url(#${uid}-hair)`}
                  stroke={ORIAS_INK}
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path d="M138 52 Q158 46 180 54" fill="none" stroke="#93D2FF" strokeOpacity="0.58" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M136 62 L134 72" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
              </g>
          </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={248} cy={136} r={8} className="orias-mbti-twinkle" />
      <OriasSparkle cx={72} cy={126} r={6.5} fill="#93D2FF" stroke="#1D4ED8" />
      <OriasSparkle cx={268} cy={222} r={5.5} fill="#FFFFFF" stroke="#2563EB" />
      <circle cx="88" cy="108" r="2.8" fill="#60A5FA" />
    </g>
  );
}
