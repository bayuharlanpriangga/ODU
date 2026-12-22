import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/**
 * 18 Productivity & Learning Icons — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Delightful storytelling (open book pages fan & bookmark dips, rocket
 *   launches NE with exhaust puffs, trophy lifts with twin stars, lightbulb radiates 3 rays,
 *   puzzle pieces gently separate, hourglass sand pulses).
 * - CLICK ACTIVE: Hover locks OFF (`data-orias-active="true"`) so satellites smoothly
 *   converge back into the unified Luminous Glacial Ice + Gold icon.
 */
export const PRODUCTIVITY_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. BOOK-OPEN (Buku Terbuka — Pages Fan & Golden Bookmark Dips on Hover) ==================== */
  'book-open': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={23} ry={4} />

      {/* Knowledge sparkles bloom above open book on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={16} r={5.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.2} />
      </g>

      {/* Hardcover Amethyst spine & outer cover */}
      <g key={`bc-${animKey}`} className={active ? 'orias-ico-book-open' : undefined}>
        <path
          d="M6.5 22.8 C6.5 18.6 9.8 15.6 14 16 C20.8 16.6 27.6 18.6 32 21.8 C36.4 18.6 43.2 16.6 50 16 C54.2 15.6 57.5 18.6 57.5 22.8 V46.4 C57.5 50 54.6 52.8 51 52.8 C44.2 52.8 36.8 53.8 32 56.2 C27.2 53.8 19.8 52.8 13 52.8 C9.4 52.8 6.5 50 6.5 46.4 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M6.5 20.6 C6.5 16.4 9.8 13.4 14 13.8 C20.8 14.4 27.6 16.4 32 19.6 C36.4 16.4 43.2 14.4 50 13.8 C54.2 13.4 57.5 16.4 57.5 20.6 V44.2 C57.5 47.8 54.6 50.6 51 50.6 C44.2 50.6 36.8 51.6 32 54 C27.2 51.6 19.8 50.6 13 50.6 C9.4 50.6 6.5 47.8 6.5 44.2 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />

        {/* Left sculpted Cream page — fans outward left on hover */}
        <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
          <path
            d="M11 19.4 C11 16.8 13.2 14.8 15.8 15 C21.8 15.5 27.8 17.4 32 20.6 V49.4 C27.4 46.8 21 45.6 14.8 45.6 C12.7 45.6 11 43.9 11 41.8 Z"
            fill={`url(#${uid}-cream)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <rect x="15" y="23.2" width="12.2" height="3.2" rx="1.6" fill={`url(#${uid}-amethyst)`} opacity="0.38" />
          <rect x="15" y="29.4" width="10.2" height="3" rx="1.5" fill={`url(#${uid}-lavender)`} />
          <rect x="15" y="35.4" width="12.6" height="3" rx="1.5" fill={`url(#${uid}-lavender)`} />
        </g>

        {/* Right sculpted Cream page — fans outward right on hover */}
        <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-right">
          <path
            d="M53 19.4 C53 16.8 50.8 14.8 48.2 15 C42.2 15.5 36.2 17.4 32 20.6 V49.4 C36.6 46.8 43 45.6 49.2 45.6 C51.3 45.6 53 43.9 53 41.8 Z"
            fill={`url(#${uid}-cream)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <rect x="36.6" y="23.2" width="12.2" height="3.2" rx="1.6" fill={`url(#${uid}-ice)`} opacity="0.72" />
          <rect x="36.6" y="29.4" width="9.8" height="3" rx="1.5" fill={`url(#${uid}-lavender)`} />
          <rect x="36.6" y="35.4" width="11.8" height="3" rx="1.5" fill={`url(#${uid}-lavender)`} />
        </g>

        {/* Soft center spine crease shadow */}
        <rect x="30.8" y="20.6" width="2.4" height="28.8" fill="#2A106B" opacity="0.18" />

        {/* Golden dangling bookmark ribbon drops gracefully on hover */}
        <g className="orias-ch orias-ch-origin-top orias-ch-nudge-down">
          <g key={`br-${animKey}`} className={active ? 'orias-ico-book-ribbon' : undefined}>
            <path
              d="M36.5 16.2 H44.5 V34.8 C44.5 36.2 42.8 36.9 41.8 35.9 L40.5 34.6 L39.2 35.9 C38.2 36.9 36.5 36.2 36.5 34.8 Z"
              fill={`url(#${uid}-gold-base)`}
              transform="translate(0 1.2)"
            />
            <path
              d="M36.5 15 H44.5 V33.6 C44.5 35 42.8 35.7 41.8 34.7 L40.5 33.4 L39.2 34.7 C38.2 35.7 36.5 35 36.5 33.6 Z"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1"
            />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 2. GRADUATION-CAP (Wisuda — Mortarboard Lifts & Tassel Swings on Hover) ==================== */
  'graduation-cap': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={18} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-crown-settle' : undefined}>
        {/* Rounded Amethyst scholar skullcap base */}
        <path
          d="M17.5 30.2 V43.2 C17.5 48.2 24 51.8 32 51.8 C40 51.8 46.5 48.2 46.5 43.2 V30.2 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M17.5 28.4 V41 C17.5 46 24 49.6 32 49.6 C40 49.6 46.5 46 46.5 41 V28.4 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        {/* Cast shadow under mortarboard */}
        <ellipse cx="32" cy="31.5" rx="14.5" ry="5" fill="#2A106B" opacity="0.24" />
        {/* Ice band trim on skullcap */}
        <path
          d="M18 39.2 C22 42.4 27 43.6 32 43.6 C37 43.6 42 42.4 46 39.2"
          fill="none"
          stroke={`url(#${uid}-ice)`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Wide diamond Amethyst mortarboard top — lifts playfully on hover */}
        <g className="orias-ch orias-ch-lift">
          <path
            d="M32 13.4 L56.4 24.4 C58.2 25.2 58.2 27.8 56.4 28.6 L32 39.6 L7.6 28.6 C5.8 27.8 5.8 25.2 7.6 24.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 11 L56.4 22 C58.2 22.8 58.2 25.4 56.4 26.2 L32 37.2 L7.6 26.2 C5.8 25.4 5.8 22.8 7.6 22 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M16.5 22.8 L30.8 16.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

          {/* Gold crown button */}
          <ellipse cx="32" cy="24" rx="4.4" ry="2.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        </g>

        {/* Swinging Gold silk tassel */}
        <g className="orias-ch orias-ch-origin-top orias-ch-nudge-right">
          <path
            d="M32 24 C40 24.8 49.5 28 51.5 34.4 V42.8"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M48 43.2 C48 40.8 49.6 39.2 51.5 39.2 C53.4 39.2 55 40.8 55 43.2 L55.8 48.2 C56 49.8 54.6 51.2 53 51.2 H50 C48.4 51.2 47 49.8 47.2 48.2 Z"
            fill={`url(#${uid}-gold-base)`}
            transform="translate(0 1)"
          />
          <path
            d="M48 42.2 C48 39.8 49.6 38.2 51.5 38.2 C53.4 38.2 55 39.8 55 42.2 L55.8 47.2 C56 48.8 54.6 50.2 53 50.2 H50 C48.4 50.2 47 48.8 47.2 47.2 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
        </g>
      </g>
    </g>
  ),

  /* ==================== 3. TARGET (Target — Dart Pulls Back & Bullseye Pops on Hover) ==================== */
  target: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={30} cy={57.8} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={18} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <ClaySpark uid={uid} cx={44} cy={42} r={4.4} />
      </g>

      {/* Concentric 3D Amethyst -> Cream -> Coral -> Gold Bullseye */}
      <g key={`tg-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <circle cx="30" cy="35.6" r="22.4" fill={`url(#${uid}-amethyst-base)`} />
        <circle
          cx="30"
          cy="33.2"
          r="22.4"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />
        <path d="M14.2 22.8 A18.6 18.6 0 0 1 31.2 13.4" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

        <circle cx="30" cy="33.2" r="15.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <circle cx="30" cy="33.2" r="10.4" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

        <g className="orias-ch orias-ch-pop">
          <circle cx="30" cy="33.2" r="5.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="28.6" cy="31.8" r="1.4" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>

      {/* 3D Glacial Ice & Gold Dart plunging into bullseye — draws back NE on hover */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={`td-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          {/* Cast shadow */}
          <path d="M31.5 34 L50 15.5" stroke="#2A106B" strokeWidth="4.6" strokeLinecap="round" opacity="0.22" />
          {/* Shaft */}
          <path d="M31 32.2 L49.5 13.7" stroke={`url(#${uid}-ice-base)`} strokeWidth="4.4" strokeLinecap="round" transform="translate(0 1)" />
          <path d="M31 31.4 L49.5 12.9" stroke={`url(#${uid}-ice)`} strokeWidth="4.2" strokeLinecap="round" />
          {/* Feathers */}
          <path
            d="M44.5 18.4 L45.8 10.6 C46.1 8.8 48.2 8.2 49.4 9.4 L51.4 11.4 L46.2 16.6 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
          <path
            d="M45.8 19.6 L53.6 18.3 C55.4 18 56 15.9 54.8 14.7 L52.8 12.7 L47.6 17.9 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
          <circle cx="31" cy="31.4" r="2.2" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 4. TROPHY (Piala — Lifts Proudly & Twin Stars Pop on Hover) ==================== */
  trophy: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={18.5} ry={3.8} />

      {/* Twin victory stars pop out on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={18} r={5.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={18} r={5.4} />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-crown-settle' : undefined}>
          {/* Sculpted Gold twin handles */}
          <path
            d="M17.5 16.5 H11.5 C8.5 16.5 6.8 19.6 7.8 23.4 C9.2 28.4 13.6 31.8 18.8 32.4"
            fill="none"
            stroke={`url(#${uid}-gold-base)`}
            strokeWidth="5.2"
            strokeLinecap="round"
            transform="translate(0 1.4)"
          />
          <path
            d="M17.5 15.5 H11.5 C8.5 15.5 6.8 18.6 7.8 22.4 C9.2 27.4 13.6 30.8 18.8 31.4"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="4.8"
            strokeLinecap="round"
          />

          <path
            d="M46.5 16.5 H52.5 C55.5 16.5 57.2 19.6 56.2 23.4 C54.8 28.4 50.4 31.8 45.2 32.4"
            fill="none"
            stroke={`url(#${uid}-gold-base)`}
            strokeWidth="5.2"
            strokeLinecap="round"
            transform="translate(0 1.4)"
          />
          <path
            d="M46.5 15.5 H52.5 C55.5 15.5 57.2 18.6 56.2 22.4 C54.8 27.4 50.4 30.8 45.2 31.4"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="4.8"
            strokeLinecap="round"
          />

          {/* Stem + stepped Gold pedestal */}
          <rect x="27.5" y="38.5" width="9" height="10" rx="3" fill={`url(#${uid}-gold-base)`} />
          <rect x="27.5" y="37.5" width="9" height="9.5" rx="3" fill={`url(#${uid}-gold)`} />

          <rect x="17.5" y="48.4" width="29" height="8" rx="4" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="17.5"
            y="46.4"
            width="29"
            height="8"
            rx="4"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <rect x="24" y="48.8" width="16" height="3.2" rx="1.6" fill={`url(#${uid}-gold)`} />

          {/* Hero signature Amethyst chalice cup */}
          <path
            d="M16 14.8 C16 11.8 18.4 9.6 21.4 9.6 H42.6 C45.6 9.6 48 11.8 48 14.8 V24.2 C48 33.4 40.8 40.6 32 40.6 C23.2 40.6 16 33.4 16 24.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M16 12.6 C16 9.6 18.4 7.4 21.4 7.4 H42.6 C45.6 7.4 48 9.6 48 12.6 V22 C48 31.2 40.8 38.4 32 38.4 C23.2 38.4 16 31.2 16 22 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M20.6 14.4 V24.6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.66" />

          {/* Gleaming Gold top rim & center star */}
          <rect x="14.8" y="6.8" width="34.4" height="5.4" rx="2.7" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <g className="orias-ch orias-ch-pop">
            <ClaySpark uid={uid} cx={32} cy={23.6} r={7.6} className={active ? 'orias-ico-pop-badge' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 5. AWARD (Penghargaan — Ribbon Tails Fan & Rosette Star Spins on Hover) ==================== */
  award: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={17} ry={3.5} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={18} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={18} r={4.8} />
      </g>

      {/* Left trailing Coral ribbon tail */}
      <g className="orias-ch orias-ch-origin-top orias-ch-nudge-left">
        <path
          d="M20 38.5 L15.5 53.5 C15 55.2 16.8 56.6 18.4 55.8 L24 52.8 L28.4 55.8 C29.8 56.8 31.8 55.6 31.5 53.8 L30.2 39.5 Z"
          fill={`url(#${uid}-coral-base)`}
          transform="translate(0 1.4)"
        />
        <path
          d="M20 37.5 L15.5 52.5 C15 54.2 16.8 55.6 18.4 54.8 L24 51.8 L28.4 54.8 C29.8 55.8 31.8 54.6 31.5 52.8 L30.2 38.5 Z"
          fill={`url(#${uid}-coral)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.2"
        />
      </g>

      {/* Right trailing Ice ribbon tail */}
      <g className="orias-ch orias-ch-origin-top orias-ch-nudge-right">
        <path
          d="M44 38.5 L48.5 53.5 C49 55.2 47.2 56.6 45.6 55.8 L40 52.8 L35.6 55.8 C34.2 56.8 32.2 55.6 32.5 53.8 L33.8 39.5 Z"
          fill={`url(#${uid}-ice-base)`}
          transform="translate(0 1.4)"
        />
        <path
          d="M44 37.5 L48.5 52.5 C49 54.2 47.2 55.6 45.6 54.8 L40 51.8 L35.6 54.8 C34.2 55.8 32.2 54.6 32.5 52.8 L33.8 38.5 Z"
          fill={`url(#${uid}-ice)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.2"
        />
      </g>

      {/* Hero Amethyst scalloped rosette medallion */}
      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Extruded base */}
          <circle cx="32" cy="27.4" r="18.6" fill={`url(#${uid}-amethyst-base)`} />
          {/* Main Amethyst medallion */}
          <circle
            cx="32"
            cy="25.2"
            r="18.6"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M18.6 17.4 A15.2 15.2 0 0 1 32.5 9.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

          {/* Recessed porcelain cream ring */}
          <circle cx="32" cy="25.8" r="12.6" fill="#2A106B" opacity="0.2" />
          <circle cx="32" cy="25.2" r="12.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

          {/* Spinning golden star jewel */}
          <g className="orias-ch orias-ch-spin-45">
            <ClaySpark uid={uid} cx={32} cy={25.2} r={8.8} className={active ? 'orias-ico-jewel-pop' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 6. CHECKLIST (Daftar Tugas — Clip Lifts & Check Badges Pop on Hover) ==================== */
  checklist: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <circle cx={42} cy={38} r={3.6} fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Amethyst clipboard backing board */}
      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="11" y="13.2" width="42" height="44.2" rx="10" fill={`url(#${uid}-amethyst-base)`} />
        <rect
          x="11"
          y="10.8"
          width="42"
          height="44.2"
          rx="10"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />

        {/* Crisp Cream task paper */}
        <rect x="15.4" y="16" width="33.2" height="34.6" rx="6.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

        {/* Row 1: Mint checked */}
        <g className="orias-ch orias-ch-pop">
          <circle cx="22.4" cy="24.2" r="3.8" fill={`url(#${uid}-mint)`} />
          <path d="M20.8 24.2 L22 25.4 L24.2 22.8" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x="28.6" y="22.4" width="15.8" height="3.6" rx="1.8" fill={`url(#${uid}-amethyst)`} opacity="0.48" />

        {/* Row 2: Mint checked */}
        <g className="orias-ch orias-ch-pop">
          <circle cx="22.4" cy="34.2" r="3.8" fill={`url(#${uid}-mint)`} />
          <path d="M20.8 34.2 L22 35.4 L24.2 32.8" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x="28.6" y="32.4" width="13.2" height="3.6" rx="1.8" fill={`url(#${uid}-lavender)`} />

        {/* Row 3: Highlighted Gold priority task */}
        <g className="orias-ch orias-ch-nudge-right">
          <circle cx="22.4" cy="44" r="3.8" fill={`url(#${uid}-gold)`} />
          <rect x="28.6" y="42.2" width="15.8" height="3.6" rx="1.8" fill={`url(#${uid}-ice)`} opacity="0.88" />
        </g>

        {/* Gold top binder clip lifts on hover */}
        <g className="orias-ch orias-ch-lift">
          <rect x="22" y="7.6" width="20" height="9.4" rx="4.6" fill={`url(#${uid}-gold-base)`} />
          <rect
            x="22"
            y="6.2"
            width="20"
            height="9.4"
            rx="4.6"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <path d="M26.5 9.2 H37.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.84" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 7. CALENDAR (Kalender — Rings Lift & Highlighted Day Pops on Hover) ==================== */
  calendar: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={16} r={4.8} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Porcelain Cream calendar body */}
        <rect x="8.5" y="16" width="47" height="40.4" rx="11" fill={`url(#${uid}-cream-base)`} />
        <rect
          x="8.5"
          y="13.6"
          width="47"
          height="40.4"
          rx="11"
          fill={`url(#${uid}-cream)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />

        {/* Signature Amethyst top month header */}
        <path
          d="M8.5 24.4 C8.5 18.4 13.4 13.6 19.5 13.6 H44.5 C50.6 13.6 55.5 18.4 55.5 24.4 V27.4 H8.5 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <path d="M15 17.8 H35" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />

        {/* Twin Gold binding rings lift on hover */}
        <g className="orias-ch orias-ch-lift">
          <rect x="18.2" y="7.8" width="6.8" height="12.4" rx="3.4" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
          <rect x="18.2" y="6.8" width="6.8" height="12.4" rx="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

          <rect x="39" y="7.8" width="6.8" height="12.4" rx="3.4" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
          <rect x="39" y="6.8" width="6.8" height="12.4" rx="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>

        {/* Date grid pills */}
        <rect x="14.5" y="32.2" width="8.6" height="6.8" rx="2.8" fill={`url(#${uid}-lavender)`} />
        <rect x="27.7" y="32.2" width="8.6" height="6.8" rx="2.8" fill={`url(#${uid}-lavender)`} />
        <g className="orias-ch orias-ch-pop">
          <rect x="40.9" y="32.2" width="8.6" height="6.8" rx="2.8" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
        </g>
        <rect x="14.5" y="42.4" width="8.6" height="6.8" rx="2.8" fill={`url(#${uid}-ice)`} opacity="0.82" />
        <rect x="27.7" y="42.4" width="8.6" height="6.8" rx="2.8" fill={`url(#${uid}-lavender)`} />
        <rect x="40.9" y="42.4" width="8.6" height="6.8" rx="2.8" fill={`url(#${uid}-lavender)`} />
      </g>
    </g>
  ),

  /* ==================== 8. CALENDAR-CHECK (Jadwal Selesai — Mint Check Badge Pops & Sparks Bloom on Hover) ==================== */
  'calendar-check': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={57.6} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={16} r={5} />
      </g>

      <g key={`cck-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        {/* Porcelain Cream calendar body */}
        <rect x="8" y="16" width="44.5" height="39.2" rx="10.8" fill={`url(#${uid}-cream-base)`} />
        <rect
          x="8"
          y="13.6"
          width="44.5"
          height="39.2"
          rx="10.8"
          fill={`url(#${uid}-cream)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />

        {/* Signature Amethyst header */}
        <path
          d="M8 24.2 C8 18.3 12.8 13.6 18.8 13.6 H41.7 C47.7 13.6 52.5 18.3 52.5 24.2 V27.2 H8 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        <path d="M14.5 17.6 H33.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />

        {/* Twin Gold binding rings */}
        <g className="orias-ch orias-ch-lift">
          <rect x="17.2" y="7.6" width="6.4" height="12" rx="3.2" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
          <rect x="17.2" y="6.6" width="6.4" height="12" rx="3.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

          <rect x="37" y="7.6" width="6.4" height="12" rx="3.2" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
          <rect x="37" y="6.6" width="6.4" height="12" rx="3.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>

        {/* Subtle schedule pills */}
        <rect x="13.8" y="32.2" width="10" height="6" rx="2.6" fill={`url(#${uid}-lavender)`} />
        <rect x="26.8" y="32.2" width="10" height="6" rx="2.6" fill={`url(#${uid}-ice)`} opacity="0.72" />
        <rect x="13.8" y="41.4" width="14" height="5.6" rx="2.6" fill={`url(#${uid}-lavender)`} />
      </g>

      {/* Overlapping plump Mint 3D Check Seal */}
      <g className="orias-ch orias-ch-pop">
        <g key={`cckb-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="46.6" cy="46.2" r="11.2" fill="#2A106B" opacity="0.22" />
          <circle cx="46.6" cy="45.6" r="11" fill={`url(#${uid}-mint-base)`} />
          <circle
            cx="46.6"
            cy="43.6"
            r="11"
            fill={`url(#${uid}-mint)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path
            d="M42.2 43.8 L45.4 46.8 L51.4 40.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  ),

  /* ==================== 9. CLOCK (Jam — Hands Sweep Forward & Chime Sparks Bloom on Hover) ==================== */
  clock: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={18} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={18} r={4.6} />
      </g>

      {/* Plump Amethyst outer clock casing */}
      <circle cx="32" cy="34.8" r="23" fill={`url(#${uid}-amethyst-base)`} />
      <circle
        cx="32"
        cy="32"
        r="23"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.5"
      />
      <path d="M16 21.4 A19.2 19.2 0 0 1 33.4 11.8" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.64" />

      {/* Recessed Cream dial face */}
      <circle cx="32" cy="32.6" r="17.2" fill="#2A106B" opacity="0.22" />
      <circle cx="32" cy="32" r="16.8" fill={`url(#${uid}-cream)`} />

      {/* Cardinal hour markers */}
      <circle cx="32" cy="18.6" r="2.1" fill={`url(#${uid}-gold)`} />
      <circle cx="32" cy="45.4" r="1.7" fill={`url(#${uid}-lavender)`} />
      <circle cx="18.6" cy="32" r="1.7" fill={`url(#${uid}-lavender)`} />
      <circle cx="45.4" cy="32" r="1.7" fill={`url(#${uid}-lavender)`} />

      {/* Clock hands sweep clockwise on hover */}
      <g className="orias-ch orias-ch-needle">
        <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
          {/* Hour hand (sculpted pill rect to ensure full 2D gradient bounding box) */}
          <rect x="29.9" y="20.2" width="4.2" height="13.8" rx="2.1" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.7" />
          {/* Minute hand */}
          <path d="M32 32 L40.2 36.8" stroke={`url(#${uid}-coral)`} strokeWidth="3.8" strokeLinecap="round" />
          {/* Gold center cap */}
          <circle cx="32" cy="32.6" r="3.8" fill="#2A106B" opacity="0.18" />
          <circle cx="32" cy="32" r="3.7" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="30.8" cy="30.8" r="1.2" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>

      {/* Glossy frosted glass dome sheen */}
      <path d="M18 28.4 A14.8 14.8 0 0 1 42.4 22 C36.5 27 25.5 29.6 18 28.4 Z" fill={`url(#${uid}-dome)`} />
    </g>
  ),

  /* ==================== 10. TIMER (Stopwatch — Top Crown Presses Down & Needle Sweeps on Hover) ==================== */
  timer: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={19.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={18} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.6} />
      </g>

      {/* Top Gold push-button crown — presses down on idle-hover */}
      <g className="orias-ch orias-ch-sink">
        <rect x="28.5" y="10.2" width="7" height="6.2" rx="2" fill={`url(#${uid}-lavender)`} />
        <rect x="24.2" y="6.6" width="15.6" height="6" rx="3" fill={`url(#${uid}-gold-base)`} />
        <rect x="24.2" y="5.4" width="15.6" height="6" rx="3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
      </g>

      {/* Angled Ice side reset button */}
      <g transform="rotate(38 48 19)">
        <rect x="44.8" y="14.5" width="6.4" height="8" rx="3" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      {/* Plump Amethyst stopwatch casing */}
      <circle cx="32" cy="36.8" r="21" fill={`url(#${uid}-amethyst-base)`} />
      <circle
        cx="32"
        cy="34.2"
        r="21"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.5"
      />
      <path d="M17.2 24.6 A17.4 17.4 0 0 1 33 15.6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

      {/* Recessed Cream dial + Coral elapsed sector */}
      <circle cx="32" cy="34.8" r="15.6" fill="#2A106B" opacity="0.22" />
      <circle cx="32" cy="34.2" r="15.2" fill={`url(#${uid}-cream)`} />
      <path d="M32 34.2 V21.4 A12.8 12.8 0 0 1 44.8 34.2 Z" fill={`url(#${uid}-ice)`} opacity="0.42" />

      {/* Sweeping Coral needle */}
      <g className="orias-ch orias-ch-needle">
        <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
          <path d="M32 34.2 L40.6 25.6" stroke={`url(#${uid}-coral)`} strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="34.2" r="3.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="30.9" cy="33.1" r="1.15" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>

      <path d="M19.5 30.8 A13.2 13.2 0 0 1 41.2 25.2 C35.8 29.8 26.2 32 19.5 30.8 Z" fill={`url(#${uid}-dome)`} />
    </g>
  ),

  /* ==================== 11. ROCKET (Roket — Launches NE & Exhaust Puffs Bloom on Hover) ==================== */
  rocket: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={28} cy={57.6} rx={19} ry={3.8} />

      {/* Fluffy exhaust puffs bloom BL & star blooms NE on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <circle cx={26} cy={42} r={5} fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-down">
        <circle cx={20} cy={44} r={3.8} fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={16} r={5} />
      </g>

      <g className="orias-ch orias-ch-launch-ne">
        <g key={animKey} className={active ? 'orias-ico-launch-ne' : undefined}>
          {/* Thruster flame teardrop */}
          <g className="orias-ch orias-ch-pop">
            <path
              d="M21.4 39 C15.2 40.4 11.4 45.6 10.6 52.8 C17.8 52 23 48.2 24.4 42 Z"
              fill={`url(#${uid}-amber)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1"
            />
            <path
              d="M21 40.6 C17.4 41.6 15.2 44.6 14.8 48.6 C18.8 48.2 21.8 46 22.8 42.4 Z"
              fill={`url(#${uid}-gold)`}
            />
          </g>

          {/* Left & Bottom Coral fins */}
          <path
            d="M24.2 22.8 L14 25.4 C11.4 26 10.6 29.2 12.6 31 L18.8 36.2 Z"
            fill={`url(#${uid}-coral-base)`}
            transform="translate(0 1.4)"
          />
          <path
            d="M24.2 21.6 L14 24.2 C11.4 24.8 10.6 28 12.6 29.8 L18.8 35 Z"
            fill={`url(#${uid}-coral)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />

          <path
            d="M40.8 39.2 L38.2 49.4 C37.6 52 34.4 52.8 32.6 50.8 L27.4 44.6 Z"
            fill={`url(#${uid}-coral-base)`}
            transform="translate(0 1.4)"
          />
          <path
            d="M40.8 38 L38.2 48.2 C37.6 50.8 34.4 51.6 32.6 49.6 L27.4 43.4 Z"
            fill={`url(#${uid}-coral)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />

          {/* Sculpted Amethyst Rocket Fuselage */}
          <path
            d="M52.8 12.6 C54 13.8 53 26.8 43.6 36.2 L32.2 47.6 C30.4 49.4 27.6 49.4 25.8 47.6 L18 39.8 C16.2 38 16.2 35.2 18 33.4 L29.4 22 C38.8 12.6 51.6 11.4 52.8 12.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M52.8 10.6 C54 11.8 53 24.8 43.6 34.2 L32.2 45.6 C30.4 47.4 27.6 47.4 25.8 45.6 L18 37.8 C16.2 36 16.2 33.2 18 31.4 L29.4 20 C38.8 10.6 51.6 9.4 52.8 10.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Coral tip nose cone */}
          <path
            d="M41.2 13.2 C46.4 10.4 51.8 9.8 52.8 10.6 C53.6 11.6 53 17 50.2 22.2 Z"
            fill={`url(#${uid}-coral)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.1"
          />
          <path d="M24 29.8 L37 16.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

          {/* Ice porthole window with Gold rim */}
          <circle cx="36.4" cy="27.4" r="6.8" fill="#2A106B" opacity="0.24" />
          <circle cx="36.4" cy="26.8" r="6.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="36.4" cy="26.8" r="4.4" fill={`url(#${uid}-ice)`} />
          <circle cx="35" cy="25.4" r="1.5" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 12. NOTE (Catatan — Second Sticky Note Fans Behind & Corner Pops on Hover) ==================== */
  note: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={16} r={5} />
      </g>

      {/* Secondary warm Gold sticky note fans out behind on idle-hover */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <rect
          x="10.5"
          y="10.5"
          width="42"
          height="42"
          rx="10"
          transform="rotate(-8 31.5 31.5)"
          fill={`url(#${uid}-gold)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.2"
        />
      </g>

      {/* Hero Amethyst curled sticky note */}
      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Extruded base */}
          <path
            d="M11 20.6 C11 14.8 15.8 10 21.6 10 H43.4 C49.2 10 54 14.8 54 20.6 V39.4 C54 41.2 53.3 42.8 52 44.1 L42.1 54 C40.8 55.3 39.2 56 37.4 56 H21.6 C15.8 56 11 51.2 11 45.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Amethyst pad */}
          <path
            d="M11 18.4 C11 12.6 15.8 7.8 21.6 7.8 H43.4 C49.2 7.8 54 12.6 54 18.4 V37.2 C54 39 53.3 40.6 52 41.9 L42.1 51.8 C40.8 53.1 39.2 53.8 37.4 53.8 H21.6 C15.8 53.8 11 49 11 43.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M18 12 H39" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />

          {/* Written note pills */}
          <rect x="18" y="20" width="26.5" height="4.2" rx="2.1" fill="#FFFFFF" opacity="0.88" />
          <rect x="18" y="28.4" width="22" height="4" rx="2" fill={`url(#${uid}-glass)`} opacity="0.72" />
          <rect x="18" y="36.6" width="15" height="4" rx="2" fill={`url(#${uid}-gold)`} opacity="0.92" />

          {/* Curled porcelain Cream corner flap */}
          <g className="orias-ch orias-ch-pop">
            <path d="M38.8 53.6 L53.6 38.8 H43.6 C41 38.8 38.8 41 38.8 43.6 Z" fill="#2A106B" opacity="0.22" transform="translate(-1 1)" />
            <path
              d="M38.8 53.8 L54 38.6 H43.8 C41 38.6 38.8 40.8 38.8 43.6 Z"
              fill={`url(#${uid}-cream)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.2"
            />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. FLAG (Bendera — Pennant Lifts & Celebration Sparks Pop on Hover) ==================== */
  flag: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={22} cy={58} rx={14} ry={3.4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={30} cy={14} r={4.2} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-wave-pulse' : undefined}>
        {/* Billowing Amethyst 3D clay banner — lifts & nudges right on hover */}
        <g className="orias-ch orias-ch-nudge-right">
          {/* Extruded base */}
          <path
            d="M17.5 14.8 C25.5 10.6 34.5 18.8 48.2 14.4 C51.2 13.4 54 15.6 54 18.6 V35.2 C54 37.6 52.4 39.6 50.1 40.4 C36.2 44.8 26.8 36.6 17.5 40.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main banner */}
          <path
            d="M17.5 12.6 C25.5 8.4 34.5 16.6 48.2 12.2 C51.2 11.2 54 13.4 54 16.4 V33 C54 35.4 52.4 37.4 50.1 38.2 C36.2 42.6 26.8 34.4 17.5 38.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          {/* Flowing Gold wave ribbon stripe */}
          <path
            d="M18.5 24.4 C27 21.4 35.5 28.4 53 23.6 V30 C35.5 34.8 27 27.8 18.5 30.8 Z"
            fill={`url(#${uid}-gold)`}
            opacity="0.92"
          />
          <path d="M22.5 15.4 C27 14 32 15.6 37.5 16.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
        </g>

        {/* Sculpted Cream flagpole + Gold finial orb */}
        <rect x="13" y="13.2" width="6.4" height="43.8" rx="3.2" fill={`url(#${uid}-cream-base)`} />
        <rect x="13" y="12.2" width="6.4" height="43.6" rx="3.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <path d="M15.2 18 V46" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.88" />

        <g className="orias-ch orias-ch-pop">
          <circle cx="16.2" cy="11.2" r="5" fill={`url(#${uid}-gold-base)`} />
          <circle cx="16.2" cy="10" r="5" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="14.7" cy="8.5" r="1.5" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. LIGHTBULB (Ide — Bulb Lifts & 3 Bright Rays Bloom on Hover) ==================== */
  lightbulb: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={15} ry={3.5} />

      {/* 3 radiant golden idea rays bloom outward on idle-hover! */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <rect x="29.6" y="10" width="4.8" height="10" rx="2.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={20} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={20} r={4.8} />
      </g>

      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-ico-spark-bloom' : undefined}>
          {/* Ribbed Lavender screw base + Gold tip */}
          <circle cx="32" cy="53.6" r="4.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <rect x="23" y="45.8" width="18" height="7.4" rx="3.7" fill={`url(#${uid}-lavender-base)`} />
          <rect x="23" y="44.2" width="18" height="7.4" rx="3.7" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="21.8" y="39.8" width="20.4" height="6.8" rx="3.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />

          {/* Plump signature Amethyst bulb dome */}
          <path
            d="M32 9.8 C21.2 9.8 13.4 17.8 13.4 27.6 C13.4 33.4 16.6 38.2 21.2 41.2 C22.4 42 23.2 43.2 23.4 44.4 H40.6 C40.8 43.2 41.6 42 42.8 41.2 C47.4 38.2 50.6 33.4 50.6 27.6 C50.6 17.8 42.8 9.8 32 9.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 7.6 C21.2 7.6 13.4 15.6 13.4 25.4 C13.4 31.2 16.6 36 21.2 39 C22.4 39.8 23.2 41 23.4 42.2 H40.6 C40.8 41 41.6 39.8 42.8 39 C47.4 36 50.6 31.2 50.6 25.4 C50.6 15.6 42.8 7.6 32 7.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Frosted dome glow & specular pill */}
          <path d="M18.4 22.8 A14.4 14.4 0 0 1 39.2 14.2 C33.5 19.6 24.4 23.4 18.4 22.8 Z" fill={`url(#${uid}-dome)`} />
          <path d="M18.8 21.6 C19.6 16.4 23.4 12.6 28.4 11.4" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.74" />

          {/* Glowing Gold filament star core */}
          <g className="orias-ch orias-ch-pop">
            <ClaySpark uid={uid} cx={32} cy={25.8} r={7.6} className={active ? 'orias-ico-pop-badge' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 15. PUZZLE (Teka-Teki — Interlocking Pieces Gently Float Apart on Hover -> Snap Tight on Click) ==================== */
  puzzle: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      {/* Left/Bottom signature Amethyst jigsaw piece — spreads BL on hover */}
      <g className="orias-ch orias-ch-spread-bl">
        <g key={`pz1-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          {/* Extruded base */}
          <path
            d="M15.4 21.8 H23.6 C23.6 17.8 26.8 14.8 30.8 14.8 C34.8 14.8 38 17.8 38 21.8 H41.2 C44.6 21.8 47.4 24.6 47.4 28 V33.6 C44 33.6 41.2 36.2 41.2 39.6 C41.2 43 44 45.6 47.4 45.6 V48.4 C47.4 51.8 44.6 54.6 41.2 54.6 H15.4 C12 54.6 9.2 51.8 9.2 48.4 V28 C9.2 24.6 12 21.8 15.4 21.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Amethyst tile */}
          <path
            d="M15.4 19.6 H23.6 C23.6 15.6 26.8 12.6 30.8 12.6 C34.8 12.6 38 15.6 38 19.6 H41.2 C44.6 19.6 47.4 22.4 47.4 25.8 V31.4 C44 31.4 41.2 34 41.2 37.4 C41.2 40.8 44 43.4 47.4 43.4 V46.2 C47.4 49.6 44.6 52.4 41.2 52.4 H15.4 C12 52.4 9.2 49.6 9.2 46.2 V25.8 C9.2 22.4 12 19.6 15.4 19.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M14.5 24.8 V39" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />
          <circle cx="30.8" cy="18" r="2.1" fill="#FFFFFF" opacity="0.72" />
        </g>
      </g>

      {/* Interlocking right Gold connector tab piece — slides NE on hover */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={`pz2-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <circle cx="49.2" cy="39.2" r="7.4" fill={`url(#${uid}-gold-base)`} />
          <circle
            cx="49.2"
            cy="37.4"
            r="7.4"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <circle cx="47.2" cy="35.4" r="2" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      {/* Upper-left Ice accent dot/knob */}
      <g className="orias-ch orias-ch-spread-tl">
        <circle cx="20" cy="37.2" r="5" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        <circle cx="18.6" cy="35.8" r="1.4" fill="#FFFFFF" opacity="0.88" />
      </g>
    </g>
  ),

  /* ==================== 16. HOURGLASS (Jam Pasir — Sand Flows & Caps Glow on Hover) ==================== */
  hourglass: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={18.5} ry={3.6} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={22} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={42} r={4.4} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        {/* Twin side Lavender pillars */}
        <rect x="16.4" y="13.5" width="4.2" height="37" rx="2.1" fill={`url(#${uid}-lavender)`} />
        <rect x="43.4" y="13.5" width="4.2" height="37" rx="2.1" fill={`url(#${uid}-lavender)`} />

        {/* Frosted Acrylic Glass pinched twin-bulb chamber */}
        <path
          d="M19.8 14.5 H44.2 V18.6 C44.2 25.2 38.6 30.2 34.4 32 C38.6 33.8 44.2 38.8 44.2 45.4 V49.5 H19.8 V45.4 C19.8 38.8 25.4 33.8 29.6 32 C25.4 30.2 19.8 25.2 19.8 18.6 Z"
          fill={`url(#${uid}-glass)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />

        {/* Upper Gold sand cone — sinks slightly on hover */}
        <g className="orias-ch orias-ch-sink">
          <path d="M23.2 21.5 H40.8 C39.4 26.2 35.6 29.4 32 30.8 C28.4 29.4 24.6 26.2 23.2 21.5 Z" fill={`url(#${uid}-gold)`} />
        </g>

        {/* Trickling gold sand droplets */}
        <circle cx="32" cy="33.4" r="1.4" fill={`url(#${uid}-gold)`} />
        <circle cx="32" cy="37.6" r="1.4" fill={`url(#${uid}-gold)`} />

        {/* Lower Gold sand mound — pops fuller on hover */}
        <g className="orias-ch orias-ch-origin-bottom orias-ch-pop">
          <path d="M22.8 48.2 C24.8 43.2 28.4 40.6 32 40.6 C35.6 40.6 39.2 43.2 41.2 48.2 Z" fill={`url(#${uid}-gold)`} />
          <circle cx="30.6" cy="44.2" r="1.3" fill="#FFFFFF" opacity="0.82" />
        </g>

        {/* Glass highlight */}
        <path d="M23 19.2 C23.4 22.8 25.4 25.6 27.8 27.6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.82" />

        {/* Top & Bottom signature Amethyst caps */}
        <g className="orias-ch orias-ch-nudge-up">
          <rect x="13" y="9.4" width="38" height="7.4" rx="3.7" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="13" y="7.6" width="38" height="7.4" rx="3.7" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M18.5 10.2 H36" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
        </g>

        <rect x="13" y="49.2" width="38" height="7.4" rx="3.7" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="13" y="47.2" width="38" height="7.4" rx="3.7" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M18.5 49.8 H36" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
      </g>
    </g>
  ),

  /* ==================== 17. REPEAT (Ulang — Twin Arrows Flow & Core Orb Spins on Hover) ==================== */
  repeat: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={18} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <ClaySpark uid={uid} cx={44} cy={44} r={4.4} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
        {/* Top signature Amethyst sweeping arrow — nudges right on hover */}
        <g className="orias-ch orias-ch-nudge-right">
          <path
            d="M12.5 31.2 C12.5 21.4 20.5 15.6 31.5 15.6 H47.2"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="8.2"
            strokeLinecap="round"
            transform="translate(0 2)"
          />
          <path
            d="M12.5 29.8 C12.5 20 20.5 14.2 31.5 14.2 H47.2"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Arrowhead */}
          <path
            d="M41.2 9.4 L49.6 15.4 C51.2 16.5 51.2 18.8 49.6 20 L41.2 26"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="7.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.6)"
          />
          <path
            d="M41.2 8 L49.6 14 C51.2 15.1 51.2 17.4 49.6 18.6 L41.2 24.6"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M18.5 17.4 C22.5 15 27.5 14.2 34 14.2" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
        </g>

        {/* Bottom Glacial Ice sweeping arrow — nudges left on hover */}
        <g className="orias-ch orias-ch-nudge-left">
          <path
            d="M51.5 34.8 C51.5 44.6 43.5 50.4 32.5 50.4 H16.8"
            fill="none"
            stroke={`url(#${uid}-ice-base)`}
            strokeWidth="8.2"
            strokeLinecap="round"
            transform="translate(0 2)"
          />
          <path
            d="M51.5 33.4 C51.5 43.2 43.5 49 32.5 49 H16.8"
            fill="none"
            stroke={`url(#${uid}-ice)`}
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Arrowhead */}
          <path
            d="M22.8 40 L14.4 46 C12.8 47.1 12.8 49.4 14.4 50.6 L22.8 56.6"
            fill="none"
            stroke={`url(#${uid}-ice-base)`}
            strokeWidth="7.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.6)"
          />
          <path
            d="M22.8 38.6 L14.4 44.6 C12.8 45.7 12.8 48 14.4 49.2 L22.8 55.2"
            fill="none"
            stroke={`url(#${uid}-ice)`}
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M45.5 45.8 C41.5 48.2 36.5 49 30 49" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        </g>

        {/* Central Gold clay hub jewel */}
        <g className="orias-ch orias-ch-spin-45">
          <circle cx="32" cy="33" r="6.4" fill={`url(#${uid}-gold-base)`} />
          <circle cx="32" cy="31.6" r="6.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="30.2" cy="29.8" r="1.9" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 18. MEDAL (Medali — Medallion Lifts & Twin Victory Sparks Bloom on Hover) ==================== */
  medal: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.4} rx={16.5} ry={3.6} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <ClaySpark uid={uid} cx={22} cy={36} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <ClaySpark uid={uid} cx={42} cy={36} r={4.8} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-crown-settle' : undefined}>
        {/* Left & Right draped V-ribbons */}
        <g className="orias-ch orias-ch-origin-top orias-ch-nudge-left">
          <path
            d="M14.5 7.5 H25.2 L33.2 26.2 H23.5 Z"
            fill={`url(#${uid}-coral-base)`}
            transform="translate(0 1.4)"
          />
          <path
            d="M14.5 6.5 H25.2 L33.2 25.2 H23.5 Z"
            fill={`url(#${uid}-coral)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
        </g>

        <g className="orias-ch orias-ch-origin-top orias-ch-nudge-right">
          <path
            d="M49.5 7.5 H38.8 L30.8 26.2 H40.5 Z"
            fill={`url(#${uid}-ice-base)`}
            transform="translate(0 1.4)"
          />
          <path
            d="M49.5 6.5 H38.8 L30.8 25.2 H40.5 Z"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
        </g>

        {/* Hanging Gold connector clasp + Amethyst beveled medallion — lifts on hover */}
        <g className="orias-ch orias-ch-lift">
          <rect x="26.5" y="21.4" width="11" height="6.8" rx="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />

          {/* Extruded base */}
          <circle cx="32" cy="41.8" r="16.4" fill={`url(#${uid}-amethyst-base)`} />
          {/* Main signature Amethyst medallion */}
          <circle
            cx="32"
            cy="39.4"
            r="16.4"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M20.2 32.2 A13.6 13.6 0 0 1 32.8 25.6" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

          {/* Inner Gold bezel ring */}
          <circle cx="32" cy="39.8" r="11.8" fill="#2A106B" opacity="0.22" />
          <circle cx="32" cy="39.4" r="11.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="32" cy="39.4" r="8.4" fill={`url(#${uid}-cream)`} opacity="0.34" />

          {/* Center 3D Gold star */}
          <g className="orias-ch orias-ch-pop">
            <ClaySpark uid={uid} cx={32} cy={39.4} r={7.6} className={active ? 'orias-ico-jewel-pop' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),
};
