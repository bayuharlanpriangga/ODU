import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/** Mini 3D clay orb bead used as generative hover satellites */
function MiniClayOrb({
  uid,
  grad,
  cx,
  cy,
  r = 3.2,
}: {
  uid: string;
  grad: string;
  cx: number;
  cy: number;
  r?: number;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy + 0.8} r={r} fill={`url(#${uid}-${grad}-base)`} opacity="0.5" />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${uid}-${grad})`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      <circle cx={cx - r * 0.28} cy={cy - r * 0.28} r={Math.max(0.8, r * 0.28)} fill="#FFFFFF" opacity="0.9" />
    </g>
  );
}

/**
 * 20 Magic & Metaphysics Icons — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Generative arcane storytelling (wand starlets, floating crown gems,
 *   rising flame embers, rotating astrolabe & Mayan sun-stone, levitating crystal shards).
 * - CLICK ACTIVE: Hover locks OFF so every satellite smoothly converges back into the
 *   calm, unified Luminous Glacial Ice + Citrine Gold sculpted icon.
 */
export const MAGIC_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. SPARK-PRISM (Prisma Kilau — Faceted Core Spins & Twin Sparks Bloom on Hover) ==================== */
  'spark-prism': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={18} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={22} r={5.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="ice" cx={22} cy={22} r={3.4} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-spark-bloom' : undefined}>
        <g className="orias-ch orias-ch-lift">
          {/* 3D Extruded Amethyst Prism Star Base */}
          <path
            d="M32 9.4 Q35.6 28.4 54.6 32.8 Q35.6 37.2 32 56.2 Q28.4 37.2 9.4 32.8 Q28.4 28.4 32 9.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          {/* Main Volumetric Amethyst Prism Star */}
          <path
            d="M32 7 Q35.6 26.2 54.6 30.6 Q35.6 35 32 54.2 Q28.4 35 9.4 30.6 Q28.4 26.2 32 7 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Frosted Glass Upper-Left Facet Sheen */}
          <path
            d="M32 10.6 Q30.2 25.2 14.2 30.6 L32 30.6 Z"
            fill={`url(#${uid}-glass)`}
            opacity="0.52"
          />
          <path d="M29.4 16.5 Q27.8 23.2 21.8 26.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        </g>

        {/* Inner Frosted & Gold Core Diamond */}
        <g className="orias-ch orias-ch-spin-45">
          <path d="M32 22.8 L40.2 30.6 L32 38.4 L23.8 30.6 Z" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
          <path
            d="M32 22.2 L40 30.2 L32 38.2 L24 30.2 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <circle cx="30.6" cy="28.6" r="2" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={51} cy={14} r={5.4} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 2. AI-BOT (Orias AI Companion — Antenna Lifts & Data Sparks Pop on Hover) ==================== */
  'ai-bot': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={20} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="mint" cx={22} cy={20} r={3} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Antenna Stem & Golden Glowing Orb */}
        <g className="orias-ch orias-ch-lift">
          <rect x="29.6" y="13.5" width="4.8" height="9" rx="2.4" fill={`url(#${uid}-lavender-base)`} />
          <rect x="29.6" y="12.5" width="4.8" height="9" rx="2.4" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <circle cx="32" cy="11.4" r="5" fill={`url(#${uid}-gold-base)`} />
          <circle cx="32" cy="10.2" r="5" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="30.4" cy="8.6" r="1.5" fill="#FFFFFF" opacity="0.92" />
        </g>

        {/* Sculpted Side Ear Pods */}
        <g className="orias-ch orias-ch-nudge-left">
          <rect x="6.5" y="29.5" width="8.5" height="15" rx="4.2" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.5)" />
          <rect x="6.5" y="29" width="8.5" height="15" rx="4.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>
        <g className="orias-ch orias-ch-nudge-right">
          <rect x="49" y="29.5" width="8.5" height="15" rx="4.2" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.5)" />
          <rect x="49" y="29" width="8.5" height="15" rx="4.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>

        {/* Main Rounded Pill Clay Head */}
        <rect x="11.5" y="22.8" width="41" height="31.5" rx="13.5" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="11.5" y="20.2" width="41" height="31.5" rx="13.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        <path d="M19.5 23.6 H38.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

        {/* Recessed Frosted Visor Faceplate */}
        <rect x="17" y="27.2" width="30" height="18.2" rx="8.8" fill="#2A106B" opacity="0.28" transform="translate(0 0.9)" />
        <rect x="17" y="26.8" width="30" height="18" rx="8.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        <path d="M19.2 31.8 A10 10 0 0 1 43.2 29.8 C36 33.4 25.5 34.2 19.2 31.8 Z" fill={`url(#${uid}-dome)`} opacity="0.7" />

        {/* Expressive Luminous Clay Eyes & Friendly Smile */}
        <g className="orias-ch orias-ch-pop">
          <rect x="22.4" y="31.4" width="5.6" height="6.8" rx="2.8" fill={`url(#${uid}-amethyst)`} />
          <circle cx="24.4" cy="33.4" r="1.2" fill="#FFFFFF" opacity="0.92" />
          <rect x="36" y="31.4" width="5.6" height="6.8" rx="2.8" fill={`url(#${uid}-amethyst)`} />
          <circle cx="38" cy="33.4" r="1.2" fill="#FFFFFF" opacity="0.92" />
          <path d="M29.2 40.4 Q32 42.6 34.8 40.4" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={14} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 3. WAND (Tongkat Sihir — Wand Lifts & 3 Starlets Burst from Tip on Hover) ==================== */
  wand: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={28} cy={57.6} rx={19} ry={3.8} />

      {/* 3 Generative Starlets bursting from tip on idle-hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={22} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={33} cy={18} r={4.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <MiniClayOrb uid={uid} grad="ice" cx={42} cy={31} r={3.2} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        <g className="orias-ch orias-ch-launch-ne">
          {/* Sculpted Diagonal Amethyst Wand Shaft */}
          <g transform="rotate(-45 27 38)">
            <rect x="7" y="34.5" width="38" height="9.4" rx="4.7" fill={`url(#${uid}-amethyst-base)`} transform="translate(0 1.8)" />
            <rect x="7" y="33.5" width="38" height="9.4" rx="4.7" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            {/* Cream & Gold Enchanted Tip Ferrule */}
            <rect x="31" y="33.5" width="11" height="9.4" rx="3.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
            <rect x="28.5" y="33.1" width="4.4" height="10.2" rx="2.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
            <path d="M12.5 36.2 H25.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
          </g>

          {/* Plump 3D Golden Star Emblem at Wand Tip */}
          <g className="orias-ch orias-ch-spin-45">
            <path
              d="M44.5 9.2 Q47.2 19.6 57.6 22.3 Q47.2 25 44.5 35.4 Q41.8 25 31.4 22.3 Q41.8 19.6 44.5 9.2 Z"
              fill={`url(#${uid}-gold-base)`}
              transform="translate(0 1.8)"
            />
            <path
              d="M44.5 8 Q47.2 18.4 57.6 21.1 Q47.2 23.8 44.5 34.2 Q41.8 23.8 31.4 21.1 Q41.8 18.4 44.5 8 Z"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.3"
            />
            <circle cx="42.8" cy="19.4" r="2.2" fill="#FFFFFF" opacity="0.9" />
          </g>
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={16} cy={17} r={4.8} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 4. BRAIN (Otak / Kecerdasan — Hemispheres Expand & Idea Sparks Pop on Hover) ==================== */
  brain: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={19} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={23} cy={19} r={4.4} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Left Amethyst Hemisphere */}
        <g className="orias-ch orias-ch-nudge-left">
          <path
            d="M31 15.2 C24.5 13 18.4 16.2 17.6 21.8 C12.4 23.6 9.6 28.4 10.6 34 C8.8 39 11.4 44.8 16.4 46.8 C17.6 51.8 23 54.4 28.6 52.4 C30.1 51.8 31 50.2 31 48.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M31 13.4 C24.5 11.2 18.4 14.4 17.6 20 C12.4 21.8 9.6 26.6 10.6 32.2 C8.8 37.2 11.4 43 16.4 45 C17.6 50 23 52.6 28.6 50.6 C30.1 50 31 48.4 31 46.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.35"
          />
          {/* Tactile Clay Cortical Folds */}
          <path d="M18.6 26.2 C22.5 26.2 24.4 28.6 24.4 31.6" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.58" />
          <path d="M16.5 38.4 C19.8 37.2 22.8 38.6 24.4 41.2" fill="none" stroke="#2A106B" strokeWidth="2.4" strokeLinecap="round" opacity="0.22" />
          <path d="M21 18.2 C23.2 16.4 26 16 28 16.6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>

        {/* Right Lavender/Ice Complementary Hemisphere */}
        <g className="orias-ch orias-ch-nudge-right">
          <path
            d="M33 15.2 C39.5 13 45.6 16.2 46.4 21.8 C51.6 23.6 54.4 28.4 53.4 34 C55.2 39 52.6 44.8 47.6 46.8 C46.4 51.8 41 54.4 35.4 52.4 C33.9 51.8 33 50.2 33 48.4 Z"
            fill={`url(#${uid}-lavender-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M33 13.4 C39.5 11.2 45.6 14.4 46.4 20 C51.6 21.8 54.4 26.6 53.4 32.2 C55.2 37.2 52.6 43 47.6 45 C46.4 50 41 52.6 35.4 50.6 C33.9 50 33 48.4 33 46.6 Z"
            fill={`url(#${uid}-lavender)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.35"
          />
          <path d="M45.4 26.2 C41.5 26.2 39.6 28.6 39.6 31.6" fill="none" stroke="#2A106B" strokeWidth="2.3" strokeLinecap="round" opacity="0.18" />
          <path d="M47.5 38.4 C44.2 37.2 41.2 38.6 39.6 41.2" fill="none" stroke="#2A106B" strokeWidth="2.3" strokeLinecap="round" opacity="0.18" />
          <path d="M36.5 17.5 C39 16.4 41.8 17 43.4 18.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.82" />
        </g>

        {/* Central Glowing Citrine Gold Synapse Jewel */}
        <g className="orias-ch orias-ch-pop">
          <circle cx="32" cy="33" r="6.4" fill="#2A106B" opacity="0.2" transform="translate(0 1)" />
          <circle cx="32" cy="32.2" r="6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="30.2" cy="30.4" r="1.8" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={14} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 5. KEY (Kunci — Master Key Tilts & Unlock Sparks Pop on Hover) ==================== */
  key: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={55.5} rx={21} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={22} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <MiniClayOrb uid={uid} grad="ice" cx={24} cy={19} r={3.2} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        <g className="orias-ch orias-ch-needle">
          {/* Golden Key Shaft & Ward Teeth */}
          <path
            d="M27 31.2 H52.4 C54.9 31.2 57 33.2 57 35.8 C57 38.3 54.9 40.3 52.4 40.3 H51.5 V45.6 C51.5 47.6 49.9 49.2 47.9 49.2 C45.9 49.2 44.3 47.6 44.3 45.6 V40.3 H40.8 V44.2 C40.8 46.2 39.2 47.8 37.2 47.8 C35.2 47.8 33.6 46.2 33.6 44.2 V40.3 H27 Z"
            fill={`url(#${uid}-gold-base)`}
          />
          <path
            d="M27 29.2 H52.4 C54.9 29.2 57 31.2 57 33.8 C57 36.3 54.9 38.3 52.4 38.3 H51.5 V43.6 C51.5 45.6 49.9 47.2 47.9 47.2 C45.9 47.2 44.3 45.6 44.3 43.6 V38.3 H40.8 V42.2 C40.8 44.2 39.2 45.8 37.2 45.8 C35.2 45.8 33.6 44.2 33.6 42.2 V38.3 H27 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <path d="M35.5 32.2 H51.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />

          {/* Plump Amethyst Bow Head */}
          <circle cx="20.5" cy="36" r="14.2" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="20.5" cy="33.6" r="14.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M11.6 26.8 A11.4 11.4 0 0 1 21.8 21.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />

          {/* Frosted Cream Keyhole Center */}
          <circle cx="20.5" cy="34.2" r="5.8" fill="#2A106B" opacity="0.24" />
          <circle cx="20.5" cy="33.6" r="5.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="19" cy="32.2" r="1.4" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={17} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 6. CRYSTAL (Kristal Mana — Spire Levitates & Cluster Fans on Hover) ==================== */
  crystal: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={43} cy={19} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={21} cy={20} r={4} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
        {/* Left Ice Mini Crystal Shard */}
        <g className="orias-ch orias-ch-fan-left">
          <path d="M14.2 26.2 L23.5 34 L20.5 53 L11.5 47.6 L9.8 34.4 Z" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.8)" />
          <path d="M14.2 24.8 L23.5 32.6 L20.5 51.6 L11.5 46.2 L9.8 33 Z" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M14.2 26.5 L12.5 34.5 L14.5 44.5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.72" />
        </g>

        {/* Right Lavender Mini Crystal Shard */}
        <g className="orias-ch orias-ch-fan-right">
          <path d="M49.8 28.4 L54.2 36.2 L52.2 48.2 L43.4 53 L40.5 35.8 Z" fill={`url(#${uid}-lavender-base)`} transform="translate(0 1.8)" />
          <path d="M49.8 27 L54.2 34.8 L52.2 46.8 L43.4 51.6 L40.5 34.4 Z" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M49.2 29.4 L46.2 35.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.78" />
        </g>

        {/* Hero Central Sculpted Amethyst Mana Spire */}
        <g className="orias-ch orias-ch-lift">
          <path
            d="M32 9.4 L45.2 24.4 L41.8 49.4 L32 56.2 L22.2 49.4 L18.8 24.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 7.2 L45.2 22.4 L41.8 47.4 L32 54.2 L22.2 47.4 L18.8 22.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Translucent Frosted Left Facet */}
          <path d="M32 8.2 L32 53.2 L22.8 46.8 L19.6 22.8 Z" fill={`url(#${uid}-glass)`} opacity="0.46" />
          {/* Luminous Gold Inner Prism Facet */}
          <path d="M32 19.6 L37.6 26.8 L32 39.2 L26.4 26.8 Z" fill={`url(#${uid}-gold)`} opacity="0.88" stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
          <path d="M24.2 22.8 L30.4 13.2" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.78" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={51} cy={14} r={5.4} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 7. CROWN (Mahkota — Crown Floats & 3 Royal Gems Pop on Hover) ==================== */
  crown: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={21} ry={4} />

      {/* 3 Royal Hover Satellites */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="ice" cx={22} cy={22} r={3.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={16} r={5.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <MiniClayOrb uid={uid} grad="coral" cx={42} cy={22} r={3.4} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-crown-settle' : undefined}>
        <g className="orias-ch orias-ch-lift">
          {/* Sculpted 3D Amethyst Crown Body */}
          <path
            d="M11.4 47.4 L8.6 25.4 C8.2 22.8 11 21 13.2 22.6 L22.2 29.8 L29.2 16.8 C30.4 14.6 33.6 14.6 34.8 16.8 L41.8 29.8 L50.8 22.6 C53 21 55.8 22.8 55.4 25.4 L52.6 47.4 C52 51.2 48.8 53.8 45 53.8 H19 C15.2 53.8 12 51.2 11.4 47.4 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M11.4 45 L8.6 23 C8.2 20.4 11 18.6 13.2 20.2 L22.2 27.4 L29.2 14.4 C30.4 12.2 33.6 12.2 34.8 14.4 L41.8 27.4 L50.8 20.2 C53 18.6 55.8 20.4 55.4 23 L52.6 45 C52 48.8 48.8 51.4 45 51.4 H19 C15.2 51.4 12 48.8 11.4 45 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />

          {/* Plush Golden Diadem Base Band */}
          <rect x="11.2" y="42.8" width="41.6" height="9.4" rx="4.7" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.4)" />
          <rect x="11.2" y="42" width="41.6" height="9.4" rx="4.7" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M17.5 45.2 H36.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />

          {/* Central Sculpted Diamond Jewel */}
          <path d="M32 25.4 L37.6 32 L32 38.6 L26.4 32 Z" fill="#2A106B" opacity="0.22" transform="translate(0 1)" />
          <path d="M32 24.8 L37.2 31.4 L32 38 L26.8 31.4 Z" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="30.8" cy="29.8" r="1.5" fill="#FFFFFF" opacity="0.92" />

          {/* 3 Crown Peak Pearl Orbs */}
          <g className={active ? 'orias-ico-jewel-pop' : undefined}>
            <circle cx="10.2" cy="18.2" r="4.2" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
            <circle cx="10.2" cy="17.2" r="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
            <circle cx="8.9" cy="15.8" r="1.3" fill="#FFFFFF" opacity="0.9" />
          </g>
          <g className={active ? 'orias-ico-jewel-pop' : undefined} style={active ? { animationDelay: '70ms' } : undefined}>
            <circle cx="32" cy="11.4" r="5" fill={`url(#${uid}-coral-base)`} transform="translate(0 1)" />
            <circle cx="32" cy="10.4" r="5" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
            <circle cx="30.4" cy="8.8" r="1.6" fill="#FFFFFF" opacity="0.92" />
          </g>
          <g className={active ? 'orias-ico-jewel-pop' : undefined} style={active ? { animationDelay: '140ms' } : undefined}>
            <circle cx="53.8" cy="18.2" r="4.2" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
            <circle cx="53.8" cy="17.2" r="4.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
            <circle cx="52.5" cy="15.8" r="1.3" fill="#FFFFFF" opacity="0.9" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 8. FLAME (Api Sihir — Flame Glows & Ember Sparks Rise on Hover) ==================== */
  flame: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={18} ry={3.8} />

      {/* Rising Ember Sparks on Idle-Hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-smoke-1">
        <MiniClayOrb uid={uid} grad="gold" cx={36} cy={17} r={3.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-smoke-2">
        <MiniClayOrb uid={uid} grad="coral" cx={28} cy={16} r={2.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={22} cy={25} r={4.2} />
      </g>

      <g
        key={animKey}
        className={active ? 'orias-ico-flame-ignite' : undefined}
        style={active ? { transformOrigin: '32px 54px' } : undefined}
      >
        <g className="orias-ch orias-ch-origin-bottom orias-ch-lift">
          {/* Outer Sculpted Amethyst Spirit-Flame (Morphs Purple -> Glacial Fire on Active!) */}
          <path
            d="M33.6 9.6 C33.6 21.6 49.4 26.8 49.4 40.4 C49.4 50.4 41.6 57.6 32 57.6 C22.4 57.6 14.6 50.4 14.6 40.4 C14.6 31 21 23.6 25.2 18.4 C25.2 24.8 29.8 27.2 29.8 27.2 C29.8 20.6 33.6 14.4 33.6 9.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M33.6 7.4 C33.6 19.4 49.4 24.6 49.4 38.2 C49.4 48.2 41.6 55.4 32 55.4 C22.4 55.4 14.6 48.2 14.6 38.2 C14.6 28.8 21 21.4 25.2 16.2 C25.2 22.6 29.8 25 29.8 25 C29.8 18.4 33.6 12.2 33.6 7.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Specular Curve Highlight */}
          <path d="M19.8 39.5 C19.4 33.4 21.8 28.2 24.8 24.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.64" />
        </g>

        {/* Warm Citrine Gold & Cream Inner Fire Core */}
        <g className="orias-ch orias-ch-pop">
          <g
            className={active ? 'orias-ico-flame-core' : undefined}
            style={active ? { transformOrigin: '32px 45px' } : undefined}
          >
            <path
              d="M32.4 29.2 C38.8 34.4 41.4 40.4 39.2 46.2 C37.4 50.4 27 50.4 25.2 46.2 C22.8 40.8 25.8 34.6 32.4 29.2 Z"
              fill="#2A106B"
              opacity="0.2"
              transform="translate(0 1.2)"
            />
            <path
              d="M32.4 28.4 C38.8 33.6 41.4 39.6 39.2 45.4 C37.4 49.6 27 49.6 25.2 45.4 C22.8 40 25.8 33.8 32.4 28.4 Z"
              fill={`url(#${uid}-gold)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.1"
            />
            <path
              d="M32.2 36.2 C35.2 38.8 36.4 41.8 35.4 44.6 C34.5 46.6 29.9 46.6 29 44.6 C27.8 41.8 29.2 38.8 32.2 36.2 Z"
              fill={`url(#${uid}-cream)`}
            />
          </g>
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={49} cy={15} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 9. BOLT (Petir — Electric Sparks Burst on Hover) ==================== */
  bolt: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={16.5} ry={3.6} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={21} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="gold" cx={22} cy={22} r={3.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <MiniClayOrb uid={uid} grad="ice" cx={41} cy={38} r={3} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
        <g className="orias-ch orias-ch-pop">
          {/* 3D Extruded Amethyst Lightning Bolt */}
          <path
            d="M37.4 9.6 L15.2 35.6 C14 37 15 39.2 16.9 39.2 H30.4 L26.6 55.4 C26.1 57.5 28.8 58.6 30.2 57 L50.4 31.8 C51.5 30.4 50.5 28.2 48.6 28.2 H36.2 L40.6 11.4 C41.1 9.3 38.7 8.1 37.4 9.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M37.4 7.4 L15.2 33.4 C14 34.8 15 37 16.9 37 H30.4 L26.6 53.2 C26.1 55.3 28.8 56.4 30.2 54.8 L50.4 29.6 C51.5 28.2 50.5 26 48.6 26 H36.2 L40.6 9.2 C41.1 7.1 38.7 5.9 37.4 7.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Inner Glowing Citrine Gold Core Streak */}
          <path
            d="M35.6 16.8 L22.6 32.8 H33.8 L30.8 46.2 L43.4 30.2 H33.2 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="0.9"
          />
          <path d="M21 31.5 L34.2 15.8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={51} cy={14} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 10. MOON (Bulan Sabit — Crescent Tilts & Starlets Twinkle on Hover) ==================== */
  moon: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={22} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <MiniClayOrb uid={uid} grad="lavender" cx={32} cy={18} r={3} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        <g className="orias-ch orias-ch-fan-left">
          {/* 3D Sculpted Amethyst Crescent Moon */}
          <path
            d="M49.6 38.6 A19.4 19.4 0 0 1 25.4 14.4 A21.6 21.6 0 1 0 49.6 38.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.4)"
          />
          <path
            d="M49.6 36.6 A19.4 19.4 0 0 1 25.4 12.4 A21.6 21.6 0 1 0 49.6 36.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.45"
          />
          {/* Soft Tactile Lunar Craters */}
          <circle cx="19.6" cy="36.2" r="3.4" fill="#2A106B" opacity="0.18" />
          <circle cx="28.2" cy="46.4" r="2.5" fill="#2A106B" opacity="0.18" />
          <circle cx="17.8" cy="25.6" r="2" fill="#FFFFFF" opacity="0.24" />
          {/* Specular Outer Crescent Curve */}
          <path d="M13.6 33.4 A18.4 18.4 0 0 1 21.6 17.8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.68" />
        </g>

        {/* Cradled Plump Citrine Gold Star Charm */}
        <g className="orias-ch orias-ch-pop">
          <ClaySpark uid={uid} cx={43.5} cy={21.5} r={8.6} />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={53} cy={35} r={4.6} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 11. SUN (Matahari — Rays Rotate 45° & Solar Flares Bloom on Hover) ==================== */
  sun: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={43} cy={20} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="gold" cx={21} cy={20} r={3.2} />
      </g>

      {/* Sculpted 8-Ray Amethyst Solar Crown Ring */}
      <g className="orias-ch orias-ch-spin-45">
        <g key={`rays-${animKey}`} className={active ? 'orias-ico-spin-snap' : undefined}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 32 32)`}>
              <rect x="28.6" y="7.8" width="6.8" height="10.8" rx="3.4" fill={`url(#${uid}-amethyst-base)`} transform="translate(0 1.4)" />
              <rect x="28.6" y="6.8" width="6.8" height="10.8" rx="3.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
            </g>
          ))}
        </g>
      </g>

      {/* Radiant Warm Citrine Gold Core Sphere */}
      <g className="orias-ch orias-ch-pop">
        <g key={`core-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <circle cx="32" cy="34.2" r="14.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="32" cy="32" r="14.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M22.2 26.8 A11.4 11.4 0 0 1 33.4 20.6" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
          <circle cx="25.6" cy="25.2" r="1.6" fill="#FFFFFF" opacity="0.9" />
          <path d="M21.2 29 A11.2 11.2 0 0 1 41.2 25.4 C36.2 29.4 27.6 31.2 21.2 29 Z" fill={`url(#${uid}-dome)`} opacity="0.65" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 12. STARS (Bintang-Bintang — Constellation Expands & Stardust Blooms on Hover) ==================== */
  stars: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={28} cy={57.6} rx={18} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="gold" cx={20} cy={21} r={3.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <MiniClayOrb uid={uid} grad="lavender" cx={31} cy={17} r={2.8} />
      </g>

      {/* Hero Amethyst 4-Point Star */}
      <g className="orias-ch orias-ch-pop">
        <g key={`main-${animKey}`} className={active ? 'orias-ico-spark-bloom' : undefined}>
          <path
            d="M25.6 15.8 Q28.6 31 43.8 34.4 Q28.6 37.8 25.6 53 Q22.6 37.8 7.4 34.4 Q22.6 31 25.6 15.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M25.6 13.8 Q28.6 29 43.8 32.4 Q28.6 35.8 25.6 51 Q22.6 35.8 7.4 32.4 Q22.6 29 25.6 13.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M23.6 21.2 Q22.4 26.8 17.6 29.4" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.74" />
          <circle cx="24" cy="30.6" r="2.1" fill="#FFFFFF" opacity="0.86" />
        </g>
      </g>

      {/* Upper-Right Citrine Gold Medium Star */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={`s1-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined} style={active ? { animationDelay: '70ms' } : undefined}>
          <ClaySpark uid={uid} cx={47} cy={17.5} r={9.8} />
        </g>
      </g>

      {/* Lower-Right Ice Starlet */}
      <g className="orias-ch orias-ch-spread-br">
        <g key={`s2-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined} style={active ? { animationDelay: '140ms' } : undefined}>
          <path
            d="M46.5 38.2 Q48 43.4 53.2 44.9 Q48 46.4 46.5 51.6 Q45 46.4 39.8 44.9 Q45 43.4 46.5 38.2 Z"
            fill={`url(#${uid}-ice-base)`}
            transform="translate(0 1.2)"
          />
          <path
            d="M46.5 37.2 Q48 42.4 53.2 43.9 Q48 45.4 46.5 50.6 Q45 45.4 39.8 43.9 Q45 42.4 46.5 37.2 Z"
            fill={`url(#${uid}-ice)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.1"
          />
          <circle cx="45.6" cy="43" r="1.4" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. MAGIC-ORB (Bola Kristal — Glass Dome Glows & Inner Star Spins on Hover) ==================== */
  'magic-orb': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={22} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={22} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <MiniClayOrb uid={uid} grad="ice" cx={32} cy={15} r={3} />
      </g>

      {/* Tiered Sculpted Gold & Amethyst Pedestal */}
      <path
        d="M17.5 48.2 C21.2 44.2 26 42.6 32 42.6 C38 42.6 42.8 44.2 46.5 48.2 H48.2 C50.5 48.2 52.2 49.9 52.2 52 C52.2 54.2 50.5 55.8 48.2 55.8 H15.8 C13.5 55.8 11.8 54.2 11.8 52 C11.8 49.9 13.5 48.2 15.8 48.2 Z"
        fill={`url(#${uid}-gold-base)`}
        transform="translate(0 1.4)"
      />
      <path
        d="M17.5 47 C21.2 43 26 41.4 32 41.4 C38 41.4 42.8 43 46.5 47 H48.2 C50.5 47 52.2 48.7 52.2 50.8 C52.2 53 50.5 54.6 48.2 54.6 H15.8 C13.5 54.6 11.8 53 11.8 50.8 C11.8 48.7 13.5 47 15.8 47 Z"
        fill={`url(#${uid}-gold)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.2"
      />
      <path d="M18.5 50.2 H44" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />

      {/* Levitating Crystal Sphere */}
      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <g className="orias-ch orias-ch-lift">
          <circle cx="32" cy="29.4" r="19.2" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="32" cy="27.2" r="19.2" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
          {/* Inner Frosted Nebula Glow */}
          <circle cx="32" cy="27.2" r="14.2" fill={`url(#${uid}-glass)`} opacity="0.34" />

          {/* Floating Arcane Citrine Star Core */}
          <g className="orias-ch orias-ch-spin-45">
            <g className={active ? 'orias-ico-spark-bloom' : undefined}>
              <ClaySpark uid={uid} cx={32} cy={27.2} r={9.2} />
            </g>
          </g>

          {/* Glossy Crystal Dome Reflection */}
          <path d="M16.2 23.6 A16.4 16.4 0 0 1 44.6 17.8 C38.2 23.2 25.4 26 16.2 23.6 Z" fill={`url(#${uid}-dome)`} />
          <path d="M18.2 21.4 A14.6 14.6 0 0 1 28.4 12.6" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
          <circle cx="17.2" cy="26.4" r="1.5" fill="#FFFFFF" opacity="0.78" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. LUCKY-WHEEL (Roda Keberuntungan — Wheel Spins & Pointer Bounces on Hover) ==================== */
  'lucky-wheel': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={22} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={22} r={4.8} />
      </g>

      {/* Outer Sculpted Wheel Body */}
      <circle cx="32" cy="36.2" r="21.4" fill={`url(#${uid}-amethyst-base)`} />
      <circle cx="32" cy="33.8" r="21.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.45" />

      {/* Rotating 8-Slice Pastel & Vivid Clay Pie */}
      <g className="orias-ch orias-ch-spin-45">
        <g key={`whl-${animKey}`} className={active ? 'orias-ico-spin-snap' : undefined}>
          <circle cx="32" cy="33.8" r="16.8" fill={`url(#${uid}-cream)`} />
          {/* 4 Colorful Quadrant Wedges */}
          <path d="M32 33.8 L32 17 A16.8 16.8 0 0 1 43.9 21.9 Z" fill={`url(#${uid}-gold)`} />
          <path d="M32 33.8 L48.8 33.8 A16.8 16.8 0 0 1 43.9 45.7 Z" fill={`url(#${uid}-coral)`} />
          <path d="M32 33.8 L32 50.6 A16.8 16.8 0 0 1 20.1 45.7 Z" fill={`url(#${uid}-ice)`} />
          <path d="M32 33.8 L15.2 33.8 A16.8 16.8 0 0 1 20.1 21.9 Z" fill={`url(#${uid}-mint)`} />
          {/* Crisp Frosted Spokes */}
          <path
            d="M32 17 V50.6 M15.2 33.8 H48.8 M20.1 21.9 L43.9 45.7 M43.9 21.9 L20.1 45.7"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            opacity="0.72"
          />
          {/* Rim Stud Beads */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={deg}
              cx={32 + Math.cos((deg * Math.PI) / 180) * 19}
              cy={33.8 + Math.sin((deg * Math.PI) / 180) * 19}
              r="1.4"
              fill="#FFFDF5"
              opacity="0.9"
            />
          ))}
        </g>
      </g>

      {/* Center Golden Hub Cap */}
      <circle cx="32" cy="34.6" r="5.6" fill="#2A106B" opacity="0.22" />
      <circle cx="32" cy="33.8" r="5.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
      <circle cx="30.6" cy="32.4" r="1.6" fill="#FFFFFF" opacity="0.92" />

      {/* Plump Coral/Gold Prize Pointer at 12 O'Clock */}
      <g className="orias-ch orias-ch-nudge-down">
        <g key={`ptr-${animKey}`} className={active ? 'orias-ico-slide-down' : undefined}>
          <path
            d="M25.4 9.2 C24.4 7.4 25.7 5.4 27.8 5.4 H36.2 C38.3 5.4 39.6 7.4 38.6 9.2 L34.2 17.6 C33.2 19.4 30.8 19.4 29.8 17.6 Z"
            fill={`url(#${uid}-coral-base)`}
            transform="translate(0 1.4)"
          />
          <path
            d="M25.4 8.2 C24.4 6.4 25.7 4.4 27.8 4.4 H36.2 C38.3 4.4 39.6 6.4 38.6 8.2 L34.2 16.6 C33.2 18.4 30.8 18.4 29.8 16.6 Z"
            fill={`url(#${uid}-coral)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <circle cx="32" cy="9.4" r="2" fill={`url(#${uid}-gold)`} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 15. ASTROLOGY (Zodiac Astrolabe Wheel — Ring Rotates & Planet Orbits on Hover) ==================== */
  astrology: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={20} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <MiniClayOrb uid={uid} grad="gold" cx={44} cy={20} r={3.2} />
      </g>

      {/* Outer Sculpted Zodiac Astrolabe Medallion */}
      <g className="orias-ch orias-ch-needle">
        <g key={`ast-${animKey}`} className={active ? 'orias-ico-spin-snap' : undefined}>
          <circle cx="32" cy="34.8" r="22.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="32" cy="32.4" r="22.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
          <path d="M15.4 22.4 A19 19 0 0 1 33.4 12.2" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.62" />

          {/* Recessed Cream Celestial Chart Plate */}
          <circle cx="32" cy="33" r="16.2" fill="#2A106B" opacity="0.22" />
          <circle cx="32" cy="32.4" r="15.8" fill={`url(#${uid}-cream)`} />

          {/* 4 Cardinal House Ticks (N/E/S/W) + 8 Subtle Zodiac Dots */}
          <path
            d="M32 13 V19.5 M32 45.3 V51.8 M12.6 32.4 H19.1 M44.9 32.4 H51.4"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {[30, 60, 120, 150, 210, 240, 300, 330].map((deg) => (
            <circle
              key={deg}
              cx={32 + Math.cos((deg * Math.PI) / 180) * 19}
              cy={32.4 + Math.sin((deg * Math.PI) / 180) * 19}
              r="1.35"
              fill="#FFFFFF"
              opacity="0.72"
            />
          ))}

          {/* Inner Golden Ecliptic Orbit Ring */}
          <circle cx="32" cy="32.4" r="10.4" fill="none" stroke={`url(#${uid}-amethyst)`} strokeWidth="2.2" opacity="0.52" />
        </g>
      </g>

      {/* Center Radiant Citrine Zodiac Star */}
      <g className="orias-ch orias-ch-pop">
        <g key={`star-${animKey}`} className={active ? 'orias-ico-spark-bloom' : undefined}>
          <ClaySpark uid={uid} cx={32} cy={32.4} r={8} />
        </g>
      </g>

      {/* Orbiting Glacial Ice Planet Bead at Upper-Right */}
      <g className="orias-ch orias-ch-orbit">
        <g key={`pl-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="49.2" cy="16.2" r="5.6" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.2)" />
          <circle cx="49.2" cy="15.2" r="5.6" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="47.4" cy="13.4" r="1.7" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 16. BAZI (Four Pillars of Destiny — Pagoda Roof Lifts & Destiny Pearl Shines on Hover) ==================== */
  bazi: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={22} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={18} r={4.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.6} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Recessed Cream Sanctuary Backdrop */}
        <rect x="11.5" y="25.6" width="41" height="25.2" rx="6" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.6)" />
        <rect x="11.5" y="24.6" width="41" height="25.2" rx="6" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <rect x="11.5" y="24.6" width="41" height="5.4" rx="2" fill="#2A106B" opacity="0.14" />

        {/* Four Distinct Sculpted Vertical Destiny Pillars (Year, Month, Day, Hour) */}
        <g>
          {/* Pillar 1 (Year — Amethyst) */}
          <rect x="14.2" y="26.4" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-amethyst-base)`} transform="translate(0 1.2)" />
          <rect x="14.2" y="25.6" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          {/* Pillar 2 (Month — Lavender) */}
          <rect x="23.8" y="26.4" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-lavender-base)`} transform="translate(0 1.2)" />
          <rect x="23.8" y="25.6" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-lavender)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          {/* Pillar 3 (Day — Ice) */}
          <rect x="33.6" y="26.4" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.2)" />
          <rect x="33.6" y="25.6" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          {/* Pillar 4 (Hour — Gold) */}
          <rect x="43.2" y="26.4" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.2)" />
          <rect x="43.2" y="25.6" width="6.6" height="22.8" rx="3.3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
        </g>

        {/* Ground Imperial Plinth Base */}
        <rect x="8.5" y="48.8" width="47" height="7" rx="3.5" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.4)" />
        <rect x="8.5" y="47.8" width="47" height="7" rx="3.5" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        <path d="M14.5 50.6 H42.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.72" />

        {/* Sweeping Imperial Pagoda Arch Roof */}
        <g className="orias-ch orias-ch-lift">
          <g className={active ? 'orias-ico-home-lift' : undefined}>
            <path
              d="M7.6 24.4 C15.8 17.4 23.8 14.8 32 14.8 C40.2 14.8 48.2 17.4 56.4 24.4 C57.8 25.6 56.6 28.4 54.4 28.2 H9.6 C7.4 28.4 6.2 25.6 7.6 24.4 Z"
              fill={`url(#${uid}-amethyst-base)`}
              transform="translate(0 2)"
            />
            <path
              d="M7.6 22.8 C15.8 15.8 23.8 13.2 32 13.2 C40.2 13.2 48.2 15.8 56.4 22.8 C57.8 24 56.6 26.8 54.4 26.6 H9.6 C7.4 26.8 6.2 24 7.6 22.8 Z"
              fill={`url(#${uid}-amethyst)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.4"
            />
            <path d="M16.2 20.6 C21.8 17.6 27 16.4 33 16.4" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.68" />
          </g>

          {/* Glowing Golden Destiny Pearl at Pagoda Apex */}
          <g className="orias-ch orias-ch-pop">
            <ClaySpark uid={uid} cx={32} cy={9.2} r={5.4} className={active ? 'orias-ico-pop-badge' : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 17. NUMEROLOGY (Pythagorean Sacred Triangle & 3-6-9 Triad) ==================== */
  numerology: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="ice" cx={21} cy={20} r={3.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={43} cy={20} r={4.6} />
      </g>

      {/* Outer Frosted Celestial Resonance Ring */}
      <circle cx="32" cy="34.2" r="22.4" fill={`url(#${uid}-lavender)`} opacity="0.34" stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <g className="orias-ch orias-ch-lift">
          {/* Sculpted 3D Amethyst Pythagorean Triangle */}
          <path
            d="M29.4 13.6 C30.6 11.4 33.4 11.4 34.6 13.6 L53.4 48.2 C54.5 50.2 53.1 52.8 50.8 52.8 H13.2 C10.9 52.8 9.5 50.2 10.6 48.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.4)"
          />
          <path
            d="M29.4 11.4 C30.6 9.2 33.4 9.2 34.6 11.4 L53.4 46 C54.5 48 53.1 50.6 50.8 50.6 H13.2 C10.9 50.6 9.5 48 10.6 46 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.45"
          />
          <path d="M17.5 41.2 L28.4 20.6" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.64" />

          {/* Recessed Sacred Inner Circle Portal */}
          <circle cx="32" cy="37.8" r="10.2" fill="#2A106B" opacity="0.24" />
          <circle cx="32" cy="37" r="9.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>

        {/* Luminous Central Sacred Spark */}
        <g className="orias-ch orias-ch-spin-45">
          <g className={active ? 'orias-ico-spark-bloom' : undefined}>
            <ClaySpark uid={uid} cx={32} cy={37} r={6.8} />
          </g>
        </g>

        {/* 3 Sacred Vertex Nodes (3-6-9 Triad) */}
        <g className="orias-ch orias-ch-nudge-up">
          <MiniClayOrb uid={uid} grad="gold" cx={32} cy={10.4} r={4.4} />
        </g>
        <g className="orias-ch orias-ch-spread-bl">
          <MiniClayOrb uid={uid} grad="gold" cx={12.4} cy={48.6} r={4.2} />
        </g>
        <g className="orias-ch orias-ch-spread-br">
          <MiniClayOrb uid={uid} grad="gold" cx={51.6} cy={48.6} r={4.2} />
        </g>
      </g>
    </g>
  ),

  /* ==================== 18. HUMAN-DESIGN (Mini BodyGraph Silhouette — Centers Pulse & Flanks Expand on Hover) ==================== */
  'human-design': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={20} r={4.4} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={20} r={4.4} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* Outer Sculpted Lavender/Frosted BodyGraph Aura Silhouette */}
        <path
          d="M32 7.4 L43.4 20.6 L55.4 35.6 L43.4 48.6 V52.6 C43.4 54.4 42 55.8 40.2 55.8 H23.8 C22 55.8 20.6 54.4 20.6 52.6 V48.6 L8.6 35.6 L20.6 20.6 Z"
          fill={`url(#${uid}-lavender-base)`}
          transform="translate(0 2)"
        />
        <path
          d="M32 6.2 L43.4 19.4 L55.4 34.4 L43.4 47.4 V51.4 C43.4 53.2 42 54.6 40.2 54.6 H23.8 C22 54.6 20.6 53.2 20.6 51.4 V47.4 L8.6 34.4 L20.6 19.4 Z"
          fill={`url(#${uid}-lavender)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.4"
        />

        {/* Golden Vertical Energy Spine Channel */}
        <rect x="29.8" y="18.5" width="4.4" height="30" rx="2.2" fill={`url(#${uid}-gold)`} opacity="0.85" />
        {/* Horizontal Energy Channels to Spleen & Solar Plexus */}
        <path d="M19 35.2 H45" stroke={`url(#${uid}-gold)`} strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />

        {/* Head / Ajna Top Amethyst Triangle */}
        <g className="orias-ch orias-ch-nudge-up">
          <path d="M32 9.4 L41.2 21.8 H22.8 Z" fill={`url(#${uid}-amethyst-base)`} transform="translate(0 1.4)" />
          <path d="M32 8.2 L41.2 20.6 H22.8 Z" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M27.6 17.6 L31.2 12.6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.72" />
        </g>

        {/* Left Spleen Ice Triangle */}
        <g className="orias-ch orias-ch-nudge-left">
          <path d="M11.6 35.8 L22.2 29.2 V42.4 Z" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.4)" />
          <path d="M11.6 34.6 L22.2 28 V41.2 Z" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" strokeLinejoin="round" />
        </g>

        {/* Right Solar Plexus Coral Triangle */}
        <g className="orias-ch orias-ch-nudge-right">
          <path d="M52.4 35.8 L41.8 29.2 V42.4 Z" fill={`url(#${uid}-coral-base)`} transform="translate(0 1.4)" />
          <path d="M52.4 34.6 L41.8 28 V41.2 Z" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" strokeLinejoin="round" />
        </g>

        {/* Root / Sacral Base Amethyst Square */}
        <g className="orias-ch orias-ch-nudge-down">
          <rect x="24.2" y="45.2" width="15.6" height="9.4" rx="3.4" fill={`url(#${uid}-amethyst-base)`} transform="translate(0 1.4)" />
          <rect x="24.2" y="44.2" width="15.6" height="9.4" rx="3.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>

        {/* Central Radiant G-Center Diamond */}
        <g className="orias-ch orias-ch-spin-45">
          <g className={active ? 'orias-ico-spark-bloom' : undefined}>
            <path d="M32 25.2 L40.4 33.8 L32 42.4 L23.6 33.8 Z" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.4)" />
            <path d="M32 24 L40.4 32.6 L32 41.2 L23.6 32.6 Z" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
            <circle cx="30.6" cy="31" r="1.8" fill="#FFFFFF" opacity="0.92" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 19. ZI-WEI-DOU-SHU (Purple Star Emperor & 12-Palace Imperial Grid) ==================== */
  'zi-wei-dou-shu': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={19} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayOrb uid={uid} grad="gold" cx={20} cy={20} r={3.2} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        {/* 12-Palace Imperial Square Amethyst Medallion */}
        <rect x="9.2" y="11.6" width="45.6" height="45.6" rx="11.5" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="9.2" y="9" width="45.6" height="45.6" rx="11.5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.45" />
        <path d="M17.6 12.6 H38.8" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />

        {/* Frosted Inner Imperial Court Grid */}
        <rect x="15.8" y="15.6" width="32.4" height="32.4" rx="6.8" fill={`url(#${uid}-glass)`} opacity="0.26" stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        {/* 12-Palace Subtle Corner Dividers */}
        <path
          d="M24.2 9.4 V15.6 M39.8 9.4 V15.6 M24.2 48 V54.2 M39.8 48 V54.2 M9.6 24 H15.8 M9.6 39.6 H15.8 M48.2 24 H54.4 M48.2 39.6 H54.4"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.38"
        />

        {/* Big Dipper (Beidou) Constellation Path & Star Beads */}
        <g className="orias-ch orias-ch-pop">
          <path
            d="M19.8 41.2 L26.6 36.6 L33.6 38.2 L40.6 33.4 L43.4 25.4"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.88"
          />
          <MiniClayOrb uid={uid} grad="cream" cx={19.8} cy={41.2} r={2.8} />
          <MiniClayOrb uid={uid} grad="gold" cx={26.6} cy={36.6} r={2.6} />
          <MiniClayOrb uid={uid} grad="ice" cx={33.6} cy={38.2} r={2.6} />
          <MiniClayOrb uid={uid} grad="gold" cx={40.6} cy={33.4} r={2.8} />
        </g>

        {/* Radiant Zi Wei Emperor Star at Upper-Right Imperial Palace */}
        <g className="orias-ch orias-ch-launch-ne">
          <g className={active ? 'orias-ico-spark-bloom' : undefined}>
            <ClaySpark uid={uid} cx={44.2} cy={21.2} r={8.2} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 20. TZOLKIN (Mayan Sacred Sun-Stone & Bar-Dot Glyph [3 Dots + 1 Bar]) ==================== */
  tzolkin: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58.2} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={20} r={4.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={20} r={4.6} />
      </g>

      {/* Stepped Mayan Sun-Stone Medallion + 4 Cardinal Rays */}
      <g className="orias-ch orias-ch-needle">
        <g key={`tz-${animKey}`} className={active ? 'orias-ico-spin-snap' : undefined}>
          {/* 4 Stepped Cardinal Mayan Sun-Ray Notches */}
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 32 32.4)`}>
              <path
                d="M27.2 12.6 L30.6 6.2 C31.2 5 32.8 5 33.4 6.2 L36.8 12.6 Z"
                fill={`url(#${uid}-gold-base)`}
                transform="translate(0 1.4)"
              />
              <path
                d="M27.2 11.8 L30.6 5.4 C31.2 4.2 32.8 4.2 33.4 5.4 L36.8 11.8 Z"
                fill={`url(#${uid}-gold)`}
                stroke={`url(#${uid}-rim)`}
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Main Sculpted Amethyst Sun-Stone Disk */}
          <circle cx="32" cy="34.8" r="20.4" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="32" cy="32.4" r="20.4" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.45" />
          <path d="M17.2 22.8 A17.4 17.4 0 0 1 33.2 14.4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.62" />

          {/* 4 Diagonal Calendar Beads */}
          {[45, 135, 225, 315].map((deg) => (
            <circle
              key={deg}
              cx={32 + Math.cos((deg * Math.PI) / 180) * 16.8}
              cy={32.4 + Math.sin((deg * Math.PI) / 180) * 16.8}
              r="1.9"
              fill={`url(#${uid}-gold)`}
            />
          ))}

          {/* Recessed Cream Sacred Glyph Tablet */}
          <circle cx="32" cy="33" r="13.4" fill="#2A106B" opacity="0.22" />
          <circle cx="32" cy="32.4" r="13" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>
      </g>

      {/* Authentic Raised Mayan Numeral Glyph: 3 Sacred Dots + 1 Horizontal Bar (8 / Harmony) */}
      <g className="orias-ch orias-ch-pop">
        <g key={`gl-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <MiniClayOrb uid={uid} grad="gold" cx={24.8} cy={28.2} r={2.8} />
          <MiniClayOrb uid={uid} grad="gold" cx={32} cy={28.2} r={2.8} />
          <MiniClayOrb uid={uid} grad="gold" cx={39.2} cy={28.2} r={2.8} />
          <rect x="22.4" y="34.8" width="19.2" height="5.2" rx="2.6" fill={`url(#${uid}-amethyst-base)`} transform="translate(0 1)" />
          <rect x="22.4" y="34" width="19.2" height="5.2" rx="2.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <path d="M25.6 35.8 H36.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),
};
