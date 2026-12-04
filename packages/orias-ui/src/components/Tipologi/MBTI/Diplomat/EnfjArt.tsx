import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ENFJ — Sang Protagonis (Diplomat · Radiant Heroic Emerald & Gold)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with heroic asymmetric Emerald-Gold paladin capelet & shoulder pauldrons ('J')
 * - Windswept heroic emerald hair + Floating Winged Golden Laurel Crest & Radiant Halo ('E' outward charisma!)
 * - Warm charismatic emerald eyes crossfading to happy crescents (^ ^) + golden chest sun-emblem
 * - 4-phase "Inspirasi" choreography: noble leap raising Crystal Light-Sword -> sweeping radiant starlight slash
 *   -> Golden-Emerald Starlight Nova & Shockwave -> Harmony Stars soar into radiant constellation
 */
export function EnfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="enfj" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="45%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#34D399" stopOpacity="0.28" />
          <stop offset="80%" stopColor="#FFD426" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#047857" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F5FBF8" />
          <stop offset="88%" stopColor="#E3F2EC" />
          <stop offset="100%" stopColor="#CCE4DA" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EEF8F4" />
          <stop offset="100%" stopColor="#D0E8DF" />
        </linearGradient>

        {/* Radiant Heroic Emerald & Gold Palette (Diplomat Hijau) */}
        <linearGradient id={`${uid}-tunic`} x1="76" y1="180" x2="184" y2="324" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>

        <linearGradient id={`${uid}-cape`} x1="48" y1="184" x2="208" y2="326" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="55%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>

        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="45%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D99A00" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="82" y1="68" x2="176" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="55%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>

        <linearGradient id={`${uid}-blade`} x1="234" y1="96" x2="254" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#A7F3D0" />
          <stop offset="80%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>

        <radialGradient id={`${uid}-nova`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="38%" stopColor="#FFD426" stopOpacity="0.75" />
          <stop offset="72%" stopColor="#34D399" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: HEROIC RADIANT BACKDROP */}
      <circle cx="144" cy="194" r="134" fill={`url(#${uid}-aura)`} />
      <path d="M40 120 L74 88 L194 88 L228 120" fill="none" stroke="#FFD426" strokeOpacity="0.28" strokeWidth="1.4" />

      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={74} ry={12} tint="#065F46" />
        <ellipse cx="128" cy="348" rx="64" ry="10.5" fill="none" stroke="#10B981" strokeOpacity="0.3" strokeWidth="1.3" />
      </g>

      {/* LAYER 2: PORCELAIN PROTAGONIST DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* OUTWARD RADIANT EMERALD-GOLD HERO HALO ('E' Extrovert Charisma!) */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="66" fill="none" stroke="#FFD426" strokeOpacity="0.62" strokeWidth="1.6" />
          <circle cx="128" cy="134" r="54" fill="none" stroke="#34D399" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="7 5" />
          <OriasSparkle cx={128} cy={64} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={58} cy={134} r={7} fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth={1.1} />
          <OriasSparkle cx={198} cy={134} r={7} fill="#6EE7B7" stroke={ORIAS_INK} strokeWidth={1.1} />
        </g>

        {/* HEROIC EMERALD-GOLD DIPLOMAT BOOTS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M105 318 L123 318 L121 341 C116 346 104 346 102 340 Z" fill="#047857" />
          <line x1="106" y1="325" x2="122" y2="325" stroke="#FFD426" strokeWidth="2.3" />
          <path d="M133 318 L151 318 L154 340 C152 346 140 346 135 341 Z" fill="#065F46" />
          <line x1="134" y1="325" x2="150" y2="325" stroke="#FFD426" strokeWidth="2.3" />
        </g>

        {/* ARTICULATED TORSO: HEROIC EMERALD TUNIC, GOLDEN SASH & BILLOWING CAPELET */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Sweeping Heroic Back Cape */}
            <path
              d="M72 184 L184 184 L208 314 C174 330 82 330 48 314 Z"
              fill={`url(#${uid}-cape)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M56 306 Q128 322 200 306" fill="none" stroke="#FFD426" strokeWidth="2.3" />

            {/* Crisp Ivory-Porcelain Knight Trousers / Inner Tunic */}
            <path
              d="M96 184 L160 184 L170 318 C144 326 112 326 86 318 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            {/* Emerald Diplomat Paladin Tunic */}
            <path
              d="M88 180 L168 180 L176 276 L128 294 L80 276 Z"
              fill={`url(#${uid}-tunic)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M84 268 L128 285 L172 268" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeLinejoin="round" />

            {/* Diagonal Golden Diplomat Sash & Belt */}
            <path d="M84 182 L104 182 L166 254 L148 260 Z" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
            <rect x="82" y="248" width="92" height="12" rx="3" fill="#064E3B" stroke={ORIAS_INK} strokeWidth="2" />
            <polygon points="128,243 138,254 128,265 118,254" fill={`url(#${uid}-gold)`} stroke={ORIAS_INK} strokeWidth="1.7" />

            {/* Noble Porcelain & Gold Shoulder Pauldrons ('J' Leadership Frame) */}
            <polygon points="58,186 78,170 112,176 112,198 66,204" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="198,186 178,170 144,176 144,198 190,204" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M64 190 L106 184 M192 190 L150 184" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* OUTWARD RADIANT GOLDEN STAR CREST ('E' Emblem) */}
          <g className="orias-bone-core" style={pivotStyle(128, 206)}>
            <circle cx="128" cy="206" r="19" fill={`url(#${uid}-nova)`} opacity="0.65" />
            <OriasSparkle cx={128} cy={206} r={13} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.6} />
          </g>

          {/* LAYER 3: SCULPTURAL PORCELAIN HEAD & WINGED LAUREL CREST */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Voluminous Heroic Emerald Back Hair */}
            <g className="orias-bone-hair" style={pivotStyle(128, 130)}>
              <path
                d="M80 120 C70 96 82 72 108 70 L148 70 C174 72 186 96 176 120 L182 158 L160 172 L96 172 L74 158 Z"
                fill={`url(#${uid}-hair)`}
                stroke={ORIAS_INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>

            {/* Porcelain Face */}
            <path
              d="M88 128 C88 94 168 94 168 128 C168 158 154 176 128 178 C102 176 88 158 88 128 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 138 C91 160 105 174 128 176 C109 175 95 162 90 138 Z" fill="#B7DDD0" opacity="0.45" />
            <ellipse cx="99" cy="150" rx="6.5" ry="3.4" fill="#FDA4AF" opacity="0.48" />
            <ellipse cx="157" cy="150" rx="6.5" ry="3.4" fill="#FDA4AF" opacity="0.48" />

            {/* WARM CHARISMATIC EYES (Crossfade to Happy Crescents ^ ^!) */}
            <g className="orias-bone-eyes-open">
              <g className="orias-bone-blink" style={pivotStyle(128, 136)}>
                <g>
                  <ellipse cx="110" cy="137" rx="9.4" ry="10.2" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="110" cy="140.5" rx="5.5" ry="3.5" fill="#10B981" opacity="0.9" />
                    <ellipse cx="110" cy="141.5" rx="3.6" ry="2" fill="#FFD426" opacity="0.92" />
                    <OriasSparkle cx={107} cy={133.5} r={4.8} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
                <g>
                  <ellipse cx="146" cy="137" rx="9.4" ry="10.2" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="146" cy="140.5" rx="5.5" ry="3.5" fill="#10B981" opacity="0.9" />
                    <ellipse cx="146" cy="141.5" rx="3.6" ry="2" fill="#FFD426" opacity="0.92" />
                    <OriasSparkle cx={143} cy={133.5} r={4.8} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
              </g>
            </g>

            <g className="orias-bone-eyes-happy">
              <path d="M100 139 Q110 128 120 139" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
              <path d="M136 139 Q146 128 156 139" fill="none" stroke={ORIAS_INK} strokeWidth="3" strokeLinecap="round" />
            </g>

            <g className="orias-bone-brows" style={pivotStyle(128, 120)}>
              <path d="M100 121 Q110 116 119 121" fill="none" stroke="#064E3B" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M137 121 Q146 116 156 121" fill="none" stroke="#064E3B" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Warm Inspiring Open Smile */}
            <g className="orias-bone-mouth" style={pivotStyle(128, 159)}>
              <path d="M118 157 Q128 167 138 157 Z" fill="#FB7185" stroke={ORIAS_INK} strokeWidth="1.9" strokeLinejoin="round" />
              <path d="M120 158 Q128 161 136 158" fill="#FFFFFF" />
            </g>

            {/* WINDSWEPT HEROIC EMERALD HAIR + FLOATING WINGED GOLDEN LAUREL CREST */}
            <path
              d="M84 124 C80 90 100 72 128 72 C156 72 176 90 172 124 C166 108 156 100 144 98 L134 114 L126 98 L112 114 L108 100 C96 102 89 112 84 124 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M102 84 Q128 74 154 84" fill="none" stroke="#6EE7B7" strokeOpacity="0.65" strokeWidth="2.6" strokeLinecap="round" />

            {/* Floating Winged Golden Laurel Crest Above Brow */}
            <g className="orias-mbti-float">
              <path
                d="M128 62 L106 46 L112 62 L96 58 L118 72 L128 68 L138 72 L160 58 L144 62 L150 46 Z"
                fill={`url(#${uid}-gold)`}
                stroke={ORIAS_INK}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <polygon points="128,48 134,58 128,68 122,58" fill="#34D399" stroke={ORIAS_INK} strokeWidth="1.5" />
            </g>
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(52, 222)}>
            <circle cx="74" cy="222" r="2.2" fill="#FFD426" opacity="0.82" />
            <path
              d="M42 214 C48 207 60 209 63 217 C66 225 59 234 49 235 C40 236 35 227 38 218 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(220, 220)}>
            <circle cx="198" cy="220" r="2.2" fill="#FFD426" opacity="0.82" />
            <path
              d="M210 213 C218 208 230 211 232 219 C234 227 226 234 216 234 C207 233 204 225 207 217 Z"
              fill={`url(#${uid}-porcelain-hand)`}
              stroke={ORIAS_INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>

      {/* LAYER 5: RADIANT CRYSTAL LIGHT-SWORD & HARMONY CONSTELLATION */}
      <g className="orias-bone-hero" style={pivotStyle(242, 222)}>
        <g className="orias-bone-flash">
          <circle cx="242" cy="158" r="38" fill={`url(#${uid}-nova)`} />
        </g>
        {/* Faceted Emerald-Gold Crystal Blade */}
        <polygon
          points="242,96 254,122 250,206 234,206 230,122"
          fill={`url(#${uid}-blade)`}
          stroke={ORIAS_INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <line x1="242" y1="102" x2="242" y2="204" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        {/* Winged Golden Crossguard & Hilt */}
        <path
          d="M218 206 L242 198 L266 206 L256 216 L242 211 L228 216 Z"
          fill={`url(#${uid}-gold)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="238" y="212" width="8" height="24" rx="3" fill="#065F46" stroke={ORIAS_INK} strokeWidth="1.9" />
        <circle cx="242" cy="239" r="5.5" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.7" />

        {/* Radiant Slash Nova Burst */}
        <g className="orias-bone-snap" style={pivotStyle(242, 146)}>
          <OriasSparkle cx={242} cy={146} r={24} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* STARLIGHT NOVA SHOCKWAVE RINGS */}
      <g className="orias-bone-shock" style={pivotStyle(242, 152)}>
        <circle cx="242" cy="152" r="24" fill="none" stroke="#FFD426" strokeWidth="2.8" />
        <circle cx="242" cy="152" r="16" fill="none" stroke="#34D399" strokeWidth="2.2" strokeDasharray="5 4" />
      </g>

      {/* TRIO OF GOLDEN HARMONY STARS (Soar Into Constellation on Inspirasi!) */}
      <g className="orias-bone-target" style={pivotStyle(242, 194)}>
        <OriasSparkle cx={216} cy={196} r={8} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        <OriasSparkle cx={268} cy={196} r={8} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        <OriasSparkle cx={242} cy={168} r={9.5} fill="#A7F3D0" stroke={ORIAS_INK} strokeWidth={1.2} />
        <path d="M216 196 L242 168 L268 196" fill="none" stroke="#FFD426" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING HEROIC COMPASS RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <polygon points="224,158 244,178 224,198 204,178" fill="none" stroke="#059669" strokeWidth="2" />
        <OriasSparkle cx={224} cy={178} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
      </g>

      <OriasSparkle cx={48} cy={98} r={7} fill="#FFD426" stroke="#B45309" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={118} r={6.5} fill="#6EE7B7" stroke="#047857" strokeWidth={1.1} className="orias-mbti-twinkle" />
    </g>
  );
}
