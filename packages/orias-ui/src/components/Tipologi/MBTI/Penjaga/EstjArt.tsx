import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ESTJ — Sang Eksekutif (Penjaga · Royal Navy & Executive Brass)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with broad double-breasted Royal Navy Executive Suit-Mantle & brass trim ('J')
 * - Crisp short navy hair + Floating Geometric Brass Executive Crest-Halo ('E' outward authority!)
 * - Determined porcelain expression + bold sapphire-gold eyes
 * - 4-phase "Keputusan" choreography: swings Executive Crystal Gavel high back -> POWERFUL GAVEL STRIKE SLAM
 *   -> crisp sapphire-gold Order Shockwave + Golden Decree Seal launching skyward from Sounding Block
 */
export function EstjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="estj" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="45%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.28" />
          <stop offset="80%" stopColor="#FFD426" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F5F8FC" />
          <stop offset="88%" stopColor="#E3ECF8" />
          <stop offset="100%" stopColor="#CCD9EE" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF5FC" />
          <stop offset="100%" stopColor="#D0DFF2" />
        </linearGradient>

        {/* Royal Navy & Bold Executive Brass Palette (Penjaga Biru) */}
        <linearGradient id={`${uid}-suit-l`} x1="58" y1="176" x2="130" y2="328" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>

        <linearGradient id={`${uid}-suit-r`} x1="130" y1="176" x2="198" y2="328" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="52%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>

        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="45%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D99A00" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="84" y1="68" x2="174" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="55%" stopColor="#172554" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <radialGradient id={`${uid}-strike-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="42%" stopColor="#FFD426" stopOpacity="0.78" />
          <stop offset="76%" stopColor="#3B82F6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: EXECUTIVE ORDER BACKDROP */}
      <circle cx="144" cy="194" r="134" fill={`url(#${uid}-aura)`} />
      <path d="M36 116 L68 84 L196 84 L228 116" fill="none" stroke="#2563EB" strokeOpacity="0.22" strokeWidth="1.4" />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={74} ry={12} tint="#172554" />
        <ellipse cx="128" cy="348" rx="64" ry="10.5" fill="none" stroke="#2563EB" strokeOpacity="0.32" strokeWidth="1.3" />
      </g>

      {/* LAYER 2: PORCELAIN EXECUTIVE DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* OUTWARD EXECUTIVE BRASS COMPASS HALO ('E' Authority!) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="66" fill="none" stroke="#FFD426" strokeOpacity="0.6" strokeWidth="1.6" />
          <circle cx="128" cy="134" r="56" fill="none" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="8 5" />
          <polygon points="128,60 133,68 128,74 123,68" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="54,134 62,129 68,134 62,139" fill="#60A5FA" stroke={ORIAS_INK} strokeWidth="1.1" />
          <polygon points="202,134 194,129 188,134 194,139" fill="#60A5FA" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* POLISHED DARK OXFORDS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M105 318 L123 318 L121 341 C116 346 104 346 102 340 Z" fill="#0F172A" />
          <line x1="104" y1="336" x2="121" y2="336" stroke="#FFD426" strokeWidth="2" />
          <path d="M133 318 L151 318 L154 340 C152 346 140 346 135 341 Z" fill="#0F172A" />
          <line x1="135" y1="336" x2="152" y2="336" stroke="#FFD426" strokeWidth="2" />
        </g>

        {/* ARTICULATED TORSO: BROAD DOUBLE-BREASTED ROYAL NAVY EXECUTIVE SUIT */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Formal Navy Slacks Base */}
            <path d="M90 256 L166 256 L170 322 L86 322 Z" fill="#172554" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />

            {/* Crisp White Porcelain Shirt & Crimson-Gold Tie */}
            <path d="M102 180 L154 180 L156 260 L100 260 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2" />
            <polygon points="124,186 132,186 137,242 128,252 119,242" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />

            {/* Broad Double-Breasted Royal Navy Suit-Mantle */}
            <path d="M96 178 L72 190 L60 310 L86 320 L118 312 L120 220 Z" fill={`url(#${uid}-suit-l)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M160 178 L184 190 L196 310 L170 320 L138 312 L136 220 Z" fill={`url(#${uid}-suit-r)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Wide Crisp Lapels & Double Brass Buttons */}
            <polygon points="94,178 122,216 106,226 84,196" fill="#3B82F6" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <polygon points="162,178 134,216 150,226 172,196" fill="#1E40AF" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="110" cy="242" r="3.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            <circle cx="146" cy="242" r="3.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            <circle cx="108" cy="264" r="3.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
            <circle cx="148" cy="264" r="3.2" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />

            {/* Structured Brass Shoulder Bars ('J' Executive Architecture!) */}
            <polygon points="56,184 74,170 108,176 108,192 64,198" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="200,184 182,170 148,176 148,192 192,198" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
          </g>

          {/* OUTWARD EXECUTIVE STAR CREST ('E' Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 206)}>
            <OriasSparkle cx={128} cy={206} r={11} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.5} />
          </g>

          {/* LAYER 3: PORCELAIN HEAD, CRISP SHORT HAIR & EXECUTIVE CREST */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <path d="M84 122 C78 140 84 162 98 168 L158 168 C172 162 178 140 172 122 Z" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />

            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z" fill="#B8CAE5" opacity="0.46" />

            {/* DETERMINED EXECUTIVE EYES */}
            <g className="orias-bone-blink" style={pivotStyle(128, 136)}>
              <g>
                <path d="M100 131 L121 133 C121 143 116 147 109 147 C102 147 99 140 100 131 Z" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="111" cy="140" rx="5.4" ry="3.3" fill="#2563EB" opacity="0.9" />
                  <ellipse cx="111" cy="141" rx="3.4" ry="1.8" fill="#FFD426" opacity="0.92" />
                  <circle cx="107.5" cy="134.5" r="2.6" fill="#FFFFFF" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M100 136 L122 138" stroke="#FFD426" strokeWidth="2.8" strokeLinecap="round" />
                </g>
              </g>
              <g>
                <path d="M135 133 L156 131 C157 140 154 147 147 147 C140 147 135 143 135 133 Z" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="145" cy="140" rx="5.4" ry="3.3" fill="#2563EB" opacity="0.9" />
                  <ellipse cx="145" cy="141" rx="3.4" ry="1.8" fill="#FFD426" opacity="0.92" />
                  <circle cx="142.5" cy="134.5" r="2.6" fill="#FFFFFF" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M134 138 L156 136" stroke="#FFD426" strokeWidth="2.8" strokeLinecap="round" />
                </g>
              </g>
            </g>

            {/* Decisive Brows */}
            <g className="orias-bone-brows" style={pivotStyle(128, 120)}>
              <path d="M99 120 L121 125" stroke={ORIAS_INK} strokeWidth="2.9" strokeLinecap="round" />
              <path d="M135 125 L157 120" stroke={ORIAS_INK} strokeWidth="2.9" strokeLinecap="round" />
            </g>

            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path d="M119 159 Q128 163 137 159" fill="none" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
              <g className="orias-bone-smirk">
                <path d="M118 157 Q128 166 139 157 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
              </g>
            </g>

            {/* CRISP SHORT STRUCTURED NAVY HAIR + FLOATING BRASS EXECUTIVE BAR */}
            <path
              d="M84 120 C82 86 102 68 128 68 C154 68 174 86 172 120 C166 104 156 96 142 94 L128 106 L114 94 C100 96 90 104 84 120 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M102 80 Q128 72 154 80" fill="none" stroke="#60A5FA" strokeOpacity="0.6" strokeWidth="2.6" strokeLinecap="round" />
            {/* Floating Brass Balance-Bar Crest Above Head */}
            <g className="orias-mbti-float">
              <path d="M102 62 L128 48 L154 62 L144 68 L128 60 L112 68 Z" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
              <circle cx="128" cy="54" r="4" fill="#3B82F6" stroke={ORIAS_INK} strokeWidth="1.4" />
            </g>
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="74" cy="224" r="2.2" fill="#FFD426" opacity="0.82" />
            <path d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 37 229 40 220 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(214, 214)}>
            <circle cx="194" cy="216" r="2.2" fill="#FFD426" opacity="0.82" />
            <path d="M204 207 C212 202 224 205 226 213 C228 221 220 228 210 228 C201 227 198 219 201 211 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* LAYER 5: EXECUTIVE CRYSTAL GAVEL, SOUNDING BLOCK & DECREE SEAL */}
      {/* Sounding Block & Base */}
      <g>
        <polygon points="212,262 276,262 282,276 206,276" fill="#1E3A8A" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
        <ellipse cx="244" cy="262" rx="32" ry="7" fill="#3B82F6" stroke={ORIAS_INK} strokeWidth="2" />
        <ellipse cx="244" cy="262" rx="22" ry="4.5" fill="#FFD426" opacity="0.85" />
        <g className="orias-bone-flash">
          <circle cx="244" cy="256" r="36" fill={`url(#${uid}-strike-glow)`} />
        </g>
      </g>

      {/* HERO EXECUTIVE CRYSTAL GAVEL (Swings back high -> STRIKES DOWN!) */}
      <g className="orias-bone-hero" style={pivotStyle(232, 224)}>
        <g transform="rotate(-24 232 224)">
          <rect x="228" y="182" width="9" height="62" rx="4" fill="#1E3A8A" stroke={ORIAS_INK} strokeWidth="2" />
          {/* Heavy Brass & Sapphire Gavel Head */}
          <rect x="206" y="164" width="52" height="24" rx="7" fill="#2563EB" stroke={ORIAS_INK} strokeWidth="2.2" />
          <rect x="206" y="164" width="10" height="24" rx="3" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="1.8" />
          <rect x="248" y="164" width="10" height="24" rx="3" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="1.8" />
          <circle cx="232" cy="176" r="4.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.3" />
        </g>
      </g>

      {/* GAVEL IMPACT SHOCKWAVE & SNAP BURST */}
      <g className="orias-bone-shock" style={pivotStyle(244, 260)}>
        <ellipse cx="244" cy="260" rx="32" ry="12" fill="none" stroke="#FFD426" strokeWidth="3" />
        <ellipse cx="244" cy="260" rx="20" ry="7.5" fill="none" stroke="#60A5FA" strokeWidth="2.2" />
      </g>

      <g className="orias-bone-snap" style={pivotStyle(244, 254)}>
        <OriasSparkle cx={244} cy={254} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
      </g>

      {/* GOLDEN DECREE SEAL (Launches Skyward on Gavel Strike!) */}
      <g className="orias-bone-target" style={pivotStyle(244, 232)}>
        <polygon points="244,210 262,222 262,242 244,254 226,242 226,222" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />
        <OriasSparkle cx={244} cy={232} r={9} fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth={1.2} />
      </g>

      {/* LAYER 6: CURSOR-TRACKING ORDER RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <polygon points="224,158 244,178 224,198 204,178" fill="none" stroke="#1D4ED8" strokeWidth="2" />
        <circle cx="224" cy="178" r="3.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
      </g>

      <OriasSparkle cx={48} cy={98} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={124} r={6.5} fill="#93C5FD" stroke="#1D4ED8" strokeWidth={1.1} className="orias-mbti-twinkle" />
    </g>
  );
}
