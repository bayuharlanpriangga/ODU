import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from '../shared';

/**
 * ISFJ — Sang Pelindung (Penjaga · Sky-Blue & Warm Sapphire)
 * Orias Porcelain Arcane Doll V2:
 * - Sculptural glazed porcelain doll with neat Navy Bob & Sky-Blue Ribbon Headband + Side Bow
 * - Cozy Sky-Blue Cardigan-Mantle with crisp porcelain Peter-Pan collar, cobalt midi skirt & inner Heart-Gem Core ('I')
 * - Warm loyal sapphire eyes crossfading to gentle happy crescents (^ ^)
 * - 4-phase "Perisai" choreography: protective tuck -> sweeps Crystal Heart-Shield forward & swells
 *   -> Sanctuary Dome Barrier shockwaves expand + orbiting sapphire ward petals rise around shield
 */
export function IsfjArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="isfj" data-style="porcelain-doll-v2">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="46%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#93C5FD" stopOpacity="0.3" />
          <stop offset="82%" stopColor="#BAE6FD" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-porcelain`} x1="88" y1="94" x2="172" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F5F9FF" />
          <stop offset="88%" stopColor="#E3EEFC" />
          <stop offset="100%" stopColor="#CCE0F8" />
        </linearGradient>

        <linearGradient id={`${uid}-porcelain-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#CFE2FA" />
        </linearGradient>

        {/* Soft Sky-Blue & Warm Sapphire Palette (Penjaga Biru) */}
        <linearGradient id={`${uid}-cardigan`} x1="64" y1="178" x2="192" y2="292" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>

        <linearGradient id={`${uid}-skirt`} x1="82" y1="248" x2="176" y2="326" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="58%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>

        <linearGradient id={`${uid}-hair`} x1="80" y1="68" x2="176" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="56%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <linearGradient id={`${uid}-shield`} x1="210" y1="184" x2="274" y2="262" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="46%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>

        <radialGradient id={`${uid}-shield-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="44%" stopColor="#93C5FD" stopOpacity="0.72" />
          <stop offset="76%" stopColor="#FFD426" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: PROTECTIVE SANCTUARY BACKDROP */}
      <circle cx="144" cy="196" r="134" fill={`url(#${uid}-aura)`} />
      <g className="orias-bone-shadow" style={pivotStyle(128, 348)}>
        <GroundShadow cx={128} cy={349} rx={70} ry={12} tint="#1E3A8A" />
        <ellipse cx="128" cy="348" rx="60" ry="10" fill="none" stroke="#60A5FA" strokeOpacity="0.3" strokeWidth="1.2" />
      </g>

      {/* LAYER 2: PORCELAIN DEFENDER DOLL ROOT */}
      <g className="orias-bone-doll-root" style={pivotStyle(128, 344)}>
        {/* SANCTUARY WARD HALO */}
        <g className="orias-bone-halo" style={pivotStyle(128, 134)}>
          <circle cx="128" cy="134" r="64" fill="none" stroke="#60A5FA" strokeOpacity="0.48" strokeWidth="1.5" />
          <circle cx="128" cy="134" r="54" fill="none" stroke="#93C5FD" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="5 5" />
          <circle cx="128" cy="70" r="4" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.1" />
        </g>

        {/* SOFT NAVY BALLET FLATS */}
        <g stroke={ORIAS_INK} strokeWidth="2.1" strokeLinejoin="round">
          <path d="M107 322 L123 322 L122 340 C117 345 105 345 103 339 Z" fill="#1E3A8A" />
          <circle cx="112" cy="333" r="2.2" fill="#93C5FD" />
          <path d="M133 322 L149 322 L153 339 C151 345 139 345 134 340 Z" fill="#1E40AF" />
          <circle cx="144" cy="333" r="2.2" fill="#93C5FD" />
        </g>

        {/* ARTICULATED TORSO: SKY-BLUE CARDIGAN-MANTLE & COBALT MIDI SKIRT */}
        <g className="orias-bone-torso" style={pivotStyle(128, 276)}>
          <g className="orias-bone-cloak" style={pivotStyle(128, 190)}>
            {/* Cobalt Midi Skirt */}
            <path d="M90 244 L166 244 L184 322 C154 330 102 330 72 322 Z" fill={`url(#${uid}-skirt)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M78 312 Q128 320 178 312" fill="none" stroke="#93C5FD" strokeWidth="2.2" />

            {/* White Inner Blouse & Sky-Blue Cardigan Mantle */}
            <path d="M104 182 L152 182 L154 260 L102 260 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="2" />
            <path d="M94 180 L122 180 L124 274 L74 268 C72 228 78 194 94 180 Z" fill={`url(#${uid}-cardigan)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M162 180 L134 180 L132 274 L182 268 C184 228 178 194 162 180 Z" fill={`url(#${uid}-cardigan)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />

            {/* Crisp Porcelain Peter-Pan Collar */}
            <path d="M98 176 C102 196 116 204 128 194 C140 204 154 196 158 176 Z" fill={`url(#${uid}-porcelain)`} stroke={ORIAS_INK} strokeWidth="2" strokeLinejoin="round" />

            {/* Pearl Buttons & Cozy Cardigan Pockets */}
            <circle cx="128" cy="226" r="2.8" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
            <circle cx="128" cy="244" r="2.8" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
            <rect x="82" y="238" width="22" height="19" rx="6" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.7" />
            <rect x="152" y="238" width="22" height="19" rx="6" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.7" />
          </g>

          {/* INNER GOLDEN HEART-GEM PIN ('I' Introvert Warm Core) */}
          <g className="orias-bone-core" style={pivotStyle(128, 206)}>
            <path
              d="M119 204 C119 197 126 196 128 202 C130 196 137 197 137 204 C137 211 128 218 128 218 C128 218 119 211 119 204 Z"
              fill="#FFD426"
              stroke={ORIAS_INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </g>

          {/* LAYER 3: PORCELAIN HEAD, NAVY BOB & SKY-BLUE RIBBON HEADBAND */}
          <g className="orias-bone-head" style={pivotStyle(128, 174)}>
            {/* Soft Navy Bob Back Layer */}
            <g className="orias-bone-hair" style={pivotStyle(128, 134)}>
              <path d="M80 122 C70 148 74 176 92 186 L164 186 C182 176 186 148 176 122 Z" fill={`url(#${uid}-hair)`} stroke={ORIAS_INK} strokeWidth="2.3" strokeLinejoin="round" />
            </g>

            {/* Porcelain Face */}
            <path
              d="M88 130 C88 96 168 96 168 130 C168 159 154 176 128 178 C102 176 88 159 88 130 Z"
              fill={`url(#${uid}-porcelain)`}
              stroke={ORIAS_INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M90 140 C91 161 105 174 128 176 C109 175 95 163 90 140 Z" fill="#B8CEE8" opacity="0.45" />
            <ellipse cx="99" cy="152" rx="7" ry="3.6" fill="#FDA4AF" opacity="0.52" />
            <ellipse cx="157" cy="152" rx="7" ry="3.6" fill="#FDA4AF" opacity="0.52" />

            {/* WARM LOYAL SAPPHIRE EYES (Crossfade to Happy Crescents ^ ^!) */}
            <g className="orias-bone-eyes-open">
              <g className="orias-bone-blink" style={pivotStyle(128, 138)}>
                <g>
                  <ellipse cx="110" cy="138" rx="9.4" ry="10.4" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="110" cy="141.5" rx="5.5" ry="3.5" fill="#2563EB" opacity="0.9" />
                    <ellipse cx="110" cy="142.5" rx="3.6" ry="2" fill="#BAE6FD" opacity="0.94" />
                    <OriasSparkle cx={107} cy={134.5} r={4.8} fill="#FFFFFF" stroke="none" />
                  </g>
                </g>
                <g>
                  <ellipse cx="146" cy="138" rx="9.4" ry="10.4" fill={ORIAS_INK} />
                  <g className="orias-bone-eyes">
                    <ellipse cx="146" cy="141.5" rx="5.5" ry="3.5" fill="#2563EB" opacity="0.9" />
                    <ellipse cx="146" cy="142.5" rx="3.6" ry="2" fill="#BAE6FD" opacity="0.94" />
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
              <path d="M101 123 Q110 118 118 122" fill="none" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M138 122 Q146 118 155 123" fill="none" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            <g className="orias-bone-mouth" style={pivotStyle(128, 160)}>
              <path d="M120 160 Q128 166 136 160" fill="none" stroke={ORIAS_INK} strokeWidth="2.1" strokeLinecap="round" />
              <g className="orias-bone-smirk">
                <path d="M119 159 Q128 169 137 159" fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>

            {/* NEAT NAVY BOB + SKY-BLUE RIBBON HEADBAND & SIDE BOW */}
            <path
              d="M84 128 C82 90 100 68 128 66 C156 68 174 90 172 128 C166 110 156 100 144 98 C136 108 120 108 112 98 C100 100 90 110 84 128 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M88 94 Q128 74 168 94" fill="none" stroke="#60A5FA" strokeWidth="6" strokeLinecap="round" />
            <path d="M88 94 Q128 74 168 94" fill="none" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
            {/* Cute Side Ribbon Bow */}
            <path d="M156 80 L174 68 L174 86 Z M156 80 L146 64 L164 68 Z" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="156" cy="80" r="4.5" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.6" />
          </g>

          {/* LAYER 4: FLOATING PORCELAIN HANDS */}
          <g className="orias-bone-hand-l" style={pivotStyle(54, 224)}>
            <circle cx="75" cy="224" r="2.2" fill="#93C5FD" opacity="0.82" />
            <path d="M44 216 C50 209 62 211 65 219 C68 227 61 236 51 237 C42 238 37 229 40 220 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          <g className="orias-bone-hand-r" style={pivotStyle(206, 228)}>
            <circle cx="186" cy="226" r="2.2" fill="#93C5FD" opacity="0.82" />
            <path d="M196 221 C204 216 216 219 218 227 C220 235 212 242 202 242 C193 241 190 233 193 225 Z" fill={`url(#${uid}-porcelain-hand)`} stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* LAYER 5: LUMINOUS CRYSTAL HEART-SHIELD & SANCTUARY DOME BARRIER */}
      <g className="orias-bone-hero" style={pivotStyle(242, 228)}>
        <g className="orias-bone-flash">
          <circle cx="242" cy="228" r="42" fill={`url(#${uid}-shield-glow)`} />
        </g>
        <path
          d="M242 184 L276 198 L272 240 C268 256 256 268 242 274 C228 268 216 256 212 240 L208 198 Z"
          fill={`url(#${uid}-shield)`}
          stroke={ORIAS_INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M242 193 L267 204 L264 236 C260 248 252 258 242 264 C232 258 224 248 220 236 L217 204 Z"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Golden Heart Emblem Inside Shield */}
        <path
          d="M229 224 C229 214 238 212 242 220 C246 212 255 214 255 224 C255 234 242 244 242 244 C242 244 229 234 229 224 Z"
          fill="#FFD426"
          stroke={ORIAS_INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M222 204 L235 198" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

        <g className="orias-bone-snap" style={pivotStyle(242, 226)}>
          <OriasSparkle cx={242} cy={226} r={22} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.2} />
        </g>
      </g>

      {/* SANCTUARY DOME BARRIER SHOCKWAVE */}
      <g className="orias-bone-shock" style={pivotStyle(242, 228)}>
        <circle cx="242" cy="228" r="28" fill="none" stroke="#60A5FA" strokeWidth="3" />
        <circle cx="242" cy="228" r="19" fill="none" stroke="#FFD426" strokeWidth="2.1" strokeDasharray="5 4" />
      </g>

      {/* ORBITING SAPPHIRE WARD PETALS */}
      <g className="orias-bone-target" style={pivotStyle(242, 228)}>
        <polygon points="242,170 247,178 242,186 237,178" fill="#93C5FD" stroke={ORIAS_INK} strokeWidth="1.4" />
        <polygon points="282,228 287,223 292,228 287,233" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
        <polygon points="196,228 201,223 206,228 201,233" fill="#FFD426" stroke={ORIAS_INK} strokeWidth="1.4" />
      </g>

      {/* LAYER 6: CURSOR-TRACKING SANCTUARY WARD RETICLE */}
      <g className="orias-bone-reticle" style={pivotStyle(224, 178)}>
        <circle cx="224" cy="178" r="19" fill="none" stroke="#60A5FA" strokeWidth="1.8" strokeDasharray="5 5" />
        <OriasSparkle cx={224} cy={178} r={7.5} fill="#FFD426" stroke={ORIAS_INK} strokeWidth={1.1} />
      </g>

      <OriasSparkle cx={48} cy={104} r={6.5} fill="#93C5FD" stroke="#2563EB" strokeWidth={1.1} className="orias-mbti-twinkle" />
      <OriasSparkle cx={278} cy={126} r={6.5} fill="#FFD426" stroke="#B45309" strokeWidth={1} className="orias-mbti-twinkle" />
    </g>
  );
}
