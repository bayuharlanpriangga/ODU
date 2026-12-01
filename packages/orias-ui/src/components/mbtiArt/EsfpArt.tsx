import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ESFP — Sang Penghibur (Penjelajah · Kuning)
 * Fluid Rig: Shimmering bright-gold stage bomber jacket with white stripes, dark joggers,
 * gold-white platform sneakers, voluminous wavy chestnut-gold hair, iconic Star-Shaped Gold
 * Sunglasses with glint, dazzling smile, Star Stage Microphone, and floating musical sparkles.
 */
export function EsfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="esfp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FEFCE8" stopOpacity="0.96" />
          <stop offset="56%" stopColor="#FFD426" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-mic-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#FFD426" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-bomber`} x1="112" y1="154" x2="208" y2="246" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="94" y1="36" x2="226" y2="194" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="55%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="68" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF1E6" />
          <stop offset="72%" stopColor="#F5D3BC" />
          <stop offset="100%" stopColor="#E4B497" />
        </linearGradient>
      </defs>

      {/* Spotlight Stage Halo */}
      <circle cx="160" cy="180" r="132" fill={`url(#${uid}-aura)`} />
      <circle
        cx="160"
        cy="160"
        r="96"
        fill="none"
        stroke="#F59E0B"
        strokeOpacity="0.26"
        strokeWidth="1.6"
        strokeDasharray="5 6"
      />
      <g className="orias-bone-shadow" style={pivotStyle(160, 350)}>
        <GroundShadow cx={160} cy={350} rx={80} ry={13} tint="#78350F" />
      </g>

      {/* Grounded Dynamic Stage Stance: Dark Gold-Striped Joggers & Platform Sneakers */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Stage Joggers */}
        <path d="M126 244 L156 244 L147 318 L118 318 Z" fill="#1E293B" />
        <path d="M162 244 L192 244 L200 318 L171 318 Z" fill="#0F172A" />
        {/* Bright Gold Side Stripes */}
        <path d="M125 252 L119 314" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M193 252 L199 314" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />

        {/* Gold-White Platform Sneakers */}
        <path d="M116 316 L148 316 L149 341 L106 342 C104 336 110 328 116 324 Z" fill="#FFD426" />
        <path d="M105 339 L150 339 L150 351 L105 351 Z" fill="#FFFFFF" />
        <path d="M120 327 L140 327" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />

        <path d="M170 316 L202 316 L209 330 C216 335 217 342 211 348 L169 348 Z" fill="#F59E0B" />
        <path d="M169 339 L212 339 L212 351 L169 351 Z" fill="#FFFFFF" />
        <path d="M178 327 L198 327" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 160, 244) */}
      <g className="orias-bone-torso" style={pivotStyle(160, 244)}>
        {/* Voluminous Wavy Stage Hair Back (Silky Phase-Lagged Follow-Through) */}
        <g className="orias-bone-head" style={pivotStyle(160, 142)}>
          <g className="orias-bone-hair" style={pivotStyle(160, 92)}>
            <path
              d="M114 78 C94 104 92 146 108 182 C126 196 194 196 212 182 C228 146 226 104 206 78 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M106 132 Q114 156 110 176" fill="none" stroke="#FDE047" strokeOpacity="0.52" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M214 132 Q206 156 210 176" fill="none" stroke="#FDE047" strokeOpacity="0.52" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>

        {/* Right Arm Raised Singing Into Star Stage Microphone (Shoulder Pivot 194, 170) */}
        <g className="orias-bone-arm-r" style={pivotStyle(194, 170)}>
          {/* Stage Mic Spotlight Glow */}
          <circle
            cx="248"
            cy="126"
            r="36"
            fill={`url(#${uid}-mic-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(248, 126)}
          />
          {/* Gold Bomber Sleeve with White Sport Stripes */}
          <path
            d="M192 164 C212 168 228 176 238 156 L250 170 C236 196 212 198 188 186 Z"
            fill={`url(#${uid}-bomber)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M204 176 Q220 182 234 170" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M232 159 L246 173 L252 165 L238 151 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />

          {/* Star Stage Microphone */}
          <g transform="rotate(18 246 146)">
            <rect x="242" y="138" width="9" height="40" rx="4" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.9" />
            <rect x="243" y="146" width="7" height="5" fill="#FFD426" />
            {/* Sparkling Mesh Mic Head */}
            <circle cx="246.5" cy="128" r="11" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="2" />
            <line x1="236" y1="128" x2="257" y2="128" stroke={ORIAS_INK} strokeWidth="1.7" />
            <path d="M242 121 L248 124" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <OriasSparkle cx={256} cy={118} r={6} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
          </g>

          {/* Hand Gripping Mic */}
          <path
            d="M236 158 C241 152 249 154 250 161 C251 167 244 172 236 169 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Torso: Shimmering Bright-Gold Stage Bomber Jacket + White Star Graphic Tee */}
        <g>
          {/* Crisp White Stage Graphic Tee */}
          <path d="M132 154 L188 154 L190 246 L130 246 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Bold Golden Star Emblem on Tee */}
          <OriasSparkle cx={160} cy={196} r={14} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.7} />

          {/* Bright-Gold Bomber Jacket Panels */}
          <path
            d="M118 154 L144 154 L146 244 L114 240 C112 204 114 172 118 154 Z"
            fill={`url(#${uid}-bomber)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M176 154 L202 154 C206 172 208 204 206 240 L174 244 Z"
            fill={`url(#${uid}-bomber)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Striped Ribbed Collar & Hem */}
          <path d="M116 232 L146 234 L146 244 L114 241 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.8" />
          <path d="M174 234 L204 232 L206 241 L174 244 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.8" />
          <line x1="117" y1="237" x2="145" y2="238" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="175" y1="238" x2="203" y2="237" stroke="#FFFFFF" strokeWidth="1.6" />
          {/* Collar Trim */}
          <path d="M128 150 Q160 162 192 150" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Left Arm Celebratory Raised Stage Gesture (Shoulder Pivot 122, 170) */}
        <g className="orias-bone-arm-l" style={pivotStyle(122, 170)}>
          <path
            d="M120 166 C100 174 84 186 72 166 L62 180 C80 206 106 202 126 186 Z"
            fill={`url(#${uid}-bomber)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M108 180 Q92 186 76 174" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M74 166 L62 180 L69 187 L81 173 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Celebratory Open Hand */}
          <path
            d="M72 168 L62 152 C60 148 66 146 69 150 L75 160 L78 148 C79 145 84 147 83 151 L79 166 C80 173 74 176 69 173 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Musical Notes & Stage Sparkles (Prop + Sub Bones) */}
        <g className="orias-bone-prop" style={pivotStyle(66, 118)}>
          {/* Musical Eighth Note */}
          <path d="M62 132 L62 108 L78 104 L78 126" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="58" cy="132" rx="5.5" ry="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" />
          <ellipse cx="74" cy="126" rx="5.5" ry="4" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.7" />
        </g>
        <g className="orias-bone-sub" style={pivotStyle(266, 86)}>
          <OriasSparkle cx={268} cy={86} r={9} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.4} />
          <circle cx="250" cy="74" r="3.5" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.2" />
        </g>

        {/* Neck */}
        <path
          d="M151 132 L169 132 L170 152 C165 156 155 156 150 152 Z"
          fill={`url(#${uid}-skin)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
        />

        {/* ARTICULATED HEAD (Neck Pivot 160, 142) */}
        <g className="orias-bone-head" style={pivotStyle(160, 142)}>
          {/* Radiant Expressive Face */}
          <path
            d="M126 76 C126 52 194 52 194 78 C194 102 190 120 179 131 C169 140 155 142 145 137 C132 130 125 113 126 76 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="137" cy="113" rx="7" ry="3.8" fill="#FB7185" opacity="0.48" />
          <ellipse cx="183" cy="113" rx="7" ry="3.8" fill="#FB7185" opacity="0.48" />
          <path d="M160 104 L161 110 L158 111" fill="none" stroke="#C58B70" strokeWidth="1.4" strokeLinecap="round" />

          {/* Expressive Brows Peeking Above Star Shades */}
          <g className="orias-bone-brows" style={pivotStyle(160, 82)}>
            <path d="M134 83 Q144 77 152 82" fill="none" stroke="#451A03" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M168 82 Q176 77 186 83" fill="none" stroke="#451A03" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Iconic Star-Shaped Gold Stage Sunglasses with Silky Glint! */}
          <g>
            {/* Left Star Frame */}
            <polygon
              points="142,84 146,94 157,95 148,102 151,113 142,106 133,113 136,102 127,95 138,94"
              fill="#F59E0B"
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Right Star Frame */}
            <polygon
              points="178,84 182,94 193,95 184,102 187,113 178,106 169,113 172,102 163,95 174,94"
              fill="#F59E0B"
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Inner Glossy Amber-Rose Lenses */}
            <polygon
              points="142,89 145,96 152,97 146,101 148,108 142,104 136,108 138,101 132,97 139,96"
              fill="#1E1B4B"
            />
            <polygon
              points="178,89 181,96 188,97 182,101 184,108 178,104 172,108 174,101 168,97 175,96"
              fill="#1E1B4B"
            />
            {/* Bridge */}
            <line x1="154" y1="98" x2="166" y2="98" stroke={ORIAS_INK} strokeWidth="2.4" />
            {/* Silky Moving Glint */}
            <g className="orias-bone-glint">
              <path d="M137 95 L143 103" stroke="#FEF08A" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M173 95 L179 103" stroke="#FEF08A" strokeWidth="2.3" strokeLinecap="round" />
            </g>
          </g>

          {/* Dazzling Singing/Laughing Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(160, 122)}>
            <path d="M148 118 Q160 133 172 118 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M150 119 Q160 124 170 119" fill="#FFFFFF" />
          </g>

          {/* Glamorous Wavy Crown Hair + Gold Stage Headband */}
          <g>
            <path
              d="M120 94 C116 64 130 38 160 36 C190 36 204 64 200 94 C196 78 186 68 174 64 C166 76 152 80 140 74 C144 68 145 62 143 59 C132 66 124 78 120 94 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Gold Stage Headband */}
            <path d="M125 64 Q160 50 195 64" fill="none" stroke="#FFD426" strokeWidth="5" strokeLinecap="round" />
            <path d="M125 64 Q160 50 195 64" fill="none" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinecap="round" />
            <OriasSparkle cx={160} cy={55} r={7} fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth={1.3} />
            <path d="M138 48 Q160 40 182 48" fill="none" stroke="#FDE047" strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={96} cy={78} r={7.5} className="orias-mbti-twinkle" />
      <OriasSparkle cx={224} cy={224} r={5.5} fill="#FFD426" stroke="#B45309" />
    </g>
  );
}
