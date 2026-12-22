import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/**
 * 14 Official Security & Status Icons — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Interactive storytelling (shield glows + checkmark pops, lock shackle lifts
 *   teasingly, unlock shackle swings open, scan corners expand outward, portal arrows glide).
 * - CLICK ACTIVE: Hover locks OFF (`data-orias-active="true"`), causing every bloomed satellite
 *   and expanded corner to converge back cleanly into the focused Luminous Glacial Ice icon.
 */
export const SECURITY_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. SHIELD (Keamanan — Shield Lifts & Emerald/Gold Checkmark Pops on Hover) ==================== */
  shield: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.4} rx={17} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={22} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={22} r={4.8} />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Sculpted 3D heraldic Amethyst shield */}
          <path
            d="M32 9.4 C30.6 9.4 29.2 9.8 27.9 10.4 L14.4 16.2 C11.8 17.3 10.2 19.9 10.2 22.8 V32.8 C10.2 44.2 18.6 52.8 29.2 56.8 C31 57.5 33 57.5 34.8 56.8 C45.4 52.8 53.8 44.2 53.8 32.8 V22.8 C53.8 19.9 52.2 17.3 49.6 16.2 L36.1 10.4 C34.8 9.8 33.4 9.4 32 9.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 7 C30.6 7 29.2 7.4 27.9 8 L14.4 13.8 C11.8 14.9 10.2 17.5 10.2 20.4 V30.4 C10.2 41.8 18.6 50.4 29.2 54.4 C31 55.1 33 55.1 34.8 54.4 C45.4 50.4 53.8 41.8 53.8 30.4 V20.4 C53.8 17.5 52.2 14.9 49.6 13.8 L36.1 8 C34.8 7.4 33.4 7 32 7 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Inner frosted glass shield core */}
          <path
            d="M32 13.2 L16.2 19.8 V30.2 C16.2 38.6 22.6 45.4 32 48.8 C41.4 45.4 47.8 38.6 47.8 30.2 V19.8 Z"
            fill={`url(#${uid}-glass)`}
            opacity="0.34"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
          <path d="M16 17.6 L28.5 12.2" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

          {/* Raised 3D Mint + Gold checkmark medallion */}
          <g className="orias-ch orias-ch-pop">
            <path
              d="M22.4 32.8 L28.4 38.8 C29.4 39.8 31 39.8 32 38.8 L42.8 27.2 C44 25.9 44 23.9 42.7 22.7 C41.4 21.5 39.4 21.5 38.2 22.8 L30.2 31.4 L27 28.2 C25.7 26.9 23.7 26.9 22.4 28.2 C21.1 29.5 21.1 31.5 22.4 32.8 Z"
              fill="#2A106B"
              opacity="0.22"
              transform="translate(0 1.6)"
            />
            <path
              d="M22.4 32.8 L28.4 38.8 C29.4 39.8 31 39.8 32 38.8 L42.8 27.2 C44 25.9 44 23.9 42.7 22.7 C41.4 21.5 39.4 21.5 38.2 22.8 L30.2 31.4 L27 28.2 C25.7 26.9 23.7 26.9 22.4 28.2 C21.1 29.5 21.1 31.5 22.4 32.8 Z"
              fill={`url(#${uid}-mint)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.2"
            />
            <path d="M39.8 25.2 L32.2 33.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.82" />
          </g>
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13} r={5.4} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 2. SHIELD-ALERT (Peringatan Keamanan — Alert Beacon Pops on Hover) ==================== */
  'shield-alert': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.4} rx={17} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3.4" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={22} r={4.6} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        {/* Outer Amethyst clay shield */}
        <path
          d="M32 9.4 C30.6 9.4 29.2 9.8 27.9 10.4 L14.4 16.2 C11.8 17.3 10.2 19.9 10.2 22.8 V32.8 C10.2 44.2 18.6 52.8 29.2 56.8 C31 57.5 33 57.5 34.8 56.8 C45.4 52.8 53.8 44.2 53.8 32.8 V22.8 C53.8 19.9 52.2 17.3 49.6 16.2 L36.1 10.4 C34.8 9.8 33.4 9.4 32 9.4 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M32 7 C30.6 7 29.2 7.4 27.9 8 L14.4 13.8 C11.8 14.9 10.2 17.5 10.2 20.4 V30.4 C10.2 41.8 18.6 50.4 29.2 54.4 C31 55.1 33 55.1 34.8 54.4 C45.4 50.4 53.8 41.8 53.8 30.4 V20.4 C53.8 17.5 52.2 14.9 49.6 13.8 L36.1 8 C34.8 7.4 33.4 7 32 7 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />

        {/* Warm coral inner alert core */}
        <path
          d="M32 13.6 L16.8 20 V30.2 C16.8 38.2 22.9 44.8 32 48.2 C41.1 44.8 47.2 38.2 47.2 30.2 V20 Z"
          fill={`url(#${uid}-coral)`}
          opacity="0.82"
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.1"
        />
        <path d="M16 17.6 L28.5 12.2" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

        {/* Raised 3D Gold exclamation */}
        <g className="orias-ch orias-ch-lift">
          <rect x="28.6" y="20.4" width="6.8" height="15.2" rx="3.4" fill="#2A106B" opacity="0.22" />
          <rect x="28.6" y="19" width="6.8" height="15.2" rx="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <path d="M31 22 V28.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />

          <circle cx="32" cy="40.6" r="3.6" fill="#2A106B" opacity="0.22" />
          <circle cx="32" cy="39.4" r="3.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="30.9" cy="38.3" r="1.1" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 3. LOCK (Kunci — Shackle Lifts Slightly on Hover & Slams Locked on Click!) ==================== */
  lock: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={20} r={4.6} />
      </g>

      {/* Sculpted 3D metallic-clay U-shackle */}
      <g className="orias-ch orias-ch-lift">
        <g key={`ls-${animKey}`} className={active ? 'orias-ico-lock-snap' : undefined}>
          <path
            d="M20.5 31 V20.5 C20.5 13.8 25.6 8.8 32 8.8 C38.4 8.8 43.5 13.8 43.5 20.5 V31"
            fill="none"
            stroke={`url(#${uid}-lavender-base)`}
            strokeWidth="8.2"
            strokeLinecap="round"
            transform="translate(0 1.6)"
          />
          <path
            d="M20.5 30 V19.8 C20.5 13.1 25.6 8.2 32 8.2 C38.4 8.2 43.5 13.1 43.5 19.8 V30"
            fill="none"
            stroke={`url(#${uid}-cream)`}
            strokeWidth="7.8"
            strokeLinecap="round"
          />
          <path
            d="M20.5 25 V19.8 C20.5 14.2 25 10.2 31.2 10"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.88"
          />
        </g>
      </g>

      {/* Plump rounded Amethyst padlock body */}
      <g key={`lb-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="11" y="28.6" width="42" height="28.2" rx="10.5" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="11" y="26.2" width="42" height="28.2" rx="10.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
        {/* Frosted glass accent band */}
        <rect x="11" y="26.2" width="42" height="10.5" rx="9" fill={`url(#${uid}-glass)`} opacity="0.26" />
        <path d="M18 30 H39" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

        {/* Gold keyhole medallion */}
        <g className="orias-ch orias-ch-pop">
          <circle cx="32" cy="40.6" r="7.8" fill="#2A106B" opacity="0.2" />
          <circle cx="32" cy="39.4" r="7.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="32" cy="38.2" r="2.6" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="30.5" y="39.2" width="3" height="5.2" rx="1.5" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="29.4" cy="36.2" r="1.3" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={51} cy={13.5} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 4. UNLOCK (Buka Kunci — Open Shackle Swings & Mint Spark Pops on Hover) ==================== */
  unlock: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={18} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Open swung U-shackle */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-right">
        <g key={`us-${animKey}`} className={active ? 'orias-ico-unlock-pop' : undefined}>
          <path
            d="M21 30 V18.8 C21 12.2 26.1 7.4 32.5 7.4 C37.8 7.4 42.1 10.6 43.4 15.2"
            fill="none"
            stroke={`url(#${uid}-lavender-base)`}
            strokeWidth="8.2"
            strokeLinecap="round"
            transform="translate(0 1.6)"
          />
          <path
            d="M21 29.2 V18 C21 11.4 26.1 6.6 32.5 6.6 C37.8 6.6 42.1 9.8 43.4 14.4"
            fill="none"
            stroke={`url(#${uid}-cream)`}
            strokeWidth="7.8"
            strokeLinecap="round"
          />
          <path
            d="M21 24 V18 C21 12.6 25.4 8.8 31.4 8.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.88"
          />
        </g>
      </g>

      {/* Plump rounded Amethyst padlock body */}
      <g key={`ub-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="11" y="28.6" width="42" height="28.2" rx="10.5" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="11" y="26.2" width="42" height="28.2" rx="10.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
        <rect x="11" y="26.2" width="42" height="10.5" rx="9" fill={`url(#${uid}-glass)`} opacity="0.26" />
        <path d="M18 30 H39" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

        {/* Mint-emerald unlocked jewel keyhole */}
        <g className="orias-ch orias-ch-pop">
          <circle cx="32" cy="40.6" r="7.8" fill="#2A106B" opacity="0.2" />
          <circle cx="32" cy="39.4" r="7.4" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="32" cy="38.2" r="2.6" fill="#FFFFFF" opacity="0.92" />
          <rect x="30.6" y="39.4" width="2.8" height="4.8" rx="1.4" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 5. FINGERPRINT (Biometrik — Scanner Ridges Pulse & Verification Orbs Bloom on Hover) ==================== */
  fingerprint: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3.4" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={22} r={4.6} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-wave-pulse' : undefined}>
        {/* Sculpted Amethyst biometric scanner squircle */}
        <rect x="8" y="10.4" width="48" height="47" rx="15" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="8" y="8" width="48" height="47" rx="15" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />

        {/* Frosted glass scanner lens recess */}
        <rect x="13" y="13.8" width="38" height="36.2" rx="11.5" fill="#2A106B" opacity="0.2" />
        <rect x="13" y="13" width="38" height="36.2" rx="11.5" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        <path d="M18.5 11.4 H41" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />

        {/* Concentric sculpted fingerprint whorl ridges */}
        <g className="orias-ch orias-ch-pop">
          <path
            d="M20.5 34.5 V29.5 C20.5 23.2 25.6 18.2 32 18.2 C38.4 18.2 43.5 23.2 43.5 29.5 V35.2"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M25.2 42.2 V29.6 C25.2 25.8 28.2 22.8 32 22.8 C35.8 22.8 38.8 25.8 38.8 29.6 V38.5 C38.8 40.5 38 42.2 36.8 43.4"
            fill="none"
            stroke={`url(#${uid}-ice)`}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M30 43.6 V30.2 C30 28.8 30.9 27.8 32 27.8 C33.1 27.8 34 28.8 34 30.2 V37.2"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>

        {/* Translucent frosted gloss over glass */}
        <path d="M16.5 24 C24 20 38 19 47.5 23 V16.5 C47.5 14.5 45.8 13.5 43.8 13.5 H20.2 C18.2 13.5 16.5 14.5 16.5 16.5 Z" fill={`url(#${uid}-dome)`} opacity="0.65" />
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 6. CHECK-BEZEL (Terverifikasi — Scalloped Seal Spins & Checkmark Pops on Hover) ==================== */
  'check-bezel': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={21} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={21} r={5} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Rotating 8-point sculpted verification rosette seal */}
        <g className="orias-ch orias-ch-spin-45">
          {/* Base extruded rosette (two overlapping rounded squares) */}
          <rect x="13.5" y="15.8" width="37" height="37" rx="11" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="13.5" y="15.8" width="37" height="37" rx="11" transform="rotate(45 32 34.3)" fill={`url(#${uid}-amethyst-base)`} />

          {/* Top volumetric Amethyst rosette */}
          <rect x="13.5" y="13.5" width="37" height="37" rx="11" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <rect x="13.5" y="13.5" width="37" height="37" rx="11" transform="rotate(45 32 32)" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />

          {/* Soft inner frosted coin */}
          <circle cx="32" cy="32" r="15.8" fill={`url(#${uid}-glass)`} opacity="0.34" stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>

        {/* Bold raised Gold/Cream checkmark */}
        <g className="orias-ch orias-ch-pop">
          <path
            d="M21.8 33.4 L28 39.6 C29.1 40.7 30.9 40.7 32 39.6 L43.4 27.6 C44.7 26.2 44.6 24.1 43.3 22.8 C41.9 21.5 39.8 21.6 38.5 22.9 L30 31.8 L26.6 28.4 C25.3 27.1 23.1 27.1 21.8 28.4 C20.5 29.7 20.5 32.1 21.8 33.4 Z"
            fill="#2A106B"
            opacity="0.22"
            transform="translate(0 1.8)"
          />
          <path
            d="M21.8 33.4 L28 39.6 C29.1 40.7 30.9 40.7 32 39.6 L43.4 27.6 C44.7 26.2 44.6 24.1 43.3 22.8 C41.9 21.5 39.8 21.6 38.5 22.9 L30 31.8 L26.6 28.4 C25.3 27.1 23.1 27.1 21.8 28.4 C20.5 29.7 20.5 32.1 21.8 33.4 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <path d="M40.2 25.4 L32.2 33.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.86" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 7. ALERT-CHAMFER (Peringatan — Triangle Lifts & Exclamation Pops on Hover) ==================== */
  'alert-chamfer': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={22} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={23} cy={22} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="41" cy="22" r="3.4" fill={`url(#${uid}-amber)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
          {/* Chunky sculpted Amethyst rounded warning triangle */}
          <path
            d="M26.6 13.8 C29 9.6 35 9.6 37.4 13.8 L54.8 44.4 C57.2 48.6 54.2 53.8 49.4 53.8 H14.6 C9.8 53.8 6.8 48.6 9.2 44.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.6)"
          />
          <path
            d="M26.6 13.8 C29 9.6 35 9.6 37.4 13.8 L54.8 44.4 C57.2 48.6 54.2 53.8 49.4 53.8 H14.6 C9.8 53.8 6.8 48.6 9.2 44.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Inner warm amber-gold glass bevel triangle */}
          <path
            d="M29.4 20.6 C30.6 18.4 33.4 18.4 34.6 20.6 L47.4 43.2 C48.6 45.4 47 48 44.6 48 H19.4 C17 48 15.4 45.4 16.6 43.2 Z"
            fill={`url(#${uid}-amber)`}
            opacity="0.78"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
          <path d="M21 32 L28.4 18.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

          {/* Bold cream+gold exclamation mark */}
          <g className="orias-ch orias-ch-pop">
            <rect x="28.7" y="25.2" width="6.6" height="13.4" rx="3.3" fill="#2A106B" opacity="0.2" />
            <rect x="28.7" y="24" width="6.6" height="13.4" rx="3.3" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
            <circle cx="32" cy="43.8" r="3.4" fill="#2A106B" opacity="0.2" />
            <circle cx="32" cy="42.8" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 8. INFO-PRISM (Informasi — Chamfered Prism Lifts & Golden Info Jewel Pops on Hover) ==================== */
  'info-prism': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={17} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={22} r={4.8} />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Sculpted 3D faceted hexagon/prism Amethyst gem */}
          <path
            d="M28.4 9.6 C30.6 8.3 33.4 8.3 35.6 9.6 L50.6 18.2 C52.8 19.5 54.2 21.8 54.2 24.4 V41.6 C54.2 44.2 52.8 46.5 50.6 47.8 L35.6 56.4 C33.4 57.7 30.6 57.7 28.4 56.4 L13.4 47.8 C11.2 46.5 9.8 44.2 9.8 41.6 V24.4 C9.8 21.8 11.2 19.5 13.4 18.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M28.4 7.2 C30.6 5.9 33.4 5.9 35.6 7.2 L50.6 15.8 C52.8 17.1 54.2 19.4 54.2 22 V39.2 C54.2 41.8 52.8 44.1 50.6 45.4 L35.6 54 C33.4 55.3 30.6 55.3 28.4 54 L13.4 45.4 C11.2 44.1 9.8 41.8 9.8 39.2 V22 C9.8 19.4 11.2 17.1 13.4 15.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Frosted glass diagonal prism facet */}
          <path
            d="M32 11.6 L48.2 21 V32.4 L15.8 39.4 V21 Z"
            fill={`url(#${uid}-glass)`}
            opacity="0.3"
          />
          <path d="M16.5 18.8 L29.5 11.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />

          {/* Sculpted 3D Gold dot + Cream 'i' pillar */}
          <g className="orias-ch orias-ch-pop">
            <circle cx="32" cy="21.6" r="4.2" fill="#2A106B" opacity="0.2" />
            <circle cx="32" cy="20.4" r="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
            <circle cx="30.6" cy="19" r="1.3" fill="#FFFFFF" opacity="0.9" />
          </g>
          <rect x="28.2" y="29" width="7.6" height="16.4" rx="3.8" fill="#2A106B" opacity="0.22" />
          <rect x="28.2" y="27.6" width="7.6" height="16.4" rx="3.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M30.8 31 V38.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.88" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={12.5} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 9. HELP-CIRCLE (Bantuan — Question Mark Lifts & Curiosity Sparks Bloom on Hover) ==================== */
  'help-circle': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={21} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={21} r={4.8} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        {/* Plump 3D Amethyst sphere coin */}
        <circle cx="32" cy="34.4" r="23.2" fill={`url(#${uid}-amethyst-base)`} />
        <circle cx="32" cy="31.8" r="23.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
        <path d="M15.4 22 A19.4 19.4 0 0 1 33.4 12" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.65" />

        {/* Subtle frosted dome sheen */}
        <path d="M14.2 27.8 A18.4 18.4 0 0 1 46.8 20.4 C39.5 26 24.5 29.2 14.2 27.8 Z" fill={`url(#${uid}-dome)`} opacity="0.55" />

        {/* Sculpted 3D Cream question hook + Gold dot */}
        <g className="orias-ch orias-ch-lift">
          <path
            d="M24.6 24.4 C24.6 20.1 28 17 32.4 17 C36.8 17 39.8 19.8 39.8 23.4 C39.8 26.8 37.5 28.4 34.8 30 C32.8 31.2 32 32.2 32 34.4"
            fill="none"
            stroke="#2A106B"
            strokeWidth="6.4"
            strokeLinecap="round"
            opacity="0.22"
            transform="translate(0 1.8)"
          />
          <path
            d="M24.6 24.4 C24.6 20.1 28 17 32.4 17 C36.8 17 39.8 19.8 39.8 23.4 C39.8 26.8 37.5 28.4 34.8 30 C32.8 31.2 32 32.2 32 34.4"
            fill="none"
            stroke={`url(#${uid}-cream)`}
            strokeWidth="6.2"
            strokeLinecap="round"
          />
          <path
            d="M27.4 19.8 C29.2 18.4 31.6 18 34.2 18.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.88"
          />

          <circle cx="32" cy="43.8" r="3.9" fill="#2A106B" opacity="0.22" />
          <circle cx="32" cy="42.6" r="3.9" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="30.8" cy="41.4" r="1.2" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 10. BAN (Blokir — Sculpted Torus Ring & Coral Diagonal Bar Pop on Hover) ==================== */
  ban: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="42" cy="22" r="3.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        {/* Translucent frosted glass inner disc */}
        <circle cx="32" cy="32" r="18.5" fill={`url(#${uid}-lavender)`} opacity="0.48" />
        <circle cx="32" cy="32" r="18.5" fill={`url(#${uid}-glass)`} opacity="0.52" />

        {/* Thick 3D Amethyst torus ring */}
        <circle
          cx="32"
          cy="34.2"
          r="19.8"
          fill="none"
          stroke={`url(#${uid}-amethyst-base)`}
          strokeWidth="8.2"
        />
        <circle
          cx="32"
          cy="31.8"
          r="19.8"
          fill="none"
          stroke={`url(#${uid}-amethyst)`}
          strokeWidth="8.2"
        />
        <path d="M16.8 20.6 A18.6 18.6 0 0 1 34 12.6" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.72" />

        {/* Bold diagonal 3D Coral prohibition bar */}
        <g className="orias-ch orias-ch-pop">
          <g transform="rotate(-45 32 32)">
            <rect x="27.8" y="13.8" width="8.4" height="38.8" rx="4.2" fill="#2A106B" opacity="0.2" />
            <rect x="27.8" y="12.6" width="8.4" height="38.8" rx="4.2" fill={`url(#${uid}-coral-base)`} transform="translate(0 1.2)" />
            <rect x="27.8" y="12.2" width="8.4" height="38.8" rx="4.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
            <path d="M30.6 17.5 V31" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.76" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 11. POWER (Daya — Switch Stem Lifts & Energy Spark Ignites on Hover) ==================== */
  power: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={17} r={5} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Soft recessed lavender base disc */}
        <circle cx="32" cy="34.2" r="22.8" fill={`url(#${uid}-lavender-base)`} opacity="0.7" />
        <circle cx="32" cy="32" r="22.8" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <circle cx="32" cy="32" r="17.5" fill={`url(#${uid}-glass)`} opacity="0.46" />

        {/* Chunky 3D Amethyst open power ring */}
        <g className="orias-ch orias-ch-pop">
          <path
            d="M44.4 20.8 A17.4 17.4 0 1 1 19.6 20.8"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="7.8"
            strokeLinecap="round"
            transform="translate(0 2.2)"
          />
          <path
            d="M44.4 20.8 A17.4 17.4 0 1 1 19.6 20.8"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="7.8"
            strokeLinecap="round"
          />
          <path d="M17.2 38 A15.8 15.8 0 0 1 18.6 24.4" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
        </g>

        {/* Raised vertical Gold power toggle stem */}
        <g className="orias-ch orias-ch-nudge-up">
          <rect x="27.8" y="10.4" width="8.4" height="22.4" rx="4.2" fill={`url(#${uid}-gold-base)`} />
          <rect x="27.8" y="8.4" width="8.4" height="22.4" rx="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M30.8 12.2 V21.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.86" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={51} cy={13} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 12. LOG-IN (Masuk — Entry Arrow Glides Into Frosted Portal on Hover) ==================== */
  'log-in': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={33} cy={57.8} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-r">
        <path
          d="M17 25 L24 32 L17 39"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={19} r={4.6} />
      </g>

      {/* Right sculpted Amethyst doorway portal */}
      <g key={`lip-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        {/* Frosted interior door glow */}
        <rect x="29" y="15.2" width="20.5" height="34" rx="7" fill={`url(#${uid}-glass)`} opacity="0.62" stroke={`url(#${uid}-rim)`} strokeWidth="1" />

        {/* C-shaped portal frame */}
        <path
          d="M32 10.8 H44.5 C50.5 10.8 55.2 15.5 55.2 21.5 V45.5 C55.2 51.5 50.5 56.2 44.5 56.2 H32 C29.2 56.2 27 54 27 51.2 C27 48.4 29.2 46.2 32 46.2 H44 C44.8 46.2 45.4 45.6 45.4 44.8 V22.2 C45.4 21.4 44.8 20.8 44 20.8 H32 C29.2 20.8 27 18.6 27 15.8 C27 13 29.2 10.8 32 10.8 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M32 8.4 H44.5 C50.5 8.4 55.2 13.1 55.2 19.1 V43.1 C55.2 49.1 50.5 53.8 44.5 53.8 H32 C29.2 53.8 27 51.6 27 48.8 C27 46 29.2 43.8 32 43.8 H44 C44.8 43.8 45.4 43.2 45.4 42.4 V19.8 C45.4 19 44.8 18.4 44 18.4 H32 C29.2 18.4 27 16.2 27 13.4 C27 10.6 29.2 8.4 32 8.4 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <path d="M33.5 11.8 H44" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
      </g>

      {/* Bold Gold entry arrow pointing right */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`lia-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M11.6 27.6 C9.1 27.6 7.2 29.5 7.2 32 C7.2 34.5 9.1 36.4 11.6 36.4 H26.2 V41.2 C26.2 43.7 29.2 45 31.1 43.3 L41.2 34.4 C42.7 33.1 42.7 30.9 41.2 29.6 L31.1 20.7 C29.2 19 26.2 20.3 26.2 22.8 V27.6 Z"
            fill={`url(#${uid}-gold-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M11.6 27.6 C9.1 27.6 7.2 29.5 7.2 32 C7.2 34.5 9.1 36.4 11.6 36.4 H26.2 V41.2 C26.2 43.7 29.2 45 31.1 43.3 L41.2 34.4 C42.7 33.1 42.7 30.9 41.2 29.6 L31.1 20.7 C29.2 19 26.2 20.3 26.2 22.8 V27.6 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <path d="M12.6 30.8 H25" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. LOG-OUT (Keluar — Coral Exit Arrow Slides Out of Portal on Hover) ==================== */
  'log-out': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={57.8} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-r">
        <path
          d="M36 25 L43 32 L36 39"
          fill="none"
          stroke={`url(#${uid}-coral)`}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={19} r={4.4} />
      </g>

      {/* Left sculpted Amethyst doorway portal */}
      <g key={`lop-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="14.5" y="15.2" width="20.5" height="34" rx="7" fill={`url(#${uid}-glass)`} opacity="0.6" stroke={`url(#${uid}-rim)`} strokeWidth="1" />

        <path
          d="M32 10.8 H19.5 C13.5 10.8 8.8 15.5 8.8 21.5 V45.5 C8.8 51.5 13.5 56.2 19.5 56.2 H32 C34.8 56.2 37 54 37 51.2 C37 48.4 34.8 46.2 32 46.2 H20 C19.2 46.2 18.6 45.6 18.6 44.8 V22.2 C18.6 21.4 19.2 20.8 20 20.8 H32 C34.8 20.8 37 18.6 37 15.8 C37 13 34.8 10.8 32 10.8 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M32 8.4 H19.5 C13.5 8.4 8.8 13.1 8.8 19.1 V43.1 C8.8 49.1 13.5 53.8 19.5 53.8 H32 C34.8 53.8 37 51.6 37 48.8 C37 46 34.8 43.8 32 43.8 H20 C19.2 43.8 18.6 43.2 18.6 42.4 V19.8 C18.6 19 19.2 18.4 20 18.4 H32 C34.8 18.4 37 16.2 37 13.4 C37 10.6 34.8 8.4 32 8.4 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <path d="M18.5 11.8 H30" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
      </g>

      {/* Bold Coral exit arrow pointing right */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`loa-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M27.6 27.6 C25.1 27.6 23.2 29.5 23.2 32 C23.2 34.5 25.1 36.4 27.6 36.4 H41.2 V41.2 C41.2 43.7 44.2 45 46.1 43.3 L56.2 34.4 C57.7 33.1 57.7 30.9 56.2 29.6 L46.1 20.7 C44.2 19 41.2 20.3 41.2 22.8 V27.6 Z"
            fill={`url(#${uid}-coral-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M27.6 27.6 C25.1 27.6 23.2 29.5 23.2 32 C23.2 34.5 25.1 36.4 27.6 36.4 H41.2 V41.2 C41.2 43.7 44.2 45 46.1 43.3 L56.2 34.4 C57.7 33.1 57.7 30.9 56.2 29.6 L46.1 20.7 C44.2 19 41.2 20.3 41.2 22.8 V27.6 Z"
            fill={`url(#${uid}-coral)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <path d="M28.6 30.8 H40.2" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. SCAN (Pindai — 4 Viewfinder Corners Spread Wide on Hover & Lock In on Click!) ==================== */
  scan: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={20} r={4.6} />
      </g>

      {/* Center frosted target chip + horizontal Gold scan laser */}
      <g key={`sc-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="19" y="20.4" width="26" height="25.6" rx="7" fill={`url(#${uid}-lavender-base)`} opacity="0.6" />
        <rect x="19" y="18.6" width="26" height="25.6" rx="7" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <rect x="24" y="23.4" width="6.5" height="6.5" rx="2.2" fill={`url(#${uid}-ice)`} opacity="0.72" />
        <rect x="33.5" y="23.4" width="6.5" height="6.5" rx="2.2" fill={`url(#${uid}-amethyst)`} opacity="0.52" />
        <rect x="24" y="33.2" width="16" height="5.4" rx="2.4" fill={`url(#${uid}-lavender)`} opacity="0.72" />

        {/* Horizontal glowing Gold laser sweep bar */}
        <g className="orias-ch orias-ch-nudge-up">
          <rect x="13.5" y="30.2" width="37" height="5.6" rx="2.8" fill={`url(#${uid}-gold-base)`} />
          <rect x="13.5" y="28.8" width="37" height="5.6" rx="2.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <path d="M18.5 31 H36" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.88" />
        </g>
      </g>

      {/* Top-Left corner bracket */}
      <g className="orias-ch orias-ch-spread-tl">
        <g key={`stl-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path d="M11 23.5 V16 C11 12.6 13.6 10 17 10 H24.5" fill="none" stroke={`url(#${uid}-amethyst-base)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2)" />
          <path d="M11 23.5 V16 C11 12.6 13.6 10 17 10 H24.5" fill="none" stroke={`url(#${uid}-amethyst)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 13.6 C14.2 12 15.8 11.4 18.6 11.4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.76" />
        </g>
      </g>

      {/* Top-Right corner bracket */}
      <g className="orias-ch orias-ch-link-tr">
        <g key={`str-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '45ms' } : undefined}>
          <path d="M39.5 10 H47 C50.4 10 53 12.6 53 16 V23.5" fill="none" stroke={`url(#${uid}-amethyst-base)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2)" />
          <path d="M39.5 10 H47 C50.4 10 53 12.6 53 16 V23.5" fill="none" stroke={`url(#${uid}-amethyst)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M43.5 11.4 H47.6" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Bottom-Left corner bracket */}
      <g className="orias-ch orias-ch-spread-bl">
        <g key={`sbl-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '90ms' } : undefined}>
          <path d="M24.5 53 H17 C13.6 53 11 50.4 11 47 V39.5" fill="none" stroke={`url(#${uid}-amethyst-base)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2)" />
          <path d="M24.5 53 H17 C13.6 53 11 50.4 11 47 V39.5" fill="none" stroke={`url(#${uid}-amethyst)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Bottom-Right corner bracket */}
      <g className="orias-ch orias-ch-spread-br">
        <g key={`sbr-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '135ms' } : undefined}>
          <path d="M53 39.5 V47 C53 50.4 50.4 53 47 53 H39.5" fill="none" stroke={`url(#${uid}-amethyst-base)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2)" />
          <path d="M53 39.5 V47 C53 50.4 50.4 53 47 53 H39.5" fill="none" stroke={`url(#${uid}-amethyst)`} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={12} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),
};
