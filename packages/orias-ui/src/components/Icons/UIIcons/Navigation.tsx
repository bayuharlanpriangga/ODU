import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/** Mini 3D clay teardrop pin used as generative hover satellites for Lokasi (`map-pin`) */
function MiniClayPin({
  uid,
  grad,
  cx,
  cy,
  scale = 1,
}: {
  uid: string;
  grad: string;
  cx: number;
  cy: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <path
        d="M0 -11 C-5.8 -11 -10 -6.8 -10 -1.2 C-10 4.8 -3.6 9.6 -1.2 11.4 C-0.5 11.9 0.5 11.9 1.2 11.4 C3.6 9.6 10 4.8 10 -1.2 C10 -6.8 5.8 -11 0 -11 Z"
        fill={`url(#${uid}-${grad})`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.2"
      />
      <circle cx="0" cy="-1.6" r="3.4" fill={`url(#${uid}-cream)`} />
      <circle cx="-1" cy="-2.6" r="1" fill="#FFFFFF" opacity="0.9" />
    </g>
  );
}

/**
 * 22 Navigasi Icons (+ chevron-left/right) — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Rich generative storytelling (multi-pin bloom on Lokasi, 3-card fan on Folder,
 *   chimney puffs on Beranda, exploded bento on Dasbor, orbiting moons on Globe, echo trails on Arrows).
 * - CLICK ACTIVE: Hover immediately locks OFF (`data-orias-active="true"`), causing every bloomed
 *   satellite element to physically converge back into the unified, calm, focused Luminous Glacial Ice icon!
 */
export const NAVIGATION_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. HOME (Beranda — Chimney Puffs & Door Glow on Hover -> Settle on Click) ==================== */
  home: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={4.2} />

      {/* Cozy frosted clay smoke puffs blooming from chimney on idle-hover, converging back on click */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-smoke-1">
        <circle cx="46.5" cy="14" r="4.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-smoke-2">
        <circle cx="47.5" cy="12" r="3" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
        <g className="orias-ch orias-ch-lift">
          <rect x="42" y="13.5" width="9" height="16" rx="4" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.6)" />
          <rect x="42" y="12.5" width="9" height="15.5" rx="4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M44.4 15.4 V21.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.68" />
        </g>

        <path
          d="M12.5 31.5 L32 15.5 L51.5 31.5 V47.8 C51.5 52.8 47.4 56.5 42.4 56.5 H21.6 C16.6 56.5 12.5 52.8 12.5 47.8 Z"
          fill={`url(#${uid}-cream-base)`}
        />
        <path
          d="M12.5 29.8 L32 14 L51.5 29.8 V45.5 C51.5 50.5 47.4 54.2 42.4 54.2 H21.6 C16.6 54.2 12.5 50.5 12.5 45.5 Z"
          fill={`url(#${uid}-cream)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.3"
        />
        <path d="M12.5 31.4 L32 16 L51.5 31.4 V36.5 L32 21 L12.5 36.5 Z" fill="#2F1378" opacity="0.18" />

        <path
          d="M23.5 54.2 V41.2 C23.5 36.5 27.3 32.8 32 32.8 C36.7 32.8 40.5 36.5 40.5 41.2 V54.2 Z"
          fill="#3E1E8F"
          opacity="0.2"
        />
        <g className="orias-ch orias-ch-origin-bottom orias-ch-door">
          <g className={active ? 'orias-ico-home-door' : undefined}>
            <path
              d="M24.8 54.2 V41.8 C24.8 37.8 28 34.6 32 34.6 C36 34.6 39.2 37.8 39.2 41.8 V54.2 Z"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.2"
            />
            <path d="M27.4 42.2 C27.4 39.4 29.3 37.4 31.8 37.1" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.78" />
            <circle cx="35.6" cy="45.8" r="1.9" fill="#FFFDF5" />
          </g>
        </g>

        <circle cx="32" cy="27.2" r="4.1" fill="#3B1A8A" opacity="0.18" transform="translate(0 0.8)" />
        <circle cx="32" cy="26.8" r="3.9" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <circle cx="30.8" cy="25.6" r="1.3" fill="#FFFFFF" opacity="0.88" />

        <g className="orias-ch orias-ch-lift">
          <path
            d="M6.8 31.6 C5.1 33 5 35.6 6.5 37.3 C8 39 10.6 39.2 12.4 37.7 L32 21.8 L51.6 37.7 C53.4 39.2 56 39 57.5 37.3 C59 35.6 58.9 33 57.2 31.6 L36 13.8 C33.6 11.8 30.4 11.8 28 13.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M6.8 29.4 C5.1 30.8 5 33.4 6.5 35.1 C8 36.8 10.6 37 12.4 35.5 L32 19.6 L51.6 35.5 C53.4 37 56 36.8 57.5 35.1 C59 33.4 58.9 30.8 57.2 29.4 L36 11.6 C33.6 9.6 30.4 9.6 28 11.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M12.5 28.4 L28.2 15.4" stroke="#FFFFFF" strokeWidth="3.1" strokeLinecap="round" opacity="0.65" />
          <circle cx="10.2" cy="30.6" r="1.35" fill="#FFFFFF" opacity="0.72" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={53} cy={14.5} r={5.4} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 2. GRID (Dasbor — Radial Bento Explode on Hover -> Tight Snap on Click) ==================== */
  grid: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={20} cy={57.8} rx={11.5} ry={3.2} />
      <ClayShadow uid={uid} cx={44.5} cy={57.8} rx={11.5} ry={3.2} />

      <g className="orias-ch orias-ch-spread-tl">
        <g key={`tl-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <rect x="8" y="10.2" width="21.5" height="21.5" rx="8" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="8" y="7.8" width="21.5" height="21.5" rx="8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M13.5 12.2 H21.8" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      <g className="orias-ch orias-ch-spread-bl">
        <g key={`bl-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '55ms' } : undefined}>
          <circle cx="18.8" cy="46.4" r="10.8" fill={`url(#${uid}-ice-base)`} />
          <circle cx="18.8" cy="44.2" r="10.8" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M13.4 40 A7.2 7.2 0 0 1 19.2 35.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>

      <g className="orias-ch orias-ch-spread-br">
        <g key={`br-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '105ms' } : undefined}>
          <rect x="34.2" y="36.2" width="21.5" height="21.5" rx="8" fill={`url(#${uid}-lavender-base)`} />
          <rect x="34.2" y="33.8" width="21.5" height="21.5" rx="8" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <rect x="38.5" y="39.2" width="12.8" height="4.4" rx="2.2" fill={`url(#${uid}-amethyst)`} opacity="0.45" />
          <rect x="38.5" y="46.2" width="8.2" height="3.8" rx="1.9" fill={`url(#${uid}-cream)`} />
          <path d="M39.2 37.2 H48.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.88" />
        </g>
      </g>

      <g className="orias-ch orias-ch-spin-45">
        <g key={`tr-${animKey}`} className={active ? 'orias-ico-grid-diamond' : undefined} style={{ transformOrigin: '45px 19px' }}>
          <rect x="36.2" y="12" width="17.6" height="17.6" rx="5.8" transform="rotate(45 45 20.8)" fill={`url(#${uid}-gold-base)`} />
          <rect x="36.2" y="10" width="17.6" height="17.6" rx="5.8" transform="rotate(45 45 18.8)" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="42.8" cy="14.6" r="2.2" fill="#FFFFFF" opacity="0.84" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 3. COMPASS (Eksplorasi — Directional Sparks Orbit on Hover -> Lock North on Click) ==================== */
  compass: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={20} ry={4} />

      {/* Orbiting exploration waypoint sparkles blooming on hover, converging back on click */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={38} cy={22} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="24" cy="22" r="3.4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <rect x="27.2" y="5.5" width="9.6" height="6.8" rx="3.4" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.2)" />
      <rect x="27.2" y="4.5" width="9.6" height="6.8" rx="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

      <circle cx="32" cy="35.2" r="22.8" fill={`url(#${uid}-amethyst-base)`} />
      <circle cx="32" cy="32.4" r="22.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M16 21.8 A19 19 0 0 1 33.5 12" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.62" />

      <circle cx="32" cy="33" r="17.2" fill="#2A116B" opacity="0.22" />
      <circle cx="32" cy="32.4" r="16.6" fill={`url(#${uid}-cream)`} />
      <circle cx="32" cy="32.4" r="13.4" stroke={`url(#${uid}-amethyst)`} strokeWidth="1" strokeDasharray="2 3.5" opacity="0.26" />

      <circle cx="32" cy="18.6" r="1.9" fill={`url(#${uid}-coral)`} />
      <circle cx="32" cy="46.2" r="1.6" fill={`url(#${uid}-amethyst)`} opacity="0.45" />
      <circle cx="18.2" cy="32.4" r="1.6" fill={`url(#${uid}-amethyst)`} opacity="0.45" />
      <circle cx="45.8" cy="32.4" r="1.6" fill={`url(#${uid}-amethyst)`} opacity="0.45" />

      <g className="orias-ch orias-ch-needle">
        <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
          <path d="M43.2 23.2 L36 37.8 L21.4 45 L28.6 30.4 Z" fill="#2A116B" opacity="0.18" />
          <path d="M42.2 22.2 L35.4 35.8 L28.6 29 Z" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M21.8 42.6 L28.6 29 L35.4 35.8 Z" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="32" cy="33.2" r="4" fill="#2A116B" opacity="0.2" />
          <circle cx="32" cy="32.4" r="3.9" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="30.8" cy="31.2" r="1.25" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>

      <path d="M18.2 28.5 A14.8 14.8 0 0 1 42.4 22.4 C36.5 27.2 25.5 29.8 18.2 28.5 Z" fill={`url(#${uid}-dome)`} />
    </g>
  ),

  /* ==================== 4. SIDEBAR (Bilah Sisi — Rail Slides & Mini Card Peeks on Hover) ==================== */
  sidebar: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <rect x="34" y="18" width="14" height="10" rx="4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <rect x="6.5" y="13.5" width="51" height="40.5" rx="11.5" fill={`url(#${uid}-lavender-base)`} />
      <rect x="6.5" y="10.8" width="51" height="40.5" rx="11.5" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
      <path d="M16 14 H46" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />

      <g className="orias-ch orias-ch-nudge-right">
        <g key={animKey} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="11" y="15.8" width="15.8" height="33" rx="7.6" fill="#2E107A" opacity="0.18" />
          <rect x="10.2" y="14.4" width="15.8" height="33.2" rx="7.6" fill={`url(#${uid}-amethyst-base)`} transform="translate(0 1.2)" />
          <rect x="10.2" y="14.2" width="15.8" height="33" rx="7.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="13.8" y="20.4" width="8.6" height="4.2" rx="2.1" fill={`url(#${uid}-gold)`} />
          <rect x="13.8" y="28.2" width="8.6" height="3.6" rx="1.8" fill="#FFFFFF" opacity="0.82" />
          <rect x="13.8" y="35.4" width="6.2" height="3.6" rx="1.8" fill="#FFFFFF" opacity="0.52" />
        </g>
      </g>

      <g className="orias-ch orias-ch-lift">
        <rect x="29.8" y="18.6" width="23" height="10.4" rx="5" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.4)" />
        <rect x="29.8" y="18.2" width="23" height="10.2" rx="5" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        <path d="M33.8 21.4 H43.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.72" />
      </g>

      <rect x="29.8" y="33.4" width="15.2" height="9.2" rx="4.6" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.2)" />
      <rect x="29.8" y="32.8" width="15.2" height="9.2" rx="4.6" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      <g className="orias-ch orias-ch-pop">
        <circle cx="49.4" cy="38.2" r="3.8" fill={`url(#${uid}-gold-base)`} />
        <circle cx="49.4" cy="37.2" r="3.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
    </g>
  ),

  /* ==================== 5. MENU (Menu — Staggered Fan + Extra Option Dots on Hover) ==================== */
  menu: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-nudge-right">
        <g key={`m1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="8.5" y="14.2" width="47" height="10.2" rx="5.1" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="8.5" y="12" width="47" height="10.2" rx="5.1" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M14.5 15.5 H31" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        </g>
      </g>

      <g key={`m2-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '65ms' } : undefined}>
        <g className="orias-ch orias-ch-nudge-left">
          <rect x="8.5" y="28.6" width="33.5" height="10.2" rx="5.1" fill={`url(#${uid}-gold-base)`} />
          <rect x="8.5" y="26.4" width="33.5" height="10.2" rx="5.1" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M14.5 29.8 H26" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />
        </g>
        <g className="orias-ch orias-ch-lift">
          <circle cx="50.4" cy="33.2" r="5.2" fill={`url(#${uid}-coral-base)`} />
          <circle cx="50.4" cy="31.5" r="5.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="48.8" cy="29.9" r="1.6" fill="#FFFFFF" opacity="0.86" />
        </g>
      </g>

      <g className="orias-ch orias-ch-nudge-right" style={{ transitionDelay: '45ms' }}>
        <g key={`m3-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '130ms' } : undefined}>
          <rect x="8.5" y="43" width="47" height="10.2" rx="5.1" fill={`url(#${uid}-ice-base)`} />
          <rect x="8.5" y="40.8" width="47" height="10.2" rx="5.1" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M14.5 44.2 H31" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 6. LAYERS (Lapisan — Exploded 3D Isometric Stack + Corner Jewels on Hover) ==================== */
  layers: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.4} rx={20} ry={4} />

      {/* Floating side corner beads appear while slabs explode apart on hover, converge on click */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <circle cx="24" cy="26" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <circle cx="40" cy="24" r="3.4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g className="orias-ch orias-ch-sink">
        <g key={`l3-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <path d="M32 34.4 L54.2 45 C56.6 46.2 56.6 49 54.2 50.2 L34.8 59.4 C33 60.2 31 60.2 29.2 59.4 L9.8 50.2 C7.4 49 7.4 46.2 9.8 45 Z" fill={`url(#${uid}-ice-base)`} />
          <path d="M32 31.6 L54.2 42.2 C56.6 43.4 56.6 46.2 54.2 47.4 L34.8 56.6 C33 57.4 31 57.4 29.2 56.6 L9.8 47.4 C7.4 46.2 7.4 43.4 9.8 42.2 Z" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
        </g>
      </g>

      <g className="orias-ch orias-ch-pop">
        <g key={`l2-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path d="M32 23.6 L54.2 34.2 C56.6 35.4 56.6 38.2 54.2 39.4 L34.8 48.6 C33 49.4 31 49.4 29.2 48.6 L9.8 39.4 C7.4 38.2 7.4 35.4 9.8 34.2 Z" fill={`url(#${uid}-gold-base)`} />
          <path d="M32 20.8 L54.2 31.4 C56.6 32.6 56.6 35.4 54.2 36.6 L34.8 45.8 C33 46.6 31 46.6 29.2 45.8 L9.8 36.6 C7.4 35.4 7.4 32.6 9.8 31.4 Z" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
        </g>
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={`l1-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <path d="M32 11.4 L54.2 22 C56.6 23.2 56.6 26 54.2 27.2 L34.8 36.4 C33 37.2 31 37.2 29.2 36.4 L9.8 27.2 C7.4 26 7.4 23.2 9.8 22 Z" fill={`url(#${uid}-amethyst-base)`} />
          <path d="M32 8.4 L54.2 19 C56.6 20.2 56.6 23 54.2 24.2 L34.8 33.4 C33 34.2 31 34.2 29.2 33.4 L9.8 24.2 C7.4 23 7.4 20.2 9.8 19 Z" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M18 18.8 L30.6 12.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 7. FOLDER (Folder — 3 Fanned Files Peek Out on Hover -> Converge & Lock on Click!) ==================== */
  folder: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.8} rx={22} ry={4} />

      <path
        d="M8.5 18.8 C8.5 14 12.4 10.2 17.2 10.2 H25.2 C27.8 10.2 30.2 11.4 31.8 13.4 L34.2 16.6 H47.2 C51.6 16.6 55.2 20.2 55.2 24.6 V44.5 C55.2 49.4 51.2 53.4 46.2 53.4 H17.5 C12.5 53.4 8.5 49.4 8.5 44.5 Z"
        fill={`url(#${uid}-amethyst-base)`}
      />
      <path
        d="M8.5 17.8 C8.5 13.2 12.4 9.5 17.2 9.5 H25.2 C27.8 9.5 30.2 10.7 31.8 12.7 L34.2 15.8 H47.2 C51.6 15.8 55.2 19.4 55.2 23.8 V43 C55.2 48 51.2 52 46.2 52 H17.5 C12.5 52 8.5 48 8.5 43 Z"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.3"
      />

      {/* 3rd extra mint/ice file fans right on hover, tucks back cleanly on active click! */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <rect x="26" y="18" width="20" height="14" rx="4.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      {/* Gold card fans left-up & cream sheet peeks out on idle-hover */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <rect x="16" y="17.2" width="32" height="17" rx="5.2" fill={`url(#${uid}-gold)`} />
      </g>
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-files">
        <g key={`ff-${animKey}`} className={active ? 'orias-clay-folder-pop' : undefined}>
          <rect x="14.2" y="20.4" width="35.6" height="17.5" rx="5.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="19.5" y="23.8" width="14" height="3.2" rx="1.6" fill={`url(#${uid}-ice)`} opacity="0.85" />
          <rect x="19.5" y="29" width="21" height="2.4" rx="1.2" fill={`url(#${uid}-lavender)`} />
        </g>
      </g>

      {/* Frosted glass front pocket tilts open on hover, locks smoothly on click */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-flap">
        <g key={`fl-${animKey}`} className={active ? 'orias-clay-flap-tilt' : undefined}>
          <rect x="7" y="26.4" width="50" height="28.4" rx="10" fill={`url(#${uid}-amethyst-base)`} opacity="0.92" />
          <rect x="7" y="24" width="50" height="28.4" rx="10" fill={`url(#${uid}-glass-tint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.6" />
          <path d="M14.5 27.6 H36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.78" />
          <rect x="23.5" y="38.2" width="17" height="6.2" rx="3.1" fill="#2A106B" opacity="0.22" />
          <rect x="23.5" y="36.8" width="17" height="6.2" rx="3.1" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={14} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 8. FOLDER-OPEN (Folder Terbuka — Cards Fan Out Wide on Hover -> Tuck Together on Click) ==================== */
  'folder-open': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57} rx={22.5} ry={4} />

      <path
        d="M10 18.2 C10 13.8 13.6 10.2 18 10.2 H25.6 C28 10.2 30.2 11.4 31.7 13.3 L34 16.4 H46.4 C50.4 16.4 53.6 19.6 53.6 23.6 V42 H10 Z"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.3"
      />

      {/* 3rd fanned document blooms straight up between cards on idle-hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <rect x="21" y="16" width="22" height="15" rx="4.5" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <g key={`fo1-${animKey}`} className={active ? 'orias-clay-folder-pop' : undefined}>
          <rect x="15.5" y="17.6" width="33" height="19" rx="5.5" transform="rotate(-5 32 27)" fill={`url(#${uid}-gold)`} />
        </g>
      </g>
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-right">
        <g key={`fo2-${animKey}`} className={active ? 'orias-clay-folder-pop' : undefined} style={active ? { animationDelay: '60ms' } : undefined}>
          <rect x="16" y="19.6" width="32" height="19" rx="5.5" transform="rotate(3.5 32 29)" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="21" y="23.4" width="13.5" height="3" rx="1.5" transform="rotate(3.5 32 29)" fill={`url(#${uid}-ice)`} />
        </g>
      </g>

      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-flap">
        <g key={`fo3-${animKey}`} className={active ? 'orias-clay-flap-tilt' : undefined}>
          <path
            d="M6.2 33.4 C5.5 29.6 8.4 26.2 12.2 26.2 H51.8 C55.6 26.2 58.5 29.6 57.8 33.4 L54.4 49.4 C53.6 53.4 50 56.2 46 56.2 H18 C14 56.2 10.4 53.4 9.6 49.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M6.2 31.2 C5.5 27.4 8.4 24 12.2 24 H51.8 C55.6 24 58.5 27.4 57.8 31.2 L54.4 47.2 C53.6 51.2 50 54 46 54 H18 C14 54 10.4 51.2 9.6 47.2 Z"
            fill={`url(#${uid}-glass-tint)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.6"
          />
          <path d="M14.5 28 H37" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
          <rect x="24" y="37.6" width="16" height="5.4" rx="2.7" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 9. BOOKMARK (Markah — Twin Starlets Bloom Out on Hover -> Merge into 1 Star on Click) ==================== */
  bookmark: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.4} rx={15.5} ry={3.6} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={24} cy={22} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={40} cy={22} r={4.6} />
      </g>

      <g className="orias-ch orias-ch-sink">
        <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
          <path
            d="M15 18.6 C15 12.8 19.6 8.4 25.2 8.4 H38.8 C44.4 8.4 49 12.8 49 18.6 V52.4 C49 55.6 45.4 57.4 42.8 55.6 L34.2 49.4 C32.8 48.4 31.2 48.4 29.8 49.4 L21.2 55.6 C18.6 57.4 15 55.6 15 52.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M15 16.4 C15 10.8 19.6 6.4 25.2 6.4 H38.8 C44.4 6.4 49 10.8 49 16.4 V50.2 C49 53.4 45.4 55.2 42.8 53.4 L34.2 47.2 C32.8 46.2 31.2 46.2 29.8 47.2 L21.2 53.4 C18.6 55.2 15 53.4 15 50.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M20.4 14.5 V33" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.62" />
          <g className="orias-ch orias-ch-spin-45">
            <ClaySpark uid={uid} cx={32} cy={25.5} r={8.6} className={active ? 'orias-ico-pop-badge' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 10. MAP-PIN (Lokasi — Multiple Mini Pins Bloom Out on Hover -> Converge Back into 1 Pin on Click!) ==================== */
  'map-pin': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <g className="orias-ch orias-ch-ripple">
        <ellipse cx="32" cy="55.2" rx="19" ry="5" fill={`url(#${uid}-ice)`} opacity="0.24" />
        <ellipse cx="32" cy="55.2" rx="12" ry="3.2" fill={`url(#${uid}-amethyst)`} opacity="0.34" />
      </g>
      <ClayShadow uid={uid} cx={32} cy={55.8} rx={10} ry={2.6} />

      {/* 3 mini satellite location pins bloom out around main pin on idle-hover, then smoothly fly back & merge into center when clicked! */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <MiniClayPin uid={uid} grad="ice" cx={31} cy={31} scale={0.78} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <MiniClayPin uid={uid} grad="gold" cx={33} cy={31} scale={0.78} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <MiniClayPin uid={uid} grad="coral" cx={33} cy={24} scale={0.62} />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
          <path
            d="M32 8.8 C20.2 8.8 11.4 17.6 11.4 29 C11.4 41.2 24.4 51.4 29.4 55 C31 56.1 33 56.1 34.6 55 C39.6 51.4 52.6 41.2 52.6 29 C52.6 17.6 43.8 8.8 32 8.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 6.8 C20.2 6.8 11.4 15.6 11.4 27 C11.4 39.2 24.4 49.4 29.4 53 C31 54.1 33 54.1 34.6 53 C39.6 49.4 52.6 39.2 52.6 27 C52.6 15.6 43.8 6.8 32 6.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M17.8 23 C18.6 17 22.8 13 28 11.8" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.68" />
          <circle cx="32" cy="27.2" r="10.4" fill="#2A106B" opacity="0.28" />
          <g className="orias-ch orias-ch-pop">
            <g className={active ? 'orias-ico-pop-badge' : undefined}>
              <circle cx="32" cy="26.4" r="8.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
              <circle cx="32" cy="26.4" r="4.5" fill={`url(#${uid}-gold)`} />
              <circle cx="29.8" cy="24" r="1.7" fill="#FFFFFF" opacity="0.92" />
            </g>
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 11. GLOBE (Globe — Extra Mini Satellites Bloom on Hover -> Merge on Click) ==================== */
  globe: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={19.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3.6" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <ClaySpark uid={uid} cx={24} cy={38} r={4.2} />
      </g>

      <path
        d="M11 39.5 C6 33.5 13 22 26.5 16.5 C40 11 53.5 12.5 56 19.5"
        stroke={`url(#${uid}-lavender)`}
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.55"
      />

      <g className="orias-ch orias-ch-pop">
        <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
          <circle cx="32" cy="34" r="22.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="32" cy="31.8" r="22.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />

          <g transform="translate(1 1.6)" opacity="0.22">
            <path d="M17.2 20 C20.8 16 28.4 15.6 30.4 20.4 C32 24.6 26.6 27 25.6 31 C24.6 34.4 29.4 36.8 26.4 41.6 C23.8 45.4 17.4 42.8 15.5 38.4 C13.4 33.2 13.2 24.4 17.2 20 Z" fill="#1E0A52" />
            <path d="M36.8 21.5 C40.8 19.2 47.6 21 49.4 26.2 C51 31 48 38.4 43.2 40.2 C38.8 41.8 36.8 37.2 37.6 33.2 C38.4 29.4 33.6 23.6 36.8 21.5 Z" fill="#1E0A52" />
          </g>
          <path d="M17.2 20 C20.8 16 28.4 15.6 30.4 20.4 C32 24.6 26.6 27 25.6 31 C24.6 34.4 29.4 36.8 26.4 41.6 C23.8 45.4 17.4 42.8 15.5 38.4 C13.4 33.2 13.2 24.4 17.2 20 Z" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M36.8 21.5 C40.8 19.2 47.6 21 49.4 26.2 C51 31 48 38.4 43.2 40.2 C38.8 41.8 36.8 37.2 37.6 33.2 C38.4 29.4 33.6 23.6 36.8 21.5 Z" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <ellipse cx="35" cy="46.8" rx="6.8" ry="3.4" fill={`url(#${uid}-mint)`} opacity="0.92" />

          <path d="M14.8 26.2 A19 19 0 0 1 43.8 17 C36.5 23.6 23.8 27.6 14.8 26.2 Z" fill={`url(#${uid}-dome)`} />
          <path d="M16.4 21.6 A18.4 18.4 0 0 1 33.4 12" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      <path d="M56 19.5 C58.6 26.5 50 38 36.5 43.5 C23 49 13.5 45.5 11 39.5" stroke={`url(#${uid}-glass)`} strokeWidth="3.6" strokeLinecap="round" />

      <g className="orias-ch orias-ch-orbit">
        <g key={`sat-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="51.2" cy="15.8" r="5.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="51.2" cy="14.4" r="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="49.4" cy="12.6" r="1.7" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 12. LINK (Tautan — Pulls Apart with Energy Sparks on Hover -> Locks Tight on Click!) ==================== */
  link: ({ uid, active, animKey }) => (
    <g>
      <defs>
        <mask id={`${uid}-link-bl`}>
          <rect x="0" y="0" width="64" height="64" fill="white" />
          <rect x="15.8" y="36.2" width="15.2" height="8.8" rx="4.4" transform="rotate(-45 23.4 40.6)" fill="black" />
        </mask>
        <mask id={`${uid}-link-tr`}>
          <rect x="0" y="0" width="64" height="64" fill="white" />
          <rect x="33" y="19" width="15.2" height="8.8" rx="4.4" transform="rotate(-45 40.6 23.4)" fill="black" />
        </mask>
      </defs>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20} ry={3.8} />

      {/* Energy sparks jump out when chain links separate on idle-hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={28} cy={28} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <ClaySpark uid={uid} cx={36} cy={36} r={4.2} />
      </g>

      <g className="orias-ch orias-ch-link-bl">
        <g key={`lk1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <g mask={`url(#${uid}-link-bl)`}>
            <g transform="rotate(-45 23.4 40.6)">
              <rect x="8.6" y="32" width="29.6" height="20.6" rx="10.3" fill={`url(#${uid}-amethyst-base)`} />
              <rect x="8.6" y="30.2" width="29.6" height="20.6" rx="10.3" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
              <path d="M15.4 33.8 H27.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
            </g>
          </g>
        </g>
      </g>

      <g className="orias-ch orias-ch-link-tr">
        <g key={`lk2-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <g mask={`url(#${uid}-link-tr)`}>
            <g transform="rotate(-45 40.6 23.4)">
              <rect x="25.8" y="14.8" width="29.6" height="20.6" rx="10.3" fill={`url(#${uid}-ice-base)`} />
              <rect x="25.8" y="13" width="29.6" height="20.6" rx="10.3" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
              <path d="M32.6 16.6 H45" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.74" />
            </g>
          </g>
        </g>
      </g>

      <g className="orias-ch orias-ch-pop">
        <g key={`lk3-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <rect x="21.4" y="29.6" width="21.2" height="7.8" rx="3.9" transform="rotate(-45 32 33.5)" fill="#2A106B" opacity="0.22" />
          <rect x="21.4" y="28.1" width="21.2" height="7.8" rx="3.9" transform="rotate(-45 32 32)" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="29.6" cy="29.6" r="1.6" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. ARROW-CHAMFER (Buka Tautan — Trail Sparks Bloom Behind Launch) ==================== */
  'arrow-chamfer': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={29} cy={57.6} rx={20} ry={3.8} />

      <rect x="8.5" y="17.2" width="40.5" height="40.5" rx="12.5" fill={`url(#${uid}-lavender-base)`} />
      <rect x="8.5" y="14.6" width="40.5" height="40.5" rx="12.5" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
      <path d="M16.5 18.6 H29.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.88" />
      <rect x="15.2" y="25.8" width="22.8" height="22.8" rx="7.6" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={32} cy={22} r={4.6} />
      </g>

      <g className="orias-ch orias-ch-launch-ne">
        <g key={animKey} className={active ? 'orias-ico-launch-ne' : undefined}>
          <rect x="30.5" y="11" width="25" height="25" rx="8.8" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="30.5" y="8.6" width="25" height="25" rx="8.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M37 16.8 H47.6 V27.4 M47 17.4 L28 36.4" stroke="#2A106B" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.22" transform="translate(0 1.6)" />
          <path d="M37 16.8 H47.6 V27.4 M47 17.4 L28 36.4" stroke={`url(#${uid}-gold)`} strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M37.4 16.2 H46.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. ARROW-UP (Panah Atas — Echo Chevron Trail on Hover -> Merges on Click) ==================== */
  'arrow-up': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={19.5} ry={4} />

      <circle cx="32" cy="34.2" r="23.4" fill={`url(#${uid}-amethyst-base)`} />
      <circle cx="32" cy="31.4" r="23.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M16 20.8 A19.4 19.4 0 0 1 33.8 11.4" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.65" />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-u">
        <path d="M23.5 34 L32 25.5 L40.5 34" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g className="orias-ch orias-ch-nudge-up">
        <g key={animKey} className={active ? 'orias-ico-slide-up' : undefined}>
          <path d="M32 43.8 V21.4 M21.8 30.8 L32 20.6 L42.2 30.8" stroke="#2A106B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" transform="translate(0 2)" />
          <path d="M32 43.2 V20.8 M21.8 30.2 L32 20 L42.2 30.2" stroke={`url(#${uid}-gold)`} strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23.8 28.4 L31.2 21" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 15. ARROW-DOWN (Panah Bawah — Echo Chevron Trail on Hover) ==================== */
  'arrow-down': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={19.5} ry={4} />

      <circle cx="32" cy="34.2" r="23.4" fill={`url(#${uid}-amethyst-base)`} />
      <circle cx="32" cy="31.4" r="23.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <circle cx="32" cy="31.4" r="18.2" fill={`url(#${uid}-glass)`} opacity="0.18" />
      <path d="M16 20.8 A19.4 19.4 0 0 1 33.8 11.4" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.65" />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-d">
        <path d="M23.5 29 L32 37.5 L40.5 29" stroke={`url(#${uid}-gold)`} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g className="orias-ch orias-ch-nudge-down">
        <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
          <path d="M32 20.4 V42.8 M21.8 33.4 L32 43.6 L42.2 33.4" stroke="#2A106B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" transform="translate(0 2)" />
          <path d="M32 19.8 V42.2 M21.8 32.8 L32 43 L42.2 32.8" stroke={`url(#${uid}-cream)`} strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 16. ARROW-LEFT (Panah Kiri — Echo Chevron Trail on Hover) ==================== */
  'arrow-left': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={19.5} ry={4} />

      <circle cx="32" cy="34.2" r="23.4" fill={`url(#${uid}-lavender-base)`} />
      <circle cx="32" cy="31.4" r="23.4" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M16 20.8 A19.4 19.4 0 0 1 33.8 11.4" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.9" />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-l">
        <path d="M35 23 L26.5 31.4 L35 39.8" stroke={`url(#${uid}-gold)`} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g className="orias-ch orias-ch-nudge-left">
        <g key={animKey} className={active ? 'orias-ico-slide-left' : undefined}>
          <path d="M43.2 31.4 H21 M30.4 21.4 L20.4 31.4 L30.4 41.4" stroke="#2A106B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.16" transform="translate(0 1.8)" />
          <path d="M43.2 31.4 H21 M30.4 21.4 L20.4 31.4 L30.4 41.4" stroke={`url(#${uid}-amethyst)`} strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 17. ARROW-RIGHT (Panah Kanan — Echo Chevron Trail on Hover) ==================== */
  'arrow-right': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={19.5} ry={4} />

      <circle cx="32" cy="34.2" r="23.4" fill={`url(#${uid}-amethyst-base)`} />
      <circle cx="32" cy="31.4" r="23.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M16 20.8 A19.4 19.4 0 0 1 33.8 11.4" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.65" />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-r">
        <path d="M29 23 L37.5 31.4 L29 39.8" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g className="orias-ch orias-ch-nudge-right">
        <g key={animKey} className={active ? 'orias-ico-slide-right' : undefined}>
          <path d="M20.8 31.4 H43 M33.6 21.4 L43.6 31.4 L33.6 41.4" stroke="#2A106B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" transform="translate(0 2)" />
          <path d="M20.8 31.4 H43 M33.6 21.4 L43.6 31.4 L33.6 41.4" stroke={`url(#${uid}-gold)`} strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 18. CHEVRON-DOWN (Dropdown — Cascading Double Chevron on Hover) ==================== */
  'chevron-down': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />

      <rect x="9.5" y="11.6" width="45" height="45" rx="15" fill={`url(#${uid}-lavender-base)`} />
      <rect x="9.5" y="8.8" width="45" height="45" rx="15" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M19.5 13.4 H41" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-d">
        <path d="M22.5 28 L32 37.2 L41.5 28" stroke={`url(#${uid}-gold)`} strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g className="orias-ch orias-ch-nudge-down">
        <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
          <path d="M20.4 27.6 L32 39 L43.6 27.6" stroke="#2A106B" strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.18" transform="translate(0 1.8)" />
          <path d="M20.4 27.4 L32 38.8 L43.6 27.4" stroke={`url(#${uid}-amethyst)`} strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  ),

  /* ==================== HELPERS: CHEVRON-LEFT & CHEVRON-RIGHT ==================== */
  'chevron-left': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />
      <rect x="9.5" y="11.6" width="45" height="45" rx="15" fill={`url(#${uid}-lavender-base)`} />
      <rect x="9.5" y="8.8" width="45" height="45" rx="15" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M19.5 13.4 H41" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
      <g className="orias-ch orias-ch-nudge-left">
        <g key={animKey} className={active ? 'orias-ico-slide-left' : undefined}>
          <path d="M36.6 20 L25.2 31.4 L36.6 42.8" stroke={`url(#${uid}-amethyst)`} strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  ),

  'chevron-right': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />
      <rect x="9.5" y="11.6" width="45" height="45" rx="15" fill={`url(#${uid}-lavender-base)`} />
      <rect x="9.5" y="8.8" width="45" height="45" rx="15" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M19.5 13.4 H41" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
      <g className="orias-ch orias-ch-nudge-right">
        <g key={animKey} className={active ? 'orias-ico-slide-right' : undefined}>
          <path d="M27.4 20 L38.8 31.4 L27.4 42.8" stroke={`url(#${uid}-amethyst)`} strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 19. LAYOUT-TEMPLATE (Template — Modular Bento Explode on Hover) ==================== */
  'layout-template': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={22} ry={3.8} />

      <g className="orias-ch orias-ch-lift">
        <g key={`lt1-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <rect x="8" y="11" width="48" height="13.8" rx="6.4" fill={`url(#${uid}-gold-base)`} />
          <rect x="8" y="8.8" width="48" height="13.8" rx="6.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="15" cy="15.7" r="2.4" fill="#FFFFFF" opacity="0.92" />
          <circle cx="21.8" cy="15.7" r="2.4" fill="#FFFFFF" opacity="0.62" />
          <path d="M31 13 H49" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>

      <g className="orias-ch orias-ch-spread-bl">
        <g key={`lt2-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="8" y="29.2" width="17.6" height="26.8" rx="7.2" fill={`url(#${uid}-ice-base)`} />
          <rect x="8" y="26.8" width="17.6" height="26.8" rx="7.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M13 32.4 V43" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      <g className="orias-ch orias-ch-spread-br">
        <g key={`lt3-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined} style={active ? { animationDelay: '70ms' } : undefined}>
          <rect x="29.8" y="29.2" width="26.2" height="26.8" rx="7.6" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="29.8" y="26.8" width="26.2" height="26.8" rx="7.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <rect x="35.2" y="33.4" width="15.4" height="4.6" rx="2.3" fill="#FFFFFF" opacity="0.82" />
          <rect x="35.2" y="41.4" width="10.2" height="4.2" rx="2.1" fill={`url(#${uid}-gold)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 20. TABS-PRISM (Tab — Active Pill Glides & Preview Spark Pops on Hover) ==================== */
  'tabs-prism': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.8} rx={22} ry={3.8} />

      <rect x="7" y="13.2" width="50" height="17.4" rx="8.7" fill={`url(#${uid}-lavender-base)`} />
      <rect x="7" y="10.8" width="50" height="17.4" rx="8.7" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />

      <rect x="39.2" y="17.2" width="12.4" height="4.6" rx="2.3" fill={`url(#${uid}-gold)`} />

      <g className="orias-ch orias-ch-tab-glide">
        <g key={`tb1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="10.2" y="14.6" width="24.2" height="12.2" rx="6.1" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="10.2" y="13.2" width="24.2" height="12.2" rx="6.1" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M15.4 16.8 H25.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={`tb2-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <rect x="8.6" y="35.4" width="46.8" height="19.6" rx="8.2" fill={`url(#${uid}-cream-base)`} />
          <rect x="8.6" y="33" width="46.8" height="19.6" rx="8.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <rect x="15.2" y="39" width="21.6" height="4.6" rx="2.3" fill={`url(#${uid}-ice)`} />
          <rect x="15.2" y="46" width="13" height="3.2" rx="1.6" fill={`url(#${uid}-lavender)`} />
          <circle cx="46.2" cy="43.8" r="4.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="46.2" cy="42.6" r="4.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 21. DROPDOWN-PRISM (Menu Lipat — Extra Peeking Option Drops Down on Hover) ==================== */
  'dropdown-prism': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={22} ry={3.8} />

      {/* Extra 3rd menu pill drops out underneath on idle-hover, merges back on click */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-down">
        <rect x="13" y="44" width="38" height="8" rx="4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g key={`dd1-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="8.2" y="10.8" width="47.6" height="14.6" rx="7.3" fill={`url(#${uid}-gold-base)`} />
        <rect x="8.2" y="8.4" width="47.6" height="14.6" rx="7.3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <rect x="14.6" y="13.8" width="17" height="4" rx="2" fill="#FFFFFF" opacity="0.92" />
        <g className="orias-ch orias-ch-nudge-down">
          <path d="M41.8 14 L45.8 17.8 L49.8 14" stroke="#4C1D95" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      <g className="orias-ch orias-ch-origin-top orias-ch-sink">
        <g key={`dd2-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <rect x="8.2" y="30.2" width="47.6" height="26.2" rx="9.4" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="8.2" y="27.6" width="47.6" height="26.2" rx="9.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <rect x="13.8" y="33.4" width="36.4" height="7" rx="3.5" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="18.6" cy="36.9" r="1.9" fill={`url(#${uid}-ice)`} />
          <rect x="13.8" y="43.6" width="23.6" height="5.4" rx="2.7" fill="#FFFFFF" opacity="0.46" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 22. MODAL-PRISM (Modal — Floating Mini Badge Peeks Out on Hover -> Merges on Click) ==================== */
  'modal-prism': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <rect x="36" y="14" width="16" height="11" rx="4.5" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
          <rect x="7" y="13.8" width="50" height="40.6" rx="11.5" fill={`url(#${uid}-cream-base)`} />
          <rect x="7" y="11" width="50" height="40.6" rx="11.5" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />

          <path
            d="M7 22.5 C7 16.2 12.2 11 18.5 11 H45.5 C51.8 11 57 16.2 57 22.5 V26 H7 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <rect x="7" y="26" width="50" height="2.4" fill="#2A106B" opacity="0.14" />

          <circle cx="16.2" cy="18.6" r="2.8" fill={`url(#${uid}-coral)`} />
          <circle cx="24.4" cy="18.6" r="2.8" fill={`url(#${uid}-gold)`} />
          <path d="M33.5 18.4 H48.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.58" />

          <rect x="14.2" y="32.4" width="20.4" height="5.6" rx="2.8" fill={`url(#${uid}-ice)`} />
          <rect x="14.2" y="41.4" width="14.4" height="4.4" rx="2.2" fill={`url(#${uid}-lavender)`} />
          <g className="orias-ch orias-ch-spin-45">
            <ClaySpark uid={uid} cx={45.8} cy={39.4} r={7.6} className={active ? 'orias-ico-pop-badge' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),
};
