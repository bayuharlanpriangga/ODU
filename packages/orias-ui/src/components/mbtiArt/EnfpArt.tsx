import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ENFP — Sang Juru Kampanye (Diplomat · Hijau)
 * Fluid Rig: Bouncy mint cropped jacket & sunny yellow scarf, teal overalls, chunky sneakers,
 * energetic swishing twintails with golden star clips, sparkling joy eyes, and waving
 * Confetti Star Wand trailing shimmering ribbons & sparks.
 */
export function EnfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="enfp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.94" />
          <stop offset="56%" stopColor="#34D399" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-wand-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#FFD426" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-jacket`} x1="112" y1="154" x2="206" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="58%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={`${uid}-overalls`} x1="122" y1="176" x2="196" y2="316" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="60%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#115E59" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="88" y1="40" x2="232" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="52%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="68" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2E8" />
          <stop offset="72%" stopColor="#F6D5BE" />
          <stop offset="100%" stopColor="#E6B79B" />
        </linearGradient>
      </defs>

      {/* Joyful Confetti Halo */}
      <circle cx="160" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <circle
        cx="160"
        cy="166"
        r="96"
        fill="none"
        stroke="#34D399"
        strokeOpacity="0.22"
        strokeWidth="1.4"
        strokeDasharray="4 7"
      />
      <g className="orias-bone-shadow" style={pivotStyle(160, 350)}>
        <GroundShadow cx={160} cy={350} rx={76} ry={13} tint="#065F46" />
      </g>

      {/* Grounded Energetic Stance: Teal Overalls Legs & Mint-White Chunky Sneakers */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Rolled Cuff Overall Pants */}
        <path d="M126 248 L156 248 L148 318 L120 318 Z" fill={`url(#${uid}-overalls)`} />
        <path d="M162 248 L192 248 L198 318 L170 318 Z" fill="#115E59" />
        {/* Rolled Mint Cuffs */}
        <rect x="118" y="310" width="32" height="10" rx="4" fill="#A7F3D0" />
        <rect x="168" y="310" width="32" height="10" rx="4" fill="#6EE7B7" />

        {/* Chunky Left Sneaker */}
        <path d="M119 320 L149 320 L150 342 L108 344 C106 338 111 330 118 326 Z" fill="#10B981" />
        <path d="M107 341 L151 341 L151 351 L106 351 Z" fill="#FFFFFF" />
        <path d="M122 329 L142 329" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />

        {/* Chunky Right Sneaker */}
        <path d="M170 320 L200 320 L207 332 C214 337 215 344 210 349 L169 349 Z" fill="#059669" />
        <path d="M169 341 L211 341 L211 351 L169 351 Z" fill="#FFFFFF" />
        <path d="M178 329 L198 329" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 160, 244) */}
      <g className="orias-bone-torso" style={pivotStyle(160, 244)}>
        {/* Bouncy Twintails Behind Head (Silky Phase-Lagged Hair Bone) */}
        <g className="orias-bone-head" style={pivotStyle(160, 142)}>
          <g className="orias-bone-hair" style={pivotStyle(160, 86)}>
            {/* Left Twintail */}
            <path
              d="M124 72 C98 66 78 90 80 120 C82 138 94 148 86 164 C108 162 122 142 124 114 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Right Twintail */}
            <path
              d="M196 72 C222 66 242 90 240 120 C238 138 226 148 234 164 C212 162 198 142 196 114 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M90 116 C92 100 102 88 114 84" fill="none" stroke="#6EE7B7" strokeOpacity="0.6" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M230 116 C228 100 218 88 206 84" fill="none" stroke="#6EE7B7" strokeOpacity="0.55" strokeWidth="2.3" strokeLinecap="round" />
          </g>
        </g>

        {/* Right Arm Waving Confetti Star Wand High (Shoulder Pivot 192, 172) */}
        <g className="orias-bone-arm-r" style={pivotStyle(192, 172)}>
          {/* Wand Starlight Glow */}
          <circle
            cx="256"
            cy="112"
            r="36"
            fill={`url(#${uid}-wand-glow)`}
            className="orias-bone-glow"
            style={pivotStyle(256, 112)}
          />
          {/* Mint Cropped Jacket Sleeve */}
          <path
            d="M192 166 C210 170 226 176 238 158 L248 172 C234 194 210 198 188 186 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Confetti Star Wand */}
          <g transform="rotate(18 246 152)">
            <line x1="246" y1="176" x2="246" y2="112" stroke="#FFFBEB" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="246" y1="176" x2="246" y2="112" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
            {/* Ribbon Streamer */}
            <path d="M246 124 C232 134 228 148 238 158" fill="none" stroke="#F472B6" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M246 124 C260 132 264 146 254 156" fill="none" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" />
            {/* Radiant Golden Star Head */}
            <polygon
              points="246,90 252,104 267,105 255,114 259,128 246,120 233,128 237,114 225,105 240,104"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="246" cy="111" r="4.5" fill="#FFFBEB" />
          </g>
          {/* Hand Holding Wand */}
          <path
            d="M236 160 C241 154 249 156 250 163 C251 169 244 173 237 170 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Torso: Teal Overalls + Mint Cropped Jacket + Sunny Yellow Scarf */}
        <g>
          {/* Cream Inner Tee */}
          <path d="M132 154 L188 154 L190 246 L130 246 Z" fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Teal Overalls Bib & Straps */}
          <path d="M136 184 L184 184 L192 252 L128 252 Z" fill={`url(#${uid}-overalls)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M140 156 L148 156 L148 188 L140 188 Z" fill="#0F766E" stroke={ORIAS_INK} strokeWidth="1.8" />
          <path d="M172 156 L180 156 L180 188 L172 188 Z" fill="#0F766E" stroke={ORIAS_INK} strokeWidth="1.8" />
          <circle cx="144" cy="188" r="3.4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
          <circle cx="176" cy="188" r="3.4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
          {/* Bib Pocket + Star Patch */}
          <rect x="148" y="200" width="24" height="19" rx="5" fill="#14B8A6" stroke={ORIAS_INK} strokeWidth="1.7" />
          <OriasSparkle cx={160} cy={210} r={5.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />

          {/* Cropped Mint Jacket Side Panels */}
          <path d="M116 156 L136 156 L134 226 L112 222 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M184 156 L204 156 L208 222 L186 226 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />

          {/* Sunny Yellow Flowing Scarf */}
          <path
            d="M132 148 C146 164 174 164 188 148 C194 158 192 172 180 178 C166 184 152 184 138 178 C128 172 126 158 132 148 Z"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M166 174 L182 172 L192 214 L176 218 Z" fill="#FDE047" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
        </g>

        {/* Left Arm Cheerful Peace/Wave Pose (Shoulder Pivot 124, 172) */}
        <g className="orias-bone-arm-l" style={pivotStyle(124, 172)}>
          <path
            d="M120 168 C100 180 88 196 76 184 L68 198 C86 214 108 204 126 188 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Cheerful Peace Hand */}
          <path
            d="M72 186 L62 172 C60 169 65 166 68 170 L75 180 L76 167 C77 163 82 164 82 168 L80 184 C82 190 77 196 71 194 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Confetti Burst & Swirling Starlight (Prop + Sub Bones) */}
        <g className="orias-bone-prop" style={pivotStyle(262, 86)}>
          <path d="M220 82 Q244 64 274 74" fill="none" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 5" />
          <OriasSparkle cx={278} cy={88} r={8} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.3} />
          <circle cx="234" cy="70" r="3.6" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1.2" />
        </g>
        <g className="orias-bone-sub" style={pivotStyle(78, 134)}>
          <OriasSparkle cx={72} cy={138} r={7.5} fill="#A7F3D0" stroke={ORIAS_INK} strokeWidth={1.3} />
          <rect x="86" y="122" width="7" height="7" rx="1.5" transform="rotate(24 89 125)" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
          <circle cx="60" cy="122" r="3" fill="#F472B6" />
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
          {/* Bright Joyful Face */}
          <path
            d="M126 76 C126 52 194 52 194 78 C194 102 190 120 179 131 C169 140 155 142 145 137 C132 130 125 113 126 76 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="139" cy="112" rx="7" ry="3.8" fill="#FB7185" opacity="0.46" />
          <ellipse cx="181" cy="112" rx="7" ry="3.8" fill="#FB7185" opacity="0.46" />
          <path d="M160 101 L161 108 L158 109" fill="none" stroke="#C58B70" strokeWidth="1.4" strokeLinecap="round" />

          {/* Sparkling Enthusiastic Eyes (Crossfade to Happy Crescents) */}
          <g className="orias-bone-eyes-open">
            <g className="orias-bone-blink" style={pivotStyle(160, 100)}>
              <g>
                <path d="M135 96 Q144 88 153 96 Q152 109 144 109 Q136 109 135 96 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="144.5" cy="100.5" rx="5.2" ry="5.6" fill="#059669" />
                  <circle cx="144.5" cy="101" r="2.5" fill="#022C22" />
                  <circle cx="142.3" cy="97.5" r="2.1" fill="#FFFFFF" />
                  <circle cx="147" cy="103.6" r="1.3" fill="#FFD426" />
                </g>
                <path d="M133 95 Q144 87 154 95" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <g>
                <path d="M167 96 Q176 88 185 96 Q184 109 176 109 Q168 109 167 96 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.4" />
                <g className="orias-bone-eyes">
                  <ellipse cx="175.5" cy="100.5" rx="5.2" ry="5.6" fill="#059669" />
                  <circle cx="175.5" cy="101" r="2.5" fill="#022C22" />
                  <circle cx="173.3" cy="97.5" r="2.1" fill="#FFFFFF" />
                  <circle cx="178" cy="103.6" r="1.3" fill="#FFD426" />
                </g>
                <path d="M166 95 Q176 87 187 95" fill="none" stroke={ORIAS_INK} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>
          </g>

          <g className="orias-bone-eyes-happy">
            <path d="M135 102 Q144 90 153 102" fill="none" stroke={ORIAS_INK} strokeWidth="2.7" strokeLinecap="round" />
            <path d="M167 102 Q176 90 185 102" fill="none" stroke={ORIAS_INK} strokeWidth="2.7" strokeLinecap="round" />
          </g>

          {/* Cheerful Raised Brows */}
          <g className="orias-bone-brows" style={pivotStyle(160, 83)}>
            <path d="M135 84 Q144 78 152 83" fill="none" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M168 83 Q176 78 185 84" fill="none" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Big Joyful Open Smile */}
          <g className="orias-bone-mouth" style={pivotStyle(160, 121)}>
            <path d="M150 118 Q160 132 170 118 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M152 119 Q160 123 168 119" fill="#FFFFFF" />
          </g>

          {/* Playful Fluffy Emerald Bangs + Twin Golden Star Clips */}
          <g>
            <path
              d="M122 98 C118 68 130 40 160 38 C190 38 202 68 198 98 C194 82 186 70 174 66 C168 78 154 82 144 76 C146 70 148 64 146 61 C134 68 126 82 122 98 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M138 50 Q160 42 182 50" fill="none" stroke="#A7F3D0" strokeOpacity="0.62" strokeWidth="2.6" strokeLinecap="round" />
            {/* Twin Golden Star Hair Clips */}
            <OriasSparkle cx={125} cy={70} r={9} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.5} />
            <OriasSparkle cx={195} cy={70} r={9} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.5} />
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={220} cy={46} r={7} className="orias-mbti-twinkle" />
      <OriasSparkle cx={94} cy={224} r={5.5} fill="#FFD426" stroke="#B45309" />
    </g>
  );
}
