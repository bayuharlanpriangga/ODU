import {
  GroundShadow,
  ORIAS_INK,
  OriasSparkle,
  pivotStyle,
  type MbtiArtProps,
} from './shared';

/**
 * ISTP — Sang Virtuoso (Penjelajah · Kuning)
 * Fluid Rig: Amber-yellow & charcoal utility mechanic jacket, multi-pocket cargo pants,
 * rugged work boots, cool dark undercut with metallic yellow-lens forehead goggles (glint),
 * calm smirk, heavy steel wrench rested over right shoulder, and orbiting golden gear.
 */
export function IstpArt({ uid }: MbtiArtProps) {
  return (
    <g className="orias-rig-root" data-char="istp">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FEFCE8" stopOpacity="0.94" />
          <stop offset="56%" stopColor="#FACC15" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-jacket`} x1="112" y1="154" x2="206" y2="254" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-steel`} x1="210" y1="76" x2="270" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="52%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="118" y1="32" x2="202" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="58%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="130" y1="68" x2="192" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0E3" />
          <stop offset="72%" stopColor="#F3CCB2" />
          <stop offset="100%" stopColor="#E1AF8F" />
        </linearGradient>
      </defs>

      {/* Industrial Blueprint Halo */}
      <circle cx="158" cy="180" r="130" fill={`url(#${uid}-aura)`} />
      <circle
        cx="158"
        cy="166"
        r="92"
        fill="none"
        stroke="#D97706"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeDasharray="8 5"
      />
      <g className="orias-bone-shadow" style={pivotStyle(158, 350)}>
        <GroundShadow cx={158} cy={350} rx={80} ry={13} tint="#451A03" />
      </g>

      {/* Grounded Rugged Utility Cargo Pants & Work Boots */}
      <g stroke={ORIAS_INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Charcoal Cargo Pants */}
        <path d="M126 246 L156 246 L150 322 L120 322 Z" fill="#334155" />
        <path d="M160 246 L190 246 L196 322 L166 322 Z" fill="#1E293B" />
        {/* Side Cargo Pockets */}
        <rect x="118" y="272" width="14" height="22" rx="3" fill="#475569" />
        <rect x="184" y="272" width="14" height="22" rx="3" fill="#334155" />
        <line x1="118" y1="279" x2="132" y2="279" stroke="#FACC15" strokeWidth="1.8" />
        <line x1="184" y1="279" x2="198" y2="279" stroke="#FACC15" strokeWidth="1.8" />

        {/* Rugged Amber-Brown Work Boots */}
        <path d="M119 318 L150 318 L151 344 L108 345 C106 338 112 330 119 326 Z" fill="#B45309" />
        <path d="M107 343 L151 343 L151 351 L107 351 Z" fill="#1E293B" />
        <path d="M124 328 L143 328" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />

        <path d="M166 318 L197 318 L204 332 C211 337 212 344 206 349 L165 349 Z" fill="#92400E" />
        <path d="M165 343 L207 343 L207 351 L165 351 Z" fill="#1E293B" />
        <path d="M174 328 L193 328" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* ARTICULATED UPPER BODY (Waist Pivot 158, 246) */}
      <g className="orias-bone-torso" style={pivotStyle(158, 246)}>
        {/* Right Arm Resting Heavy Steel Wrench Over Shoulder (Shoulder Pivot 194, 172) */}
        <g className="orias-bone-arm-r" style={pivotStyle(194, 172)}>
          {/* Steel Mechanic Wrench */}
          <g transform="rotate(24 238 142)">
            {/* Wrench Handle */}
            <rect x="231" y="106" width="14" height="86" rx="6" fill={`url(#${uid}-steel)`} stroke={ORIAS_INK} strokeWidth="2.1" />
            <line x1="238" y1="118" x2="238" y2="178" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            {/* C-Shaped Open Wrench Jaw */}
            <path
              d="M222 86 C214 96 218 112 232 114 L244 114 C258 112 262 96 254 86 L246 96 L230 96 Z"
              fill={`url(#${uid}-steel)`}
              stroke={ORIAS_INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Bottom Ring End */}
            <circle cx="238" cy="192" r="10" fill={`url(#${uid}-steel)`} stroke={ORIAS_INK} strokeWidth="2" />
            <circle cx="238" cy="192" r="4.5" fill="#FEFCE8" stroke={ORIAS_INK} strokeWidth="1.5" />
          </g>

          {/* Rolled Utility Sleeve Bent Upward */}
          <path
            d="M192 166 C212 172 226 184 232 162 L246 174 C236 200 212 202 188 186 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M224 166 L242 177 L247 169 L229 158 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Fingerless Mechanic Glove Gripping Wrench */}
          <path
            d="M230 160 C235 153 245 154 247 161 C248 168 240 173 232 170 Z"
            fill="#1E293B"
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
          <circle cx="242" cy="161" r="2.2" fill="#FDE047" />
        </g>

        {/* Floating Spinning Golden Precision Gear (Prop Bone) */}
        <g className="orias-bone-prop" style={pivotStyle(78, 146)}>
          <path
            d="M78 130 L82 135 L89 133 L88 140 L94 144 L89 149 L91 156 L84 155 L80 162 L76 156 L69 158 L70 151 L64 147 L69 142 L67 135 L74 136 Z"
            fill="#FFD426"
            stroke={ORIAS_INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="79" cy="146" r="6" fill="#FEFCE8" stroke={ORIAS_INK} strokeWidth="1.7" />
        </g>

        {/* Torso: Charcoal Inner Tee + Amber-Yellow Utility Mechanic Jacket + Tool Belt */}
        <g>
          {/* Charcoal Crew Tee */}
          <path d="M132 152 L184 152 L186 244 L130 244 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="2.1" />
          <path d="M148 184 L168 184 L162 198 L154 198 Z" fill="#FACC15" opacity="0.85" />

          {/* Open Amber-Yellow Utility Jacket Panels */}
          <path
            d="M118 154 L144 154 L146 242 L114 240 C112 206 114 172 118 154 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M172 154 L198 154 C202 172 204 206 202 240 L170 242 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* High Utility Collar & Charcoal Shoulder Patches */}
          <path d="M126 150 L146 164 L136 176 L118 162 Z" fill="#334155" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M190 150 L170 164 L180 176 L198 162 Z" fill="#334155" stroke={ORIAS_INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Chest Pocket + Zip Detail */}
          <rect x="176" y="182" width="20" height="16" rx="3" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.6" />
          <line x1="176" y1="187" x2="196" y2="187" stroke={ORIAS_INK} strokeWidth="1.5" />

          {/* Rugged Utility Tool Belt */}
          <path d="M118 236 L198 236 L198 250 L118 250 Z" fill="#1E293B" stroke={ORIAS_INK} strokeWidth="2.1" />
          <rect x="150" y="234" width="16" height="17" rx="3" fill="#CBD5E1" stroke={ORIAS_INK} strokeWidth="1.7" />
          <rect x="124" y="236" width="15" height="19" rx="3" fill="#B45309" stroke={ORIAS_INK} strokeWidth="1.6" />
          <rect x="178" y="236" width="15" height="19" rx="3" fill="#B45309" stroke={ORIAS_INK} strokeWidth="1.6" />
        </g>

        {/* Left Arm Relaxed Hand-on-Belt Pose (Shoulder Pivot 118, 172) */}
        <g className="orias-bone-arm-l" style={pivotStyle(118, 172)}>
          <path
            d="M118 168 C98 182 92 212 108 232 L124 224 C112 212 114 196 126 184 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={ORIAS_INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M108 226 C113 222 122 223 124 230 C125 236 117 240 110 237 Z"
            fill="#1E293B"
            stroke={ORIAS_INK}
            strokeWidth="1.9"
          />
        </g>

        {/* Neck */}
        <path
          d="M149 132 L167 132 L168 152 C163 156 153 156 148 152 Z"
          fill={`url(#${uid}-skin)`}
          stroke={ORIAS_INK}
          strokeWidth="2"
        />
        <path d="M150 133 Q158 143 167 138 L167 132 L150 132 Z" fill="#C98F73" opacity="0.48" />

        {/* ARTICULATED HEAD (Neck Pivot 158, 142) */}
        <g className="orias-bone-head" style={pivotStyle(158, 142)}>
          <path d="M122 96 C115 96 115 111 123 114" fill="#EFC3A8" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M194 96 C201 96 201 111 193 114" fill="#EFC3A8" stroke={ORIAS_INK} strokeWidth="2" strokeLinecap="round" />

          {/* Cool Composed Face */}
          <path
            d="M124 76 C124 52 192 52 192 78 C192 102 188 122 177 133 C167 141 151 141 141 135 C129 127 123 112 124 76 Z"
            fill={`url(#${uid}-skin)`}
            stroke={ORIAS_INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M158 99 L161 108 L155 110" fill="none" stroke="#B57B62" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Subtle Cool Bandage Detail on Cheek */}
          <rect x="174" y="110" width="11" height="5" rx="2" transform="rotate(-10 179 112)" fill="#FEF08A" stroke={ORIAS_INK} strokeWidth="1.2" />

          {/* Calm Sharp Amber-Gold Eyes */}
          <g className="orias-bone-blink" style={pivotStyle(158, 100)}>
            <g>
              <path d="M134 97 Q142 92 151 97 Q150 107 142 107 Q134 107 134 97 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="143" cy="100.5" rx="4.5" ry="4.9" fill="#D97706" />
                <circle cx="143" cy="101" r="2.2" fill="#0F172A" />
                <circle cx="141" cy="98.3" r="1.6" fill="#FFFFFF" />
              </g>
              <path d="M132 95 L152 97" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <g>
              <path d="M165 97 Q174 92 183 97 Q182 107 174 107 Q166 107 165 97 Z" fill="#FFFFFF" stroke={ORIAS_INK} strokeWidth="1.3" />
              <g className="orias-bone-eyes">
                <ellipse cx="174" cy="100.5" rx="4.5" ry="4.9" fill="#D97706" />
                <circle cx="174" cy="101" r="2.2" fill="#0F172A" />
                <circle cx="172" cy="98.3" r="1.6" fill="#FFFFFF" />
              </g>
              <path d="M164 97 L184 95" fill="none" stroke={ORIAS_INK} strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>

          {/* Cool Relaxed Brows */}
          <g className="orias-bone-brows" style={pivotStyle(158, 84)}>
            <path d="M133 87 L151 86" fill="none" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M165 86 L183 84" fill="none" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Laid-Back Knowing Smirk */}
          <g className="orias-bone-mouth" style={pivotStyle(158, 122)}>
            <path d="M150 123 Q160 125 169 119" fill="none" stroke={ORIAS_INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Tousled Dark Undercut Hair + Forehead Mechanic Goggles with Glint */}
          <g>
            <path
              d="M120 94 C114 66 126 38 156 36 C184 34 202 52 198 84 C196 90 194 94 191 96 C188 76 178 66 164 66 C158 76 144 80 132 76 C128 84 124 90 120 94 Z"
              fill={`url(#${uid}-hair)`}
              stroke={ORIAS_INK}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Forehead Mechanic Goggles */}
            <path d="M122 68 Q158 58 194 68" fill="none" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
            <rect x="131" y="53" width="24" height="19" rx="7" fill="#64748B" stroke={ORIAS_INK} strokeWidth="2.1" />
            <rect x="161" y="53" width="24" height="19" rx="7" fill="#64748B" stroke={ORIAS_INK} strokeWidth="2.1" />
            <rect x="135" y="57" width="16" height="11" rx="4" fill="#FDE047" stroke={ORIAS_INK} strokeWidth="1.4" />
            <rect x="165" y="57" width="16" height="11" rx="4" fill="#FDE047" stroke={ORIAS_INK} strokeWidth="1.4" />
            <line x1="155" y1="62" x2="161" y2="62" stroke={ORIAS_INK} strokeWidth="2.5" />
            <g className="orias-bone-glint">
              <path d="M138 59 L144 66" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M168 59 L174 66" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>

      {/* Orias Sparkles */}
      <OriasSparkle cx={264} cy={74} r={7.5} className="orias-mbti-twinkle" />
      <OriasSparkle cx={94} cy={104} r={5.5} fill="#FDE047" stroke="#B45309" />
    </g>
  );
}
