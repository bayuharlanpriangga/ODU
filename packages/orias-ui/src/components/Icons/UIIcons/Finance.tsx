import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/** Mini 3D clay coin satellite used for finance idle-hover blooms */
function MiniClayCoin({
  uid,
  grad = 'gold',
  cx,
  cy,
  r = 5.4,
}: {
  uid: string;
  grad?: string;
  cx: number;
  cy: number;
  r?: number;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy + 1.1} r={r} fill={`url(#${uid}-${grad}-base)`} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={`url(#${uid}-${grad})`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1"
      />
      <circle cx={cx} cy={cy} r={r * 0.56} fill="#FFFFFF" opacity="0.26" />
      <circle cx={cx - r * 0.28} cy={cy - r * 0.28} r={r * 0.22} fill="#FFFFFF" opacity="0.9" />
    </g>
  );
}

/**
 * 18 Finance & Commerce Icons — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Tactile storytelling (golden card peeks out of wallet + coins bloom,
 *   chart bars lift with top star, pie slice detaches, package lid opens with sparkle,
 *   delivery truck puffs exhaust & nudges forward).
 * - CLICK ACTIVE: Hover locks OFF (`data-orias-active="true"`) so satellites smoothly
 *   converge back into the unified Luminous Glacial Ice + Gold icon.
 */
export const FINANCE_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. WALLET (Dompet — Golden Card Peeks & Coins Bloom on Hover) ==================== */
  wallet: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={22} ry={4.1} />

      {/* Mini gold coins pop out on idle-hover, smoothly tucking back on click */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayCoin uid={uid} grad="gold" cx={24} cy={22} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <MiniClayCoin uid={uid} grad="gold" cx={42} cy={20} r={4.2} />
      </g>

      {/* Back wallet spine shell */}
      <rect
        x="8"
        y="17.6"
        width="46.5"
        height="35.8"
        rx="11"
        fill={`url(#${uid}-amethyst-base)`}
      />
      <rect
        x="8"
        y="15.4"
        width="46.5"
        height="35.6"
        rx="11"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.4"
      />

      {/* Golden credit card tucked inside wallet — peeks up on hover */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-files">
        <g key={`wc-${animKey}`} className={active ? 'orias-clay-folder-pop' : undefined}>
          <rect
            x="14"
            y="14"
            width="34"
            height="19.5"
            rx="5.6"
            fill={`url(#${uid}-gold-base)`}
            transform="translate(0 1.4)"
          />
          <rect
            x="14"
            y="13"
            width="34"
            height="19.5"
            rx="5.6"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <rect x="18.6" y="17.2" width="8.2" height="5" rx="2" fill={`url(#${uid}-cream)`} opacity="0.9" />
          <path d="M31 19.6 H42.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>

      {/* Frosted amethyst front pocket */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-flap">
        <g key={`wf-${animKey}`} className={active ? 'orias-clay-flap-tilt' : undefined}>
          <rect
            x="7.5"
            y="24.2"
            width="47.5"
            height="29.4"
            rx="10.5"
            fill={`url(#${uid}-amethyst-base)`}
            opacity="0.92"
          />
          <rect
            x="7.5"
            y="22"
            width="47.5"
            height="29.4"
            rx="10.5"
            fill={`url(#${uid}-glass-tint)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.6"
          />
          <path d="M14.5 25.8 H37.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.76" />
        </g>
      </g>

      {/* Tactile right clasp tongue + pearl snap button */}
      <g className="orias-ch orias-ch-pop">
        <g key={`wcl-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <rect
            x="38.2"
            y="31.4"
            width="19.2"
            height="13.4"
            rx="6.7"
            fill="#2A106B"
            opacity="0.22"
          />
          <rect
            x="38.2"
            y="30.8"
            width="19.2"
            height="13"
            rx="6.5"
            fill={`url(#${uid}-gold-base)`}
          />
          <rect
            x="38.2"
            y="29.4"
            width="19.2"
            height="13"
            rx="6.5"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <circle cx="44.8" cy="35.9" r="3.1" fill={`url(#${uid}-cream)`} />
          <circle cx="43.8" cy="34.9" r="1.1" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={13} r={5.1} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 2. COINS (Koin — Stack Lifts & Mini Coins Bloom on Hover) ==================== */
  coins: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={25.5} cy={56.6} rx={15} ry={3.8} />
      <ClayShadow uid={uid} cx={41.5} cy={57.6} rx={14} ry={3.5} />

      {/* Satellite mini coins bloom on idle-hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayCoin uid={uid} grad="gold" cx={22} cy={22} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={43} cy={20} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <MiniClayCoin uid={uid} grad="ice" cx={33} cy={18} r={4.1} />
      </g>

      {/* Left Amethyst tall coin cylinder stack */}
      <g key={`cl-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        {/* Bottom disc */}
        <path
          d="M10.5 41.2 V47.6 C10.5 51.6 17.4 54.4 25.5 54.4 C33.6 54.4 40.5 51.6 40.5 47.6 V41.2 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <ellipse cx="25.5" cy="41.2" rx="15" ry="6.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />

        {/* Middle disc */}
        <path
          d="M10.5 31.8 V38.2 C10.5 42.2 17.4 45 25.5 45 C33.6 45 40.5 42.2 40.5 38.2 V31.8 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <ellipse cx="25.5" cy="31.8" rx="15" ry="6.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />

        {/* Top hero coin lifts on hover */}
        <g className="orias-ch orias-ch-lift">
          <path
            d="M10.5 22 V28.4 C10.5 32.4 17.4 35.2 25.5 35.2 C33.6 35.2 40.5 32.4 40.5 28.4 V22 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <ellipse cx="25.5" cy="22" rx="15" ry="6.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.35" />
          <ellipse cx="25.5" cy="22" rx="9.4" ry="3.6" fill={`url(#${uid}-lavender)`} opacity="0.52" />
          <path d="M16.2 19.6 C18.8 18 22.8 17.4 26.8 17.6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>

      {/* Front-right radiant Gold coin stack */}
      <g className="orias-ch orias-ch-nudge-up">
        <g key={`cr-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '75ms' } : undefined}>
          {/* Cast shadow onto left stack */}
          <ellipse cx="40.5" cy="49.8" rx="14.5" ry="6.4" fill="#2A106B" opacity="0.22" />
          {/* Bottom gold disc */}
          <path
            d="M27.5 43.2 V49.4 C27.5 53.2 33.8 55.8 41.5 55.8 C49.2 55.8 55.5 53.2 55.5 49.4 V43.2 Z"
            fill={`url(#${uid}-gold-base)`}
          />
          <ellipse cx="41.5" cy="43.2" rx="14" ry="5.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />

          {/* Top gold disc */}
          <path
            d="M27.5 34.4 V40.4 C27.5 44.2 33.8 46.8 41.5 46.8 C49.2 46.8 55.5 44.2 55.5 40.4 V34.4 Z"
            fill={`url(#${uid}-gold-base)`}
          />
          <ellipse cx="41.5" cy="34.4" rx="14" ry="5.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.35" />
          <ellipse cx="41.5" cy="34.4" rx="8.6" ry="3.3" fill={`url(#${uid}-cream)`} opacity="0.45" />
          <path d="M33.2 32.2 C35.6 30.8 39 30.2 42.6 30.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.86" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 3. BILLING (Tagihan — Statement Lifts & Coin Badge Pops on Hover) ==================== */
  billing: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={57.6} rx={19.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={18} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <MiniClayCoin uid={uid} grad="gold" cx={44} cy={22} r={4.4} />
      </g>

      {/* Secondary lavender backing sheet */}
      <g className="orias-ch orias-ch-fan-left">
        <rect
          x="10.5"
          y="11"
          width="36"
          height="44.5"
          rx="9"
          transform="rotate(-5 28.5 33)"
          fill={`url(#${uid}-lavender)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.2"
        />
      </g>

      {/* Hero billing invoice card */}
      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          <rect x="13" y="10.4" width="36.5" height="45.6" rx="9.5" fill={`url(#${uid}-cream-base)`} />
          <rect
            x="13"
            y="8.2"
            width="36.5"
            height="45.6"
            rx="9.5"
            fill={`url(#${uid}-cream)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />

          {/* Signature amethyst header banner */}
          <path
            d="M13 17.7 C13 12.4 17.2 8.2 22.5 8.2 H40 C45.3 8.2 49.5 12.4 49.5 17.7 V21.4 H13 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <path d="M18.5 12.4 H34" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />

          {/* Invoice rows */}
          <rect x="18.6" y="26.4" width="17.5" height="4" rx="2" fill={`url(#${uid}-amethyst)`} opacity="0.34" />
          <rect x="39" y="26.4" width="5.4" height="4" rx="2" fill={`url(#${uid}-ice)`} />
          <rect x="18.6" y="34" width="13.5" height="3.8" rx="1.9" fill={`url(#${uid}-lavender)`} />
          <rect x="36.2" y="34" width="8.2" height="3.8" rx="1.9" fill={`url(#${uid}-lavender)`} />

          {/* Frosted total strip */}
          <rect x="18.2" y="42" width="16" height="5.4" rx="2.7" fill={`url(#${uid}-ice)`} opacity="0.88" />
        </g>
      </g>

      {/* Plump Gold payment coin seal in lower-right */}
      <g className="orias-ch orias-ch-pop">
        <g key={`bc-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="46.2" cy="45.8" r="10.4" fill="#2A106B" opacity="0.2" />
          <circle cx="46.2" cy="45.2" r="10.2" fill={`url(#${uid}-gold-base)`} />
          <circle
            cx="46.2"
            cy="43.4"
            r="10.2"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <path
            d="M42.2 43.4 L45 46.2 L50.6 40.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  ),

  /* ==================== 4. CREDIT-CARD (Kartu — Second Card Fans Out & Chip Glints on Hover) ==================== */
  'credit-card': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={55.8} rx={23} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5} />
      </g>

      {/* Secondary Glacial Ice card tucked behind — fans out on idle-hover */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <g key={`cc2-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <rect
            x="9.5"
            y="14"
            width="45"
            height="30"
            rx="8.5"
            transform="rotate(-8 32 29)"
            fill={`url(#${uid}-ice-base)`}
            opacity="0.7"
          />
          <rect
            x="9.5"
            y="12.2"
            width="45"
            height="30"
            rx="8.5"
            transform="rotate(-8 32 27.2)"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
        </g>
      </g>

      {/* Hero Amethyst 3D Bank Card */}
      <g className="orias-ch orias-ch-lift">
        <g key={`cc1-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <rect x="6.5" y="21.6" width="51" height="32.4" rx="9.5" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="6.5"
            y="19.2"
            width="51"
            height="32.4"
            rx="9.5"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Frosted glass glossy diagonal band */}
          <path
            d="M25 19.2 H41 L28 51.6 H12 Z"
            fill={`url(#${uid}-glass)`}
            opacity="0.28"
          />
          <path d="M13.5 23 H36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />

          {/* Gold EMV Chip */}
          <g className="orias-ch orias-ch-pop">
            <rect x="13" y="28.4" width="12.2" height="9.4" rx="3" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
            <rect
              x="13"
              y="27.6"
              width="12.2"
              height="9.4"
              rx="3"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1"
            />
            <path d="M16.2 30.8 H22" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.72" />
          </g>

          {/* Card number frosted pills */}
          <rect x="13.2" y="42.4" width="11" height="3.6" rx="1.8" fill="#FFFFFF" opacity="0.82" />
          <rect x="27" y="42.4" width="8.5" height="3.6" rx="1.8" fill="#FFFFFF" opacity="0.56" />

          {/* Twin overlapping Coral + Gold network spheres */}
          <circle cx="43.6" cy="43.8" r="4.8" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <circle cx="49" cy="43.8" r="4.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 5. RECEIPT (Struk — Paper Feeds Out & Sparkles Bloom on Hover) ==================== */
  receipt: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={18} ry={3.6} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={20} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <MiniClayCoin uid={uid} grad="gold" cx={42} cy={36} r={4.4} />
      </g>

      {/* Top Amethyst receipt printer lip */}
      <rect x="10" y="9.2" width="44" height="11.5" rx="5.6" fill={`url(#${uid}-amethyst-base)`} />
      <rect
        x="10"
        y="7.2"
        width="44"
        height="11.2"
        rx="5.6"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.4"
      />
      <rect x="15.5" y="13.2" width="33" height="3.2" rx="1.6" fill="#2A106B" opacity="0.35" />
      <path d="M16.5 10.2 H36" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.68" />

      {/* Scalloped 3D receipt paper feeding downward on hover */}
      <g className="orias-ch orias-ch-nudge-down">
        <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
          {/* Extruded base */}
          <path
            d="M15.5 16.5 H48.5 V52.2 C48.5 54.4 45.8 55.6 44.2 54.2 L41.2 51.6 C40.1 50.6 38.4 50.6 37.3 51.6 L34.2 54.2 C33 55.3 31 55.3 29.8 54.2 L26.7 51.6 C25.6 50.6 23.9 50.6 22.8 51.6 L19.8 54.2 C18.2 55.6 15.5 54.4 15.5 52.2 Z"
            fill={`url(#${uid}-cream-base)`}
          />
          {/* Main porcelain paper */}
          <path
            d="M15.5 14.5 H48.5 V50 C48.5 52.2 45.8 53.4 44.2 52 L41.2 49.4 C40.1 48.4 38.4 48.4 37.3 49.4 L34.2 52 C33 53.1 31 53.1 29.8 52 L26.7 49.4 C25.6 48.4 23.9 48.4 22.8 49.4 L19.8 52 C18.2 53.4 15.5 52.2 15.5 50 Z"
            fill={`url(#${uid}-cream)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.35"
          />
          {/* Cast shadow under slot */}
          <rect x="15.5" y="14.5" width="33" height="4.2" fill="#2A106B" opacity="0.16" />

          {/* Line items */}
          <rect x="20.4" y="22.8" width="14.5" height="3.8" rx="1.9" fill={`url(#${uid}-amethyst)`} opacity="0.45" />
          <rect x="38.2" y="22.8" width="5.4" height="3.8" rx="1.9" fill={`url(#${uid}-ice)`} />

          <rect x="20.4" y="30.4" width="11.8" height="3.8" rx="1.9" fill={`url(#${uid}-lavender)`} />
          <rect x="36.2" y="30.4" width="7.4" height="3.8" rx="1.9" fill={`url(#${uid}-lavender)`} />

          {/* Gold total pill */}
          <g className="orias-ch orias-ch-pop">
            <rect x="20.4" y="38.6" width="23.2" height="6.2" rx="3.1" fill={`url(#${uid}-gold-base)`} transform="translate(0 0.9)" />
            <rect
              x="20.4"
              y="37.8"
              width="23.2"
              height="6.2"
              rx="3.1"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1"
            />
            <path d="M24 40.2 H32" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 6. CHART-BAR (Grafik Batang — Bars Rise & Top Star Pops on Hover) ==================== */
  'chart-bar': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={22.5} ry={4} />

      {/* Top star pops above tallest bar on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={47.5} cy={14} r={5.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx={21} cy={28} r={3.2} fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Bar 1: Ice short bar */}
      <g className="orias-ch orias-ch-nudge-up">
        <g key={`b1-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <rect x="10.2" y="31.8" width="12.2" height="19.6" rx="5.2" fill={`url(#${uid}-ice-base)`} />
          <rect
            x="10.2"
            y="29.6"
            width="12.2"
            height="19.6"
            rx="5.2"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <path d="M13.6 33.4 V41.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Bar 2: Gold medium bar */}
      <g className="orias-ch orias-ch-lift">
        <g key={`b2-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined} style={active ? { animationDelay: '65ms' } : undefined}>
          <rect x="25.9" y="22.8" width="12.2" height="28.6" rx="5.2" fill={`url(#${uid}-gold-base)`} />
          <rect
            x="25.9"
            y="20.6"
            width="12.2"
            height="28.6"
            rx="5.2"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.3"
          />
          <path d="M29.3 24.4 V36" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>

      {/* Bar 3: Signature Amethyst tall hero bar */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-files">
        <g key={`b3-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined} style={active ? { animationDelay: '120ms' } : undefined}>
          <rect x="41.6" y="13.4" width="12.2" height="38" rx="5.2" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="41.6"
            y="11.2"
            width="12.2"
            height="38"
            rx="5.2"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M45 15.2 V31" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>

      {/* Grounded frosted lavender base plinth */}
      <rect x="6.5" y="48.8" width="51" height="7" rx="3.5" fill={`url(#${uid}-lavender-base)`} />
      <rect
        x="6.5"
        y="47"
        width="51"
        height="6.8"
        rx="3.4"
        fill={`url(#${uid}-lavender)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.2"
      />
      <path d="M13 49.4 H38" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
    </g>
  ),

  /* ==================== 7. TRENDING-UP (Tren Naik — Arrow Launches NE & Sparks Bloom on Hover) ==================== */
  'trending-up': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.8} rx={22} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx={22} cy={22} r={3.4} fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Frosted Amethyst clay backdrop plaque */}
      <rect x="7" y="13.8" width="50" height="40.5" rx="12" fill={`url(#${uid}-amethyst-base)`} />
      <rect
        x="7"
        y="11.2"
        width="50"
        height="40.5"
        rx="12"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.5"
      />
      <rect x="11" y="15.2" width="42" height="32.5" rx="8.5" fill={`url(#${uid}-cream)`} opacity="0.16" />
      <path d="M15.5 14.8 H37.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />

      {/* Rising sculpted 3D Mint + Gold trend ribbon */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={animKey} className={active ? 'orias-ico-launch-ne' : undefined}>
          {/* Cast shadow */}
          <path
            d="M15 41.8 L25.6 31.2 L33.4 37.8 L48 22.8"
            fill="none"
            stroke="#2A106B"
            strokeWidth="7.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.24"
            transform="translate(0 2)"
          />
          {/* Base rim */}
          <path
            d="M15 41.2 L25.6 30.6 L33.4 37.2 L48 22.2"
            fill="none"
            stroke={`url(#${uid}-mint-base)`}
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.4)"
          />
          {/* Main mint tube */}
          <path
            d="M15 40.4 L25.6 29.8 L33.4 36.4 L48 21.4"
            fill="none"
            stroke={`url(#${uid}-mint)`}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.6 39.2 L25.2 29.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Bold Gold arrowhead */}
          <path
            d="M36.5 19.6 H48.8 C50.5 19.6 51.8 20.9 51.8 22.6 V34.8"
            fill="none"
            stroke={`url(#${uid}-gold-base)`}
            strokeWidth="6.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.5)"
          />
          <path
            d="M36.5 18.8 H48.8 C50.5 18.8 51.8 20.1 51.8 21.8 V34"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="6.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="21" r="1.7" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 8. TRENDING-DOWN (Tren Turun — Coral Ribbon Dips & Echoes on Hover) ==================== */
  'trending-down': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.8} rx={22} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <circle cx={42} cy={38} r={3.8} fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-down">
        <ClaySpark uid={uid} cx={46} cy={42} r={4.4} />
      </g>

      {/* Frosted Amethyst clay backdrop plaque */}
      <rect x="7" y="13.8" width="50" height="40.5" rx="12" fill={`url(#${uid}-amethyst-base)`} />
      <rect
        x="7"
        y="11.2"
        width="50"
        height="40.5"
        rx="12"
        fill={`url(#${uid}-amethyst)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.5"
      />
      <rect x="11" y="15.2" width="42" height="32.5" rx="8.5" fill={`url(#${uid}-cream)`} opacity="0.16" />
      <path d="M15.5 14.8 H37.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />

      {/* Descending sculpted 3D Coral + Amber ribbon */}
      <g className="orias-ch orias-ch-sink">
        <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
          <path
            d="M15 22.8 L25.6 33.4 L33.4 26.8 L48 41.8"
            fill="none"
            stroke="#2A106B"
            strokeWidth="7.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.24"
            transform="translate(0 2)"
          />
          <path
            d="M15 22.2 L25.6 32.8 L33.4 26.2 L48 41.2"
            fill="none"
            stroke={`url(#${uid}-coral-base)`}
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.4)"
          />
          <path
            d="M15 21.4 L25.6 32 L33.4 25.4 L48 40.4"
            fill="none"
            stroke={`url(#${uid}-coral)`}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 21 L24.6 29.8"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Coral/Amber downward arrowhead */}
          <path
            d="M36.5 43.4 H48.8 C50.5 43.4 51.8 42.1 51.8 40.4 V28.2"
            fill="none"
            stroke={`url(#${uid}-amber-base)`}
            strokeWidth="6.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.5)"
          />
          <path
            d="M36.5 42.6 H48.8 C50.5 42.6 51.8 41.3 51.8 39.6 V27.4"
            fill="none"
            stroke={`url(#${uid}-amber)`}
            strokeWidth="6.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="40.4" r="1.7" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 9. PIE-CHART (Diagram Lingkaran — Golden Slice Slides Outward on Hover) ==================== */
  'pie-chart': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={57.8} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5.2} />
      </g>

      {/* Main 3/4 Amethyst 3D pie body */}
      <g key={`pm-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        {/* Extruded base */}
        <path
          d="M30 35.6 V13.6 C17.8 13.6 8 23.4 8 35.6 C8 47.8 17.8 57.6 30 57.6 C42.2 57.6 52 47.8 52 35.6 H30 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        {/* Primary Amethyst body */}
        <path
          d="M30 33 V11 C17.8 11 8 20.8 8 33 C8 45.2 17.8 55 30 55 C42.2 55 52 45.2 52 33 H30 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />

        {/* Lower-left Ice secondary sector */}
        <path
          d="M30 33 L14.4 48.6 C18.4 52.6 23.9 55 30 55 C42.2 55 52 45.2 52 33 H30 Z"
          fill={`url(#${uid}-ice)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.2"
        />
        <path d="M13.4 25 A18.2 18.2 0 0 1 26.8 14.2" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.68" />
        <path d="M12.5 31 A18 18 0 0 1 28 15 C25 22 19 28 12.5 31 Z" fill={`url(#${uid}-dome)`} opacity="0.65" />
      </g>

      {/* Detached top-right Golden wedge slice — glides outward NE on hover! */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={`ps-${animKey}`} className={active ? 'orias-ico-launch-ne' : undefined}>
          {/* Cast shadow */}
          <path
            d="M34.2 30.8 V10.4 C45.5 10.4 54.6 19.5 54.6 30.8 Z"
            fill="#2A106B"
            opacity="0.22"
            transform="translate(-1 1.6)"
          />
          {/* Gold base */}
          <path
            d="M34.6 30.4 V10 C45.8 10 55 19.2 55 30.4 Z"
            fill={`url(#${uid}-gold-base)`}
          />
          {/* Gold slice top */}
          <path
            d="M34.6 28.4 V8 C45.8 8 55 17.2 55 28.4 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M38.2 12.4 A15.5 15.5 0 0 1 50.2 23.2" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.82" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 10. PERCENT (Persen — Orbs Spread Out & Bar Tilts on Hover) ==================== */
  percent: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <ClaySpark uid={uid} cx={22} cy={42} r={4.2} />
      </g>

      {/* Top-left plump Gold ring orb — spreads TL on hover */}
      <g className="orias-ch orias-ch-spread-tl">
        <g key={`ptl-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <circle cx="19.5" cy="21.4" r="10.4" fill={`url(#${uid}-gold-base)`} />
          <circle
            cx="19.5"
            cy="19.2"
            r="10.4"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <circle cx="19.5" cy="19.2" r="4.3" fill={`url(#${uid}-cream)`} />
          <path d="M13.8 14.8 A7.6 7.6 0 0 1 20 11.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        </g>
      </g>

      {/* Bottom-right plump Ice ring orb — spreads BR on hover */}
      <g className="orias-ch orias-ch-spread-br">
        <g key={`pbr-${animKey}`} className={active ? 'orias-clay-pop' : undefined} style={active ? { animationDelay: '70ms' } : undefined}>
          <circle cx="44.5" cy="46.8" r="10.4" fill={`url(#${uid}-ice-base)`} />
          <circle
            cx="44.5"
            cy="44.6"
            r="10.4"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <circle cx="44.5" cy="44.6" r="4.3" fill={`url(#${uid}-cream)`} />
          <path d="M38.8 40.2 A7.6 7.6 0 0 1 45 36.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        </g>
      </g>

      {/* Signature Amethyst chunky diagonal slash bar */}
      <g className="orias-ch orias-ch-pop">
        <g key={`pb-${animKey}`} className={active ? 'orias-ico-tilt-rock' : undefined}>
          <g transform="rotate(-45 32 32)">
            <rect x="6.5" y="28.2" width="51" height="10.8" rx="5.4" fill={`url(#${uid}-amethyst-base)`} />
            <rect
              x="6.5"
              y="26.2"
              width="51"
              height="10.8"
              rx="5.4"
              fill={`url(#${uid}-amethyst)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.4"
            />
            <path d="M13.5 29.6 H41" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.72" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 11. SHOPPING-BAG (Tas Belanja — Gift Parcels Peek Out & Handle Lifts on Hover) ==================== */
  'shopping-bag': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={20.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={18} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={18} r={4.8} />
      </g>

      {/* Curved 3D Gold tote handle */}
      <g className="orias-ch orias-ch-lift">
        <path
          d="M22.5 24 V16.5 C22.5 11.2 26.8 7.2 32 7.2 C37.2 7.2 41.5 11.2 41.5 16.5 V24"
          fill="none"
          stroke={`url(#${uid}-gold-base)`}
          strokeWidth="5.4"
          strokeLinecap="round"
          transform="translate(0 1.3)"
        />
        <path
          d="M22.5 23.2 V16 C22.5 10.7 26.8 6.7 32 6.7 C37.2 6.7 41.5 10.7 41.5 16 V23.2"
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M24.2 14.5 C25 10.8 28 8.8 31.6 8.6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.82"
        />
      </g>

      {/* Gift parcels tucked inside bag — peek up on hover */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-files">
        <g key={`bg-${animKey}`} className={active ? 'orias-clay-folder-pop' : undefined}>
          <rect
            x="17"
            y="16.4"
            width="16"
            height="14"
            rx="4.2"
            transform="rotate(-8 25 23)"
            fill={`url(#${uid}-coral)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.1"
          />
          <rect
            x="31.5"
            y="16.8"
            width="15.5"
            height="13.5"
            rx="4.2"
            transform="rotate(7 39 23)"
            fill={`url(#${uid}-mint)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.1"
          />
        </g>
      </g>

      {/* Hero sculpted Amethyst boutique tote body */}
      <g key={`bb-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <path
          d="M12.5 26.8 C12.8 23.6 15.5 21.2 18.8 21.2 H45.2 C48.5 21.2 51.2 23.6 51.5 26.8 L53.6 47.4 C54.1 52.4 50.2 56.6 45.2 56.6 H18.8 C13.8 56.6 9.9 52.4 10.4 47.4 Z"
          fill={`url(#${uid}-amethyst-base)`}
        />
        <path
          d="M12.5 24.6 C12.8 21.4 15.5 19 18.8 19 H45.2 C48.5 19 51.2 21.4 51.5 24.6 L53.6 45.2 C54.1 50.2 50.2 54.4 45.2 54.4 H18.8 C13.8 54.4 9.9 50.2 10.4 45.2 Z"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />

        {/* Frosted glass front band */}
        <path
          d="M11.6 32.5 H52.4 L53.4 43.2 H10.6 Z"
          fill={`url(#${uid}-glass)`}
          opacity="0.26"
        />
        <path d="M17.5 23.4 H38" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />

        {/* Twin handle anchor eyelets + golden emblem */}
        <circle cx="22.5" cy="25.6" r="2.6" fill="#2A106B" opacity="0.24" />
        <circle cx="22.5" cy="25.2" r="2.2" fill={`url(#${uid}-cream)`} />
        <circle cx="41.5" cy="25.6" r="2.6" fill="#2A106B" opacity="0.24" />
        <circle cx="41.5" cy="25.2" r="2.2" fill={`url(#${uid}-cream)`} />

        <g className="orias-ch orias-ch-pop">
          <ClaySpark uid={uid} cx={32} cy={38.2} r={7.2} className={active ? 'orias-ico-pop-badge' : undefined} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 12. CART (Keranjang — Parcels Hop & Trolley Glides Forward on Hover) ==================== */
  cart: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={25.5} cy={57.8} rx={8.5} ry={2.8} />
      <ClayShadow uid={uid} cx={45.5} cy={57.8} rx={8.5} ry={2.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={36} cy={14} r={5} />
      </g>

      <g className="orias-ch orias-ch-nudge-right">
        <g key={animKey} className={active ? 'orias-ico-slide-right' : undefined}>
          {/* Colorful parcels sitting inside trolley — hop up on hover */}
          <g className="orias-ch orias-ch-lift">
            <rect
              x="21.5"
              y="12.6"
              width="13.5"
              height="13.5"
              rx="3.8"
              transform="rotate(-8 28 19)"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.1"
            />
            <rect
              x="34"
              y="13.8"
              width="13.5"
              height="12.5"
              rx="3.8"
              transform="rotate(9 41 20)"
              fill={`url(#${uid}-coral)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.1"
            />
          </g>

          {/* Curved handle + chassis rail */}
          <path
            d="M7.5 14.5 H14.2 C15.8 14.5 17.2 15.6 17.6 17.2 L22.2 42.4 C22.6 44.4 24.4 45.8 26.5 45.8 H49"
            fill="none"
            stroke={`url(#${uid}-lavender-base)`}
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 1.4)"
          />
          <path
            d="M7.5 13.5 H14.2 C15.8 13.5 17.2 14.6 17.6 16.2 L22.2 41.4 C22.6 43.4 24.4 44.8 26.5 44.8 H49"
            fill="none"
            stroke={`url(#${uid}-lavender)`}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Signature Amethyst rounded basket */}
          <path
            d="M17.4 22.8 H53.2 C55.6 22.8 57.3 25 56.7 27.4 L53.4 38.4 C52.6 41 50.2 42.8 47.4 42.8 H23.6 C21 42.8 18.8 41 18.3 38.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M17.4 20.6 H53.2 C55.6 20.6 57.3 22.8 56.7 25.2 L53.4 36.2 C52.6 38.8 50.2 40.6 47.4 40.6 H23.6 C21 40.6 18.8 38.8 18.3 36.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />

          {/* Frosted glass lattice slots */}
          <rect x="24.5" y="25.6" width="5" height="9.8" rx="2.5" fill={`url(#${uid}-glass)`} opacity="0.62" />
          <rect x="33.8" y="25.6" width="5" height="9.8" rx="2.5" fill={`url(#${uid}-glass)`} opacity="0.62" />
          <rect x="43.1" y="25.6" width="5" height="9.8" rx="2.5" fill={`url(#${uid}-glass)`} opacity="0.62" />
          <path d="M22.5 23.4 H46" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />

          {/* Chunky 3D Gold wheels */}
          <circle cx="25.5" cy="52" r="5.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="25.5" cy="50.6" r="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="25.5" cy="50.6" r="2.2" fill={`url(#${uid}-cream)`} />

          <circle cx="45.5" cy="52" r="5.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="45.5" cy="50.6" r="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="45.5" cy="50.6" r="2.2" fill={`url(#${uid}-cream)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. STORE (Toko — Striped Awning Lifts & Door Glows on Hover) ==================== */
  store: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={22.5} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={18} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <MiniClayCoin uid={uid} grad="gold" cx={44} cy={18} r={4.4} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
        {/* Boutique Cream building walls */}
        <rect x="11" y="25.8" width="42" height="30.2" rx="8.5" fill={`url(#${uid}-cream-base)`} />
        <rect
          x="11"
          y="23.6"
          width="42"
          height="30.2"
          rx="8.5"
          fill={`url(#${uid}-cream)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />
        {/* Awning cast shadow */}
        <rect x="11" y="25.6" width="42" height="6.2" fill="#2A106B" opacity="0.16" />

        {/* Frosted Ice display window */}
        <g className="orias-ch orias-ch-pop">
          <rect x="15.8" y="34" width="14.2" height="12.4" rx="4.2" fill={`url(#${uid}-ice-base)`} transform="translate(0 1)" />
          <rect
            x="15.8"
            y="33.2"
            width="14.2"
            height="12.4"
            rx="4.2"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <path d="M18.6 36.2 L23.5 36.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.82" />
        </g>

        {/* Golden arched boutique door */}
        <g className="orias-ch orias-ch-origin-bottom orias-ch-door">
          <g className={active ? 'orias-ico-home-door' : undefined}>
            <path
              d="M34.6 53.8 V39.4 C34.6 35.8 37.6 33 41.2 33 C44.8 33 47.8 35.8 47.8 39.4 V53.8 Z"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.2"
            />
            <circle cx="44.2" cy="44.6" r="1.7" fill="#FFFFFF" opacity="0.92" />
          </g>
        </g>

        {/* Sculpted scalloped Amethyst & Coral awning canopy — lifts on hover */}
        <g className="orias-ch orias-ch-lift">
          {/* Extruded base */}
          <path
            d="M7.5 23.4 L11.5 12.2 C12.4 9.8 14.7 8.2 17.3 8.2 H46.7 C49.3 8.2 51.6 9.8 52.5 12.2 L56.5 23.4 C57.2 26.8 54.6 29.8 51.2 29.8 C48.8 29.8 46.8 28.4 45.8 26.4 C44.6 28.4 42.4 29.8 39.8 29.8 C37.2 29.8 35 28.4 33.8 26.4 C32.6 28.4 30.4 29.8 27.8 29.8 C25.2 29.8 23 28.4 21.8 26.4 C20.8 28.4 18.8 29.8 16.4 29.8 C12.8 29.8 6.8 26.8 7.5 23.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Amethyst awning */}
          <path
            d="M7.5 21.4 L11.5 10.6 C12.4 8.2 14.7 6.6 17.3 6.6 H46.7 C49.3 6.6 51.6 8.2 52.5 10.6 L56.5 21.4 C57.2 24.8 54.6 27.8 51.2 27.8 C48.8 27.8 46.8 26.4 45.8 24.4 C44.6 26.4 42.4 27.8 39.8 27.8 C37.2 27.8 35 26.4 33.8 24.4 C32.6 26.4 30.4 27.8 27.8 27.8 C25.2 27.8 23 26.4 21.8 24.4 C20.8 26.4 18.8 27.8 16.4 27.8 C12.8 27.8 6.8 24.8 7.5 21.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Striped Gold & Coral awning panels */}
          <path d="M22 6.8 H31.5 L31.2 26.2 C29.8 27.4 25.2 27.4 22.8 25.6 Z" fill={`url(#${uid}-gold)`} opacity="0.92" />
          <path d="M40.5 6.8 H46.7 C48.5 6.8 50.2 7.8 51.2 9.4 L55.2 21.8 C54.8 25.2 52 27.4 49 27.4 C47 27.4 45.4 26 44.6 24.2 Z" fill={`url(#${uid}-coral)`} opacity="0.92" />
          <path d="M14.5 10.6 H44" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. TAG (Label Harga — Second Ice Tag Fans Behind & Hero Tag Launches on Hover) ==================== */
  tag: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.2} rx={19.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={5} />
      </g>

      {/* Secondary Ice price tag fans out behind on idle-hover */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <g transform="rotate(-14 32 32)">
          <path
            d="M12.5 34.4 L32.2 14.6 C34 12.8 36.4 11.8 39 11.8 H49 C51.8 11.8 54 14 54 16.8 V26.8 C54 29.4 53 31.8 51.2 33.6 L31.4 53.4 C28.6 56.2 24 56.2 21.2 53.4 L12.5 44.6 C9.7 41.8 9.7 37.2 12.5 34.4 Z"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
        </g>
      </g>

      {/* Hero Amethyst sculpted price tag */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
          {/* Extruded base */}
          <path
            d="M11.6 34.8 L32.2 14.2 C34 12.4 36.4 11.4 39 11.4 H49.6 C52.4 11.4 54.6 13.6 54.6 16.4 V27 C54.6 29.6 53.6 32 51.8 33.8 L31.2 54.4 C28.4 57.2 23.8 57.2 21 54.4 L11.6 45 C8.8 42.2 8.8 37.6 11.6 34.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Amethyst tag */}
          <path
            d="M11.6 32.6 L32.2 12 C34 10.2 36.4 9.2 39 9.2 H49.6 C52.4 9.2 54.6 11.4 54.6 14.2 V24.8 C54.6 27.4 53.6 29.8 51.8 31.6 L31.2 52.2 C28.4 55 23.8 55 21 52.2 L11.6 42.8 C8.8 40 8.8 35.4 11.6 32.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Glossy specular + frosted stripe */}
          <path d="M17.5 33.4 L33.5 17.4" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.68" />
          <rect
            x="17.5"
            y="34.8"
            width="18.5"
            height="5.2"
            rx="2.6"
            transform="rotate(-45 26.8 37.4)"
            fill={`url(#${uid}-glass)`}
            opacity="0.58"
          />

          {/* Punched Gold grommet eyelet */}
          <circle cx="45.2" cy="19.2" r="5.2" fill="#2A106B" opacity="0.24" />
          <circle cx="45.2" cy="18.6" r="4.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="45.2" cy="18.6" r="2.2" fill={`url(#${uid}-cream)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 15. PACKAGE (Paket — Lid Lifts Off & Sparkle Pops Out on Hover) ==================== */
  package: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={4} />

      {/* Sparkle & mini star pop straight up out of box when lid lifts on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={18} r={6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <circle cx={42} cy={20} r={3.4} fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Lower Amethyst clay parcel box */}
      <g key={`pbx-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="10.5" y="25.6" width="43" height="30.6" rx="9" fill={`url(#${uid}-amethyst-base)`} />
        <rect
          x="10.5"
          y="23.4"
          width="43"
          height="30.6"
          rx="9"
          fill={`url(#${uid}-amethyst)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />
        {/* Cast shadow directly under lid */}
        <rect x="10.5" y="23.4" width="43" height="5.6" rx="2.8" fill="#2A106B" opacity="0.22" />

        {/* Gold central sealing tape strip */}
        <rect x="27" y="23.4" width="10" height="30.6" rx="2.5" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        <path d="M30 28 V46" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.72" />

        {/* Porcelain shipping label */}
        <rect x="39.5" y="38.2" width="10.2" height="9.2" rx="3" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
        <rect x="41.6" y="40.8" width="6" height="1.8" rx="0.9" fill={`url(#${uid}-lavender)`} />
        <rect x="41.6" y="44" width="4.2" height="1.6" rx="0.8" fill={`url(#${uid}-ice)`} />
      </g>

      {/* Separate 3D parcel lid — lifts up on idle-hover, snaps down on click */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-files">
        <g key={`pld-${animKey}`} className={active ? 'orias-ico-lid-open' : undefined}>
          <rect x="7.5" y="14.6" width="49" height="12.6" rx="5.8" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="7.5"
            y="12.4"
            width="49"
            height="12.6"
            rx="5.8"
            fill={`url(#${uid}-lavender)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Gold lid ribbon cap */}
          <rect x="26.5" y="12.4" width="11" height="12.6" rx="3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M13 15.8 H23" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 16. TRUCK (Pengiriman — Nudges Forward & Exhaust Puffs Bloom on Hover) ==================== */
  truck: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.4} rx={23} ry={3.8} />

      {/* Cozy frosted exhaust puffs bloom behind truck on hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-l">
        <circle cx={20} cy={41} r={4.4} fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-r">
        <circle cx={14} cy={38} r={3.1} fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g className="orias-ch orias-ch-nudge-right">
        <g key={animKey} className={active ? 'orias-ico-slide-right' : undefined}>
          {/* Front Glacial Ice rounded cab */}
          <path
            d="M38 24.4 H49 C52.4 24.4 55.2 26.8 56 30.2 L57.8 37.8 C58.4 40.6 56.2 43.4 53.2 43.4 H38 Z"
            fill={`url(#${uid}-ice-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M38 22.8 H49 C52.4 22.8 55.2 25.2 56 28.6 L57.8 36.2 C58.4 39 56.2 41.8 53.2 41.8 H38 Z"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Frosted windshield */}
          <path
            d="M42.2 26.4 H48.4 C50.2 26.4 51.8 27.6 52.3 29.4 L53.4 33.4 H42.2 Z"
            fill={`url(#${uid}-glass)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1"
          />
          {/* Headlight */}
          <rect x="52.6" y="36.2" width="4.4" height="3.2" rx="1.6" fill={`url(#${uid}-gold)`} />

          {/* Hero Amethyst rounded cargo box */}
          <rect x="7" y="17.8" width="33.5" height="27.8" rx="8.5" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="7"
            y="15.4"
            width="33.5"
            height="27.8"
            rx="8.5"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          <path d="M13 19.2 H31" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
          {/* Speed stripe + golden emblem */}
          <rect x="12.5" y="27.2" width="21" height="5.4" rx="2.7" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />

          {/* Chunky 3D Gold + Cream wheels */}
          <circle cx="19.5" cy="48.2" r="6.4" fill={`url(#${uid}-gold-base)`} />
          <circle cx="19.5" cy="46.8" r="6.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="19.5" cy="46.8" r="2.6" fill={`url(#${uid}-cream)`} />

          <circle cx="46.8" cy="48.2" r="6.4" fill={`url(#${uid}-gold-base)`} />
          <circle cx="46.8" cy="46.8" r="6.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="46.8" cy="46.8" r="2.6" fill={`url(#${uid}-cream)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 17. TICKET (Tiket — Second Golden VIP Pass Fans Behind & Star Spins on Hover) ==================== */
  ticket: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={54.4} rx={22.5} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={46} cy={18} r={5} />
      </g>

      {/* Secondary Gold VIP ticket fans out behind on idle-hover */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-fan-left">
        <rect
          x="10"
          y="16.5"
          width="44"
          height="26"
          rx="7.5"
          transform="rotate(-9 32 29.5)"
          fill={`url(#${uid}-gold)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.2"
        />
      </g>

      {/* Hero notched Amethyst 3D ticket */}
      <g className="orias-ch orias-ch-lift">
        <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
          {/* Extruded base */}
          <path
            d="M12.5 20.6 H51.5 C54.8 20.6 57.5 23.3 57.5 26.6 V29.6 C54.6 29.6 52.4 31.8 52.4 34.6 C52.4 37.4 54.6 39.6 57.5 39.6 V42.6 C57.5 45.9 54.8 48.6 51.5 48.6 H12.5 C9.2 48.6 6.5 45.9 6.5 42.6 V39.6 C9.4 39.6 11.6 37.4 11.6 34.6 C11.6 31.8 9.4 29.6 6.5 29.6 V26.6 C6.5 23.3 9.2 20.6 12.5 20.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Amethyst ticket */}
          <path
            d="M12.5 18.4 H51.5 C54.8 18.4 57.5 21.1 57.5 24.4 V27.4 C54.6 27.4 52.4 29.6 52.4 32.4 C52.4 35.2 54.6 37.4 57.5 37.4 V40.4 C57.5 43.7 54.8 46.4 51.5 46.4 H12.5 C9.2 46.4 6.5 43.7 6.5 40.4 V37.4 C9.4 37.4 11.6 35.2 11.6 32.4 C11.6 29.6 9.4 27.4 6.5 27.4 V24.4 C6.5 21.1 9.2 18.4 12.5 18.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />

          {/* Frosted glass right stub */}
          <path
            d="M40.5 18.8 H51.5 C54.6 18.8 57.1 21.3 57.1 24.4 V27.4 C54.2 27.6 52 29.8 52 32.4 C52 35 54.2 37.2 57.1 37.4 V40.4 C57.1 43.5 54.6 46 51.5 46 H40.5 Z"
            fill={`url(#${uid}-glass)`}
            opacity="0.34"
          />
          <path d="M13 22 H34.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />

          {/* Perforation dots */}
          <circle cx="40.5" cy="24.2" r="1.5" fill="#FFFFFF" opacity="0.72" />
          <circle cx="40.5" cy="30" r="1.5" fill="#FFFFFF" opacity="0.72" />
          <circle cx="40.5" cy="35.8" r="1.5" fill="#FFFFFF" opacity="0.72" />
          <circle cx="40.5" cy="41.4" r="1.5" fill="#FFFFFF" opacity="0.72" />

          {/* Spinning golden star emblem */}
          <g className="orias-ch orias-ch-spin-45">
            <ClaySpark uid={uid} cx={24.8} cy={32.8} r={7.6} className={active ? 'orias-ico-pop-badge' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 18. QR-CODE (Kode QR — Finder Corners Spread & Laser Bar Scans on Hover) ==================== */
  'qr-code': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.8} />
      </g>

      {/* Porcelain 3D clay backing tile */}
      <rect x="7.5" y="10.4" width="49" height="46.6" rx="12" fill={`url(#${uid}-cream-base)`} />
      <rect
        x="7.5"
        y="8"
        width="49"
        height="46.6"
        rx="12"
        fill={`url(#${uid}-cream)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.4"
      />
      <path d="M16 11.4 H42" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Top-Left Amethyst Finder Block */}
        <g className="orias-ch orias-ch-spread-tl">
          <rect x="13" y="14.6" width="16.4" height="16.4" rx="4.6" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="13"
            y="13.4"
            width="16.4"
            height="16.4"
            rx="4.6"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <rect x="17.2" y="17.6" width="8" height="8" rx="2.4" fill={`url(#${uid}-cream)`} />
          <rect x="19.3" y="19.7" width="3.8" height="3.8" rx="1.2" fill={`url(#${uid}-gold)`} />
        </g>

        {/* Top-Right Amethyst Finder Block */}
        <g className="orias-ch orias-ch-nudge-up">
          <rect x="34.6" y="14.6" width="16.4" height="16.4" rx="4.6" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="34.6"
            y="13.4"
            width="16.4"
            height="16.4"
            rx="4.6"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <rect x="38.8" y="17.6" width="8" height="8" rx="2.4" fill={`url(#${uid}-cream)`} />
          <rect x="40.9" y="19.7" width="3.8" height="3.8" rx="1.2" fill={`url(#${uid}-ice)`} />
        </g>

        {/* Bottom-Left Amethyst Finder Block */}
        <g className="orias-ch orias-ch-spread-bl">
          <rect x="13" y="34.8" width="16.4" height="16.4" rx="4.6" fill={`url(#${uid}-amethyst-base)`} />
          <rect
            x="13"
            y="33.6"
            width="16.4"
            height="16.4"
            rx="4.6"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <rect x="17.2" y="37.8" width="8" height="8" rx="2.4" fill={`url(#${uid}-cream)`} />
          <rect x="19.3" y="39.9" width="3.8" height="3.8" rx="1.2" fill={`url(#${uid}-amethyst)`} />
        </g>

        {/* Bottom-Right Data Matrix Dots */}
        <g className="orias-ch orias-ch-spread-br">
          <rect x="34.8" y="34.2" width="7.2" height="7.2" rx="2.6" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <rect x="44" y="34.2" width="6.8" height="6.8" rx="2.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <rect x="34.8" y="43.2" width="6.8" height="6.8" rx="2.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <rect x="43.6" y="42.8" width="7.4" height="7.4" rx="2.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
        </g>
      </g>

      {/* Luminous scan laser bar sweeps smoothly on hover */}
      <g className="orias-ch orias-ch-nudge-down">
        <rect x="10" y="30.2" width="44" height="4.2" rx="2.1" fill={`url(#${uid}-ice)`} opacity="0.82" stroke={`url(#${uid}-rim)`} strokeWidth="0.8" />
        <path d="M16 32.3 H48" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.88" />
      </g>
    </g>
  ),
};
