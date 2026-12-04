import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ISFP — Sang Petualang (Penjelajah · Warm Honey-Gold & Watercolor Prism)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with tilted Honey-Gold Artist Beret & brush-pin ('P' creative!)
 * - Soft artsy layered hair + flowy porcelain-and-amber painter smock with colorful paint pockets
 * - Warm expressive eyes crossfading to serene artistic crescents (^ ^) + inner prism gem core ('I')
 * - 4-phase "Kanvas" choreography: Crystal Paintbrush sweeps grand artistic figure-8 stroke
 *   -> Rainbow-Gold Paint Ribbon & Stained-Glass Palette bloom dramatically with prism shockwaves
 */
export function IsfpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="isfp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEFCE8" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#FDE68A" stopOpacity="0.34" />
          <stop offset="82%" stopColor="#F472B6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#FDFBF4" />
          <stop offset="88%" stopColor="#F4EDE0" />
          <stop offset="100%" stopColor="#E5D9C4" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#FAF6EE" />
          <stop offset="100%" stopColor="#E6DCC8" />
        </linearGradient>

        {/* Warm Honey-Gold & Apricot Artist Palette (Penjelajah Kuning) */}
        <linearGradient id={`${uid}-beret`} x1="74" y1="48" x2="178" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <linearGradient id={`${uid}-smock`} x1="60" y1="180" x2="196" y2="324" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="80" y1="84" x2="176" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="56%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>

        <linearGradient id={`${uid}-ribbon`} x1="196" y1="150" x2="286" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="35%" stopColor="#FFD426" />
          <stop offset="68%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#49A6F2" />
        </linearGradient>

        <radialGradient id={`${uid}-paint-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="44%" stopColor="#FDE047" stopOpacity="0.72" />
          <stop offset="76%" stopColor="#F472B6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: ARTISTIC WATERCOLOR BACKDROP */}
      <circle cx="144" cy="196" r="134" fill={`url(#${uid}-aura)`} />
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={70} ry={12} tint="#92400E" />
        <ellipse cx="128" cy="348" rx="60" ry="10" fill="none" stroke="#F59E0B" strokeOpacity="0.32" strokeWidth="1.2" strokeDasharray="5 6" />
      </g>

      {/* LAYER 2: PORCELAIN PAINTER DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* ARTISTIC COLOR-WHEEL HALO */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="64" fill="none" stroke="#FACC15" strokeOpacity="0.54" strokeWidth="1.5" strokeDasharray="5 6" />
          <circle cx="66" cy="126" r="4.8" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.2" />
          <circle cx="190" cy="142" r="4.8" fill="#49A6F2" stroke={ORIAS_INK} strokeWidth="1.2" />
          <circle cx="128" cy="68" r="4.8" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1.2" />
        </g>

        {/* CANVAS PAINTER SNEAKERS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M106 320 L124 320 L122 340 L100 341 C99 335 102 326 106 320 Z" fill="#F59E0B" />
          <rect x="99" y="337" width="24" height="6.5" rx="2.5" fill="#FFFFFF" />
          <path d="M132 320 L150 320 C154 326 157 335 156 341 L134 340 Z" fill="#D97706" />
          <rect x="133" y="337" width="24" height="6.5" rx="2.5" fill="#FFFFFF" />
        </g>

        {/* ARTICULATED TORSO: CREAMY PORCELAIN & HONEY-GOLD PAINTER SMOCK */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Artsy Layered Hair Back */}
            <g className="orias-bone-hair" style={pivotStyle(128, 136)}>
              <path d="M80 126 C66 152 68 190 86 214 L170 214 C188 190 190 152 176 126 Z" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            </g>

            {/* Porcelain Painter Apron & Honey-Gold Smock Capelet */}
            <path d="M90 184 L166 184 L182 320 C152 330 104 330 74 320 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M94 180 C76 188 64 214 58 286 C74 302 96 300 112 292 L116 222 Z" fill={`url(#${uid}-smock)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M162 180 C180 188 192 214 198 286 C182 302 160 300 144 292 L140 222 Z" fill={`url(#${uid}-smock)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Playful Watercolor Paint Splashes on Porcelain Apron */}
            <circle cx="114" cy="272" r="5" fill="#F472B6" opacity="0.72" />
            <circle cx="142" cy="284" r="6" fill="#49A6F2" opacity="0.68" />
            <circle cx="126" cy="298" r="4.5" fill="#34D399" opacity="0.72" />
            {/* Cozy Scarf Collar */}
            <path d="M92 176 Q128 196 164 176 C170 186 168 202 154 208 Q128 218 102 208 C88 202 86 186 92 176 Z" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
          </g>

          {/* INNER PRISM-DROP COLOR CORE ('I' Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 204)}>
            <polygon points="128,192 138,204 128,216 118,204" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="1.7" />
            <polygon points="128,196 134,204 128,212 122,204" fill="#FEF08A" />
          </g>

          {/* LAYER 3: PORCELAIN HEAD & HONEY-GOLD ARTIST BERET */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <path
              d="M88 130 C88 96 168 96 168 130 C168 159 154 176 128 178 C102 176 88 159 88 130 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 140 C91 161 105 174 128 176 C109 175 95 163 90 140 Z" fill="#DECDB2" opacity="0.45" />
            <ellipse cx="99" cy="152" rx="7" ry="3.6" fill="#FB7185" opacity="0.48" />
            <ellipse cx="157" cy="152" rx="7" ry="3.6" fill="#FB7185" opacity="0.48" />

            {/* WARM ARTISTIC HONEY-AMBER EYES (Crossfade to Happy Crescents ^ ^!) */}
            <g className="orias-bone-eyes-open">
              <g className="orias-bone-blink" style={pivotStyle(128, 138)}>
                <g>
                  <ellipse cx="110" cy="138" rx="9.4" ry="10.4" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="110" cy="141.5" rx="5.6" ry="3.6" fill="#F59E0B" opacity="0.92" />
                    <ellipse cx="110" cy="142.5" rx="3.6" ry="2" fill="#FEF08A" opacity="0.94" />
                    <OriasSparkle cx={107} cy={134.5} r={4.8} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
                <g>
                  <ellipse cx="146" cy="138" rx="9.4" ry="10.4" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="146" cy="141.5" rx="5.6" ry="3.6" fill="#F59E0B" opacity="0.92" />
                    <ellipse cx="146" cy="142.5" rx="3.6" ry="2" fill="#FEF08A" opacity="0.94" />
                    <OriasSparkle cx={143} cy={134.5} r={4.8} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
              </g>
            </g>

            <g className="orias-bone-eyes-happy">
              <path d="M100 140 Q110 129 120 140" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
              <path d="M136 140 Q146 129 156 140" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
            </g>

            <g className="orias-bone-brows" style={pivotStyle(128, 121)}>
              <path d="M101 123 Q110 118 118 122" fill="none" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M138 122 Q146 118 155 123" fill="none" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <path d="M120 160 Q128 166 136 160" fill="none" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinecap="round" />
              <g className="orias-bone-smirk">
                <path d="M119 159 Q128 169 137 159 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
              </g>
            </g>

            {/* ARTSY LAYERED BANGS + TILTED HONEY-GOLD ARTIST BERET */}
            <path
              d="M86 128 C84 96 104 86 128 86 C152 86 172 96 170 128 C162 110 154 106 142 106 L134 118 L124 105 L112 116 L108 106 C98 108 91 114 86 128 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Tilted Honey-Gold Artist Beret */}
            <path
              d="M78 102 C74 70 104 48 140 52 C172 56 184 80 174 104 C150 92 106 92 78 102 Z"
              fill={`url(#${uid}-beret)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M92 74 C108 60 134 58 152 65" fill="none" stroke="#FFFBEB" strokeOpacity="0.72" strokeWidth="3" strokeLinecap="round" />
            <path d="M84 100 Q128 90 172 104 L169 112 Q128 99 87 109 Z" fill="#92400E" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="136" cy="50" r="4.5" fill="#92400E" stroke={ORIAS_INK} strokeWidth="1.7" />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS (Left Holds Mini Artist Palette!) */}
          <g className="orias-bone-hand-l" style={pivotStyle(52, 224)}>
            <circle cx="74" cy="224" r="2.2" fill="#FACC15" opacity="0.82" />
            {/* Mini Floating Painter Palette */}
            <path d="M30 202 C28 184 52 178 66 190 C76 198 68 214 54 214 C46 214 48 206 42 206 C36 206 32 212 30 202 Z" fill="#FFFBEB" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="42" cy="192" r="3.6" fill="#F472B6" />
            <circle cx="54" cy="190" r="3.6" fill="#FFD426" />
            <circle cx="60" cy="200" r="3.6" fill="#49A6F2" />
            <circle cx="48" cy="202" r="3.2" fill="#34D399" />
            <path d="M44 218 C50 211 62 213 65 221 C68 229 61 238 51 239 C42 240 37 231 40 222 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(212, 224)}>
            <circle cx="192" cy="224" r="2.2" fill="#FACC15" opacity="0.82" />
            <path d="M202 217 C210 212 222 215 224 223 C226 231 218 238 208 238 C199 237 196 229 199 221 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* LAYER 5: CRYSTAL PAINTBRUSH & RAINBOW-GOLD PAINT RIBBON BLOOM */}
      <g className="orias-bone-hero" style={pivotStyle(242, 212)}>
        <g className="orias-bone-flash">
          <circle cx="246" cy="166" r="38" fill={`url(#${uid}-paint-glow)`} />
        </g>
        <g transform="rotate(20 242 212)">
          <rect x="238" y="182" width="9" height="68" rx="4.5" fill="#F59E0B" stroke={ORIAS_INK} strokeWidth="2" />
          <rect x="237" y="170" width="11" height="14" rx="2" fill="#E2E8F0" stroke={ORIAS_INK} strokeWidth="1.8" />
          {/* Glowing Paint-Dipped Crystal Bristle Tip */}
          <path d="M236 170 C234 156 242 144 242.5 142 C243 144 251 156 249 170 Z" fill="#F472B6" stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M239 156 C241 150 242.5 144 242.5 144 C242.5 144 246 152 246 157 Z" fill="#FFD426" />
        </g>

        <g className="orias-bone-snap" style={pivotStyle(248, 152)}>
          <OriasSparkle cx={248} cy={152} r={20} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* PRISM WATERCOLOR SHOCKWAVE */}
      <g className="orias-bone-shock" style={pivotStyle(248, 168)}>
        <circle cx="248" cy="168" r="24" fill="none" stroke="#F472B6" strokeWidth="2.6" />
        <circle cx="248" cy="168" r="16" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeDasharray="5 4" />
      </g>

      {/* FLOWING RAINBOW-GOLD PAINT RIBBON (Blooms Upward on Kanvas!) */}
      <g className="orias-bone-target" style={pivotStyle(246, 178)}>
        <path
          d="M206 188 C222 156 254 152 280 176 C264 184 232 178 214 198 Z"
          fill={`url(#${uid}-ribbon)`}
          stroke={ORIAS_INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <OriasSparkle cx={274} cy={156} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
        <circle cx="222" cy="154" r="4" fill="#49A6F2" stroke={ORIAS_INK} strokeWidth="1.1" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING ARTIST PRISM RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="19" fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 5" />
        <OriasSparkle cx={224} cy={178} r={7.5} fill="#F472B6" stroke={ORIAS_INK} strokeWidth={1.1} />
      </g>

      <OriasSparkle cx={48} cy={104} r={6.5} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={118} r={6.5} fill="#F472B6" stroke="#9D174D" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
