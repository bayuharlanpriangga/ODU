import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/**
 * 20 Official Action Icons (+ swap, sort helpers) — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Tactile storytelling (trash lid tilts open + paper peeks, search lens blooms
 *   discovery spark, copy cards slide apart, send plane launches NE with trail, sliders glide).
 * - CLICK ACTIVE: Hover locks OFF (`data-orias-active="true"`), causing every bloomed satellite
 *   to converge back smoothly into the unified Luminous Glacial Ice icon.
 */
export const ACTION_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. PLUS-CHAMFER (Tambah — Plus Spins & Twin Sparks Bloom on Hover) ==================== */
  'plus-chamfer': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={23} cy={22} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={22} r={4.8} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Chamfered octagon clay badge */}
        <path
          d="M21 10.6 H43 C44.6 10.6 46.1 11.2 47.2 12.4 L54.6 19.8 C55.8 20.9 56.4 22.4 56.4 24 V44 C56.4 45.6 55.8 47.1 54.6 48.2 L47.2 55.6 C46.1 56.8 44.6 57.4 43 57.4 H21 C19.4 57.4 17.9 56.8 16.8 55.6 L9.4 48.2 C8.2 47.1 7.6 45.6 7.6 44 V24 C7.6 22.4 8.2 20.9 9.4 19.8 L16.8 12.4 C17.9 11.2 19.4 10.6 21 10.6 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M21 8 H43 C44.6 8 46.1 8.6 47.2 9.8 L54.6 17.2 C55.8 18.3 56.4 19.8 56.4 21.4 V41.4 C56.4 43 55.8 44.5 54.6 45.6 L47.2 53 C46.1 54.2 44.6 54.8 43 54.8 H21 C19.4 54.8 17.9 54.2 16.8 53 L9.4 45.6 C8.2 44.5 7.6 43 7.6 41.4 V21.4 C7.6 19.8 8.2 18.3 9.4 17.2 L16.8 9.8 C17.9 8.6 19.4 8 21 8 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        {/* Subtle frosted inner bevel */}
        <path
          d="M22.8 13.6 H41.2 L50.8 23.2 V39.6 L41.2 49.2 H22.8 L13.2 39.6 V23.2 Z"
          fill={`url(#${uid}-glass)`}
          opacity="0.22"
        />
        <path d="M22 11.4 H39" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

        {/* Sculpted 3D Plus */}
        <g className="orias-ch orias-ch-spin-45">
          <rect x="27.2" y="20.4" width="9.6" height="25.2" rx="4.8" fill="#2A106B" opacity="0.22" />
          <rect x="19.4" y="28.2" width="25.2" height="9.6" rx="4.8" fill="#2A106B" opacity="0.22" />
          <rect x="27.2" y="18.8" width="9.6" height="25.2" rx="4.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="19.4" y="26.6" width="25.2" height="9.6" rx="4.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="32" cy="31.4" r="4.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="30.6" cy="30" r="1.4" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 2. MINUS (Kurang — Pill Expands & Flanking Beads Pop on Hover) ==================== */
  minus: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={52.6} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <circle cx="24" cy="30" r="3.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <circle cx="40" cy="30" r="3.6" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g className="orias-ch orias-ch-pop">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Soft frosted lavender backing pad */}
          <rect x="8.5" y="21.8" width="47" height="24.4" rx="12.2" fill={`url(#${uid}-lavender-base)`} />
          <rect x="8.5" y="19.4" width="47" height="24.4" rx="12.2" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />

          {/* Bold sculpted amethyst minus bar */}
          <rect x="13.5" y="26.8" width="37" height="12.6" rx="6.3" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="13.5" y="24.6" width="37" height="12.6" rx="6.3" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M19.5 28.4 H37.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />

          {/* Gold tactile center accent bead */}
          <circle cx="43.2" cy="30.9" r="3.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <circle cx="42.2" cy="29.9" r="1" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 3. CLOSE (Tutup — Interlocking Clay Cross Arms Twist & Sparks Pop on Hover) ==================== */
  close: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57} rx={18} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="24" cy="22" r="3.4" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="40" cy="22" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
        <g className="orias-ch orias-ch-spin-45">
          {/* Back diagonal bar (\) */}
          <g transform="rotate(45 32 32)">
            <rect x="25.2" y="10.2" width="13.6" height="46.4" rx="6.8" fill={`url(#${uid}-amethyst-base)`} />
            <rect x="25.2" y="8" width="13.6" height="46.4" rx="6.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
            <path d="M29.4 13.8 V24.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
          </g>

          {/* Soft cast shadow where front bar crosses back bar */}
          <circle cx="32" cy="33.4" r="9.4" fill="#2A106B" opacity="0.2" />

          {/* Front diagonal bar (/) */}
          <g transform="rotate(-45 32 32)">
            <rect x="25.2" y="10.2" width="13.6" height="46.4" rx="6.8" fill={`url(#${uid}-amethyst-base)`} />
            <rect x="25.2" y="8" width="13.6" height="46.4" rx="6.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
            <path d="M29.4 13.8 V28.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
          </g>

          {/* Center coral-rose sculpted jewel clasp */}
          <circle cx="32" cy="32.4" r="5.2" fill={`url(#${uid}-coral-base)`} />
          <circle cx="32" cy="31.2" r="5.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="30.5" cy="29.7" r="1.6" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 4. CHECK (Selesai — Plump 3D Ribbon Lifts & Celebration Sparks Bloom on Hover) ==================== */
  check: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={40} cy={20} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3.6" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Soft frosted circular cushion backdrop */}
          <circle cx="32" cy="34.2" r="22.5" fill={`url(#${uid}-lavender-base)`} opacity="0.7" />
          <circle cx="32" cy="32" r="22.5" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <circle cx="32" cy="32" r="17.5" fill={`url(#${uid}-glass)`} opacity="0.52" />

          {/* Bold sculpted 3D clay checkmark */}
          <path
            d="M16.5 34.4 L26.2 44.2 C27.8 45.8 30.4 45.8 32 44.2 L51.4 23.4 C53.4 21.3 53.3 18 51.2 16 C49.1 14 45.8 14.1 43.8 16.2 L29 32.1 L24 27.1 C22 25.1 18.7 25.1 16.7 27.1 C14.6 29.1 14.5 32.4 16.5 34.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.4)"
          />
          <path
            d="M16.5 34.4 L26.2 44.2 C27.8 45.8 30.4 45.8 32 44.2 L51.4 23.4 C53.4 21.3 53.3 18 51.2 16 C49.1 14 45.8 14.1 43.8 16.2 L29 32.1 L24 27.1 C22 25.1 18.7 25.1 16.7 27.1 C14.6 29.1 14.5 32.4 16.5 34.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M46.5 19.6 L33.4 33.6" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />

          {/* Mint-emerald confirmation bead */}
          <g className="orias-ch orias-ch-pop">
            <circle cx="48.5" cy="45.6" r="5.6" fill={`url(#${uid}-mint-base)`} />
            <circle cx="48.5" cy="44.2" r="5.6" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
            <circle cx="46.8" cy="42.5" r="1.7" fill="#FFFFFF" opacity="0.9" />
          </g>
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={12.5} r={5.4} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 5. EDIT (Ubah — Sculpted Clay Pencil Launches & Ink Spark Blooms on Hover) ==================== */
  edit: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.4} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={22} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <circle cx="24" cy="46" r="3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Bottom sculpted writing baseline pill */}
      <rect x="10" y="49.8" width="44" height="6.8" rx="3.4" fill={`url(#${uid}-lavender-base)`} />
      <rect x="10" y="48" width="44" height="6.8" rx="3.4" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
      <rect x="26" y="49.4" width="22" height="3.4" rx="1.7" fill={`url(#${uid}-ice)`} opacity="0.6" />

      {/* Diagonal 3D clay pencil */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
          {/* Pencil cast shadow on writing line */}
          <ellipse cx="18.5" cy="49.2" rx="6" ry="2.2" fill="#2A106B" opacity="0.2" />

          <g transform="rotate(45 33 28)">
            {/* Extruded base */}
            <rect x="26.2" y="6" width="14.4" height="36" rx="5.5" fill={`url(#${uid}-amethyst-base)`} transform="translate(1.4 1.6)" />

            {/* Coral eraser cap */}
            <rect x="26.2" y="4.5" width="14.4" height="10.5" rx="5.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
            <path d="M29.4 7.4 V10.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />

            {/* Gold metallic collar */}
            <rect x="25.8" y="12.5" width="15.2" height="6.2" rx="2.6" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
            <rect x="25.8" y="12" width="15.2" height="6.2" rx="2.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

            {/* Main amethyst shaft */}
            <rect x="26.2" y="17.2" width="14.4" height="23.5" rx="3.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            <path d="M29.6 20.5 V36.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />

            {/* Cream wood cone tip */}
            <path
              d="M26.6 39.8 H40.2 L35.4 51.2 C34.5 53.1 32.3 53.1 31.4 51.2 Z"
              fill={`url(#${uid}-cream)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.2"
            />
            {/* Amethyst lead nib */}
            <path d="M30.7 47.4 H36.1 L34.4 51.4 C33.9 52.5 32.9 52.5 32.4 51.4 Z" fill={`url(#${uid}-amethyst)`} />
          </g>
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={51} cy={13} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 6. TRASH (Hapus — Lid Tilts Open & Paper/Spark Peeks Out on Hover) ==================== */
  trash: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={18} ry={3.8} />

      {/* Crumpled paper & sparkle peek out when lid opens on hover, tuck back on click */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <rect x="23" y="21" width="18" height="14" rx="4.5" transform="rotate(-8 32 28)" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={38} cy={22} r={4.4} />
      </g>

      {/* Main tapered 3D clay bin body */}
      <g key={`tb-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M14.8 22.8 H49.2 L46.6 49.4 C46.1 53.8 42.4 57 38 57 H26 C21.6 57 17.9 53.8 17.4 49.4 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M14.8 20.6 H49.2 L46.6 47.2 C46.1 51.6 42.4 54.8 38 54.8 H26 C21.6 54.8 17.9 51.6 17.4 47.2 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        {/* Cast shadow under lid */}
        <path d="M15.2 21.8 H48.8 L48.2 27.6 H15.8 Z" fill="#2A106B" opacity="0.22" />

        {/* Frosted clay vertical ribs */}
        <rect x="21.5" y="29" width="4.6" height="19.2" rx="2.3" fill={`url(#${uid}-glass)`} opacity="0.72" />
        <rect x="29.7" y="29" width="4.6" height="19.2" rx="2.3" fill={`url(#${uid}-glass)`} opacity="0.86" />
        <rect x="37.9" y="29" width="4.6" height="19.2" rx="2.3" fill={`url(#${uid}-glass)`} opacity="0.72" />
        <path d="M19.2 27.5 L20.5 44" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />
      </g>

      {/* Hinged sculpted lid + coral/gold handle */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <g key={`tl-${animKey}`} className={active ? 'orias-ico-lid-open' : undefined}>
          {/* Gold handle arch */}
          <rect x="25.2" y="8.8" width="13.6" height="8" rx="4" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.2)" />
          <rect x="25.2" y="8" width="13.6" height="8" rx="4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <rect x="28.6" y="11" width="6.8" height="3.2" rx="1.6" fill="#2A106B" opacity="0.22" />

          {/* Coral-accented lid rim */}
          <rect x="10.2" y="16.2" width="43.6" height="8.6" rx="4.3" fill={`url(#${uid}-coral-base)`} />
          <rect x="10.2" y="14.2" width="43.6" height="8.6" rx="4.3" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M15.8 17.2 H33" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 7. COPY (Salin — Front Frosted Card Slides & Mini Copy Chip Pops on Hover) ==================== */
  copy: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={33} cy={57.6} rx={20} ry={3.8} />

      {/* Mini copy chip blooms top-right on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <rect x="34" y="18" width="13" height="10" rx="3.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      {/* Back solid Amethyst clay card */}
      <g className="orias-ch orias-ch-link-bl">
        <g key={`cb-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <rect x="10" y="10.6" width="32" height="38" rx="9" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="10" y="8.2" width="32" height="38" rx="9" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M16 12.6 H29" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      {/* Front frosted cream clay card */}
      <g className="orias-ch orias-ch-link-tr">
        <g key={`cf-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="21" y="18.6" width="33" height="38.4" rx="9.2" fill="#2A106B" opacity="0.18" transform="translate(-1.5 1.2)" />
          <rect x="21" y="18.4" width="33" height="38.2" rx="9.2" fill={`url(#${uid}-cream-base)`} />
          <rect x="21" y="16" width="33" height="38.2" rx="9.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          {/* Frosted glass glaze */}
          <rect x="21" y="16" width="33" height="38.2" rx="9.2" fill={`url(#${uid}-glass)`} opacity="0.45" />
          <path d="M27.2 20.2 H42" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />

          {/* Text content bars */}
          <rect x="27.2" y="26.5" width="20.5" height="4.8" rx="2.4" fill={`url(#${uid}-ice)`} />
          <rect x="27.2" y="34.8" width="20.5" height="4.2" rx="2.1" fill={`url(#${uid}-lavender)`} />
          <rect x="27.2" y="42.4" width="13.5" height="4.2" rx="2.1" fill={`url(#${uid}-gold)`} />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13.5} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 8. DOWNLOAD (Unduh — Arrow Nudges Down + Echo Chevron Trails on Hover) ==================== */
  download: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={3.8} />

      {/* Echo trail above arrow on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-d">
        <path
          d="M23 18 L32 26 L41 18"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <circle cx="40" cy="40" r="3.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Bottom sculpted receiving dock */}
      <g key={`dd-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M10 38.6 C10 35.8 12.2 33.6 15 33.6 C17.8 33.6 20 35.8 20 38.6 V44.8 H44 V38.6 C44 35.8 46.2 33.6 49 33.6 C51.8 33.6 54 35.8 54 38.6 V46.4 C54 51.8 49.6 56.2 44.2 56.2 H19.8 C14.4 56.2 10 51.8 10 46.4 Z"
          fill={`url(#${uid}-lavender-base)`}
        />
        <path
          d="M10 36.4 C10 33.6 12.2 31.4 15 31.4 C17.8 31.4 20 33.6 20 36.4 V42.6 H44 V36.4 C44 33.6 46.2 31.4 49 31.4 C51.8 31.4 54 33.6 54 36.4 V44.2 C54 49.6 49.6 54 44.2 54 H19.8 C14.4 54 10 49.6 10 44.2 Z"
          fill={`url(#${uid}-lavender)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <rect x="23.5" y="45.8" width="17" height="4" rx="2" fill={`url(#${uid}-ice)`} opacity="0.72" />
      </g>

      {/* Downward plump Amethyst arrow */}
      <g className="orias-ch orias-ch-nudge-down">
        <g key={`da-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <path
            d="M27.2 10.6 C27.2 8.2 29.3 6.2 32 6.2 C34.7 6.2 36.8 8.2 36.8 10.6 V26.6 H42.6 C45.4 26.6 46.9 29.9 45 32 L34.7 42.4 C33.2 43.9 30.8 43.9 29.3 42.4 L19 32 C17.1 29.9 18.6 26.6 21.4 26.6 H27.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.4)"
          />
          <path
            d="M27.2 10.6 C27.2 8.2 29.3 6.2 32 6.2 C34.7 6.2 36.8 8.2 36.8 10.6 V26.6 H42.6 C45.4 26.6 46.9 29.9 45 32 L34.7 42.4 C33.2 43.9 30.8 43.9 29.3 42.4 L19 32 C17.1 29.9 18.6 26.6 21.4 26.6 H27.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M30.2 11.4 V24.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
          <circle cx="32" cy="11.4" r="3" fill={`url(#${uid}-gold)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 9. UPLOAD (Unggah — Arrow Nudges Up + Cloud Spark Blooms on Hover) ==================== */
  upload: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-u">
        <path
          d="M23 30 L32 22 L41 30"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={39} cy={20} r={4.6} />
      </g>

      {/* Bottom sculpted launch dock */}
      <g key={`ud-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M10 38.6 C10 35.8 12.2 33.6 15 33.6 C17.8 33.6 20 35.8 20 38.6 V44.8 H44 V38.6 C44 35.8 46.2 33.6 49 33.6 C51.8 33.6 54 35.8 54 38.6 V46.4 C54 51.8 49.6 56.2 44.2 56.2 H19.8 C14.4 56.2 10 51.8 10 46.4 Z"
          fill={`url(#${uid}-lavender-base)`}
        />
        <path
          d="M10 36.4 C10 33.6 12.2 31.4 15 31.4 C17.8 31.4 20 33.6 20 36.4 V42.6 H44 V36.4 C44 33.6 46.2 31.4 49 31.4 C51.8 31.4 54 33.6 54 36.4 V44.2 C54 49.6 49.6 54 44.2 54 H19.8 C14.4 54 10 49.6 10 44.2 Z"
          fill={`url(#${uid}-lavender)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <rect x="23.5" y="45.8" width="17" height="4" rx="2" fill={`url(#${uid}-gold)`} opacity="0.82" />
      </g>

      {/* Upward plump Amethyst arrow */}
      <g className="orias-ch orias-ch-nudge-up">
        <g key={`ua-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <path
            d="M27.2 39 C27.2 41.4 29.3 43.4 32 43.4 C34.7 43.4 36.8 41.4 36.8 39 V24.4 H42.6 C45.4 24.4 46.9 21.1 45 19 L34.7 8.6 C33.2 7.1 30.8 7.1 29.3 8.6 L19 19 C17.1 21.1 18.6 24.4 21.4 24.4 H27.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.4)"
          />
          <path
            d="M27.2 39 C27.2 41.4 29.3 43.4 32 43.4 C34.7 43.4 36.8 41.4 36.8 39 V24.4 H42.6 C45.4 24.4 46.9 21.1 45 19 L34.7 8.6 C33.2 7.1 30.8 7.1 29.3 8.6 L19 19 C17.1 21.1 18.6 24.4 21.4 24.4 H27.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M25.4 18.2 L31.2 12.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 10. SHARE (Bagikan — 3 Clay Orbs Spread & Signal Spark Blooms on Hover) ==================== */
  share: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={20} r={4.6} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-wave-pulse' : undefined}>
        {/* Connecting glossy clay struts */}
        <path
          d="M19.5 32.8 L44.5 19.6 M19.5 34.4 L44.5 47.6"
          fill="none"
          stroke={`url(#${uid}-lavender-base)`}
          strokeWidth="6.4"
          strokeLinecap="round"
        />
        <path
          d="M19.5 31.4 L44.5 18.2 M19.5 33 L44.5 46.2"
          fill="none"
          stroke={`url(#${uid}-lavender)`}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M24 29 L38 21.6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Left primary Amethyst hub orb */}
        <g className="orias-ch orias-ch-nudge-left">
          <circle cx="17.5" cy="34.2" r="10.2" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="17.5" cy="32" r="10.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M12.2 28.4 A6.8 6.8 0 0 1 18.5 24.4" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.74" />
        </g>

        {/* Top-right Gold node orb */}
        <g className="orias-ch orias-ch-link-tr">
          <circle cx="45.5" cy="19.6" r="9.4" fill={`url(#${uid}-gold-base)`} />
          <circle cx="45.5" cy="17.4" r="9.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <circle cx="42.5" cy="14.2" r="2.4" fill="#FFFFFF" opacity="0.86" />
        </g>

        {/* Bottom-right Ice node orb */}
        <g className="orias-ch orias-ch-spread-br">
          <circle cx="45.5" cy="48.4" r="9.4" fill={`url(#${uid}-ice-base)`} />
          <circle cx="45.5" cy="46.2" r="9.4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <circle cx="42.5" cy="43" r="2.4" fill="#FFFFFF" opacity="0.84" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 11. SEND (Kirim — Origami Clay Plane Launches NE + Trail Spark on Hover) ==================== */
  send: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={30} cy={56.6} rx={19} ry={3.8} />

      {/* Exhaust trail spark & puff appear behind tail on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <ClaySpark uid={uid} cx={28} cy={38} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-smoke-1">
        <circle cx="17" cy="46" r="3.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g className="orias-ch orias-ch-launch-ne">
        <g key={animKey} className={active ? 'orias-ico-launch-ne' : undefined}>
          {/* Extruded base shadow plane */}
          <path
            d="M54.6 12.6 C56.4 12 58 13.7 57.3 15.5 L42.4 53.6 C41.4 56 38 56 36.9 53.6 L30.4 39.2 L15.4 33.4 C12.8 32.4 12.9 28.7 15.5 27.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.6)"
          />

          {/* Main upper Amethyst origami wing */}
          <path
            d="M54.6 11.2 C56.4 10.6 58 12.3 57.3 14.1 L42.4 52.2 C41.4 54.6 38 54.6 36.9 52.2 L30.4 37.8 L15.4 32 C12.8 31 12.9 27.3 15.5 26.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />

          {/* Sculpted lower frosted/lavender inner fold wing */}
          <path
            d="M55.6 12.4 L30.4 37.8 L36.9 52.2 C38 54.6 41.4 54.6 42.4 52.2 L57.1 14.5 C57.5 13.4 56.7 12.2 55.6 12.4 Z"
            fill={`url(#${uid}-lavender)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />

          {/* Golden center fold accent fin */}
          <path
            d="M54.2 13.8 L27.6 36.4 L31.2 44.2 L35.2 38.6 Z"
            fill={`url(#${uid}-gold)`}
            opacity="0.92"
          />

          {/* Crisp specular highlight along leading edge */}
          <path d="M21 27.6 L46.8 17.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={16} cy={46} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 12. SEARCH (Cari — Frosted Lens Shifts & Golden Discovery Spark Blooms on Hover) ==================== */
  search: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={57.6} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={37} cy={22} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="22" cy="22" r="3" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
          {/* Sculpted 3D diagonal handle */}
          <g transform="rotate(45 47 47)">
            <rect x="42.4" y="34.2" width="10.2" height="24.2" rx="5.1" fill={`url(#${uid}-amethyst-base)`} transform="translate(1.2 1.6)" />
            <rect x="42.4" y="33.4" width="10.2" height="24.2" rx="5.1" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            {/* Gold grip ring */}
            <rect x="42" y="37.5" width="11" height="5.4" rx="2.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
            <path d="M45.4 45.2 V53" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
          </g>

          {/* Outer chunky Amethyst lens bezel */}
          <circle cx="27.5" cy="30" r="19.5" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="27.5" cy="27.5" r="19.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
          <path d="M13.6 18.8 A16.2 16.2 0 0 1 28.5 10.6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

          {/* Inner cast shadow + translucent frosted glass lens */}
          <circle cx="27.5" cy="28.2" r="13.8" fill="#2A106B" opacity="0.22" />
          <circle cx="27.5" cy="27.5" r="13.2" fill={`url(#${uid}-cream)`} opacity="0.88" />
          <circle cx="27.5" cy="27.5" r="13.2" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

          {/* Diagonal dome sheen + tiny golden glint */}
          <path d="M17.2 24.4 A11.2 11.2 0 0 1 35.8 20.2 C31.2 24.2 22.8 26.2 17.2 24.4 Z" fill={`url(#${uid}-dome)`} />
          <circle cx="22.4" cy="22.2" r="2.6" fill="#FFFFFF" opacity="0.88" />
          <circle cx="32.6" cy="32.2" r="1.8" fill={`url(#${uid}-gold)`} opacity="0.85" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={49} cy={13.5} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 13. SLIDERS (Pengaturan — 3 Tactile Knobs Glide in Opposite Directions on Hover) ==================== */
  sliders: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.4} rx={21} ry={3.8} />

      {/* Row 1 track + Amethyst knob */}
      <rect x="8" y="15.8" width="48" height="6.8" rx="3.4" fill={`url(#${uid}-lavender-base)`} />
      <rect x="8" y="14.2" width="48" height="6.8" rx="3.4" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`s1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <circle cx="22.5" cy="19.2" r="7.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="22.5" cy="17.4" r="7.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="20.2" cy="15.1" r="2.1" fill="#FFFFFF" opacity="0.82" />
        </g>
      </g>

      {/* Row 2 track + Gold knob */}
      <rect x="8" y="30.6" width="48" height="6.8" rx="3.4" fill={`url(#${uid}-lavender-base)`} />
      <rect x="8" y="29" width="48" height="6.8" rx="3.4" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`s2-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined} style={active ? { animationDelay: '65ms' } : undefined}>
          <circle cx="42" cy="34" r="7.4" fill={`url(#${uid}-gold-base)`} />
          <circle cx="42" cy="32.2" r="7.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="39.7" cy="29.9" r="2.1" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      {/* Row 3 track + Ice knob */}
      <rect x="8" y="45.4" width="48" height="6.8" rx="3.4" fill={`url(#${uid}-lavender-base)`} />
      <rect x="8" y="43.8" width="48" height="6.8" rx="3.4" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      <g className="orias-ch orias-ch-nudge-right" style={{ transitionDelay: '40ms' }}>
        <g key={`s3-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '130ms' } : undefined}>
          <circle cx="26" cy="48.8" r="7.4" fill={`url(#${uid}-ice-base)`} />
          <circle cx="26" cy="47" r="7.4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="23.7" cy="44.7" r="2.1" fill="#FFFFFF" opacity="0.86" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. FILTER (Saring — Funnel Lifts + Golden Input & Mint Output Droplet on Hover) ==================== */
  filter: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={15} ry={3.4} />

      {/* Input orb enters top & pure mint drop emerges bottom on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <circle cx="32" cy="18" r="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-down">
        <circle cx="32" cy="48" r="3.6" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Sculpted 3D Amethyst funnel body */}
          <path
            d="M11 16.4 C8.8 16.4 7.7 19.1 9.2 20.8 L25.6 38.2 V51.2 C25.6 53.6 27.9 55.2 30.1 54.4 L36.6 51.8 C37.8 51.3 38.4 50.1 38.4 48.8 V38.2 L54.8 20.8 C56.3 19.1 55.2 16.4 53 16.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.4)"
          />
          <path
            d="M11 15.2 C8.8 15.2 7.7 17.9 9.2 19.6 L25.6 37 V50 C25.6 52.4 27.9 54 30.1 53.2 L36.6 50.6 C37.8 50.1 38.4 48.9 38.4 47.6 V37 L54.8 19.6 C56.3 17.9 55.2 15.2 53 15.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />

          {/* Top frosted glass funnel rim oval */}
          <ellipse cx="32" cy="15.8" rx="23.2" ry="6.2" fill={`url(#${uid}-lavender-base)`} transform="translate(0 1.4)" />
          <ellipse cx="32" cy="14.6" rx="23.2" ry="6.2" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <ellipse cx="32" cy="14.6" rx="16.8" ry="3.4" fill="#2A106B" opacity="0.22" />

          {/* Glossy side specular */}
          <path d="M16.5 23.4 L26 33.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.66" />
          <circle cx="32" cy="14.2" r="2.8" fill={`url(#${uid}-gold)`} />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={51} cy={12} r={4.8} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 15. REFRESH (Muat Ulang — Twin Clay Cycle Arcs Rotate on Hover -> Snap Spin on Click) ==================== */
  refresh: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={22} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={22} r={4.4} />
      </g>

      <g className="orias-ch orias-ch-spin-45">
        <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
          {/* Top-right Amethyst cycle arc + arrow */}
          <g transform="translate(0 2.2)">
            <path
              d="M14.2 28.4 A18.2 18.2 0 0 1 46.8 20.6"
              fill="none"
              stroke={`url(#${uid}-amethyst-base)`}
              strokeWidth="9.2"
              strokeLinecap="round"
            />
            <path d="M40.5 22.8 L51.4 25 L50.8 13.8 Z" fill={`url(#${uid}-amethyst-base)`} strokeLinejoin="round" stroke={`url(#${uid}-amethyst-base)`} strokeWidth="3" />
          </g>
          <path
            d="M14.2 28.4 A18.2 18.2 0 0 1 46.8 20.6"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="9.2"
            strokeLinecap="round"
          />
          <path
            d="M40.5 22.8 L51.4 25 L50.8 13.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M18.6 20 A15.5 15.5 0 0 1 35 14" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />

          {/* Bottom-left Ice cycle arc + arrow */}
          <g transform="translate(0 2.2)">
            <path
              d="M49.8 35.6 A18.2 18.2 0 0 1 17.2 43.4"
              fill="none"
              stroke={`url(#${uid}-ice-base)`}
              strokeWidth="9.2"
              strokeLinecap="round"
            />
            <path d="M23.5 41.2 L12.6 39 L13.2 50.2 Z" fill={`url(#${uid}-ice-base)`} strokeLinejoin="round" stroke={`url(#${uid}-ice-base)`} strokeWidth="3" />
          </g>
          <path
            d="M49.8 35.6 A18.2 18.2 0 0 1 17.2 43.4"
            fill="none"
            stroke={`url(#${uid}-ice)`}
            strokeWidth="9.2"
            strokeLinecap="round"
          />
          <path
            d="M23.5 41.2 L12.6 39 L13.2 50.2 Z"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-ice)`}
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Center floating Gold core orb */}
          <circle cx="32" cy="33.2" r="5.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="32" cy="32" r="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="30.2" cy="30.2" r="1.7" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 16. EYE (Lihat — Glossy Iris Pops & Sparkle Lashes Bloom on Hover) ==================== */
  eye: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={54.8} rx={22} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={23} cy={22} r={4.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={22} r={4.6} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Sculpted outer almond Amethyst eyelid cushion */}
        <path
          d="M6.8 34.4 C12.4 22.8 21.8 17.2 32 17.2 C42.2 17.2 51.6 22.8 57.2 34.4 C51.6 46 42.2 51.6 32 51.6 C21.8 51.6 12.4 46 6.8 34.4 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M6.8 32 C12.4 20.4 21.8 14.8 32 14.8 C42.2 14.8 51.6 20.4 57.2 32 C51.6 43.6 42.2 49.2 32 49.2 C21.8 49.2 12.4 43.6 6.8 32 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />

        {/* Soft cream sclera inner almond */}
        <path
          d="M12.2 32 C16.8 23.6 24 19.6 32 19.6 C40 19.6 47.2 23.6 51.8 32 C47.2 40.4 40 44.4 32 44.4 C24 44.4 16.8 40.4 12.2 32 Z"
          fill={`url(#${uid}-cream)`}
        />
        <path
          d="M12.2 32 C16.8 23.6 24 19.6 32 19.6 C40 19.6 47.2 23.6 51.8 32 C47.2 26.8 40 23.4 32 23.4 C24 23.4 16.8 26.8 12.2 32 Z"
          fill="#2A106B"
          opacity="0.14"
        />

        {/* Interactive iris + glossy pupil */}
        <g className="orias-ch orias-ch-pop">
          <circle cx="32" cy="32.8" r="10.4" fill="#2A106B" opacity="0.18" />
          <circle cx="32" cy="32" r="10.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="5.4" fill={`url(#${uid}-amethyst)`} />
          <circle cx="34.8" cy="34.6" r="1.8" fill={`url(#${uid}-gold)`} opacity="0.88" />
          <circle cx="28.6" cy="28.6" r="2.8" fill="#FFFFFF" opacity="0.92" />
        </g>

        <path d="M17.5 21.5 C22 18.6 27 17.2 33 17.2" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      </g>
    </g>
  ),

  /* ==================== 17. EYE-OFF (Sembunyikan — Frosted Eye + Diagonal Coral Slash Shifts on Hover) ==================== */
  'eye-off': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={55.4} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="23" cy="22" r="3.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        {/* Muted lavender/amethyst outer almond */}
        <path
          d="M7.6 34.4 C13 23.2 22.1 17.8 32 17.8 C41.9 17.8 51 23.2 56.4 34.4 C51 45.6 41.9 51 32 51 C22.1 51 13 45.6 7.6 34.4 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M7.6 32 C13 20.8 22.1 15.4 32 15.4 C41.9 15.4 51 20.8 56.4 32 C51 43.2 41.9 48.6 32 48.6 C22.1 48.6 13 43.2 7.6 32 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />

        {/* Frosted glass obscured sclera & iris */}
        <path
          d="M13 32 C17.4 24 24.3 20.2 32 20.2 C39.7 20.2 46.6 24 51 32 C46.6 40 39.7 43.8 32 43.8 C24.3 43.8 17.4 40 13 32 Z"
          fill={`url(#${uid}-lavender)`}
        />
        <circle cx="32" cy="32" r="8.8" fill={`url(#${uid}-glass-tint)`} opacity="0.6" />
        <path
          d="M13 32 C17.4 24 24.3 20.2 32 20.2 C39.7 20.2 46.6 24 51 32 C46.6 40 39.7 43.8 32 43.8 C24.3 43.8 17.4 40 13 32 Z"
          fill={`url(#${uid}-glass)`}
          opacity="0.45"
        />

        {/* Cast shadow under slash */}
        <path d="M13 15 L52 54" stroke="#2A106B" strokeWidth="9.5" strokeLinecap="round" opacity="0.2" />

        {/* Bold diagonal 3D coral slash bar */}
        <g className="orias-ch orias-ch-link-tr">
          <g transform="rotate(-45 32 32)">
            <rect x="27.4" y="6.6" width="9.2" height="53.6" rx="4.6" fill={`url(#${uid}-coral-base)`} />
            <rect x="27.4" y="4.8" width="9.2" height="53.6" rx="4.6" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            <path d="M30.5 11.2 V28" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.74" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 18. MORE-HORIZONTAL (Lainnya — 3 Tactile Clay Spheres Spread & Extra Bead Pops on Hover) ==================== */
  'more-horizontal': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={50.4} rx={22} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={22} r={4.5} />
      </g>

      {/* Soft frosted pill cradle */}
      <rect x="6.5" y="21.8" width="51" height="24.4" rx="12.2" fill={`url(#${uid}-lavender-base)`} opacity="0.75" />
      <rect x="6.5" y="19.6" width="51" height="24.4" rx="12.2" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
      <path d="M16 22.8 H44" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.76" />

      {/* Left Amethyst orb */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`mh1-${animKey}`} className={active ? 'orias-ico-chat-dot' : undefined}>
          <circle cx="17.5" cy="33.4" r="6.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="17.5" cy="31.8" r="6.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="15.5" cy="29.8" r="1.9" fill="#FFFFFF" opacity="0.84" />
        </g>
      </g>

      {/* Center Gold orb */}
      <g className="orias-ch orias-ch-lift">
        <g key={`mh2-${animKey}`} className={active ? 'orias-ico-chat-dot' : undefined} style={active ? { animationDelay: '75ms' } : undefined}>
          <circle cx="32" cy="33.4" r="6.4" fill={`url(#${uid}-gold-base)`} />
          <circle cx="32" cy="31.8" r="6.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="30" cy="29.8" r="1.9" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>

      {/* Right Ice orb */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`mh3-${animKey}`} className={active ? 'orias-ico-chat-dot' : undefined} style={active ? { animationDelay: '150ms' } : undefined}>
          <circle cx="46.5" cy="33.4" r="6.4" fill={`url(#${uid}-ice-base)`} />
          <circle cx="46.5" cy="31.8" r="6.4" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="44.5" cy="29.8" r="1.9" fill="#FFFFFF" opacity="0.86" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 19. CURSOR-CLICK (Klik — Target Ripple Expands & Pointer Presses In on Hover) ==================== */
  'cursor-click': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={35} cy={57.6} rx={18} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={20} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx="34" cy="18" r="3.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Target concentric click ripples at top-left */}
      <g className="orias-ch orias-ch-ripple">
        <g key={`cr-${animKey}`} className={active ? 'orias-ico-wave-pulse' : undefined}>
          <circle cx="21" cy="21" r="13.5" fill={`url(#${uid}-gold)`} opacity="0.22" />
          <circle cx="21" cy="21" r="8.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" opacity="0.9" />
          <circle cx="19" cy="19" r="2.2" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      {/* Sculpted 3D Amethyst cursor pointer */}
      <g className="orias-ch orias-ch-spread-tl">
        <g key={`cp-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path
            d="M20.2 21.8 C19.5 19.6 21.7 17.5 23.9 18.2 L52.6 28.4 C55.2 29.3 55.1 33 52.4 33.8 L41.2 37.2 L48.8 44.8 C50.6 46.6 50.6 49.5 48.8 51.3 C47 53.1 44.1 53.1 42.3 51.3 L34.7 43.7 L31.3 54.9 C30.5 57.6 26.8 57.7 25.9 55.1 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.4)"
          />
          <path
            d="M20.2 21.8 C19.5 19.6 21.7 17.5 23.9 18.2 L52.6 28.4 C55.2 29.3 55.1 33 52.4 33.8 L41.2 37.2 L48.8 44.8 C50.6 46.6 50.6 49.5 48.8 51.3 C47 53.1 44.1 53.1 42.3 51.3 L34.7 43.7 L31.3 54.9 C30.5 57.6 26.8 57.7 25.9 55.1 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M25.6 23.8 L42.4 29.8" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 20. FORM-INPUT (Input — Caret Glides & Autocomplete Spark Blooms on Hover) ==================== */
  'form-input': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={52.8} rx={22.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={40} cy={22} r={4.6} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Outer sculpted Amethyst field bezel */}
        <rect x="6" y="19.6" width="52" height="29.2" rx="11" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="6" y="17.2" width="52" height="29.2" rx="11" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M15.5 20.4 H45" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

        {/* Recessed cream frosted input well */}
        <rect x="11" y="22.8" width="42" height="19" rx="7" fill="#2A106B" opacity="0.2" />
        <rect x="11" y="22" width="42" height="19" rx="7" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

        {/* Typed placeholder pill */}
        <rect x="15.8" y="28.8" width="14.2" height="5.4" rx="2.7" fill={`url(#${uid}-ice)`} />

        {/* Gold tactile blinking-style caret */}
        <g className="orias-ch orias-ch-nudge-right">
          <rect x="33.4" y="25.8" width="4.4" height="11.8" rx="2.2" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
          <rect x="33.4" y="25.2" width="4.4" height="11.8" rx="2.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
        </g>

        {/* Small trailing dot */}
        <circle cx="45.6" cy="31.5" r="2.8" fill={`url(#${uid}-lavender)`} />
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={14.5} r={4.8} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 21. SWAP (Tukar — Opposing Clay Arrows Glide Past Each Other on Hover) ==================== */
  swap: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.2} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={20} r={4.4} />
      </g>

      {/* Top right-pointing Amethyst arrow */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`sw1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M12.5 18.2 C10.1 18.2 8.2 20.1 8.2 22.5 C8.2 24.9 10.1 26.8 12.5 26.8 H38.8 V31.6 C38.8 34.1 41.8 35.4 43.7 33.7 L54.6 24.5 C56.1 23.2 56.1 20.8 54.6 19.5 L43.7 10.3 C41.8 8.6 38.8 9.9 38.8 12.4 V18.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M12.5 18.2 C10.1 18.2 8.2 20.1 8.2 22.5 C8.2 24.9 10.1 26.8 12.5 26.8 H38.8 V31.6 C38.8 34.1 41.8 35.4 43.7 33.7 L54.6 24.5 C56.1 23.2 56.1 20.8 54.6 19.5 L43.7 10.3 C41.8 8.6 38.8 9.9 38.8 12.4 V18.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M13.5 21.4 H35.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      {/* Bottom left-pointing Gold arrow */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`sw2-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined} style={active ? { animationDelay: '70ms' } : undefined}>
          <path
            d="M51.5 39.2 C53.9 39.2 55.8 41.1 55.8 43.5 C55.8 45.9 53.9 47.8 51.5 47.8 H25.2 V52.6 C25.2 55.1 22.2 56.4 20.3 54.7 L9.4 45.5 C7.9 44.2 7.9 41.8 9.4 40.5 L20.3 31.3 C22.2 29.6 25.2 30.9 25.2 33.4 V39.2 Z"
            fill={`url(#${uid}-gold-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M51.5 39.2 C53.9 39.2 55.8 41.1 55.8 43.5 C55.8 45.9 53.9 47.8 51.5 47.8 H25.2 V52.6 C25.2 55.1 22.2 56.4 20.3 54.7 L9.4 45.5 C7.9 44.2 7.9 41.8 9.4 40.5 L20.3 31.3 C22.2 29.6 25.2 30.9 25.2 33.4 V39.2 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M27.5 42.4 H49.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 22. SORT (Urutkan — Ranked Clay Bars Stagger & Sort Arrow Lifts on Hover) ==================== */
  sort: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={18} r={4.4} />
      </g>

      {/* Descending clay bars on left */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`st1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <rect x="8.5" y="14.2" width="28" height="9.4" rx="4.7" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="8.5" y="12" width="28" height="9.4" rx="4.7" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M13.5 15.2 H26.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>

      <g className="orias-ch orias-ch-nudge-left">
        <g key={`st2-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '65ms' } : undefined}>
          <rect x="8.5" y="28.6" width="21.5" height="9.4" rx="4.7" fill={`url(#${uid}-gold-base)`} />
          <rect x="8.5" y="26.4" width="21.5" height="9.4" rx="4.7" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M13.5 29.6 H22.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>

      <g className="orias-ch orias-ch-nudge-right" style={{ transitionDelay: '45ms' }}>
        <g key={`st3-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined} style={active ? { animationDelay: '130ms' } : undefined}>
          <rect x="8.5" y="43" width="15" height="9.4" rx="4.7" fill={`url(#${uid}-ice-base)`} />
          <rect x="8.5" y="40.8" width="15" height="9.4" rx="4.7" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
        </g>
      </g>

      {/* Right vertical clay sort arrow */}
      <g className="orias-ch orias-ch-nudge-down">
        <g key={`sta-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <path
            d="M42.8 15.2 C42.8 13.1 44.5 11.4 46.6 11.4 C48.7 11.4 50.4 13.1 50.4 15.2 V39.4 H53.6 C55.9 39.4 57.1 42.1 55.6 43.9 L48.8 52 C47.6 53.4 45.6 53.4 44.4 52 L37.6 43.9 C36.1 42.1 37.3 39.4 39.6 39.4 H42.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M42.8 15.2 C42.8 13.1 44.5 11.4 46.6 11.4 C48.7 11.4 50.4 13.1 50.4 15.2 V39.4 H53.6 C55.9 39.4 57.1 42.1 55.6 43.9 L48.8 52 C47.6 53.4 45.6 53.4 44.4 52 L37.6 43.9 C36.1 42.1 37.3 39.4 39.6 39.4 H42.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <path d="M45.6 16.4 V34" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>
    </g>
  ),
};
