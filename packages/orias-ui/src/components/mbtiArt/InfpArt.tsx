import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * INFP — Sang Mediator (Diplomat · Hijau)
 * Fluid Rig: Pastel-mint knit sweater & pleated emerald skirt, forest leaf beret,
 * wavy flowing forest-green hair, dreamy eyes that crossfade into warm crescents,
 * cradling an open glowing poetry journal with floating golden petals & emerald butterfly.
 */
export function InfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="infp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#6EE7B7" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-book-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#6EE7B7" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sweater`} x1="114" y1="154" x2="204" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="55%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id={`${uid}-skirt`} x1="112" y1="226" x2="212" y2="316" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="60%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="104" y1="42" x2="218" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="55%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
        <linearGradient id={`${uid}-beret`} x1="116" y1="26" x2="206" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="65%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="134" y1="68" x2="194" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2E9" />
          <stop offset="72%" stopColor="#F7D6C2" />
          <stop offset="100%" stopColor="#E7B89E" />
        </linearGradient>
      </defs>

      {/* Soft Meadow Dream Halo */}
      <circle cx="162" cy="182" r="130" fill={`url(#${uid}-aura)`} />
      <circle
        cx="162"
        cy="158"
        r="92"
        fill="none"
        stroke="#34D399"
        strokeOpacity="0.22"
        strokeWidth="1.4"
        strokeDasharray="5 7"
      />
      <g className="orias-bone-shadow" style={pivotStyle(162, 350)}>
        <GroundShadow cx={162} cy={350} rx={72} ry={13} tint="#065F46" />
      </g>

      {/* Grounded Lower Legs, Socks, Mary-Jane Flats & Pleated Emerald Skirt */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Soft Legs & Cream Socks */}
        <path d="M140 302 L154 302 L154 338 L139 338 Z" fill="#FFFBEB" />
        <path d="M170 302 L184 302 L186 338 L171 338 Z" fill="#FEF3C7" />
        {/* Emerald Mary-Jane Flats */}
        <path d="M137 334 L156 334 L157 348 C148 352 130 351 126 346 C125 341 131 337 137 334 Z" fill="#065F46" />
        <path d="M169 334 L188 334 C194 338 200 342 198 347 C194 352 177 352 168 348 Z" fill="#047857" />
        <path d="M137 339 L155 339 M169 339 L188 339" stroke="#FFD426" strokeWidth="1.7" />

        {/* Pleated Flowing Emerald Skirt */}
        <path
          d="M128 232 L196 232 L212 310 C184 320 140 320 112 310 Z"
          fill={`url(#${uid}-skirt)`}
        />
        <path d="M142 238 L134 312 M162 238 L162 315 M182 238 L190 312" stroke="#064E3B" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M115 301 C142 310 182 310 209 301" fill="none" stroke="#A7F3D0" strokeWidth="2.4" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 162, 238) */}
      <g className="orias-bone-torso" style={pivotStyle(162, 238)}>
        {/* Flowing Wavy Forest-Green Back Hair (Phase-Lagged Secondary Motion) */}
        <g className="orias-bone-head" style={pivotStyle(162, 142)}>
          <g className="orias-bone-hair" style={pivotStyle(162, 94)}>
            <path
              d="M122 80 C106 112 104 156 116 198 C124 218 148 220 162 214 C178 220 204 216 210 194 C220 156 218 112 200 80 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M115 142 Q122 168 119 194" fill="none" stroke="#34D399" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M208 140 Q201 168 204 192" fill="none" stroke="#34D399" strokeOpacity="0.38" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>

        {/* Cozy Pastel-Mint Knit Sweater + Peter Pan Collar + Ribbon Bow */}
        <g>
          <path
            d="M126 154 C116 164 114 190 120 238 L204 238 C210 190 208 164 198 154 Z"
            fill={`url(#${uid}-sweater)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Knit Vertical Texture Lines */}
          <path d="M138 176 L136 228 M162 182 L162 230 M186 176 L188 228" stroke="#059669" strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" />
          {/* Waistband Ribbing */}
          <path d="M120 228 L204 228 L204 239 L120 239 Z" fill="#34D399" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Scalloped Cream Collar */}
          <path
            d="M142 148 C144 162 154 168 162 162 C170 168 180 162 182 148 C176 156 148 156 142 148 Z"
            fill="#FFFBEB"
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Golden Leaf Ribbon Bow */}
          <path d="M162 162 L151 172 L156 158 Z M162 162 L173 172 L168 158 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="162" cy="162" r="3.4" fill="#F59E0B" stroke={ORIAS_INK} strokeWidth="1.4" />
        </g>

        {/* Neck */}
        <path
          d="M153 132 L171 132 L172 152 C167 156 157 156 152 152 Z"
          fill={`url(#${uid}-skin)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
        />
        <path d="M154 133 Q162 143 171 138 L171 132 L154 132 Z" fill="#C98F73" opacity="0.45" />

        {/* ARTICULATED HEAD (Neck Pivot 162, 142) */}
        <g className="orias-bone-head" style={pivotStyle(162, 142)}>
          {/* Soft Rounded Face */}
          <path
            d="M128 78 C128 54 196 54 196 80 C196 104 192 120 181 131 C171 140 157 142 147 137 C134 130 127 113 128 78 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="141" cy="113" rx="7" ry="3.8" fill="#FDA4AF" opacity="0.5" />
          <ellipse cx="183" cy="113" rx="7" ry="3.8" fill="#FDA4AF" opacity="0.5" />
          <path d="M161 102 L160 110 L164 111" fill="none" stroke="#C58B70" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Dreamy Sparkling Forest Eyes (Crossfades to Warm Crescents) */}
          <g className="orias-bone-eyes-open">
            <g className="orias-bone-blink" style={pivotStyle(162, 102)}>
              <g>
                <path d="M137 98 Q146 90 155 98 Q154 110 146 110 Q138 110 137 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="146.5" cy="102.5" rx="5.1" ry="5.6" fill="#10B981" />
                  <circle cx="146.5" cy="103" r="2.5" fill="#064E3B" />
                  <circle cx="144.3" cy="99.5" r="2" fill="#FFFFFF" />
                  <circle cx="148.8" cy="105.4" r="1.2" fill="#FEF08A" />
                </g>
                <path d="M135 97 Q146 89 156 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <g>
                <path d="M169 98 Q178 90 187 98 Q186 110 178 110 Q170 110 169 98 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="177.5" cy="102.5" rx="5.1" ry="5.6" fill="#10B981" />
                  <circle cx="177.5" cy="103" r="2.5" fill="#064E3B" />
                  <circle cx="175.3" cy="99.5" r="2" fill="#FFFFFF" />
                  <circle cx="179.8" cy="105.4" r="1.2" fill="#FEF08A" />
                </g>
                <path d="M168 97 Q178 89 189 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>
          </g>

          {/* Warm Happy Crescent Eyes (^ ^) */}
          <g className="orias-bone-eyes-happy">
            <path d="M137 103 Q146 92 155 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M169 103 Q178 92 187 103" fill="none" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Soft Poetic Brows */}
          <g className="orias-bone-brows" style={pivotStyle(162, 85)}>
            <path d="M137 86 Q146 81 154 85" fill="none" stroke="#065F46" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M170 85 Q178 81 187 86" fill="none" stroke="#065F46" strokeWidth="2.1" strokeLinecap="round" />
          </g>

          {/* Gentle Dreamy Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(162, 123)}>
            <path d="M154 123 Q162 129 170 123" fill="none" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Soft Framing Bangs + Side Locks */}
          <g>
            <path
              d="M124 104 C122 72 134 46 162 44 C190 44 202 70 200 104 C196 86 188 74 176 70 C168 82 154 85 144 80 C146 74 148 69 147 66 C135 73 128 86 124 104 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M126 86 C118 110 120 138 130 156 C134 142 133 116 134 94 Z" fill="#065F46" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M198 86 C206 110 204 138 194 156 C190 142 191 116 190 94 Z" fill="#064E3B" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />

            {/* Painterly Leaf Beret Tilted on Head */}
            <path
              d="M118 68 C114 44 138 28 172 30 C198 32 212 48 204 68 C184 58 142 58 118 68 Z"
              fill={`url(#${uid}-beret)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Beret Band + Golden Leaf Pin */}
            <path d="M122 68 Q162 57 202 68" fill="none" stroke="#064E3B" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M164 30 C166 22 172 20 174 26" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M178 48 C184 40 194 40 196 48 C190 52 182 52 178 48 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M138 42 Q162 35 186 42" fill="none" stroke="#A7F3D0" strokeOpacity="0.6" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>

        {/* Left Arm Cradling Open Glowing Poetry Journal (Shoulder Pivot 124, 174) */}
        <g className="orias-bone-arm-l" style={pivotStyle(124, 174)}>
          <path
            d="M124 168 C108 184 106 212 126 224 L144 214 C132 204 130 190 136 178 Z"
            fill={`url(#${uid}-sweater)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Warm Glow Rising From Open Book */}
          <circle
            cx="166"
            cy="204"
            r="36"
            fill={`url(#${uid}-book-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(166, 204)}
          />
          {/* Open Poetry Journal */}
          <g transform="rotate(-6 164 214)">
            {/* Emerald Leather Cover */}
            <path
              d="M128 214 L164 224 L200 212 L196 232 L164 242 L132 232 Z"
              fill="#047857"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Open Ivory Pages */}
            <path
              d="M132 202 C144 198 156 202 164 212 C172 202 184 198 196 202 L196 222 C184 218 172 222 164 230 C156 222 144 218 132 222 Z"
              fill="#FFFBEB"
              stroke={ORIAS_INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <line x1="164" y1="212" x2="164" y2="230" stroke={ORIAS_INK} strokeWidth="1.5" />
            <path d="M139 209 L156 213 M139 215 L154 218 M172 213 L189 209 M173 218 L188 215" stroke="#10B981" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
            {/* Gold Bookmark Ribbon */}
            <path d="M164 230 L161 247 L166 243 L170 248 L167 230 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" strokeLinejoin="round" />
          </g>
          {/* Left Hand Supporting Book */}
          <path
            d="M130 218 C134 214 142 215 144 221 C145 227 138 231 131 228 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.8"
          />
        </g>

        {/* Right Arm Gently Reaching Toward Floating Butterfly (Shoulder Pivot 198, 174) */}
        <g className="orias-bone-arm-r" style={pivotStyle(198, 174)}>
          <path
            d="M198 168 C216 178 228 194 242 186 L248 202 C230 212 208 202 192 188 Z"
            fill={`url(#${uid}-sweater)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Knit Cuff */}
          <path d="M236 186 L245 203 L252 198 L244 182 Z" fill="#ECFDF5" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Gentle Extended Fingers */}
          <path
            d="M245 186 C252 181 260 180 264 184 C266 187 262 191 257 192 L262 196 C262 199 257 201 251 199 L244 196 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Luminous Emerald-Gold Butterfly (Prop Bone) */}
        <g className="orias-bone-prop" style={pivotStyle(262, 152)}>
          <path
            d="M262 152 C248 134 234 144 244 158 C250 164 258 158 262 154 Z"
            fill="#6EE7B7"
            stroke={ORIAS_INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M262 152 C276 132 292 142 282 158 C276 164 266 158 262 154 Z"
            fill="#A7F3D0"
            stroke={ORIAS_INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M261 155 C250 162 248 172 257 170 C261 168 262 160 262 156 Z"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M263 155 C274 162 276 172 267 170 C263 168 262 160 262 156 Z"
            fill="#FDE68A"
            stroke={ORIAS_INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <ellipse cx="262" cy="154" rx="2.2" ry="7.5" fill={ORIAS_INK} />
          <path d="M261 146 Q256 138 252 140 M263 146 Q268 138 272 140" fill="none" stroke={ORIAS_INK} strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Floating Poetic Petals Above Journal (Sub Bone) */}
        <g className="orias-bone-sub" style={pivotStyle(166, 178)}>
          <path d="M150 184 C153 176 162 176 160 184 C157 188 151 188 150 184 Z" fill="#FDE68A" stroke={ORIAS_INK} strokeWidth="1.2" />
          <path d="M174 176 C178 168 186 170 183 178 C180 181 175 180 174 176 Z" fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth="1.2" />
          <circle cx="166" cy="170" r="2.2" fill="#FFD426" />
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={246} cy={104} r={8} className="orias-mbti-twinkle" />
      <OriasSparkle cx={82} cy={140} r={6} fill="#A7F3D0" stroke="#059669" />
      <OriasSparkle cx={224} cy={222} r={5} fill="#FFFFFF" stroke="#10B981" />
    </g>
  );
}
