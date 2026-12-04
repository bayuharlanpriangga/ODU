import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * INFJ — Sang Advokat (Diplomat · Deep Sage Emerald)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with flowing Sage-Emerald mystic mantle & porcelain draped scarf
 * - Serene emerald hair with Golden Crescent Circlet Crown + Celestial Moon Halo ('N' emblem)
 * - Inner glowing Sanctuary Lantern-Heart Core ('I' emblem) + warm emerald eyes that crossfade to serene crescents (^ ^)
 * - 4-phase "Lentera" choreography: raises Crescent Crystal Lantern Staff -> dual soothing Sanctuary Shockwave Rings
 *   -> Luminous Spirit-Leaf dances in a graceful figure-8 orbital flight -> serene crescent smile
 */
export function InfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="infj" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#6EE7B7" stopOpacity="0.28" />
          <stop offset="82%" stopColor="#A7F3D0" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F4FBF8" />
          <stop offset="88%" stopColor="#E2F2EC" />
          <stop offset="100%" stopColor="#CBE4DA" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EEF8F4" />
          <stop offset="100%" stopColor="#D0E8DF" />
        </linearGradient>

        {/* Deep Sage-Emerald Palette (Diplomat Hijau) */}
        <linearGradient id={`${uid}-cloak-l`} x1="56" y1="178" x2="130" y2="332" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>

        <linearGradient id={`${uid}-cloak-r`} x1="130" y1="178" x2="204" y2="332" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="52%" stopColor="#047857" />
          <stop offset="100%" stopColor="#024432" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="84" y1="68" x2="176" y2="212" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="55%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>

        <radialGradient id={`${uid}-lantern-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="40%" stopColor="#FFD426" stopOpacity="0.72" />
          <stop offset="72%" stopColor="#34D399" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: ATMOSPHERIC SANCTUARY BACKDROP */}
      <circle cx="144" cy="196" r="134" fill={`url(#${uid}-aura)`} />
      <path
        d="M36 176 Q78 96 138 92 Q208 88 266 136"
        fill="none"
        stroke="#10B981"
        strokeOpacity="0.2"
        strokeWidth="1.3"
        strokeDasharray="5 6"
      />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={72} ry={12} tint="#064E3B" />
        <ellipse cx="128" cy="348" rx="64" ry="10.5" fill="none" stroke="#10B981" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="6 5" />
      </g>

      {/* LAYER 2: PORCELAIN SAGE DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* CELESTIAL CRESCENT SANCTUARY HALO ('N' Intuitive Emblem) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 132)}>
          <circle cx="128" cy="132" r="66" fill="none" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.4" />
          <circle cx="128" cy="132" r="56" fill="none" stroke="#FFD426" strokeOpacity="0.52" strokeWidth="1.2" strokeDasharray="4 6" />
          <polygon points="128,60 132,66 128,72 124,66" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="56,132 62,128 68,132 62,136" fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="188,132 194,128 200,132 194,136" fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* DAINTY EMERALD-PORCELAIN ANKLE BOOTS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 322 L123 322 L121 341 C117 346 106 346 104 340 Z" fill="#065F46" />
          <line x1="106" y1="336" x2="120" y2="336" stroke="#FFD426" strokeWidth="1.9" />
          <path d="M133 322 L149 322 L152 340 C150 346 139 346 135 341 Z" fill="#044E3A" />
          <line x1="136" y1="336" x2="150" y2="336" stroke="#FFD426" strokeWidth="1.9" />
        </g>

        {/* ARTICULATED TORSO & FLOWING SAGE MYSTIC MANTLE */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Long Flowing Emerald Hair Back Layer */}
            <g className="orias-bone-hair" style={pivotStyle(128, 134)}>
              <path
                d="M84 126 C72 162 72 204 86 240 L170 240 C184 204 184 162 172 126 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
            </g>

            {/* Graceful Sweeping Porcelain Inner Robe */}
            <path
              d="M94 184 L162 184 L182 320 C154 332 102 332 74 320 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M84 310 Q128 322 172 310" fill="none" stroke="#FFD426" strokeWidth="2.1" />

            {/* Left & Right Symmetrical Sage-Emerald Mantle Wings ('J' Serenity) */}
            <path
              d="M102 180 C82 188 64 216 54 308 C72 326 94 326 112 316 L116 226 Z"
              fill={`url(#${uid}-cloak-l)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M74 206 C64 236 60 272 60 302" fill="none" stroke="#A7F3D0" strokeOpacity="0.68" strokeWidth="2.3" strokeLinecap="round" />

            <path
              d="M154 180 C174 188 192 216 202 308 C184 326 162 326 144 316 L140 226 Z"
              fill={`url(#${uid}-cloak-r)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M182 206 C192 236 196 272 196 302" fill="none" stroke="#6EE7B7" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />

            {/* Soft Draped Porcelain Mystic Scarf */}
            <path
              d="M84 176 Q128 198 172 176 C178 188 174 204 160 212 Q128 224 96 212 C82 204 78 188 84 176 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M118 214 L138 214 L142 266 L128 278 L114 266 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <line x1="118" y1="258" x2="138" y2="258" stroke="#FFD426" strokeWidth="2.2" />
          </g>

          {/* INNER SANCTUARY LANTERN-GEM BROOCH ('I' Introvert Core) */}
          <g className="orias-bone-core" style={pivotStyle(128, 206)}>
            <circle cx="128" cy="206" r="19" fill={`url(#${uid}-lantern-glow)`} opacity="0.72" />
            <polygon
              points="128,192 138,206 128,220 118,206"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <polygon points="128,197 134,206 128,215 122,206" fill="#34D399" />
          </g>

          {/* LAYER 3: SCULPTURAL PORCELAIN HEAD & GOLDEN CRESCENT CIRCLET */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Porcelain Face */}
            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z" fill="#B7DDD0" opacity="0.45" />
            <ellipse cx="100" cy="150" rx="6.5" ry="3.4" fill="#FDA4AF" opacity="0.46" />
            <ellipse cx="156" cy="150" rx="6.5" ry="3.4" fill="#FDA4AF" opacity="0.46" />

            {/* WARM SOULFUL EMERALD EYES (Crossfade to Serene Happy Crescents ^ ^!) */}
            <g className="orias-bone-eyes-open">
              <g className="orias-bone-blink" style={pivotStyle(128, 136)}>
                <g>
                  <ellipse cx="111" cy="137" rx="9.2" ry="10.2" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="111" cy="140.5" rx="5.5" ry="3.5" fill="#10B981" opacity="0.88" />
                    <ellipse cx="111" cy="141.5" rx="3.6" ry="2" fill="#A7F3D0" opacity="0.92" />
                    <OriasSparkle cx={108} cy={133.5} r={4.8} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
                <g>
                  <ellipse cx="145" cy="137" rx="9.2" ry="10.2" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="145" cy="140.5" rx="5.5" ry="3.5" fill="#10B981" opacity="0.88" />
                    <ellipse cx="145" cy="141.5" rx="3.6" ry="2" fill="#A7F3D0" opacity="0.92" />
                    <OriasSparkle cx={142} cy={133.5} r={4.8} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
              </g>
            </g>

            {/* Serene Happy Crescent Eyes (^ ^) */}
            <g className="orias-bone-eyes-happy">
              <path d="M101 139 Q111 128 121 139" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
              <path d="M135 139 Q145 128 155 139" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Gentle Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 120)}>
              <path d="M102 122 Q111 117 119 121" fill="none" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M137 121 Q145 117 154 122" fill="none" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            {/* Serene Compassionate Smile */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path d="M120 159 Q128 165 136 159" fill="none" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinecap="round" />
              <g className="orias-bone-smirk">
                <path d="M119 158 Q128 168 137 158" fill="none" stroke="#059669" strokeWidth="2.3" strokeLinecap="round" />
              </g>
            </g>

            {/* GRACEFUL LAYERED EMERALD HAIR + GOLDEN CRESCENT CIRCLET CROWN */}
            <path
              d="M84 128 C82 90 100 68 128 68 C156 68 174 90 172 128 C166 108 156 98 144 96 C136 108 120 108 112 96 C100 98 90 108 84 128 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M84 114 C76 138 78 164 90 178 C94 162 94 138 92 118 Z" fill="#065F46" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M172 114 C180 138 178 164 166 178 C162 162 162 138 164 118 Z" fill="#065F46" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M104 82 Q128 74 152 82" fill="none" stroke="#6EE7B7" strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />

            {/* Golden Crescent Mystic Circlet */}
            <path d="M90 98 Q128 84 166 98" fill="none" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
            <path
              d="M128 52 C118 58 118 74 128 80 C123 73 123 59 128 52 Z"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon points="128,82 134,90 128,98 122,90" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1.5" />
            <OriasSparkle cx={128} cy={66} r={5.5} fill="#FFF8D4" stroke="#B45309" strokeWidth={0.9} className="orias-mbti-twinkle" />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="75" cy="224" r="2.2" fill="#6EE7B7" opacity="0.78" />
            <path
              d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 37 229 40 220 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="53,225 57,229 53,233 49,229" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(218, 226)}>
            <circle cx="198" cy="226" r="2.2" fill="#6EE7B7" opacity="0.78" />
            <path
              d="M210 219 C218 214 230 217 232 225 C234 233 226 240 216 240 C207 239 204 231 207 223 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>

      {/* LAYER 5: CRESCENT CRYSTAL LANTERN STAFF & DANCING SPIRIT-LEAF */}
      <g className="orias-bone-hero" style={pivotStyle(240, 226)}>
        {/* Staff Pole */}
        <path d="M240 162 L240 330" stroke={ORIAS_INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M240 162 L240 330" stroke="#065F46" strokeWidth="4.2" strokeLinecap="round" />
        <ellipse cx="240" cy="166" rx="8" ry="3.4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.5" />

        {/* Golden Crescent Lantern Cradle */}
        <path
          d="M240 164 C214 156 212 114 240 102 C264 110 266 146 250 160"
          fill="none"
          stroke="#FFD426"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M240 164 C214 156 212 114 240 102 C264 110 266 146 250 160"
          fill="none"
          stroke={ORIAS_INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Radiant Lantern Flash Aura */}
        <g className="orias-bone-flash">
          <circle cx="239" cy="134" r="38" fill={`url(#${uid}-lantern-glow)`} />
        </g>

        {/* Floating Crystal Lantern Diamond */}
        <polygon
          points="239,114 252,134 239,154 226,134"
          fill="#FFFBEB"
          stroke={ORIAS_INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon points="239,114 252,134 239,134" fill="#FDE68A" />
        <polygon points="239,134 252,134 239,154" fill="#34D399" opacity="0.58" />
        <OriasSparkle cx={239} cy={134} r={7.5} fill="#FFD426" stroke="#B45309" strokeWidth={0.9} />

        {/* Sanctuary Bloom Snap VFX */}
        <g className="orias-bone-snap" style={pivotStyle(239, 134)}>
          <OriasSparkle cx={239} cy={134} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
        </g>
      </g>

      {/* SOOTHING SANCTUARY SHOCKWAVE RINGS */}
      <g className="orias-bone-shock" style={pivotStyle(239, 134)}>
        <circle cx="239" cy="134" r="24" fill="none" stroke="#FFD426" strokeWidth="2.6" />
        <circle cx="239" cy="134" r="16" fill="none" stroke="#34D399" strokeWidth="2.1" strokeDasharray="5 4" />
      </g>

      {/* DANCING LUMINOUS SPIRIT-LEAF (Figure-8 Flight on Lentera!) */}
      <g className="orias-bone-target" style={pivotStyle(56, 174)}>
        <path
          d="M42 184 C44 166 58 156 76 158 C74 176 62 190 42 184 Z"
          fill="#6EE7B7"
          stroke={ORIAS_INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M44 182 Q58 172 72 161" fill="none" stroke="#065F46" strokeWidth="1.4" strokeLinecap="round" />
        <OriasSparkle cx={66} cy={154} r={6} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1} />
      </g>

      {/* LAYER 6: CURSOR-TRACKING SANCTUARY CRESCENT RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="20" fill="none" stroke="#10B981" strokeWidth="1.6" strokeDasharray="5 5" />
        <OriasSparkle cx={224} cy={178} r={8} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
      </g>

      <OriasSparkle cx={48} cy={104} r={6.5} fill="#A7F3D0" stroke="#059669" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={112} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
