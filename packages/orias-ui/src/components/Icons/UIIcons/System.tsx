import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/**
 * 18 System & Developer Icons — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Expressive tactile micro-stories (code brackets spread apart, database 3 discs
 *   explode vertically, settings gear spins 45deg, cloud lifts & sync dots float, wifi wave arcs
 *   bloom upward, printer sheet slides down).
 * - CLICK ACTIVE: Hover locks OFF (`data-orias-active="true"`), converging every satellite and
 *   `.orias-ch` element smoothly back into the calm Luminous Glacial Ice + Citrine Gold icon.
 */
export const SYSTEM_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. CODE (Kode — Angle Brackets Spread Apart & Slash Lifts on Hover) ==================== */
  code: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.2} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={17} r={4.8} />
      </g>

      {/* Left Angle Bracket `<` (Amethyst Primary, spreads left) */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`c1-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <path
            d="M22.2 21.8 L10.8 33.2 L22.2 44.6"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="8.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 2.4)"
          />
          <path
            d="M22.2 20 L10.8 31.4 L22.2 42.8"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="8.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M21 20.6 L12.4 29.2" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      {/* Right Angle Bracket `>` (Amethyst Primary, spreads right) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`c2-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M41.8 21.8 L53.2 33.2 L41.8 44.6"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="8.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 2.4)"
          />
          <path
            d="M41.8 20 L53.2 31.4 L41.8 42.8"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="8.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M43.2 20.6 L51.4 28.8" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      {/* Center Syntax Slash `/` (Citrine Gold, lifts & pops) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`c3-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path
            d="M36.8 14.6 L27.2 50.6"
            fill="none"
            stroke={`url(#${uid}-gold-base)`}
            strokeWidth="7.4"
            strokeLinecap="round"
            transform="translate(0 2.2)"
          />
          <path
            d="M36.8 12.6 L27.2 48.6"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="7.4"
            strokeLinecap="round"
          />
          <path d="M35.8 15.2 L31.2 32.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 2. TERMINAL (Terminal — Prompt Nudges & Execution Spark Blooms) ==================== */
  terminal: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.8} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      {/* Outer Sculpted Console Window (Amethyst Primary) */}
      <g key={`term-win-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="6" y="13.2" width="52" height="41.4" rx="11.6" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="6" y="10.4" width="52" height="41.4" rx="11.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M14 13.6 H38" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.66" />
        <circle cx="14.2" cy="17.2" r="2.1" fill={`url(#${uid}-coral)`} />
        <circle cx="20.6" cy="17.2" r="2.1" fill={`url(#${uid}-gold)`} />
        <circle cx="27" cy="17.2" r="2.1" fill={`url(#${uid}-mint)`} />
        <rect x="11.2" y="22.8" width="41.6" height="24.4" rx="6.6" fill="#2A106B" opacity="0.34" />
        <rect x="11.2" y="22.4" width="41.6" height="24.2" rx="6.6" fill={`url(#${uid}-glass-tint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      </g>

      {/* Prompt Chevron `>` (Gold) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`term-gt-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M17.5 29.8 L24.5 34.8 L17.5 39.8"
            fill="none"
            stroke={`url(#${uid}-gold-base)`}
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.2)"
          />
          <path
            d="M17.5 28.8 L24.5 33.8 L17.5 38.8"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Glowing Underscore Cursor Pill (Mint) */}
      <g className="orias-ch orias-ch-pop">
        <g key={`term-cur-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <rect x="29.5" y="36.2" width="16.5" height="5" rx="2.5" fill={`url(#${uid}-mint-base)`} transform="translate(0 1)" />
          <rect x="29.5" y="35.4" width="16.5" height="5" rx="2.5" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <path d="M32.4 37.2 H40" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 3. DATABASE (Basis Data — 3 Stacked Discs Spread Vertically on Hover!) ==================== */
  database: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.4} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <circle cx="24" cy="28" r="3.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <circle cx="40" cy="28" r="3.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Bottom Disc (Ice — sinks on hover) */}
      <g className="orias-ch orias-ch-sink">
        <g key={`db3-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <path d="M12 40.5 V48.2 C12 52.8 21 56.4 32 56.4 C43 56.4 52 52.8 52 48.2 V40.5 Z" fill={`url(#${uid}-ice-base)`} />
          <path d="M12 39 V46.4 C12 51 21 54.6 32 54.6 C43 54.6 52 51 52 46.4 V39 Z" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <ellipse cx="32" cy="39" rx="20" ry="7.4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="43.5" cy="48.2" r="2.1" fill={`url(#${uid}-gold)`} />
        </g>
      </g>

      {/* Middle Disc (Lavender — pops subtly on hover) */}
      <g className="orias-ch orias-ch-pop">
        <g key={`db2-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path d="M12 28.4 V36.2 C12 40.8 21 44.4 32 44.4 C43 44.4 52 40.8 52 36.2 V28.4 Z" fill={`url(#${uid}-lavender-base)`} />
          <path d="M12 27 V34.4 C12 39 21 42.6 32 42.6 C43 42.6 52 39 52 34.4 V27 Z" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <ellipse cx="32" cy="27" rx="20" ry="7.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="43.5" cy="36.2" r="2.1" fill={`url(#${uid}-mint)`} />
        </g>
      </g>

      {/* Top Hero Disc (Amethyst Primary — lifts on hover) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`db1-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <path d="M12 16.4 V24.2 C12 28.8 21 32.4 32 32.4 C43 32.4 52 28.8 52 24.2 V16.4 Z" fill={`url(#${uid}-amethyst-base)`} />
          <path d="M12 15 V22.4 C12 27 21 30.6 32 30.6 C43 30.6 52 27 52 22.4 V15 Z" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <ellipse cx="32" cy="15" rx="20" ry="7.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <ellipse cx="32" cy="14.6" rx="14.5" ry="4.4" fill={`url(#${uid}-glass)`} opacity="0.52" />
          <path d="M19 13.4 C22.5 11.2 28 10.4 33.2 10.6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />
          <circle cx="43.5" cy="24.2" r="2.2" fill={`url(#${uid}-gold)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 4. CLOUD (Awan — Cloud Lifts & Tiny Sync Dots Float Up on Hover!) ==================== */
  cloud: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.4} rx={22} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="24" cy="22" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <circle cx="32" cy="18" r="4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="40" cy="22" r="3.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
          <path
            d="M17.5 51.2 H46.2 C53 51.2 58.2 46 58.2 39.4 C58.2 33.4 53.7 28.5 47.8 27.7 C46.4 18.8 38.8 12.2 29.6 12.2 C20.4 12.2 12.8 18.8 11.4 27.6 C7.6 29.2 5.2 33 5.2 37.6 C5.2 45.2 10.6 51.2 17.5 51.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M17.5 48.2 H46.2 C53 48.2 58.2 43 58.2 36.4 C58.2 30.4 53.7 25.5 47.8 24.7 C46.4 15.8 38.8 9.2 29.6 9.2 C20.4 9.2 12.8 15.8 11.4 24.6 C7.6 26.2 5.2 30 5.2 34.6 C5.2 42.2 10.6 48.2 17.5 48.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M18.6 18.2 A13.5 13.5 0 0 1 32 12.8" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
          <path d="M47 28.4 A8 8 0 0 1 53.6 33.6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.56" />
          <rect x="18" y="34.6" width="28" height="9.4" rx="4.7" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" opacity="0.82" />
          <circle cx="24.5" cy="39.3" r="2.2" fill={`url(#${uid}-gold)`} />
          <rect x="29.8" y="37.5" width="11.6" height="3.6" rx="1.8" fill={`url(#${uid}-cream)`} />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={14} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 5. SETTINGS (Pengaturan — Gear Rotates 45deg on Hover!) ==================== */
  settings: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5} />
      </g>

      <g className="orias-ch orias-ch-spin-45">
        <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
          <g transform="translate(0 2.6)">
            <rect x="26.5" y="7" width="11" height="50" rx="5.2" fill={`url(#${uid}-amethyst-base)`} />
            <rect x="26.5" y="7" width="11" height="50" rx="5.2" transform="rotate(45 32 32)" fill={`url(#${uid}-amethyst-base)`} />
            <rect x="26.5" y="7" width="11" height="50" rx="5.2" transform="rotate(90 32 32)" fill={`url(#${uid}-amethyst-base)`} />
            <rect x="26.5" y="7" width="11" height="50" rx="5.2" transform="rotate(135 32 32)" fill={`url(#${uid}-amethyst-base)`} />
            <circle cx="32" cy="32" r="19.8" fill={`url(#${uid}-amethyst-base)`} />
          </g>

          <rect x="26.5" y="7" width="11" height="50" rx="5.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="26.5" y="7" width="11" height="50" rx="5.2" transform="rotate(45 32 32)" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="26.5" y="7" width="11" height="50" rx="5.2" transform="rotate(90 32 32)" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="26.5" y="7" width="11" height="50" rx="5.2" transform="rotate(135 32 32)" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="19.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M18.6 22.4 A16.5 16.5 0 0 1 33 15.2" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />

          <circle cx="32" cy="32.6" r="11.4" fill="#2A106B" opacity="0.24" />
          <circle cx="32" cy="32" r="10.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />

          <circle cx="32" cy="32.8" r="6.2" fill="#2A106B" opacity="0.2" />
          <circle cx="32" cy="32" r="6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="30.2" cy="30.2" r="1.9" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 6. LAPTOP (Laptop — Screen Lid Lifts & UI Window Glows on Hover) ==================== */
  laptop: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.4} rx={24} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={17} r={4.8} />
      </g>

      {/* Display Lid (Amethyst Primary, lifts gently on hover) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`lap-lid-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <rect x="11" y="13.2" width="42" height="31.5" rx="8.4" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="11" y="10.6" width="42" height="31.5" rx="8.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M18 13.6 H36" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.66" />
          <rect x="15.2" y="15.2" width="33.6" height="22.4" rx="4.8" fill={`url(#${uid}-cream)`} />
          <rect x="18.8" y="19" width="14.2" height="7" rx="3.2" fill={`url(#${uid}-ice)`} />
          <rect x="35.6" y="19" width="9.6" height="7" rx="3.2" fill={`url(#${uid}-gold)`} />
          <rect x="18.8" y="28.6" width="26.4" height="5.2" rx="2.6" fill={`url(#${uid}-lavender)`} />
          <path d="M17 16.5 H36 L20 31.5 C17 30 16 27.2 16 23.8 V18 C16 17 16.4 16.5 17 16.5 Z" fill={`url(#${uid}-dome)`} opacity="0.68" />
        </g>
      </g>

      {/* Keyboard Deck Base (Lavender) */}
      <g key={`lap-deck-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M6.8 45.6 C5.8 45.6 5 46.4 5.2 47.4 L6.4 51.6 C7 53.6 8.8 55 11 55 H53 C55.2 55 57 53.6 57.6 51.6 L58.8 47.4 C59 46.4 58.2 45.6 57.2 45.6 Z"
          fill={`url(#${uid}-lavender-base)`}
        />
        <path
          d="M6.8 43.2 C5.8 43.2 5 44 5.2 45 L6.4 49.2 C7 51.2 8.8 52.6 11 52.6 H53 C55.2 52.6 57 51.2 57.6 49.2 L58.8 45 C59 44 58.2 43.2 57.2 43.2 Z"
          fill={`url(#${uid}-lavender)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.3"
        />
        <rect x="25.5" y="45.2" width="13" height="3.8" rx="1.9" fill={`url(#${uid}-amethyst)`} opacity="0.65" />
      </g>
    </g>
  ),

  /* ==================== 7. SMARTPHONE (Ponsel — App Tiles Lift & Notification Badge Pops) ==================== */
  smartphone: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.4} rx={15} ry={3.4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="42" cy="20" r="4.8" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      </g>

      {/* Phone Chassis & Screen */}
      <g key={`sp-body-${animKey}`} className={active ? 'orias-ico-home-lift' : undefined}>
        <rect x="16" y="8.8" width="32" height="48.8" rx="10.4" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="16" y="6.2" width="32" height="48.8" rx="10.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M20.6 12.2 V28" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
        <rect x="20" y="10.6" width="24" height="40" rx="6.6" fill={`url(#${uid}-cream)`} />
        <rect x="27" y="12.8" width="10" height="3.2" rx="1.6" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="26.5" y="45" width="11" height="2.8" rx="1.4" fill={`url(#${uid}-amethyst)`} opacity="0.48" />
      </g>

      {/* Vibrant 3D App Grid inside Screen */}
      <g className="orias-ch orias-ch-lift">
        <g key={`sp-apps-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <rect x="23.2" y="19.6" width="7.8" height="7.8" rx="2.8" fill={`url(#${uid}-gold)`} />
          <rect x="33" y="19.6" width="7.8" height="7.8" rx="2.8" fill={`url(#${uid}-ice)`} />
          <rect x="23.2" y="29.6" width="7.8" height="7.8" rx="2.8" fill={`url(#${uid}-coral)`} />
          <rect x="33" y="29.6" width="7.8" height="7.8" rx="2.8" fill={`url(#${uid}-mint)`} />
        </g>
      </g>

      <path d="M21.5 12 H36 L22 27.5 V13.5 C22 12.5 21.8 12 21.5 12 Z" fill={`url(#${uid}-dome)`} opacity="0.65" />
    </g>
  ),

  /* ==================== 8. SERVER (Server — Twin Rack Blades Separate & Telemetry Pings Bloom) ==================== */
  server: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="42" cy="18" r="3.4" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="18" r="3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Bottom Server Rack Unit */}
      <g className="orias-ch orias-ch-sink">
        <g key={`sv2-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <rect x="7" y="36.6" width="50" height="19.4" rx="8.2" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="7" y="34" width="50" height="19.4" rx="8.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M14 37.2 H32" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.58" />
          <circle cx="16.2" cy="43.8" r="3.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <circle cx="24.6" cy="43.8" r="2.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <rect x="33.5" y="41.2" width="16.5" height="5.2" rx="2.6" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
        </g>
      </g>

      {/* Top Server Rack Unit */}
      <g className="orias-ch orias-ch-lift">
        <g key={`sv1-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <rect x="7" y="12.6" width="50" height="19.4" rx="8.2" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="7" y="10" width="50" height="19.4" rx="8.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M14 13.2 H34" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
          <circle cx="16.2" cy="19.8" r="3.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <circle cx="24.6" cy="19.8" r="2.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <rect x="33.5" y="17.2" width="16.5" height="5.2" rx="2.6" fill={`url(#${uid}-cream)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 9. BUG (Bug — Legs Wiggle Out & Antennae Lift on Hover) ==================== */
  bug: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={18.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.6} />
      </g>

      {/* Left 3 Sculpted Legs */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`bug-l-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <path d="M18 28.5 L9.5 25.5" stroke={`url(#${uid}-lavender)`} strokeWidth="4.6" strokeLinecap="round" />
          <path d="M16.5 37.5 L8.5 37.5" stroke={`url(#${uid}-lavender)`} strokeWidth="4.6" strokeLinecap="round" />
          <path d="M18.5 46 L10.5 49.5" stroke={`url(#${uid}-lavender)`} strokeWidth="4.6" strokeLinecap="round" />
        </g>
      </g>

      {/* Right 3 Sculpted Legs */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`bug-r-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path d="M46 28.5 L54.5 25.5" stroke={`url(#${uid}-lavender)`} strokeWidth="4.6" strokeLinecap="round" />
          <path d="M47.5 37.5 L55.5 37.5" stroke={`url(#${uid}-lavender)`} strokeWidth="4.6" strokeLinecap="round" />
          <path d="M45.5 46 L53.5 49.5" stroke={`url(#${uid}-lavender)`} strokeWidth="4.6" strokeLinecap="round" />
        </g>
      </g>

      {/* Antennae + Head Capsule (Coral) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`bug-head-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <path d="M26 16.5 C24.2 12 21.5 9.8 19 9.5" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="3.6" strokeLinecap="round" />
          <path d="M38 16.5 C39.8 12 42.5 9.8 45 9.5" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="32" cy="21" r="9.4" fill={`url(#${uid}-coral-base)`} />
          <circle cx="32" cy="19.2" r="9.4" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="29" cy="16.8" r="1.8" fill="#FFFFFF" opacity="0.86" />
        </g>
      </g>

      {/* Plump Oval Beetle Carapace Shell (Amethyst Primary) */}
      <g className="orias-ch orias-ch-pop">
        <g key={`bug-shell-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <ellipse cx="32" cy="39.8" rx="16.2" ry="17" fill={`url(#${uid}-amethyst-base)`} />
          <ellipse cx="32" cy="37.4" rx="16.2" ry="17" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M21 29 A13 13 0 0 1 28.5 23.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />
          <path d="M32 23.2 V53" stroke="#2A106B" strokeWidth="2.2" strokeLinecap="round" opacity="0.24" />
          <circle cx="24" cy="34.6" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <circle cx="40" cy="34.6" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <circle cx="25.5" cy="44.8" r="2.6" fill={`url(#${uid}-ice)`} />
          <circle cx="38.5" cy="44.8" r="2.6" fill={`url(#${uid}-ice)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 10. COMMAND (Perintah — Sculpted 3D Looped Knot ⌘ Pops & Center Jewel Spins) ==================== */
  command: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      {/* Continuous 3D Sculpted Amethyst ⌘ Knot */}
      <g className="orias-ch orias-ch-pop">
        <g key={`cmd-knot-${animKey}`} className={active ? 'orias-ico-spin-snap' : undefined}>
          <g transform="translate(0 2.4)">
            <path
              d="M23.5 23.5 H16.5 C12.4 23.5 9 20.1 9 16 C9 11.9 12.4 8.5 16.5 8.5 C20.6 8.5 23.5 11.9 23.5 16 V48 C23.5 52.1 20.6 55.5 16.5 55.5 C12.4 55.5 9 52.1 9 48 C9 43.9 12.4 40.5 16.5 40.5 H47.5 C51.6 40.5 55 43.9 55 48 C55 52.1 51.6 55.5 47.5 55.5 C43.4 55.5 40.5 52.1 40.5 48 V16 C40.5 11.9 43.4 8.5 47.5 8.5 C51.6 8.5 55 11.9 55 16 C55 20.1 51.6 23.5 47.5 23.5 H23.5 Z"
              fill="none"
              stroke={`url(#${uid}-amethyst-base)`}
              strokeWidth="7.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            d="M23.5 23.5 H16.5 C12.4 23.5 9 20.1 9 16 C9 11.9 12.4 8.5 16.5 8.5 C20.6 8.5 23.5 11.9 23.5 16 V48 C23.5 52.1 20.6 55.5 16.5 55.5 C12.4 55.5 9 52.1 9 48 C9 43.9 12.4 40.5 16.5 40.5 H47.5 C51.6 40.5 55 43.9 55 48 C55 52.1 51.6 55.5 47.5 55.5 C43.4 55.5 40.5 52.1 40.5 48 V16 C40.5 11.9 43.4 8.5 47.5 8.5 C51.6 8.5 55 11.9 55 16 C55 20.1 51.6 23.5 47.5 23.5 H23.5 Z"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="7.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 23.5 H16.5 C12.4 23.5 9 20.1 9 16 C9 11.9 12.4 8.5 16.5 8.5 C20.6 8.5 23.5 11.9 23.5 16 V48 C23.5 52.1 20.6 55.5 16.5 55.5 C12.4 55.5 9 52.1 9 48 C9 43.9 12.4 40.5 16.5 40.5 H47.5 C51.6 40.5 55 43.9 55 48 C55 52.1 51.6 55.5 47.5 55.5 C43.4 55.5 40.5 52.1 40.5 48 V16 C40.5 11.9 43.4 8.5 47.5 8.5 C51.6 8.5 55 11.9 55 16 C55 20.1 51.6 23.5 47.5 23.5 H23.5 Z"
            fill="none"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12.5 12 A5.2 5.2 0 0 1 17 10.2" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
          <path d="M44 11.5 A5.2 5.2 0 0 1 48.5 10.2" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Center Gold Cushion Core */}
      <g className="orias-ch orias-ch-spin-45">
        <g key={`cmd-core-${animKey}`} className={active ? 'orias-ico-grid-diamond' : undefined}>
          <rect x="26.5" y="27.5" width="11" height="11" rx="3.4" fill={`url(#${uid}-gold-base)`} />
          <rect x="26.5" y="26.2" width="11" height="11" rx="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="30" cy="29.6" r="1.4" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 11. PIN (Semat — Thumbtack Lifts Along Axis & Ripple Expands) ==================== */
  pin: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={22} cy={57.6} rx={15} ry={3.4} />

      <g className="orias-ch orias-ch-ripple">
        <ellipse cx="14.5" cy="52" rx="8.5" ry="3.2" fill="none" stroke={`url(#${uid}-ice)`} strokeWidth="2.4" opacity="0.55" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      <g className="orias-ch orias-ch-launch-ne">
        <g key={animKey} className={active ? 'orias-ico-launch-ne' : undefined}>
          <g transform="rotate(42 33 31)">
            <path
              d="M29.4 39.5 H36.6 L34.2 58.6 C33.9 60.2 32.1 60.2 31.8 58.6 Z"
              fill={`url(#${uid}-lavender-base)`}
              transform="translate(1 1.2)"
            />
            <path
              d="M29.4 39 H36.6 L34.2 58.2 C33.9 59.8 32.1 59.8 31.8 58.2 Z"
              fill={`url(#${uid}-cream)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.1"
            />
            <rect x="17" y="33.4" width="32" height="10.4" rx="5.2" fill={`url(#${uid}-amethyst-base)`} />
            <rect x="17" y="31" width="32" height="10.4" rx="5.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
            <path d="M22.5 34.4 H38" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
            <rect x="24.5" y="18.2" width="17" height="15.2" rx="4.6" fill={`url(#${uid}-amethyst-base)`} />
            <rect x="24.5" y="16.6" width="17" height="15.2" rx="4.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
            <rect x="20" y="11.2" width="26" height="9.8" rx="4.9" fill={`url(#${uid}-gold-base)`} />
            <rect x="20" y="8.8" width="26" height="9.8" rx="4.9" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            <path d="M25.5 12 H37.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 12. PRINTER (Printer — Printed Sheet Slides Down on Hover!) ==================== */
  printer: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={21.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={17} r={4.6} />
      </g>

      {/* Top Input Paper Stack */}
      <g className="orias-ch orias-ch-nudge-up">
        <g key={`pr-top-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <rect x="17" y="10.2" width="30" height="15" rx="5.2" fill={`url(#${uid}-lavender-base)`} />
          <rect x="17" y="8.2" width="30" height="15" rx="5.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        </g>
      </g>

      {/* Main Printer Body (Amethyst Primary) */}
      <g key={`pr-body-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="7" y="22.8" width="50" height="24.6" rx="9.6" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="7" y="20" width="50" height="24.6" rx="9.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M14 23.4 H36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
        <circle cx="48.4" cy="28.6" r="2.9" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
        <circle cx="41.4" cy="28.6" r="2.5" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
        <rect x="14.5" y="36.2" width="35" height="5.4" rx="2.7" fill="#2A106B" opacity="0.32" />
      </g>

      {/* Printed Paper Sheet Sliding Down Out of Slot on Hover! */}
      <g className="orias-ch orias-ch-nudge-down">
        <g key={`pr-out-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <rect x="17.5" y="39.2" width="29" height="17.2" rx="5" fill={`url(#${uid}-cream-base)`} />
          <rect x="17.5" y="37.4" width="29" height="17.2" rx="5" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="22" y="42.2" width="14.5" height="3.2" rx="1.6" fill={`url(#${uid}-ice)`} />
          <rect x="22" y="47.8" width="19.5" height="3" rx="1.5" fill={`url(#${uid}-lavender)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. ARCHIVE (Arsip — Lid Lifts Open & Record Card Peeks Up on Hover) ==================== */
  archive: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.4} rx={21.5} ry={4} />

      {/* Stored gold index card peeks straight up when lid lifts on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <rect x="21" y="18" width="22" height="14" rx="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      {/* Main Archive Box Body (Amethyst Primary) */}
      <g key={`arc-body-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="10.5" y="23.8" width="43" height="31.6" rx="9.4" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="10.5" y="21.2" width="43" height="31.6" rx="9.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <rect x="10.5" y="22.8" width="43" height="4.8" fill="#2A106B" opacity="0.2" />
        <rect x="21" y="33.4" width="22" height="9.2" rx="4.6" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
        <rect x="21" y="32.4" width="22" height="9.2" rx="4.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        <path d="M26 35.6 H38" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.78" />
      </g>

      {/* Overhanging 3D Box Lid (Ice, lifts on hover) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`arc-lid-${animKey}`} className={active ? 'orias-ico-lid-open' : undefined}>
          <rect x="6.5" y="13.2" width="51" height="12.6" rx="5.8" fill={`url(#${uid}-ice-base)`} />
          <rect x="6.5" y="10.6" width="51" height="12.6" rx="5.8" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M13.5 14.2 H37.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.76" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. WIFI (Wi-Fi — Wave Arcs Bloom Upward Staggered on Hover!) ==================== */
  wifi: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={14.5} ry={3.4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={17} r={4.8} />
      </g>

      {/* Outer Wave Arc (Amethyst Primary) */}
      <g className="orias-ch orias-ch-lift" style={{ transitionDelay: '80ms' }}>
        <g key={`wf-3-${animKey}`} className={active ? 'orias-ico-wave-pulse' : undefined} style={active ? { animationDelay: '100ms' } : undefined}>
          <path
            d="M8.5 26.8 C15.2 20 23.2 16.6 32 16.6 C40.8 16.6 48.8 20 55.5 26.8"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="7.4"
            strokeLinecap="round"
            transform="translate(0 2.2)"
          />
          <path
            d="M8.5 24.6 C15.2 17.8 23.2 14.4 32 14.4 C40.8 14.4 48.8 17.8 55.5 24.6"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="7.4"
            strokeLinecap="round"
          />
          <path d="M14.5 20.4 C19.5 16.8 25.2 15.2 31.2 15.2" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      {/* Middle Wave Arc (Amethyst Primary) */}
      <g className="orias-ch orias-ch-nudge-up" style={{ transitionDelay: '40ms' }}>
        <g key={`wf-2-${animKey}`} className={active ? 'orias-ico-wave-pulse' : undefined} style={active ? { animationDelay: '50ms' } : undefined}>
          <path
            d="M16.6 36 C20.8 31.6 26.1 29.4 32 29.4 C37.9 29.4 43.2 31.6 47.4 36"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="7"
            strokeLinecap="round"
            transform="translate(0 2)"
          />
          <path
            d="M16.6 34 C20.8 29.6 26.1 27.4 32 27.4 C37.9 27.4 43.2 29.6 47.4 34"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M21 31.2 C24.2 29 27.8 28.2 31.4 28.2" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.66" />
        </g>
      </g>

      {/* Inner Wave Arc (Ice Accent) */}
      <g className="orias-ch orias-ch-nudge-up">
        <g key={`wf-1-${animKey}`} className={active ? 'orias-ico-wave-pulse' : undefined}>
          <path
            d="M24.2 44 C26.4 41.8 29 40.6 32 40.6 C35 40.6 37.6 41.8 39.8 44"
            fill="none"
            stroke={`url(#${uid}-ice-base)`}
            strokeWidth="6.4"
            strokeLinecap="round"
            transform="translate(0 1.8)"
          />
          <path
            d="M24.2 42.2 C26.4 40 29 38.8 32 38.8 C35 38.8 37.6 40 39.8 42.2"
            fill="none"
            stroke={`url(#${uid}-ice)`}
            strokeWidth="6.4"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Plump Signal Beacon Sphere (Citrine Gold) */}
      <g className="orias-ch orias-ch-pop">
        <g key={`wf-dot-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="32" cy="52" r="5.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="32" cy="50.2" r="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="30.2" cy="48.4" r="1.8" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 15. WIFI-OFF (Wi-Fi Mati — Signal Arcs + Sculpted Coral Slash Bar) ==================== */
  'wifi-off': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={15.5} ry={3.4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="44" cy="20" r="3.4" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Muted Sculpted Signal Arcs (Amethyst + Lavender) */}
      <g key={`wo-arcs-${animKey}`} className={active ? 'orias-clay-pop' : undefined} opacity="0.88">
        <path
          d="M8.5 24.6 C15.2 17.8 23.2 14.4 32 14.4 C40.8 14.4 48.8 17.8 55.5 24.6"
          fill="none"
          stroke={`url(#${uid}-amethyst-base)`}
          strokeWidth="7.2"
          strokeLinecap="round"
          transform="translate(0 2)"
        />
        <path
          d="M8.5 22.8 C15.2 16 23.2 12.6 32 12.6 C40.8 12.6 48.8 16 55.5 22.8"
          fill="none"
          stroke={`url(#${uid}-amethyst)`}
          strokeWidth="7.2"
          strokeLinecap="round"
        />
        <path
          d="M16.6 33.8 C20.8 29.4 26.1 27.2 32 27.2 C37.9 27.2 43.2 29.4 47.4 33.8"
          fill="none"
          stroke={`url(#${uid}-lavender-base)`}
          strokeWidth="6.8"
          strokeLinecap="round"
          transform="translate(0 1.8)"
        />
        <path
          d="M16.6 32.2 C20.8 27.8 26.1 25.6 32 25.6 C37.9 25.6 43.2 27.8 47.4 32.2"
          fill="none"
          stroke={`url(#${uid}-lavender)`}
          strokeWidth="6.8"
          strokeLinecap="round"
        />
        <circle cx="32" cy="51.4" r="5.4" fill={`url(#${uid}-amethyst-base)`} />
        <circle cx="32" cy="49.8" r="5.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
      </g>

      {/* Bold Diagonal Sculpted Coral Slash Bar */}
      <g className="orias-ch orias-ch-pop">
        <g key={`wo-slash-${animKey}`} className={active ? 'orias-ico-tilt-rock' : undefined}>
          <path d="M12.5 13.5 L51.5 52.5" stroke="#2A106B" strokeWidth="9.4" strokeLinecap="round" opacity="0.2" transform="translate(0 2)" />
          <path d="M12.5 12.6 L51.5 51.6" stroke={`url(#${uid}-coral-base)`} strokeWidth="7.8" strokeLinecap="round" transform="translate(0 2)" />
          <path d="M12.5 11 L51.5 50" stroke={`url(#${uid}-coral)`} strokeWidth="7.8" strokeLinecap="round" />
          <path d="M15.5 14 L34 32.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 16. BATTERY (Baterai — Charge Bars Pop & Spark Blooms on Hover) ==================== */
  battery: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={55.4} rx={22.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={31} cy={17} r={5} />
      </g>

      {/* Positive Terminal Cap on Right (Lavender) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`bat-cap-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="51.5" y="26.2" width="7.5" height="14.6" rx="3.7" fill={`url(#${uid}-lavender-base)`} />
          <rect x="51.5" y="24.2" width="7.5" height="14.6" rx="3.7" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        </g>
      </g>

      {/* Sculpted Outer Battery Casing (Amethyst Primary) */}
      <g key={`bat-body-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="5.5" y="18.6" width="48" height="31.2" rx="10.2" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="5.5" y="15.8" width="48" height="31.2" rx="10.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M13 19.2 H36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
        <rect x="10.2" y="20.6" width="38.6" height="21.6" rx="6.6" fill="#2A106B" opacity="0.26" />
        <rect x="10.2" y="20.2" width="38.6" height="21.6" rx="6.6" fill={`url(#${uid}-glass)`} opacity="0.72" />
      </g>

      {/* 3 Plump Glowing Charge Bars */}
      <g className="orias-ch orias-ch-pop">
        <g key={`bat-b1-${animKey}`} className={active ? 'orias-ico-bar-grow' : undefined}>
          <rect x="13.2" y="23.4" width="9.2" height="15.4" rx="4.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M16 26.4 V32" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>
      <g className="orias-ch orias-ch-pop" style={{ transitionDelay: '45ms' }}>
        <g key={`bat-b2-${animKey}`} className={active ? 'orias-ico-bar-grow' : undefined} style={active ? { animationDelay: '55ms' } : undefined}>
          <rect x="24.8" y="23.4" width="9.2" height="15.4" rx="4.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M27.6 26.4 V32" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>
      <g className="orias-ch orias-ch-lift" style={{ transitionDelay: '90ms' }}>
        <g key={`bat-b3-${animKey}`} className={active ? 'orias-ico-bar-grow' : undefined} style={active ? { animationDelay: '110ms' } : undefined}>
          <rect x="36.4" y="23.4" width="9.2" height="15.4" rx="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M39.2 26.4 V32" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.86" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 17. LOADER (Pemuat — Orbital Clay Bead Ring Spins 45deg on Hover!) ==================== */
  loader: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.6} />
      </g>

      <g className="orias-ch orias-ch-spin-45">
        <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
          <circle cx="32" cy="13.8" r="6.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="32" cy="12" r="6.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="30" cy="10.2" r="1.9" fill="#FFFFFF" opacity="0.85" />

          <circle cx="46.2" cy="19.6" r="5.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="46.2" cy="18" r="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="44.5" cy="16.4" r="1.6" fill="#FFFFFF" opacity="0.88" />

          <circle cx="52" cy="33.6" r="5.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="52" cy="32" r="5.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="50.4" cy="30.5" r="1.5" fill="#FFFFFF" opacity="0.8" />

          <circle cx="46.2" cy="47.6" r="5" fill={`url(#${uid}-ice-base)`} />
          <circle cx="46.2" cy="46.2" r="5" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="44.7" cy="44.8" r="1.4" fill="#FFFFFF" opacity="0.82" />

          <circle cx="32" cy="53.4" r="4.8" fill={`url(#${uid}-lavender-base)`} />
          <circle cx="32" cy="52" r="4.8" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

          <circle cx="17.8" cy="47.4" r="4.4" fill={`url(#${uid}-cream-base)`} />
          <circle cx="17.8" cy="46.2" r="4.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />

          <circle cx="12" cy="33.2" r="4.8" fill={`url(#${uid}-ice-base)`} />
          <circle cx="12" cy="32" r="4.8" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

          <circle cx="17.8" cy="19.6" r="5.6" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="17.8" cy="18" r="5.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="16.2" cy="16.4" r="1.6" fill="#FFFFFF" opacity="0.82" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 18. TABLE-GRID (Tabel — Header Lifts & Data Cells Spread Gently on Hover) ==================== */
  'table-grid': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.2} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={17} r={4.8} />
      </g>

      {/* Outer Table Frame (Lavender) */}
      <g key={`tg-frame-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="6.5" y="12.6" width="51" height="42.4" rx="11.2" fill={`url(#${uid}-lavender-base)`} />
        <rect x="6.5" y="9.8" width="51" height="42.4" rx="11.2" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
      </g>

      {/* Sculpted Table Header Row (Amethyst Primary, lifts on hover) */}
      <g className="orias-ch orias-ch-lift">
        <g key={`tg-hdr-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <rect x="10.2" y="14.2" width="43.6" height="11.2" rx="5.2" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="10.2" y="12.4" width="43.6" height="11.2" rx="5.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M15.5 15.2 H34" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
          <rect x="14.2" y="16.6" width="11.5" height="3.2" rx="1.6" fill={`url(#${uid}-gold)`} />
          <rect x="29.5" y="16.6" width="10.2" height="3.2" rx="1.6" fill={`url(#${uid}-cream)`} opacity="0.88" />
          <circle cx="46.8" cy="18.2" r="2.1" fill={`url(#${uid}-ice)`} />
        </g>
      </g>

      {/* Row 1 Left Cell (Cream) */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`tg-r1c1-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '40ms' } : undefined}>
          <rect x="10.5" y="28.2" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-cream-base)`} transform="translate(0 1)" />
          <rect x="10.5" y="27.4" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        </g>
      </g>

      {/* Row 1 Right Highlight Cell (Gold) */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`tg-r1c2-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '70ms' } : undefined}>
          <rect x="33.3" y="28.2" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
          <rect x="33.3" y="27.4" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M37.5 30.4 H45.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>

      {/* Row 2 Left Cell (Ice) */}
      <g className="orias-ch orias-ch-spread-bl">
        <g key={`tg-r2c1-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '95ms' } : undefined}>
          <rect x="10.5" y="40" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-ice-base)`} transform="translate(0 1)" />
          <rect x="10.5" y="39.2" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        </g>
      </g>

      {/* Row 2 Right Cell (Cream) */}
      <g className="orias-ch orias-ch-spread-br">
        <g key={`tg-r2c2-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '120ms' } : undefined}>
          <rect x="33.3" y="40" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-cream-base)`} transform="translate(0 1)" />
          <rect x="33.3" y="39.2" width="20.2" height="9.4" rx="4.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        </g>
      </g>
    </g>
  ),
};
