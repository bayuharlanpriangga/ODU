import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * INFP — Sang Mediator (Diplomat · Botanical Mint Pastel)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with oversized tilted Botanical Leaf Beret & sprouting leaf stem ('P' asymmetric!)
 * - Soft wavy dreamer hair + cozy knit mint-porcelain poncho capelet with ribbon bow
 * - Inner glowing Blossom-Seed Core ('I' emblem) + dreamy emerald eyes crossfading to happy crescents (^ ^)
 * - 4-phase "Puisi" choreography: Open Glowing Poetry Grimoire blooms -> Luminous Mint-Gold Crystal Butterfly
 *   launches off the pages soaring in a whimsical flutter arc -> dreamy blossom shockwave rings
 */
export function InfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="infp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F0FDF4" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#86EFAC" stopOpacity="0.3" />
          <stop offset="82%" stopColor="#FEF08A" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F7FDF9" />
          <stop offset="88%" stopColor="#E4F5EC" />
          <stop offset="100%" stopColor="#CEE8DC" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFFAF4" />
          <stop offset="100%" stopColor="#D1EBDF" />
        </linearGradient>

        {/* Botanical Mint-Pastel Green Palette (Diplomat Hijau) */}
        <linearGradient id={`${uid}-beret`} x1="72" y1="48" x2="176" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="52%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>

        <linearGradient id={`${uid}-poncho`} x1="60" y1="180" x2="196" y2="306" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="48%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>

        <linearGradient id={`${uid}-skirt`} x1="84" y1="240" x2="172" y2="326" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="58%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="82" y1="88" x2="176" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2F7D5B" />
          <stop offset="55%" stopColor="#1C573F" />
          <stop offset="100%" stopColor="#0F3527" />
        </linearGradient>

        <radialGradient id={`${uid}-book-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="42%" stopColor="#FEF08A" stopOpacity="0.72" />
          <stop offset="76%" stopColor="#6EE7B7" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: DREAMY BOTANICAL BACKDROP */}
      <circle cx="144" cy="196" r="134" fill={`url(#${uid}-aura)`} />
      <path
        d="M42 224 Q34 146 92 98 M218 94 Q276 136 274 202"
        fill="none"
        stroke="#34D399"
        strokeOpacity="0.26"
        strokeWidth="1.4"
        strokeDasharray="5 7"
        strokeLinecap="round"
      />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={68} ry={12} tint="#047857" />
        <ellipse cx="128" cy="348" rx="60" ry="10" fill="none" stroke="#34D399" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="4 6" />
      </g>

      {/* LAYER 2: PORCELAIN DREAMER DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* DREAMY BOTANICAL PETAL HALO ('N' Intuitive Emblem) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="64" fill="none" stroke="#6EE7B7" strokeOpacity="0.52" strokeWidth="1.4" strokeDasharray="4 7" />
          <OriasSparkle cx={66} cy={126} r={6.5} fill="#FEF08A" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={190} cy={142} r={6.5} fill="#A7F3D0" stroke={ORIAS_INK} strokeWidth={1.1} />
          <circle cx="128" cy="68" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* CUTE MARY-JANE PORCELAIN SHOES */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 322 L123 322 L122 340 C118 345 105 345 103 339 Z" fill="#065F46" />
          <path d="M108 329 Q115 333 122 329" fill="none" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
          <path d="M133 322 L149 322 L153 339 C151 345 138 345 134 340 Z" fill="#065F46" />
          <path d="M134 329 Q141 333 148 329" fill="none" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* ARTICULATED TORSO: COZY MINT KNIT PONCHO-CAPE & PLEATED SKIRT */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Wavy Dreamer Hair Back Layer */}
            <g className="orias-bone-hair" style={pivotStyle(128, 136)}>
              <path
                d="M82 128 C66 154 68 196 84 222 C104 232 152 232 172 222 C188 196 190 154 174 128 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
            </g>

            {/* Botanical Pleated Emerald Skirt */}
            <path
              d="M92 246 L164 246 L186 320 C154 330 102 330 70 320 Z"
              fill={`url(#${uid}-skirt)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M78 310 Q128 320 178 310" fill="none" stroke="#FEF08A" strokeWidth="2.1" />
            <path d="M112 254 L106 318 M144 254 L150 318" stroke="#064E3B" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />

            {/* Soft Scalloped Mint-Porcelain Knit Poncho Capelet ('P' Organic Curves!) */}
            <path
              d="M94 178 L162 178 C184 192 194 226 196 264 C178 278 158 270 144 276 C134 280 122 280 112 276 C98 270 78 278 60 264 C62 226 72 192 94 178 Z"
              fill={`url(#${uid}-poncho)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Porcelain Scallop Hem & Cozy Peter-Pan Collar */}
            <path
              d="M62 254 C80 266 100 258 114 264 C124 268 132 268 142 264 C156 258 176 266 194 254"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M96 176 C100 198 116 206 128 196 C140 206 156 198 160 176 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
          </g>

          {/* INNER BLOSSOM-SEED RIBBON CORE ('I' Introvert Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 206)}>
            <circle cx="128" cy="206" r="18" fill={`url(#${uid}-book-glow)`} opacity="0.65" />
            <path d="M128 202 L114 196 L116 212 Z M128 202 L142 196 L140 212 Z" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="128" cy="203" r="5.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" />
          </g>

          {/* LAYER 3: SCULPTURAL PORCELAIN HEAD & BOTANICAL LEAF BERET */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <path
              d="M88 130 C88 96 168 96 168 130 C168 159 154 176 128 178 C102 176 88 159 88 130 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 140 C91 161 105 174 128 176 C109 175 95 163 90 140 Z" fill="#B9DFCE" opacity="0.45" />
            <ellipse cx="99" cy="152" rx="7" ry="3.6" fill="#FDA4AF" opacity="0.52" />
            <ellipse cx="157" cy="152" rx="7" ry="3.6" fill="#FDA4AF" opacity="0.52" />

            {/* DREAMY MINT-EMERALD EYES (Crossfade to Happy Crescents ^ ^!) */}
            <g className="orias-bone-eyes-open">
              <g className="orias-bone-blink" style={pivotStyle(128, 138)}>
                <g>
                  <ellipse cx="110" cy="138" rx="9.4" ry="10.4" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="110" cy="141.5" rx="5.6" ry="3.6" fill="#34D399" opacity="0.88" />
                    <ellipse cx="110" cy="142.5" rx="3.6" ry="2" fill="#FEF08A" opacity="0.92" />
                    <OriasSparkle cx={107} cy={134.5} r={5} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
                <g>
                  <ellipse cx="146" cy="138" rx="9.4" ry="10.4" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="146" cy="141.5" rx="5.6" ry="3.6" fill="#34D399" opacity="0.88" />
                    <ellipse cx="146" cy="142.5" rx="3.6" ry="2" fill="#FEF08A" opacity="0.92" />
                    <OriasSparkle cx={143} cy={134.5} r={5} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
              </g>
            </g>

            <g className="orias-bone-eyes-happy">
              <path d="M100 140 Q110 129 120 140" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
              <path d="M136 140 Q146 129 156 140" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
            </g>

            <g className="orias-bone-brows" style={pivotStyle(128, 121)}>
              <path d="M101 123 Q110 118 118 122" fill="none" stroke="#1C573F" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M138 122 Q146 118 155 123" fill="none" stroke="#1C573F" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <path d="M121 160 Q128 165 135 160" fill="none" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinecap="round" />
              <g className="orias-bone-smirk">
                <path d="M120 159 Q128 169 136 159 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
              </g>
            </g>

            {/* WAVY SOFT DREAMER BANGS */}
            <path
              d="M86 128 C84 96 104 86 128 86 C152 86 172 96 170 128 C163 112 154 106 142 106 C134 116 122 116 114 106 C102 106 93 112 86 128 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />

            {/* OVERSIZED TILTED BOTANICAL LEAF BERET + SPROUTING CRYSTAL LEAF ('P' Asymmetric!) */}
            <g>
              <path
                d="M78 100 C74 68 102 48 136 52 C170 56 184 80 174 104 C150 92 106 92 78 100 Z"
                fill={`url(#${uid}-beret)`}
                stroke={ORIAS_INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path d="M92 72 C108 59 134 57 152 64" fill="none" stroke="#D1FAE5" strokeOpacity="0.72" strokeWidth="3" strokeLinecap="round" />
              <path d="M84 99 Q128 89 172 103 L169 111 Q128 98 87 108 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
              {/* Sprouting Botanical Twin-Leaf Stem on Top! */}
              <path d="M132 52 C132 42 138 36 146 38" fill="none" stroke="#065F46" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M133 44 C122 38 116 44 120 50 C125 52 131 49 133 44 Z" fill="#A7F3D0" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M136 42 C146 32 156 38 152 46 C146 49 140 46 136 42 Z" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.6" strokeLinejoin="round" />
            </g>
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="75" cy="224" r="2.2" fill="#A7F3D0" opacity="0.78" />
            <path
              d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 37 229 40 220 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(206, 232)}>
            <circle cx="186" cy="230" r="2.2" fill="#A7F3D0" opacity="0.78" />
            <path
              d="M198 225 C206 220 218 223 220 231 C222 239 214 246 204 246 C195 245 192 237 195 229 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>

      {/* LAYER 5: FLOATING OPEN POETRY GRIMOIRE & SOARING CRYSTAL BUTTERFLY */}
      <g className="orias-bone-hero" style={pivotStyle(242, 234)}>
        <g className="orias-bone-flash">
          <circle cx="242" cy="226" r="36" fill={`url(#${uid}-book-glow)`} />
        </g>
        {/* Open Botanical Grimoire Cover & Pages */}
        <path
          d="M206 222 Q224 214 242 224 Q260 214 278 222 L274 256 Q258 248 242 258 Q226 248 210 256 Z"
          fill="#059669"
          stroke={ORIAS_INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M210 219 Q226 211 242 221 Q258 211 274 219 L271 250 Q256 242 242 252 Q228 242 213 250 Z"
          fill="#FFFBEB"
          stroke={ORIAS_INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <line x1="242" y1="221" x2="242" y2="252" stroke={ORIAS_INK} strokeWidth="1.7" />
        <path d="M218 228 Q228 224 236 228 M218 236 Q228 232 236 236 M248 228 Q258 224 266 228 M248 236 Q258 232 266 236" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />

        {/* Golden Poetry Bloom Snap Burst */}
        <g className="orias-bone-snap" style={pivotStyle(242, 210)}>
          <OriasSparkle cx={242} cy={210} r={18} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
          <OriasSparkle cx={222} cy={196} r={7} fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth={1} />
          <OriasSparkle cx={262} cy={198} r={7} fill="#FEF08A" stroke={ORIAS_INK} strokeWidth={1} />
        </g>
      </g>

      {/* DREAMY BLOSSOM SHOCKWAVE RINGS */}
      <g className="orias-bone-shock" style={pivotStyle(242, 212)}>
        <circle cx="242" cy="212" r="22" fill="none" stroke="#34D399" strokeWidth="2.5" />
        <circle cx="242" cy="212" r="14" fill="none" stroke="#FFD426" strokeWidth="2" strokeDasharray="4 4" />
      </g>

      {/* LUMINOUS CRYSTAL BUTTERFLY (Launches Off Book Pages on Puisi!) */}
      <g className="orias-bone-target" style={pivotStyle(248, 178)}>
        {/* Upper & Lower Wings */}
        <path d="M248 178 C236 164 224 168 228 180 C232 186 242 184 248 178 Z" fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M248 178 C260 164 272 168 268 180 C264 186 254 184 248 178 Z" fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M248 180 C238 184 234 194 242 194 C246 194 248 188 248 180 Z" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M248 180 C258 184 262 194 254 194 C250 194 248 188 248 180 Z" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.5" strokeLinejoin="round" />
        <ellipse cx="248" cy="180" rx="2.5" ry="7" fill={ORIAS_INK} />
        <circle cx="235" cy="175" r="2.2" fill="#FFFFFF" />
        <circle cx="261" cy="175" r="2.2" fill="#FFFFFF" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING BLOSSOM RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="19" fill="none" stroke="#34D399" strokeWidth="1.6" strokeDasharray="4 6" />
        <OriasSparkle cx={224} cy={178} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
      </g>

      <OriasSparkle cx={48} cy={104} r={6.5} fill="#FEF08A" stroke="#059669" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={120} r={6.5} fill="#6EE7B7" stroke="#047857" strokeWidth={1.1} className="orias-mbti-twinkle" />
    </g>
  );
}
