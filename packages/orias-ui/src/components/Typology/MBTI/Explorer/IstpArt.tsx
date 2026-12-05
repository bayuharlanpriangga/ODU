import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ISTP — Sang Virtuoso (Penjelajah · Industrial Amber-Yellow & Charcoal)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with cool charcoal undercut & metallic Forehead Mechanic Goggles (sweeping glint!)
 * - Asymmetric Amber-Yellow & Charcoal Utility Mechanic Cloak + tool belt + recessed Clockwork Gear Core ('I')
 * - Cool amber-gold eyes & laid-back smirk with subtle cheek bandage craft detail
 * - 4-phase "Mekanik" choreography: Heavy Steel-Gold Wrench tosses up & spins 360 deg -> Golden Precision Gear
 *   turbo-spins emitting metallic sparks & shockwave -> slick catch & goggle flash
 */
export function IstpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="istp" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEFCE8" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#FDE047" stopOpacity="0.3" />
          <stop offset="82%" stopColor="#F59E0B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#FDFBF4" />
          <stop offset="88%" stopColor="#F1ECE0" />
          <stop offset="100%" stopColor="#DFD8C6" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F7F4EC" />
          <stop offset="100%" stopColor="#E1DAC8" />
        </linearGradient>

        {/* Industrial Amber-Yellow & Charcoal Palette (Penjelajah Kuning) */}
        <linearGradient id={`${uid}-jacket`} x1="64" y1="178" x2="192" y2="296" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <linearGradient id={`${uid}-steel`} x1="216" y1="150" x2="268" y2="274" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="84" y1="68" x2="174" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="56%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <radialGradient id={`${uid}-spark-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="44%" stopColor="#FFD426" stopOpacity="0.76" />
          <stop offset="76%" stopColor="#F59E0B" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>

        <clipPath id={`${uid}-gog-l`}>
          <rect x="98" y="88" width="24" height="15" rx="5" />
        </clipPath>
        <clipPath id={`${uid}-gog-r`}>
          <rect x="134" y="88" width="24" height="15" rx="5" />
        </clipPath>
      </defs>

      {/* LAYER 1: INDUSTRIAL BLUEPRINT BACKDROP */}
      <circle cx="144" cy="196" r="134" fill={`url(#${uid}-aura)`} />
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={72} ry={12} tint="#78350F" />
        <ellipse cx="128" cy="348" rx="62" ry="10.5" fill="none" stroke="#F59E0B" strokeOpacity="0.32" strokeWidth="1.3" strokeDasharray="8 5" />
      </g>

      {/* LAYER 2: PORCELAIN TINKERER DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* PRECISION CLOCKWORK GEAR HALO */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="64" fill="none" stroke="#F59E0B" strokeOpacity="0.46" strokeWidth="1.5" strokeDasharray="7 5" />
          <rect x="125" y="65" width="6" height="9" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <rect x="125" y="194" width="6" height="9" rx="1.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
          <rect x="59" y="131" width="9" height="6" rx="1.5" fill="#94A3B8" stroke={ORIAS_INK} strokeWidth="1.1" />
          <rect x="188" y="131" width="9" height="6" rx="1.5" fill="#94A3B8" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* RUGGED AMBER-BROWN WORK BOOTS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M105 320 L123 320 L122 340 L99 341 C98 335 101 326 105 320 Z" fill="#B45309" />
          <rect x="98" y="337" width="25" height="6.5" rx="2.5" fill="#1E293B" />
          <path d="M133 320 L151 320 C155 326 158 335 157 341 L134 340 Z" fill="#92400E" />
          <rect x="133" y="337" width="25" height="6.5" rx="2.5" fill="#1E293B" />
        </g>

        {/* ARTICULATED TORSO: AMBER-YELLOW UTILITY MECHANIC COAT & TOOL BELT */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Charcoal Cargo Pants Base */}
            <path d="M90 256 L166 256 L170 322 L86 322 Z" fill="#334155" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round" />
            <rect x="82" y="274" width="14" height="22" rx="3" fill="#475569" stroke={ORIAS_INK} strokeWidth="1.7" />
            <rect x="160" y="274" width="14" height="22" rx="3" fill="#475569" stroke={ORIAS_INK} strokeWidth="1.7" />

            {/* Dark Slate Crew Tee + Open Amber-Yellow Mechanic Coat */}
            <path d="M100 182 L156 182 L158 262 L98 262 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="2" />
            <path d="M94 180 L74 190 L66 278 L116 282 L120 218 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M162 180 L182 190 L190 278 L140 282 L136 218 Z" fill={`url(#${uid}-jacket)`} stroke={ORIAS_INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Charcoal Utility Collar & Chest Pocket */}
            <polygon points="88,176 118,194 106,206 78,190" fill="#334155" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <polygon points="168,176 138,194 150,206 178,190" fill="#334155" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <rect x="148" y="218" width="22" height="18" rx="4" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.7" />

            {/* Rugged Utility Tool Belt */}
            <rect x="82" y="254" width="92" height="13" rx="3" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="2" />
            <rect x="120" y="252" width="16" height="17" rx="3" fill="#CBD5E1" stroke={ORIAS_INK} strokeWidth="1.7" />
            <rect x="92" y="256" width="16" height="19" rx="3" fill="#B45309" stroke={ORIAS_INK} strokeWidth="1.6" />
            <rect x="148" y="256" width="16" height="19" rx="3" fill="#B45309" stroke={ORIAS_INK} strokeWidth="1.6" />
          </g>

          {/* RECESSED CLOCKWORK GEAR CORE ('I' Introvert Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 214)}>
            <circle cx="128" cy="214" r="10.5" fill="#FACC15" stroke={ORIAS_INK} strokeWidth="1.7" strokeDasharray="4 2" />
            <circle cx="128" cy="214" r="4.5" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.3" />
          </g>

          {/* LAYER 3: PORCELAIN HEAD, UNDERCUT & FOREHEAD MECHANIC GOGGLES */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            <path d="M84 122 C78 140 84 162 98 168 L158 168 C172 162 178 140 172 122 Z" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />

            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z" fill="#D4CBB8" opacity="0.46" />
            {/* Cool Craft Bandage on Cheek */}
            <rect x="148" y="148" width="13" height="6" rx="2.5" transform="rotate(-10 154 151)" fill="#FDE047" stroke={ORIAS_INK} strokeWidth="1.4" />

            {/* CALM SHARP AMBER-GOLD EYES */}
            <g className="orias-bone-blink" style={pivotStyle(128, 137)}>
              <g>
                <path d="M100 132 L120 134 C120 143 115 147 109 147 C102 147 99 140 100 132 Z" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="110" cy="140" rx="5.2" ry="3.2" fill="#F59E0B" opacity="0.92" />
                  <ellipse cx="110" cy="141" rx="3.2" ry="1.8" fill="#FEF08A" opacity="0.94" />
                  <circle cx="107" cy="135" r="2.5" fill="#FFFFFF" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M100 137 L120 137" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
                </g>
              </g>
              <g>
                <path d="M136 134 L156 132 C157 140 154 147 147 147 C141 147 136 143 136 134 Z" fill={ORIAS_INK} />
                <g className="orias-bone-eyes">
                  <ellipse cx="146" cy="140" rx="5.2" ry="3.2" fill="#F59E0B" opacity="0.92" />
                  <ellipse cx="146" cy="141" rx="3.2" ry="1.8" fill="#FEF08A" opacity="0.94" />
                  <circle cx="143" cy="135" r="2.5" fill="#FFFFFF" />
                </g>
                <g className="orias-bone-eye-focus">
                  <path d="M136 137 L156 137" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
                </g>
              </g>
            </g>

            <g className="orias-bone-brows" style={pivotStyle(128, 121)}>
              <line x1="100" y1="123" x2="119" y2="122" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
              <line x1="137" y1="122" x2="156" y2="121" stroke={ORIAS_INK} strokeWidth="2.6" strokeLinecap="round" />
            </g>

            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path d="M120 160 Q129 162 138 156" fill="none" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
              <g className="orias-bone-smirk">
                <path d="M118 159 Q130 166 141 154" fill="none" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>

            {/* TOUSLED DARK UNDERCUT + METALLIC FOREHEAD MECHANIC GOGGLES */}
            <path
              d="M84 122 C80 86 98 66 128 66 C158 66 176 86 172 122 C166 106 156 98 144 98 L136 112 L124 98 L110 112 L106 100 C95 104 88 112 84 122 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Forehead Mechanic Goggles */}
            <path d="M84 96 Q128 84 172 96" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            <rect x="94" y="84" width="30" height="23" rx="8" fill="#64748B" stroke={ORIAS_INK} strokeWidth="2.2" />
            <rect x="132" y="84" width="30" height="23" rx="8" fill="#64748B" stroke={ORIAS_INK} strokeWidth="2.2" />
            <rect x="98" y="88" width="22" height="15" rx="5" fill="#FDE047" stroke={ORIAS_INK} strokeWidth="1.5" />
            <rect x="136" y="88" width="22" height="15" rx="5" fill="#FDE047" stroke={ORIAS_INK} strokeWidth="1.5" />
            <line x1="124" y1="95" x2="132" y2="95" stroke={ORIAS_INK} strokeWidth="2.8" />
            <g clipPath={`url(#${uid}-gog-l)`}>
              <g className="orias-bone-glint">
                <path d="M100 86 L108 105" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            </g>
            <g clipPath={`url(#${uid}-gog-r)`}>
              <g className="orias-bone-glint">
                <path d="M138 86 L146 105" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            </g>
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS (Fingerless Mechanic Glove Trim) */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="75" cy="224" r="2.2" fill="#FACC15" opacity="0.82" />
            <path d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 37 229 40 220 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="52" cy="226" r="3" fill="#FACC15" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(214, 222)}>
            <circle cx="194" cy="222" r="2.2" fill="#FACC15" opacity="0.82" />
            <path d="M204 215 C212 210 224 213 226 221 C228 229 220 236 210 236 C201 235 198 227 201 219 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="214" cy="225" r="3" fill="#FACC15" />
          </g>
        </g>
      </g>

      {/* LAYER 5: HEAVY STEEL-GOLD WRENCH & TURBO PRECISION GEAR */}
      {/* HERO WRENCH (Tosses Up & Spins 360 DEG on Mekanik!) */}
      <g className="orias-bone-hero" style={pivotStyle(242, 214)}>
        <g transform="rotate(18 242 214)">
          <rect x="234" y="168" width="16" height="92" rx="7" fill={`url(#${uid}-steel)`} stroke={ORIAS_INK} strokeWidth="2.2" />
          <line x1="242" y1="180" x2="242" y2="246" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
          {/* C-Shaped Open Wrench Jaw */}
          <path
            d="M224 146 C214 156 218 176 234 178 L250 178 C266 176 270 156 260 146 L251 158 L233 158 Z"
            fill={`url(#${uid}-steel)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="242" cy="264" r="11" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="2.1" />
          <circle cx="242" cy="264" r="4.8" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.4" />
        </g>

        <g className="orias-bone-snap" style={pivotStyle(242, 200)}>
          <OriasSparkle cx={242} cy={200} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* METALLIC SPARK SHOCKWAVE */}
      <g className="orias-bone-shock" style={pivotStyle(56, 174)}>
        <circle cx="56" cy="174" r="22" fill="none" stroke="#FFD426" strokeWidth="2.6" />
        <circle cx="56" cy="174" r="14" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
      </g>

      {/* TURBO-SPINNING GOLDEN PRECISION GEAR (Supercharges on Mekanik!) */}
      <g className="orias-bone-target" style={pivotStyle(56, 174)}>
        <g className="orias-bone-flash">
          <circle cx="56" cy="174" r="28" fill={`url(#${uid}-spark-glow)`} />
        </g>
        <path
          d="M56 154 L61 160 L69 158 L68 166 L76 171 L70 177 L72 185 L64 184 L59 192 L54 185 L46 187 L47 179 L39 174 L45 168 L43 160 L51 161 Z"
          fill="#FFD426"
          stroke={ORIAS_INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="57" cy="174" r="6.5" fill="#FEFCE8" stroke={ORIAS_INK} strokeWidth="1.8" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING MECHANIC CALIPER RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="19" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="6 4" />
        <circle cx="224" cy="178" r="3.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.2" />
      </g>

      <OriasSparkle cx={48} cy={104} r={6.5} fill="#FDE047" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={126} r={6.5} fill="#FACC15" stroke="#B45309" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
