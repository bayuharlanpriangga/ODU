import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ISFP — Sang Petualang (Penjelajah · Kuning)
 * Fluid Rig: Golden-mustard canvas artist jacket & warm cream scarf, painter pants with
 * colorful paint flecks, canvas sneakers, layered chestnut hair with golden artist beret,
 * wooden rainbow paint palette in left hand, gliding paintbrush in right, and floating brushstroke ribbon.
 */
export function IsfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="isfp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FEFCE8" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#FDE047" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-jacket`} x1="112" y1="154" x2="206" y2="254" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
        <linearGradient id={`${uid}-beret`} x1="116" y1="26" x2="208" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="65%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="108" y1="40" x2="212" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="58%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="210" y1="112" x2="286" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="48%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="68" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2E8" />
          <stop offset="72%" stopColor="#F6D5BE" />
          <stop offset="100%" stopColor="#E6B79B" />
        </linearGradient>
      </defs>

      {/* Sunlit Atelier Canvas Halo */}
      <circle cx="160" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <circle
        cx="160"
        cy="160"
        r="90"
        fill="none"
        stroke="#EAB308"
        strokeOpacity="0.24"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <g className="orias-bone-shadow" style={pivotStyle(160, 350)}>
        <GroundShadow cx={160} cy={350} rx={76} ry={13} tint="#78350F" />
      </g>

      {/* Grounded Painter Pants with Paint Flecks & Mustard Canvas Sneakers */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Warm Brown Painter Pants */}
        <path d="M126 246 L156 246 L150 322 L120 322 Z" fill="#78350F" />
        <path d="M160 246 L190 246 L196 322 L166 322 Z" fill="#5C280B" />
        {/* Playful Paint Flecks on Pants */}
        <circle cx="134" cy="282" r="3" fill="#FDE047" stroke="none" />
        <circle cx="143" cy="296" r="2.5" fill="#38BDF8" stroke="none" />
        <circle cx="179" cy="278" r="3" fill="#F472B6" stroke="none" />
        <circle cx="184" cy="298" r="2.2" fill="#34D399" stroke="none" />

        {/* Yellow-White Canvas Sneakers */}
        <path d="M119 318 L150 318 L151 344 L108 345 C106 339 112 331 119 327 Z" fill="#EAB308" />
        <path d="M107 342 L151 342 L151 351 L107 351 Z" fill="#FFFBEB" />
        <path d="M124 329 L142 329" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

        <path d="M166 318 L197 318 L204 332 C211 337 212 344 206 349 L165 349 Z" fill="#CA8A04" />
        <path d="M165 342 L207 342 L207 351 L165 351 Z" fill="#FFFBEB" />
        <path d="M174 329 L192 329" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 160, 244) */}
      <g className="orias-bone-torso" style={pivotStyle(160, 244)}>
        {/* Flowing Layered Chestnut Back Hair (Phase-Lagged Secondary Motion) */}
        <g className="orias-bone-head" style={pivotStyle(160, 142)}>
          <g className="orias-bone-hair" style={pivotStyle(160, 94)}>
            <path
              d="M120 80 C106 108 106 148 118 184 C136 194 184 194 202 184 C214 148 214 108 200 80 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Right Arm Gliding Artist Paintbrush (Shoulder Pivot 194, 172) */}
        <g className="orias-bone-arm-r" style={pivotStyle(194, 172)}>
          <path
            d="M194 166 C212 172 228 184 240 164 L252 178 C236 202 212 200 188 186 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M233 166 L248 179 L253 171 L238 158 Z" fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Wooden Artist Paintbrush */}
          <g transform="rotate(24 248 154)">
            <path d="M244 190 L248 134 L252 134 L250 190 Z" fill="#B45309" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <rect x="245" y="124" width="10" height="12" rx="2" fill="#CBD5E1" stroke={ORIAS_INK} strokeWidth="1.6" />
            <path d="M245 124 C244 112 250 104 252 104 C256 108 256 118 255 124 Z" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M249 108 C252 110 253 116 253 121" fill="none" stroke="#FEF08A" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          {/* Artist Hand Holding Brush */}
          <path
            d="M236 164 C241 158 250 160 251 166 C252 172 245 177 237 174 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Floating Luminous Paint-Stroke Ribbon (Prop + Sub Bones) */}
        <g className="orias-bone-prop" style={pivotStyle(262, 118)}>
          <path
            d="M248 106 C264 88 286 98 280 120 C274 136 258 134 268 148"
            fill="none"
            stroke={`url(#${uid}-ribbon)`}
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M248 106 C264 88 286 98 280 120"
            fill="none"
            stroke={ORIAS_INK}
            strokeOpacity="0.4"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
        <g className="orias-bone-sub" style={pivotStyle(274, 88)}>
          <OriasSparkle cx={274} cy={88} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.3} />
          <circle cx="288" cy="108" r="3.2" fill="#38BDF8" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* Torso: Golden-Mustard Canvas Artist Jacket + Cream Knit Scarf + Apron Strap */}
        <g>
          {/* Cream Inner Shirt */}
          <path d="M132 154 L188 154 L190 248 L130 248 Z" fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Golden-Mustard Artist Jacket Panels */}
          <path
            d="M120 156 L146 156 L148 248 L114 244 C112 208 114 174 120 156 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M174 156 L200 156 C206 174 208 208 206 244 L172 248 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Pockets with Sketch Pencil & Paint Tube */}
          <rect x="176" y="210" width="22" height="20" rx="4" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.7" />
          <line x1="184" y1="201" x2="184" y2="212" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="190" y1="203" x2="190" y2="212" stroke="#F472B6" strokeWidth="2.8" strokeLinecap="round" />

          {/* Cozy Cream-Amber Draped Scarf */}
          <path
            d="M132 148 C146 164 174 164 188 148 C194 158 192 172 180 178 C166 184 152 184 138 178 C128 172 126 158 132 148 Z"
            fill="#FEF3C7"
            stroke={ORIAS_INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M142 176 L158 178 L152 222 L136 218 Z" fill="#FDE68A" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M138 210 L153 213" stroke="#D97706" strokeWidth="2.2" />
        </g>

        {/* Left Arm Holding Colorful Wooden Paint Palette (Shoulder Pivot 122, 172) */}
        <g className="orias-bone-arm-l" style={pivotStyle(122, 172)}>
          {/* Left Jacket Sleeve */}
          <path
            d="M120 168 C100 180 92 204 102 220 L118 214 C114 202 118 190 128 184 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Classic Painter's Wooden Palette */}
          <g transform="rotate(-12 88 212)">
            <path
              d="M54 206 C52 184 78 174 102 182 C122 188 128 210 116 226 C106 238 88 238 78 230 C74 226 78 216 70 214 C62 212 56 218 54 206 Z"
              fill="#FDE68A"
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Thumb Hole */}
            <circle cx="98" cy="218" r="5" fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth="1.6" />
            {/* Vibrant Orias Paint Dabs */}
            <circle cx="68" cy="196" r="5.5" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.3" />
            <circle cx="82" cy="188" r="5.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
            <circle cx="98" cy="190" r="5.5" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1.3" />
            <circle cx="110" cy="202" r="5.5" fill="#38BDF8" stroke={ORIAS_INK} strokeWidth="1.3" />
            <circle cx="76" cy="210" r="4.8" fill="#8B5CF6" stroke={ORIAS_INK} strokeWidth="1.3" />
          </g>
          {/* Thumb Holding Palette */}
          <path
            d="M95 212 C100 208 108 210 109 216 C110 222 103 226 96 223 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.8"
          />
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
          {/* Gentle Expressive Face */}
          <path
            d="M126 78 C126 54 194 54 194 80 C194 104 190 120 179 131 C169 140 155 142 145 137 C132 130 125 113 126 78 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="139" cy="113" rx="6.8" ry="3.6" fill="#FDA4AF" opacity="0.46" />
          <ellipse cx="181" cy="113" rx="6.8" ry="3.6" fill="#FDA4AF" opacity="0.46" />
          <path d="M159 102 L158 110 L162 111" fill="none" stroke="#C58B70" strokeWidth="1.4" strokeLinecap="round" />

          {/* Soulful Warm Amber Eyes (Crossfade to Happy Crescents) */}
          <g className="orias-bone-eyes-open">
            <g className="orias-bone-blink" style={pivotStyle(160, 102)}>
              <g>
                <path d="M135 98 Q144 91 153 98 Q152 109 144 109 Q136 109 135 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="144.5" cy="102" rx="5" ry="5.5" fill="#D97706" />
                  <circle cx="144.5" cy="102.5" r="2.4" fill="#451A03" />
                  <circle cx="142.3" cy="99.3" r="1.9" fill="#FFFFFF" />
                  <circle cx="146.8" cy="104.8" r="1.2" fill="#FEF08A" />
                </g>
                <path d="M133 97 Q144 89 154 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <g>
                <path d="M167 98 Q176 91 185 98 Q184 109 176 109 Q168 109 167 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="175.5" cy="102" rx="5" ry="5.5" fill="#D97706" />
                  <circle cx="175.5" cy="102.5" r="2.4" fill="#451A03" />
                  <circle cx="173.3" cy="99.3" r="1.9" fill="#FFFFFF" />
                  <circle cx="177.8" cy="104.8" r="1.2" fill="#FEF08A" />
                </g>
                <path d="M166 97 Q176 89 187 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>
          </g>

          <g className="orias-bone-eyes-happy">
            <path d="M135 103 Q144 92 153 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M167 103 Q176 92 185 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Soft Expressive Artist Brows */}
          <g className="orias-bone-brows" style={pivotStyle(160, 85)}>
            <path d="M135 86 Q144 81 152 85" fill="none" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M168 85 Q176 81 185 86" fill="none" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Warm Free-Spirited Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(160, 123)}>
            <path d="M151 123 Q160 129 169 122" fill="none" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Layered Chestnut Bangs + Golden Artist Beret */}
          <g>
            <path
              d="M122 102 C118 70 130 44 160 42 C190 42 202 70 198 102 C194 84 186 72 174 68 C166 78 152 84 140 78 C144 72 145 66 144 63 C132 70 125 84 122 102 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M124 86 C118 108 120 134 129 150 C133 136 132 112 132 92 Z" fill="#78350F" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M196 86 C202 108 200 134 191 150 C187 136 188 112 188 92 Z" fill="#78350F" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />

            {/* Golden Artist Beret */}
            <path
              d="M114 68 C108 42 136 26 172 30 C198 34 210 48 202 68 C180 58 138 58 114 68 Z"
              fill={`url(#${uid}-beret)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M118 68 Q158 56 200 68" fill="none" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M158 29 C156 22 162 20 165 26" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M134 42 Q158 35 184 42" fill="none" stroke="#FEF08A" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={72} cy={128} r={7.5} className="orias-mbti-twinkle" />
      <OriasSparkle cx={224} cy={70} r={5.5} fill="#F472B6" stroke="#92400E" />
    </g>
  );
}
