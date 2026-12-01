import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ESFJ — Sang Konsul (Penjaga · Biru)
 * Fluid Rig: Cerulean tailored blazer with sky-blue silk neck scarf, pleated royal-blue skirt,
 * blue-white loafers, sleek sapphire bob, radiant friendly eyes (crossfade to happy crescents),
 * warmly waving right hand, and presenting a luminous Community Star-Bouquet in left arm.
 */
export function EsfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="esfj">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#60A5FA" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-bouquet-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#93C5FD" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-blazer`} x1="112" y1="152" x2="206" y2="246" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="58%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-skirt`} x1="114" y1="234" x2="206" y2="314" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="108" y1="38" x2="212" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="68" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2E8" />
          <stop offset="72%" stopColor="#F6D5BE" />
          <stop offset="100%" stopColor="#E6B79B" />
        </linearGradient>
      </defs>

      {/* Warm Welcoming Community Halo */}
      <circle cx="160" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <circle
        cx="160"
        cy="158"
        r="90"
        fill="none"
        stroke="#60A5FA"
        strokeOpacity="0.24"
        strokeWidth="1.5"
        strokeDasharray="5 6"
      />
      <g className="orias-bone-shadow" style={pivotStyle(160, 350)}>
        <GroundShadow cx={160} cy={350} rx={74} ry={13} tint="#1E3A8A" />
      </g>

      {/* Grounded Pleated Royal-Blue Skirt, White Socks & Blue-White Loafers */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Legs & White Ankle Socks */}
        <path d="M138 302 L152 302 L152 338 L138 338 Z" fill="#FFFFFF" />
        <path d="M168 302 L182 302 L183 338 L169 338 Z" fill="#F8FAFC" />
        {/* Crisp Blue-White Loafers */}
        <path d="M135 334 L154 334 L155 348 C146 352 126 351 122 346 C121 341 128 337 135 334 Z" fill="#2563EB" />
        <path d="M123 345 L154 345 L154 350 L122 350 Z" fill="#FFFFFF" />
        <path d="M167 334 L186 334 C193 337 199 341 197 346 C193 351 174 352 166 348 Z" fill="#1D4ED8" />
        <path d="M166 345 L197 345 L197 350 L166 350 Z" fill="#FFFFFF" />
        <rect x="135" y="337" width="12" height="4" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
        <rect x="172" y="337" width="12" height="4" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />

        {/* Pleated Royal-Blue Skirt */}
        <path
          d="M128 234 L192 234 L208 310 C182 318 138 318 112 310 Z"
          fill={`url(#${uid}-skirt)`}
        />
        <path d="M142 240 L134 312 M160 240 L160 314 M178 240 L186 312" stroke="#0F172A" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M115 301 C140 309 180 309 205 301" fill="none" stroke="#93C5FD" strokeWidth="2.4" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 160, 240) */}
      <g className="orias-bone-torso" style={pivotStyle(160, 240)}>
        {/* Sleek Layered Sapphire Bob Back (Phase-Lagged Secondary Motion) */}
        <g className="orias-bone-head" style={pivotStyle(160, 142)}>
          <g className="orias-bone-hair" style={pivotStyle(160, 92)}>
            <path
              d="M118 80 C106 106 108 138 122 158 C140 166 180 166 198 158 C212 138 214 106 202 80 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Right Arm Friendly Enthusiastic Wave (Shoulder Pivot 196, 170) */}
        <g className="orias-bone-arm-r" style={pivotStyle(196, 170)}>
          <path
            d="M194 166 C214 168 232 174 244 150 L256 164 C242 192 214 198 188 186 Z"
            fill={`url(#${uid}-blazer)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M236 154 L251 168 L257 160 L242 146 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Friendly Open Waving Palm */}
          <path
            d="M244 150 C246 139 251 134 254 136 C256 138 255 144 253 148 L260 138 C263 135 267 139 264 144 L257 152 L265 146 C268 145 270 150 266 153 L256 159 C251 162 244 158 244 150 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Cerulean Tailored Blazer + White Blouse + Sky-Blue Silk Neck Scarf */}
        <g>
          {/* White Inner Blouse */}
          <path d="M138 152 L182 152 L184 240 L136 240 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Blazer Left & Right Panels */}
          <path
            d="M122 154 L148 154 L156 196 L154 242 L116 238 C114 204 116 172 122 154 Z"
            fill={`url(#${uid}-blazer)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M172 154 L198 154 C204 172 206 204 204 238 L166 242 L164 196 Z"
            fill={`url(#${uid}-blazer)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Tailored Lapels */}
          <path d="M136 154 L154 192 L130 186 L124 166 Z" fill="#60A5FA" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M184 154 L166 192 L190 186 L196 166 Z" fill="#60A5FA" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Gold Blazer Buttons */}
          <circle cx="150" cy="212" r="2.8" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
          <circle cx="170" cy="212" r="2.8" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />

          {/* Sky-Blue Silk Neck Scarf Tied in Bow */}
          <path
            d="M140 148 C150 162 170 162 180 148 C184 156 182 168 172 172 C162 176 154 176 146 172 C138 168 136 156 140 148 Z"
            fill="#BAE6FD"
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M168 168 L182 164 L188 188 L172 188 Z" fill="#7DD3FC" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="168" cy="168" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />
        </g>

        {/* Left Arm Presenting Luminous Community Star-Bouquet (Shoulder Pivot 122, 170) */}
        <g className="orias-bone-arm-l" style={pivotStyle(122, 170)}>
          {/* Bouquet Glow */}
          <circle
            cx="84"
            cy="192"
            r="38"
            fill={`url(#${uid}-bouquet-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(84, 192)}
          />
          {/* Community Ribbon-Wrapped Star Bouquet */}
          <g transform="rotate(-14 86 202)">
            {/* Crisp Cone Wrap */}
            <polygon
              points="64,196 108,196 92,238 80,238"
              fill="#FFFFFF"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="68,196 104,196 91,234 81,234" fill="#DBEAFE" />
            {/* Ribbon Tie */}
            <rect x="78" y="218" width="16" height="6" rx="2.5" fill="#2563EB" stroke={ORIAS_INK} strokeWidth="1.5" />
            {/* Radiant Community Flowers & Golden Star Blooms */}
            <circle cx="72" cy="186" r="10" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.7" />
            <circle cx="72" cy="186" r="4" fill="#FFD426" />
            <circle cx="100" cy="186" r="10" fill="#60A5FA" stroke={ORIAS_INK} strokeWidth="1.7" />
            <circle cx="100" cy="186" r="4" fill="#FFFBEB" />
            <circle cx="86" cy="176" r="12" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.8" />
            <OriasSparkle cx={86} cy={176} r={7} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
          </g>
          {/* Left Blazer Sleeve Holding Bouquet */}
          <path
            d="M120 168 C104 182 96 204 102 220 L118 214 C114 202 118 190 128 184 Z"
            fill={`url(#${uid}-blazer)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M90 212 C94 206 104 206 107 212 C108 218 101 224 93 221 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Floating Harmony Hearts & Sparks Above Bouquet (Prop Bone) */}
        <g className="orias-bone-prop" style={pivotStyle(82, 138)}>
          <path
            d="M74 140 C74 135 80 134 82 138 C84 134 90 135 90 140 C90 145 82 150 82 150 C82 150 74 145 74 140 Z"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <OriasSparkle cx={64} cy={128} r={6} fill="#93C5FD" stroke={ORIAS_INK} strokeWidth={1.2} />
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
          {/* Bright Warm Face */}
          <path
            d="M126 76 C126 52 194 52 194 78 C194 102 190 120 179 131 C169 140 155 142 145 137 C132 130 125 113 126 76 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="139" cy="112" rx="7" ry="3.8" fill="#FB7185" opacity="0.45" />
          <ellipse cx="181" cy="112" rx="7" ry="3.8" fill="#FB7185" opacity="0.45" />
          <path d="M160 101 L161 108 L158 109" fill="none" stroke="#C58B70" strokeWidth="1.4" strokeLinecap="round" />

          {/* Cheerful Sparkling Sapphire Eyes (Crossfade to Happy Crescents) */}
          <g className="orias-bone-eyes-open">
            <g className="orias-bone-blink" style={pivotStyle(160, 100)}>
              <g>
                <path d="M135 96 Q144 89 153 96 Q152 108 144 108 Q136 108 135 96 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="144.5" cy="100.5" rx="5" ry="5.5" fill="#2563EB" />
                  <circle cx="144.5" cy="101" r="2.4" fill="#0F172A" />
                  <circle cx="142.3" cy="97.8" r="2" fill="#FFFFFF" />
                  <circle cx="146.8" cy="103.5" r="1.2" fill="#BAE6FD" />
                </g>
                <path d="M133 95 Q144 87 154 95" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <g>
                <path d="M167 96 Q176 89 185 96 Q184 108 176 108 Q168 108 167 96 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="175.5" cy="100.5" rx="5" ry="5.5" fill="#2563EB" />
                  <circle cx="175.5" cy="101" r="2.4" fill="#0F172A" />
                  <circle cx="173.3" cy="97.8" r="2" fill="#FFFFFF" />
                  <circle cx="177.8" cy="103.5" r="1.2" fill="#BAE6FD" />
                </g>
                <path d="M166 95 Q176 87 187 95" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>
          </g>

          <g className="orias-bone-eyes-happy">
            <path d="M135 102 Q144 91 153 102" fill="none" stroke={ORIAS_INK} strokeWidth="2.7" strokeLinecap="round" />
            <path d="M167 102 Q176 91 185 102" fill="none" stroke={ORIAS_INK} strokeWidth="2.7" strokeLinecap="round" />
          </g>

          {/* Friendly Welcoming Brows */}
          <g className="orias-bone-brows" style={pivotStyle(160, 84)}>
            <path d="M135 85 Q144 80 152 84" fill="none" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M168 84 Q176 80 185 85" fill="none" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Radiant Welcoming Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(160, 121)}>
            <path d="M150 119 Q160 131 170 119 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
          </g>

          {/* Sleek Side-Swept Sapphire Bob + Gold Pearl Clip */}
          <g>
            <path
              d="M122 100 C118 68 130 40 160 38 C190 38 202 68 198 100 C194 82 186 70 174 66 C164 78 148 82 134 78 C130 84 125 92 122 100 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M138 50 Q160 42 182 50" fill="none" stroke="#93C5FD" strokeOpacity="0.6" strokeWidth="2.6" strokeLinecap="round" />
            {/* Gold Pearl Hair Clip */}
            <rect x="178" y="64" width="14" height="5" rx="2.5" transform="rotate(14 185 66)" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={248} cy={104} r={8} className="orias-mbti-twinkle" />
      <OriasSparkle cx={106} cy={92} r={5.5} fill="#93C5FD" stroke="#1D4ED8" />
    </g>
  );
}
