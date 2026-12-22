import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/**
 * 18 Media & Creative Icons — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Delightful tactile storytelling (music notes bounce & mini note blooms,
 *   camera flash pops, palette paint drops bloom, cards-stack fans left & right, scissors snip).
 * - CLICK ACTIVE: Hover locks OFF (`data-orias-active="true"`), converging every satellite
 *   and `.orias-ch` part smoothly back into the unified Luminous Glacial Ice + Citrine Gold icon.
 */
export const MEDIA_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. IMAGE (Foto — Glowing Sun Lifts & Sparkle Blooms on Hover) ==================== */
  image: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57} rx={22} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={18} r={5} />
      </g>

      {/* Outer 3D Amethyst Frame + Canvas */}
      <g key={`img-frame-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="7.5" y="12.6" width="49" height="42.4" rx="12.2" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="7.5" y="9.8" width="49" height="42.4" rx="12.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M15.5 13 H35" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
        <rect x="12.8" y="15.2" width="38.4" height="31.6" rx="7.6" fill="#2A106B" opacity="0.2" />
        <rect x="12.8" y="14.6" width="38.4" height="31.6" rx="7.6" fill={`url(#${uid}-cream)`} />
      </g>

      {/* Glowing Citrine Sun */}
      <g className="orias-ch orias-ch-lift">
        <g key={`img-sun-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <circle cx="22.8" cy="23.8" r="5" fill={`url(#${uid}-gold-base)`} opacity="0.45" transform="translate(0 1)" />
          <circle cx="22.8" cy="23.2" r="4.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="21.4" cy="21.8" r="1.5" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>

      {/* Back Right Mountain (Ice) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`img-m2-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined} style={active ? { animationDelay: '50ms' } : undefined}>
          <path
            d="M27.5 46.2 L38.4 31.2 C39.8 29.3 42.6 29.3 44 31.2 L51.2 41.2 V42.2 C51.2 44.4 49.4 46.2 47.2 46.2 Z"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
        </g>
      </g>

      {/* Front Left Mountain (Mint) */}
      <g className="orias-ch orias-ch-nudge-up">
        <g key={`img-m1-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined} style={active ? { animationDelay: '85ms' } : undefined}>
          <path
            d="M12.8 41.8 L22.2 29.2 C23.8 27.1 27 27.1 28.6 29.2 L41.2 46.2 H16.8 C14.6 46.2 12.8 44.4 12.8 42.2 Z"
            fill={`url(#${uid}-mint-base)`}
            opacity="0.35"
            transform="translate(0 1.2)"
          />
          <path
            d="M12.8 41.2 L22.2 28.6 C23.8 26.5 27 26.5 28.6 28.6 L41.2 46.2 H16.8 C14.6 46.2 12.8 44.4 12.8 42.2 Z"
            fill={`url(#${uid}-mint)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.1"
          />
          <path d="M22.2 31.4 L25.6 28.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Frosted Glass Sheen across Canvas */}
      <path
        d="M14.5 16.5 H38 L18.5 34.5 C15.2 33 13.8 29.5 13.8 25.5 V18.5 C13.8 17.2 14 16.5 14.5 16.5 Z"
        fill={`url(#${uid}-dome)`}
        opacity="0.75"
      />

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13.5} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 2. VIDEO (Video — Projection Lens Nudges Right & Film Reels Lift) ==================== */
  video: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={55.8} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={19} r={4.8} />
      </g>

      {/* Top Twin Clay Film Reels */}
      <g className="orias-ch orias-ch-lift">
        <g key={`vid-reels-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <circle cx="17.2" cy="14.8" r="6" fill={`url(#${uid}-lavender-base)`} transform="translate(0 1.2)" />
          <circle cx="17.2" cy="14.2" r="6" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="17.2" cy="14.2" r="2.2" fill={`url(#${uid}-amethyst)`} />
          <circle cx="31.5" cy="14.8" r="6" fill={`url(#${uid}-lavender-base)`} transform="translate(0 1.2)" />
          <circle cx="31.5" cy="14.2" r="6" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="31.5" cy="14.2" r="2.2" fill={`url(#${uid}-amethyst)`} />
        </g>
      </g>

      {/* Right Projection Lens Cone (Gold) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`vid-cone-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M41.5 29.8 L53.4 22.8 C55.8 21.4 58.6 23.1 58.6 25.9 V43.1 C58.6 45.9 55.8 47.6 53.4 46.2 L41.5 39.2 Z"
            fill={`url(#${uid}-gold-base)`}
          />
          <path
            d="M41.5 27.6 L53.4 20.6 C55.8 19.2 58.6 20.9 58.6 23.7 V40.9 C58.6 43.7 55.8 45.4 53.4 44 L41.5 37 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <path d="M54.2 24.5 V34.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Main Camcorder Body (Amethyst Primary) */}
      <g key={`vid-body-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="6" y="21.4" width="38.2" height="30.2" rx="10.2" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="6" y="18.6" width="38.2" height="30.2" rx="10.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M13 22.2 H29.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />
        {/* Frosted Glass Viewfinder Window */}
        <rect x="12.2" y="27.2" width="18.5" height="14.6" rx="5.2" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
        <rect x="12.2" y="26.6" width="18.5" height="14.6" rx="5.2" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <path d="M15.4 29.8 H23.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.82" />
      </g>

      {/* Glowing Coral REC Dot */}
      <g className="orias-ch orias-ch-pop">
        <g key={`vid-rec-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="36.5" cy="27.8" r="3.6" fill="#2A106B" opacity="0.22" transform="translate(0 0.8)" />
          <circle cx="36.5" cy="27.2" r="3.5" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="35.5" cy="26.1" r="1.1" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 3. MUSIC (Musik — Notes Bounce & Extra Mini Note Blooms on Hover) ==================== */
  music: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={19} cy={57.6} rx={11} ry={3.2} />
      <ClayShadow uid={uid} cx={44.5} cy={54.2} rx={10.5} ry={3} />

      {/* Extra floating mini gold eighth note blooming on idle-hover, converging back on click */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <g transform="translate(42 16)">
          <path d="M2 10 V1.5 C2 0.4 3.2 -0.2 4.2 0.2 L9.5 2.4 C10.4 2.8 10.4 4.2 9.4 4.6 L4.6 3 V10 Z" fill={`url(#${uid}-gold)`} />
          <ellipse cx="0.6" cy="10.4" rx="4.2" ry="3.2" transform="rotate(-14 0.6 10.4)" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        </g>
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={18} r={4.4} />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
          {/* 3D Extruded Base for Stems & Beam */}
          <path
            d="M21 46.8 V19.6 C21 16.5 23.1 13.8 26.1 13.1 L48.2 8.2 C51.6 7.4 54.8 10 54.8 13.5 V40.5 C54.8 42.4 53.2 44 51.3 44 H50.7 C48.8 44 47.2 42.4 47.2 40.5 V19.6 L28.6 23.7 V46.8 C28.6 48.7 27 50.3 25.1 50.3 H24.5 C22.6 50.3 21 48.7 21 46.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Volumetric Amethyst Beamed Stems */}
          <path
            d="M21 44.4 V17.2 C21 14.1 23.1 11.4 26.1 10.7 L48.2 5.8 C51.6 5 54.8 7.6 54.8 11.1 V38.1 C54.8 40 53.2 41.6 51.3 41.6 H50.7 C48.8 41.6 47.2 40 47.2 38.1 V17.2 L28.6 21.3 V44.4 C28.6 46.3 27 47.9 25.1 47.9 H24.5 C22.6 47.9 21 46.3 21 44.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Glossy Beam Highlight */}
          <path d="M27.2 14.4 L48.5 9.7" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />

          {/* Left Plump Notehead (Amethyst Primary) */}
          <ellipse cx="18.6" cy="49.2" rx="10.4" ry="8.2" transform="rotate(-14 18.6 49.2)" fill={`url(#${uid}-amethyst-base)`} />
          <ellipse cx="18.6" cy="46.8" rx="10.4" ry="8.2" transform="rotate(-14 18.6 46.8)" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <ellipse cx="15" cy="43.8" rx="3.2" ry="1.8" transform="rotate(-22 15 43.8)" fill="#FFFFFF" opacity="0.78" />

          {/* Right Plump Notehead (Citrine Gold Accent) */}
          <ellipse cx="44.8" cy="44" rx="10.2" ry="8" transform="rotate(-14 44.8 44)" fill={`url(#${uid}-gold-base)`} />
          <ellipse cx="44.8" cy="41.6" rx="10.2" ry="8" transform="rotate(-14 44.8 41.6)" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <ellipse cx="41.2" cy="38.8" rx="3.1" ry="1.7" transform="rotate(-22 41.2 38.8)" fill="#FFFFFF" opacity="0.86" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 4. PLAY (Putar — Chunky Clay Triangle Nudges Forward + Echo Trail) ==================== */
  play: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />

      {/* Translucent motion echo trail blooming behind on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-r">
        <path
          d="M17 16.5 C17 11.4 22.6 8.3 27 11 L50.4 25.4 C54.6 28 54.6 34 50.4 36.6 L27 51 C22.6 53.7 17 50.6 17 45.5 Z"
          fill={`url(#${uid}-ice)`}
        />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      <g className="orias-ch orias-ch-nudge-right">
        <g key={animKey} className={active ? 'orias-ico-slide-right' : undefined}>
          {/* Extruded Base */}
          <path
            d="M14.5 17.8 C14.5 11.8 21.1 8.1 26.2 11.2 L52.2 27.1 C57.1 30.1 57.1 37.3 52.2 40.3 L26.2 56.2 C21.1 59.3 14.5 55.6 14.5 49.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Volumetric Amethyst Play Gem */}
          <path
            d="M14.5 15 C14.5 9 21.1 5.3 26.2 8.4 L52.2 24.3 C57.1 27.3 57.1 34.5 52.2 37.5 L26.2 53.4 C21.1 56.5 14.5 52.8 14.5 46.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          {/* Glossy Top-Left Edge Highlight */}
          <path d="M21 14.6 L40.5 26.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.68" />
          <path d="M19.8 22.5 V39" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.45" />

          {/* Recessed Gold Inner Gem */}
          <path
            d="M23.5 23.2 C23.5 20.6 26.3 19.1 28.5 20.4 L39.8 27.3 C41.9 28.6 41.9 31.6 39.8 32.9 L28.5 39.8 C26.3 41.1 23.5 39.6 23.5 37 Z"
            fill="#2A106B"
            opacity="0.2"
            transform="translate(0 1)"
          />
          <path
            d="M23.5 22.6 C23.5 20 26.3 18.5 28.5 19.8 L39.8 26.7 C41.9 28 41.9 31 39.8 32.3 L28.5 39.2 C26.3 40.5 23.5 39 23.5 36.4 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.1"
          />
          <circle cx="28.2" cy="26.2" r="1.8" fill="#FFFFFF" opacity="0.85" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 5. PAUSE (Jeda — Twin Clay Capsules Spread Apart on Hover) ==================== */
  pause: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={20} cy={57.6} rx={10.5} ry={3.2} />
      <ClayShadow uid={uid} cx={44} cy={57.6} rx={10.5} ry={3.2} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={18} r={4.6} />
      </g>

      {/* Left Sculpted Amethyst Capsule */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`p1-${animKey}`} className={active ? 'orias-ico-bar-grow' : undefined}>
          <rect x="11.5" y="12.2" width="16.8" height="43.6" rx="8.4" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="11.5" y="9.4" width="16.8" height="43.6" rx="8.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M16.2 16.5 V34" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.68" />
          <rect x="15.8" y="38.5" width="8.2" height="8.2" rx="4.1" fill={`url(#${uid}-glass)`} opacity="0.72" />
        </g>
      </g>

      {/* Right Sculpted Amethyst Capsule with Gold Luminous Inlay */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`p2-${animKey}`} className={active ? 'orias-ico-bar-grow' : undefined} style={active ? { animationDelay: '75ms' } : undefined}>
          <rect x="35.7" y="12.2" width="16.8" height="43.6" rx="8.4" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="35.7" y="9.4" width="16.8" height="43.6" rx="8.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M40.4 16.5 V26.5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.68" />
          <rect x="39.8" y="29.4" width="8.6" height="17.4" rx="4.3" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
          <rect x="39.8" y="28.6" width="8.6" height="17.4" rx="4.3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="42.8" cy="32.5" r="1.4" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 6. MIC (Mikrofon — Capsule Lifts & Sound Beads Bloom on Hover) ==================== */
  mic: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={16.5} ry={3.6} />

      {/* Audio pickup beads bloom left & right on idle-hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="24" cy="24" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="40" cy="24" r="3.4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      {/* Stand Pedestal & U-Shaped Cradle Yoke */}
      <g key={`mic-base-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="28.6" y="45" width="6.8" height="8.5" rx="3.4" fill={`url(#${uid}-lavender-base)`} />
        <rect x="28.6" y="44.2" width="6.8" height="8.5" rx="3.4" fill={`url(#${uid}-lavender)`} />
        <rect x="19" y="51.6" width="26" height="6.2" rx="3.1" fill={`url(#${uid}-cream-base)`} />
        <rect x="19" y="49.8" width="26" height="6.2" rx="3.1" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <path d="M24 52 H35" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />

        <path
          d="M15.8 29.8 V33.8 C15.8 42.6 23 49.4 32 49.4 C41 49.4 48.2 42.6 48.2 33.8 V29.8"
          fill="none"
          stroke={`url(#${uid}-ice-base)`}
          strokeWidth="6.2"
          strokeLinecap="round"
          transform="translate(0 1.8)"
        />
        <path
          d="M15.8 28.4 V32.4 C15.8 41.2 23 48 32 48 C41 48 48.2 41.2 48.2 32.4 V28.4"
          fill="none"
          stroke={`url(#${uid}-ice)`}
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        <path
          d="M15.8 28.4 V32.4 C15.8 41.2 23 48 32 48 C41 48 48.2 41.2 48.2 32.4 V28.4"
          fill="none"
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      {/* Sculpted Condenser Capsule (Amethyst Primary) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`mic-cap-${animKey}`} className={active ? 'orias-ico-home-lift' : undefined}>
          <rect x="21.2" y="9.2" width="21.6" height="32.4" rx="10.8" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="21.2" y="6.8" width="21.6" height="32.4" rx="10.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M25.6 13.8 V23.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
          <rect x="26.4" y="16.4" width="11.2" height="3.2" rx="1.6" fill={`url(#${uid}-gold)`} />
          <rect x="26.4" y="22.4" width="11.2" height="3.2" rx="1.6" fill={`url(#${uid}-gold)`} opacity="0.92" />
          <rect x="28.2" y="28.4" width="7.6" height="3" rx="1.5" fill={`url(#${uid}-cream)`} opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 7. VOLUME (Suara — Sound Waves Pulse & Ripple Outward on Hover) ==================== */
  volume: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={28} cy={56.6} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <ClaySpark uid={uid} cx={44} cy={28} r={4.6} />
      </g>

      {/* Speaker Body & Horn (Amethyst Primary) */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`vol-spk-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path
            d="M8.5 26.8 C8.5 23.6 11.1 21 14.3 21 H20.8 L32.2 12.2 C35 10 39 12 39 15.6 V50.6 C39 54.2 35 56.2 32.2 54 L20.8 45.2 H14.3 C11.1 45.2 8.5 42.6 8.5 39.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M8.5 24.4 C8.5 21.2 11.1 18.6 14.3 18.6 H20.8 L32.2 9.8 C35 7.6 39 9.6 39 13.2 V48.2 C39 51.8 35 53.8 32.2 51.6 L20.8 42.8 H14.3 C11.1 42.8 8.5 40.2 8.5 37 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M13 22.8 H19.2" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
          <path d="M24.2 18.4 L32.4 12.2" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
          <rect x="13" y="26.2" width="5.2" height="10.4" rx="2.6" fill={`url(#${uid}-glass)`} opacity="0.72" />
        </g>
      </g>

      {/* Inner Wave Arc (Ice) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`vol-w1-${animKey}`} className={active ? 'orias-ico-wave-pulse' : undefined}>
          <path
            d="M44.2 24.4 C47.8 28.4 47.8 35.8 44.2 39.8"
            fill="none"
            stroke={`url(#${uid}-ice-base)`}
            strokeWidth="5.4"
            strokeLinecap="round"
            transform="translate(0 1.6)"
          />
          <path
            d="M44.2 23.2 C47.8 27.2 47.8 34.6 44.2 38.6"
            fill="none"
            stroke={`url(#${uid}-ice)`}
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          <path d="M44.6 24.2 C46.4 26.8 46.8 29.8 46.4 32.2" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Outer Wave Arc (Citrine Gold) */}
      <g className="orias-ch orias-ch-nudge-right" style={{ transitionDelay: '55ms' }}>
        <g key={`vol-w2-${animKey}`} className={active ? 'orias-ico-wave-pulse' : undefined} style={active ? { animationDelay: '75ms' } : undefined}>
          <path
            d="M51 17.6 C57.4 25 57.4 39.2 51 46.6"
            fill="none"
            stroke={`url(#${uid}-gold-base)`}
            strokeWidth="5.6"
            strokeLinecap="round"
            transform="translate(0 1.8)"
          />
          <path
            d="M51 16.2 C57.4 23.6 57.4 37.8 51 45.2"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="5.6"
            strokeLinecap="round"
          />
          <path d="M51.8 18.2 C54.8 22.4 55.8 27.8 55.4 32" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 8. VOLUME-MUTE (Bisu — Speaker & Coral Cross Badge Pop on Hover) ==================== */
  'volume-mute': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={30} cy={56.6} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="44" cy="24" r="3.4" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      {/* Speaker Body (Amethyst Primary) */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`vm-spk-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path
            d="M7.5 26.8 C7.5 23.6 10.1 21 13.3 21 H19.8 L31.2 12.2 C34 10 38 12 38 15.6 V50.6 C38 54.2 34 56.2 31.2 54 L19.8 45.2 H13.3 C10.1 45.2 7.5 42.6 7.5 39.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M7.5 24.4 C7.5 21.2 10.1 18.6 13.3 18.6 H19.8 L31.2 9.8 C34 7.6 38 9.6 38 13.2 V48.2 C38 51.8 34 53.8 31.2 51.6 L19.8 42.8 H13.3 C10.1 42.8 7.5 40.2 7.5 37 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M12.2 22.8 H18.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
          <path d="M23.4 18.4 L31.4 12.2" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>

      {/* Sculpted 3D Coral Cross (X) */}
      <g className="orias-ch orias-ch-pop">
        <g key={`vm-x-${animKey}`} className={active ? 'orias-ico-tilt-rock' : undefined}>
          <g transform="translate(0 1.8)">
            <rect x="46.4" y="21.2" width="6.2" height="22" rx="3.1" transform="rotate(45 49.5 32.2)" fill={`url(#${uid}-coral-base)`} />
            <rect x="46.4" y="21.2" width="6.2" height="22" rx="3.1" transform="rotate(-45 49.5 32.2)" fill={`url(#${uid}-coral-base)`} />
          </g>
          <rect x="46.4" y="20.4" width="6.2" height="22" rx="3.1" transform="rotate(45 49.5 31.4)" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <rect x="46.4" y="20.4" width="6.2" height="22" rx="3.1" transform="rotate(-45 49.5 31.4)" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="45.6" cy="27.4" r="1.4" fill="#FFFFFF" opacity="0.82" />
          <circle cx="53.2" cy="27.4" r="1.4" fill="#FFFFFF" opacity="0.82" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 9. CAMERA (Kamera — Flash Sparkle Pops & Lens Zooms on Hover) ==================== */
  camera: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57} rx={22.5} ry={4} />

      {/* Camera Flash Sparkle bursts out top-right on idle-hover! */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={6.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="20" cy="18" r="3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Shutter Button (Gold, lifts on hover) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`cam-sh-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <rect x="13" y="13.8" width="10.4" height="6.8" rx="3.4" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.2)" />
          <rect x="13" y="12.8" width="10.4" height="6.8" rx="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>
      </g>

      {/* Sculpted Camera Body + Top Prism Hump (Amethyst Primary) */}
      <g key={`cam-body-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M21.8 18.4 L24.6 13.4 C25.8 11.4 27.9 10.2 30.2 10.2 H33.8 C36.1 10.2 38.2 11.4 39.4 13.4 L42.2 18.4 H48.2 C53.4 18.4 57.5 22.5 57.5 27.7 V45.5 C57.5 50.7 53.4 54.8 48.2 54.8 H15.8 C10.6 54.8 6.5 50.7 6.5 45.5 V27.7 C6.5 22.5 10.6 18.4 15.8 18.4 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M21.8 16 L24.6 11 C25.8 9 27.9 7.8 30.2 7.8 H33.8 C36.1 7.8 38.2 9 39.4 11 L42.2 16 H48.2 C53.4 16 57.5 20.1 57.5 25.3 V42.8 C57.5 48 53.4 52.2 48.2 52.2 H15.8 C10.6 52.2 6.5 48 6.5 42.8 V25.3 C6.5 20.1 10.6 16 15.8 16 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <path d="M13 19.6 H22.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        <rect x="44.2" y="21.4" width="7.6" height="4.8" rx="2.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Multi-Ring Tactile 3D Lens */}
      <g className="orias-ch orias-ch-pop">
        <g key={`cam-lens-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="32" cy="36.2" r="13.2" fill="#2A106B" opacity="0.24" />
          <circle cx="32" cy="34.8" r="13" fill={`url(#${uid}-cream-base)`} />
          <circle cx="32" cy="33.4" r="13" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="32" cy="33.4" r="9.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="32" cy="33.4" r="8.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="32" cy="33.4" r="4.2" fill={`url(#${uid}-amethyst)`} opacity="0.68" />
          <path d="M25.8 30.2 A7.2 7.2 0 0 1 36.2 27.6 C33.4 30.6 29.2 31.6 25.8 30.2 Z" fill={`url(#${uid}-dome)`} />
          <circle cx="28.6" cy="29.8" r="1.9" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13} r={5.4} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 10. HEADPHONES (Headphone — Band Lifts & Earcups Flex Out on Hover) ==================== */
  headphones: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={16.5} cy={56.8} rx={9.5} ry={3} />
      <ClayShadow uid={uid} cx={47.5} cy={56.8} rx={9.5} ry={3} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={17} r={4.8} />
      </g>

      {/* Sculpted Thick 3D Headband Arch (Amethyst Primary) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`hp-band-${animKey}`} className={active ? 'orias-ico-home-lift' : undefined}>
          <path
            d="M12.5 36 V29.5 C12.5 18.2 21.2 10.5 32 10.5 C42.8 10.5 51.5 18.2 51.5 29.5 V36"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="8.2"
            strokeLinecap="round"
            transform="translate(0 2.2)"
          />
          <path
            d="M12.5 34.4 V28 C12.5 16.8 21.2 9.2 32 9.2 C42.8 9.2 51.5 16.8 51.5 28 V34.4"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="8.2"
            strokeLinecap="round"
          />
          <path
            d="M19.5 14.5 C23.2 11.4 27.6 10 32.5 10.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M24 13.8 C26.6 12.6 29.3 12.1 32 12.1 C34.7 12.1 37.4 12.6 40 13.8"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Left Earcup */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`hp-l-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <rect x="17.2" y="32.2" width="6.2" height="20.6" rx="3.1" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.2)" />
          <rect x="17.2" y="31.4" width="6.2" height="20.6" rx="3.1" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <rect x="7.5" y="32.2" width="12.6" height="22.4" rx="6.3" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="7.5" y="30" width="12.6" height="22.4" rx="6.3" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M11.6 35.5 V43.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      {/* Right Earcup */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`hp-r-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="40.6" y="32.2" width="6.2" height="20.6" rx="3.1" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.2)" />
          <rect x="40.6" y="31.4" width="6.2" height="20.6" rx="3.1" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <rect x="43.9" y="32.2" width="12.6" height="22.4" rx="6.3" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="43.9" y="30" width="12.6" height="22.4" rx="6.3" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M48.2 35.5 V43.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 11. FILE-TEXT (Dokumen — Dog-Ear Lifts & Text Lines Glide on Hover) ==================== */
  'file-text': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={18.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      {/* Main Sculpted Document Page (Amethyst Primary) */}
      <g key={`ft-body-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M12.5 17.6 C12.5 12.6 16.5 8.6 21.5 8.6 H38 L51.5 22.1 V47.6 C51.5 52.6 47.5 56.6 42.5 56.6 H21.5 C16.5 56.6 12.5 52.6 12.5 47.6 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M12.5 15.2 C12.5 10.2 16.5 6.2 21.5 6.2 H38 L51.5 19.7 V45.2 C51.5 50.2 47.5 54.2 42.5 54.2 H21.5 C16.5 54.2 12.5 50.2 12.5 45.2 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <path d="M17.8 11.4 V24" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.58" />
        <rect x="17" y="24.2" width="30" height="24.6" rx="6.2" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      </g>

      {/* Folded Gold Dog-Ear Corner */}
      <g className="orias-ch orias-ch-lift">
        <g key={`ft-ear-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <path d="M38 6.2 V15.4 C38 18.6 40.6 21.2 43.8 21.2 H51.5 Z" fill="#2A106B" opacity="0.24" transform="translate(0 1.4)" />
          <path
            d="M38 6.2 V14.8 C38 17.8 40.4 20.2 43.4 20.2 H51.5 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
        </g>
      </g>

      {/* Sculpted Raised 3D Text Lines */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`ft-l1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="21.4" y="29" width="15.5" height="4.2" rx="2.1" fill={`url(#${uid}-gold)`} />
        </g>
      </g>
      <g className="orias-ch orias-ch-nudge-right" style={{ transitionDelay: '45ms' }}>
        <g key={`ft-l2-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '55ms' } : undefined}>
          <rect x="21.4" y="35.6" width="21.2" height="3.8" rx="1.9" fill={`url(#${uid}-cream)`} />
        </g>
      </g>
      <g className="orias-ch orias-ch-nudge-right" style={{ transitionDelay: '90ms' }}>
        <g key={`ft-l3-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '105ms' } : undefined}>
          <rect x="21.4" y="41.8" width="14.2" height="3.8" rx="1.9" fill={`url(#${uid}-ice)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 12. PALETTE (Palet — Paint Drops Pop & Extra Droplets Bloom on Hover) ==================== */
  palette: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21.5} ry={4} />

      {/* Blooming paint droplets on idle-hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="24" cy="22" r="3.8" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="40" cy="22" r="3.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <circle cx="32" cy="18" r="3.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Organic Kidney-Shaped Sculpted Clay Palette (Amethyst Primary) */}
      <g key={`pal-body-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M32.4 10 C18.2 10 7.4 20.6 7.4 33.8 C7.4 47.4 18.6 56.8 32.8 56.8 C38.4 56.8 42.4 53.6 42.4 49.4 C42.4 46.8 40.6 44.6 41.2 42.2 C41.8 40 44.2 39.2 47.6 39.2 C53.4 39.2 57.2 35.4 57.2 30.2 C57.2 18.8 46.4 10 32.4 10 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M32.4 7.4 C18.2 7.4 7.4 18 7.4 31.2 C7.4 44.8 18.6 54.2 32.8 54.2 C38.4 54.2 42.4 51 42.4 46.8 C42.4 44.2 40.6 42 41.2 39.6 C41.8 37.4 44.2 36.6 47.6 36.6 C53.4 36.6 57.2 32.8 57.2 27.6 C57.2 16.2 46.4 7.4 32.4 7.4 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <path d="M16 17.4 A20 20 0 0 1 32 10.6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.62" />
        {/* Thumb Hole Cutout with Soft Inner Shadow */}
        <circle cx="31.5" cy="43.8" r="5.2" fill="#2A106B" opacity="0.28" />
        <circle cx="31.5" cy="44.4" r="4.4" fill={`url(#${uid}-cream)`} />
      </g>

      {/* 4 Plump Glossy 3D Clay Paint Blobs */}
      <g className="orias-ch orias-ch-pop">
        <g key={`pal-d1-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="18.2" cy="31.4" r="5" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
          <circle cx="18.2" cy="30.6" r="5" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="16.7" cy="29.1" r="1.5" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={`pal-d2-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined} style={active ? { animationDelay: '45ms' } : undefined}>
          <circle cx="24.2" cy="19.6" r="5" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
          <circle cx="24.2" cy="18.8" r="5" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="22.7" cy="17.3" r="1.5" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>

      <g className="orias-ch orias-ch-lift" style={{ transitionDelay: '45ms' }}>
        <g key={`pal-d3-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined} style={active ? { animationDelay: '85ms' } : undefined}>
          <circle cx="37.6" cy="18.6" r="4.9" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
          <circle cx="37.6" cy="17.8" r="4.9" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="36.2" cy="16.4" r="1.45" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      <g className="orias-ch orias-ch-pop" style={{ transitionDelay: '80ms' }}>
        <g key={`pal-d4-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined} style={active ? { animationDelay: '125ms' } : undefined}>
          <circle cx="47.2" cy="27.2" r="4.8" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
          <circle cx="47.2" cy="26.4" r="4.8" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="45.8" cy="25" r="1.45" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. PAPERCLIP (Klip — Glossy Clay Clip Lifts & Gold Tab Peeks) ==================== */
  paperclip: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={16} ry={3.5} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={20} r={4.8} />
      </g>

      {/* Tucked Gold Note Corner behind Clip */}
      <g className="orias-ch orias-ch-fan-left">
        <g key={`pc-tab-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <rect x="13" y="21.5" width="24" height="28" rx="6.2" transform="rotate(-14 25 35.5)" fill={`url(#${uid}-gold-base)`} />
          <rect x="13" y="19.5" width="24" height="28" rx="6.2" transform="rotate(-14 25 33.5)" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M18 26.5 L29 23.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Thick Tubular 3D Clay Paperclip (Amethyst Primary) */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={`pc-wire-${animKey}`} className={active ? 'orias-ico-tilt-rock' : undefined}>
          <g transform="rotate(42 34 32)">
            <path
              d="M28 45.5 V20 C28 13.8 33 8.8 39.2 8.8 C45.4 8.8 50.4 13.8 50.4 20 V45.5 C50.4 53.5 43.9 60 35.9 60 C27.9 60 21.4 53.5 21.4 45.5 V22.5"
              fill="none"
              stroke={`url(#${uid}-amethyst-base)`}
              strokeWidth="7.4"
              strokeLinecap="round"
              transform="translate(1.5 2.2)"
            />
            <path
              d="M28 44 V18.5 C28 12.3 33 7.3 39.2 7.3 C45.4 7.3 50.4 12.3 50.4 18.5 V44 C50.4 52 43.9 58.5 35.9 58.5 C27.9 58.5 21.4 52 21.4 44 V21"
              fill="none"
              stroke={`url(#${uid}-amethyst)`}
              strokeWidth="7.4"
              strokeLinecap="round"
            />
            <path
              d="M28 44 V18.5 C28 12.3 33 7.3 39.2 7.3 C45.4 7.3 50.4 12.3 50.4 18.5 V44 C50.4 52 43.9 58.5 35.9 58.5 C27.9 58.5 21.4 52 21.4 44 V21"
              fill="none"
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path d="M21.4 24 V41" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
            <path d="M50.4 20 V38" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. SCISSORS (Gunting — Handles Open & Snip Spark Blooms on Hover) ==================== */
  scissors: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5} />
      </g>

      {/* Lower Blade + Upper-Left Handle */}
      <g className="orias-ch orias-ch-nudge-up">
        <g key={`sc-1-${animKey}`} className={active ? 'orias-ico-tilt-rock' : undefined}>
          <path
            d="M23.5 23 L54.6 43.4 C57.2 45.1 56.6 49.2 53.6 50.1 C51.2 50.8 48.6 50.2 46.6 48.8 L19.8 30.2 Z"
            fill={`url(#${uid}-cream-base)`}
          />
          <path
            d="M23.5 21 L54.6 41.4 C57.2 43.1 56.6 47.2 53.6 48.1 C51.2 48.8 48.6 48.2 46.6 46.8 L19.8 28.2 Z"
            fill={`url(#${uid}-cream)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <circle cx="17.8" cy="21.4" r="10.8" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="17.8" cy="19.2" r="10.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <circle cx="17.8" cy="19.2" r="5" fill="#2A106B" opacity="0.24" />
          <circle cx="17.8" cy="19.6" r="4.4" fill={`url(#${uid}-cream)`} />
          <path d="M12.2 14.2 A8 8 0 0 1 19 11.2" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Upper Blade + Lower-Left Handle */}
      <g className="orias-ch orias-ch-nudge-down">
        <g key={`sc-2-${animKey}`} className={active ? 'orias-ico-tilt-rock' : undefined} style={active ? { animationDelay: '55ms' } : undefined}>
          <path
            d="M19.8 35.8 L46.6 17.2 C48.6 15.8 51.2 15.2 53.6 15.9 C56.6 16.8 57.2 20.9 54.6 22.6 L23.5 43 Z"
            fill={`url(#${uid}-lavender-base)`}
          />
          <path
            d="M19.8 33.8 L46.6 15.2 C48.6 13.8 51.2 13.2 53.6 13.9 C56.6 14.8 57.2 18.9 54.6 20.6 L23.5 41 Z"
            fill={`url(#${uid}-lavender)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <path d="M36 25 L50.5 16.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
          <circle cx="17.8" cy="45.8" r="10.8" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="17.8" cy="43.6" r="10.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <circle cx="17.8" cy="43.6" r="5" fill="#2A106B" opacity="0.24" />
          <circle cx="17.8" cy="44" r="4.4" fill={`url(#${uid}-cream)`} />
          <path d="M12.2 38.6 A8 8 0 0 1 19 35.6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Central Gold Pivot Screw */}
      <g className="orias-ch orias-ch-pop">
        <g key={`sc-rivet-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="34.2" cy="33" r="4.4" fill="#2A106B" opacity="0.22" />
          <circle cx="34.2" cy="32" r="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="33" cy="30.8" r="1.35" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 15. TYPE-GLYPH (Tipografi — Sculpted 3D Serif T with Gold Caps & Cursor) ==================== */
  'type-glyph': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      {/* Baseline Plinth & Vertical Stem */}
      <g key={`tg-stem-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="14.5" y="47.2" width="35" height="8.6" rx="4.3" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="14.5" y="45" width="35" height="8.6" rx="4.3" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
        <rect x="26" y="18.2" width="12" height="33" rx="5.5" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="26" y="16" width="12" height="33" rx="5.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M29.8 23.5 V42" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.58" />
      </g>

      {/* Sculpted Top Crossbar + Gold Serif Drop Caps (lifts on hover) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`tg-top-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <rect x="10.2" y="16.4" width="9.2" height="12.6" rx="4.6" fill={`url(#${uid}-gold-base)`} />
          <rect x="10.2" y="14.2" width="9.2" height="12.6" rx="4.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <rect x="44.6" y="16.4" width="9.2" height="12.6" rx="4.6" fill={`url(#${uid}-gold-base)`} />
          <rect x="44.6" y="14.2" width="9.2" height="12.6" rx="4.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <rect x="9" y="11.2" width="46" height="12.2" rx="6.1" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="9" y="8.6" width="46" height="12.2" rx="6.1" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M16 12.6 H40" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Floating Ice Text Caret Accent */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`tg-cur-${animKey}`} className={active ? 'orias-ico-bar-grow' : undefined}>
          <rect x="49.5" y="29.4" width="5.6" height="22" rx="2.8" fill={`url(#${uid}-ice-base)`} />
          <rect x="49.5" y="27.6" width="5.6" height="22" rx="2.8" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <path d="M51.6 31.4 V39.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 16. SHAPES (Bentuk — Trio of 3D Primitives Spread Out on Hover) ==================== */
  shapes: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={20} cy={57.6} rx={11.5} ry={3.2} />
      <ClayShadow uid={uid} cx={44.5} cy={57.6} rx={11.5} ry={3.2} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={17} r={4.6} />
      </g>

      {/* Top Sculpted Triangle/Pyramid (Amethyst Primary) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`sh1-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <path
            d="M28.6 10.6 C30.1 8 33.9 8 35.4 10.6 L46.6 29.8 C48.1 32.4 46.2 35.6 43.2 35.6 H20.8 C17.8 35.6 15.9 32.4 17.4 29.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M28.6 8 C30.1 5.4 33.9 5.4 35.4 8 L46.6 27.2 C48.1 29.8 46.2 33 43.2 33 H20.8 C17.8 33 15.9 29.8 17.4 27.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M23.5 25.4 L29.8 14.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      {/* Bottom-Left Plump Sphere (Citrine Gold) */}
      <g className="orias-ch orias-ch-spread-bl">
        <g key={`sh2-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '55ms' } : undefined}>
          <circle cx="19.6" cy="45.8" r="11.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="19.6" cy="43.4" r="11.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M13.6 39 A7.8 7.8 0 0 1 20 34.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.84" />
        </g>
      </g>

      {/* Bottom-Right Frosted Clay Rounded Square (Ice) */}
      <g className="orias-ch orias-ch-spread-br">
        <g key={`sh3-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '105ms' } : undefined}>
          <rect x="34.2" y="34.6" width="21.4" height="21.4" rx="7.2" fill={`url(#${uid}-ice-base)`} />
          <rect x="34.2" y="32.2" width="21.4" height="21.4" rx="7.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <rect x="38.2" y="36.2" width="13.4" height="13.4" rx="4.2" fill={`url(#${uid}-glass)`} opacity="0.72" />
          <path d="M39.5 35.6 H47.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 17. WALLPAPER (Wallpaper — Widescreen Aurora Hills & Blooming Stars) ==================== */
  wallpaper: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.4} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={17} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={17} r={5} />
      </g>

      {/* Widescreen Frame + Sky Canvas */}
      <g key={`wp-frame-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="22" y="49.2" width="20" height="6.2" rx="3.1" fill={`url(#${uid}-lavender-base)`} />
        <rect x="22" y="47.4" width="20" height="6.2" rx="3.1" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        <rect x="5.5" y="12.6" width="53" height="38" rx="11.2" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="5.5" y="9.8" width="53" height="38" rx="11.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M13.5 13 H36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
        <rect x="10.2" y="14.6" width="43.6" height="28.4" rx="7" fill={`url(#${uid}-lavender)`} />
      </g>

      {/* Dreamy Silk Aurora Wave Back (Ice) */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`wp-w1-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <path
            d="M10.2 31.8 C19.5 23.4 29 24 38 30.2 C43.8 34.2 49.4 33.4 53.8 29.8 V36.2 C53.8 40 50.8 43 47 43 H17 C13.2 43 10.2 40 10.2 36.2 Z"
            fill={`url(#${uid}-ice)`}
          />
        </g>
      </g>

      {/* Foreground Silk Wave (Coral) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`wp-w2-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M10.2 37 C17.5 34.6 24.8 35.8 32.8 31 C40 26.6 47.4 27.6 53.8 33.4 V36.2 C53.8 40 50.8 43 47 43 H17 C13.2 43 10.2 40 10.2 36.2 Z"
            fill={`url(#${uid}-coral)`}
            opacity="0.92"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
        </g>
      </g>

      {/* Floating Gold Moon Orb */}
      <g className="orias-ch orias-ch-lift">
        <g key={`wp-moon-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="43.8" cy="21.4" r="4.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="42.5" cy="20.1" r="1.4" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>

      <path d="M12.5 16 H34 L17 31.5 C13 29.8 11.4 26.5 11.4 22.5 V18 C11.4 16.8 11.8 16 12.5 16 Z" fill={`url(#${uid}-dome)`} opacity="0.72" />
    </g>
  ),

  /* ==================== 18. CARDS-STACK (Tumpukan Kartu — Back Cards Fan Left & Right on Hover!) ==================== */
  'cards-stack': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={16} r={5} />
      </g>

      {/* Back-Left Card (Ice — fans out left on idle-hover) */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <g key={`cs1-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <rect x="12.5" y="13.8" width="29" height="39" rx="8.8" transform="rotate(-10 27 33)" fill={`url(#${uid}-ice-base)`} />
          <rect x="12.5" y="11.6" width="29" height="39" rx="8.8" transform="rotate(-10 27 31)" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        </g>
      </g>

      {/* Back-Right Card (Gold — fans out right on idle-hover) */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-right">
        <g key={`cs2-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '55ms' } : undefined}>
          <rect x="22.5" y="13.8" width="29" height="39" rx="8.8" transform="rotate(10 37 33)" fill={`url(#${uid}-gold-base)`} />
          <rect x="22.5" y="11.6" width="29" height="39" rx="8.8" transform="rotate(10 37 31)" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        </g>
      </g>

      {/* Front Hero Card (Amethyst Primary + Frosted Glass Overlay) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`cs3-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <rect x="15.5" y="14.2" width="33" height="41.2" rx="9.6" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="15.5" y="11.6" width="33" height="41.2" rx="9.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M21.5 15.2 H36.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
          <rect x="20.4" y="19.2" width="23.2" height="16.4" rx="5.4" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="27.2" cy="26.2" r="3.2" fill={`url(#${uid}-gold)`} />
          <rect x="20.8" y="39.4" width="16.2" height="3.8" rx="1.9" fill={`url(#${uid}-cream)`} />
          <rect x="20.8" y="45.2" width="10.4" height="3.4" rx="1.7" fill={`url(#${uid}-ice)`} opacity="0.92" />
        </g>
      </g>
    </g>
  ),
};
