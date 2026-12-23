import { useId } from 'react';
import {
  ORIAS_TZOLKIN_NAWALS,
  TZOLKIN_COLOR_META,
  getTzolkinNawalById,
  type OriasTzolkinNawalData,
  type OriasTzolkinNawalId,
  type OriasTzolkinPalette,
} from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import {
  MayanEnamelRing,
  TzolkinGemSpark,
  type TzolkinGradRefs,
} from '../sharedTzolkinArt';
import { renderBlueNawalMotif } from './Blue/Blue';
import { renderRedNawalMotif } from './Red/Red';
import { renderWhiteNawalMotif } from './White/White';
import { renderYellowNawalMotif } from './Yellow/Yellow';

export interface OriasTzolkinNawalArtworkProps {
  /** Direct Nawal metadata object */
  nawal?: OriasTzolkinNawalData;
  /** Optional shorthand Nawal ID lookup (e.g. 'blue-eagle', 'red-dragon') */
  nawalId?: OriasTzolkinNawalId;
  /** Optional explicit pixel size (defaults to fluid w-full h-full) */
  size?: number;
  /** Show sculpted 3D Mayan enamel medallion ring (default true) */
  showAura?: boolean;
  /** Legacy prop retained for API compatibility (artwork is now crisp static 3D) */
  animated?: boolean;
  className?: string;
}

function renderNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs,
) {
  switch (nawal.color) {
    case 'red':
      return renderRedNawalMotif(nawal, p, g);
    case 'white':
      return renderWhiteNawalMotif(nawal, p, g);
    case 'blue':
      return renderBlueNawalMotif(nawal, p, g);
    case 'yellow':
    default:
      return renderYellowNawalMotif(nawal, p, g);
  }
}

/**
 * OriasTzolkinNawalArtwork — Crisp Static 3D Playful Enamel Mayan Medallion for All 20 Tzolk'in Nawals
 * Precision-crafted, 100% distinct silhouettes with zero blinking animations.
 */
export function OriasTzolkinNawalArtwork({
  nawal,
  nawalId,
  size,
  showAura = true,
  className = '',
}: OriasTzolkinNawalArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const resolved =
    nawal ??
    (nawalId ? getTzolkinNawalById(nawalId) : undefined) ??
    ORIAS_TZOLKIN_NAWALS[0];

  const palette = TZOLKIN_COLOR_META[resolved.color].palette;

  const discId = `tz-disc-${uid}`;
  const mainId = `tz-main-${uid}`;
  const goldId = `tz-gold-${uid}`;
  const pearlId = `tz-pearl-${uid}`;
  const deepId = `tz-deep-${uid}`;

  const gradRefs: TzolkinGradRefs = {
    main: `url(#${mainId})`,
    gold: `url(#${goldId})`,
    pearl: `url(#${pearlId})`,
    deep: `url(#${deepId})`,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      role="img"
      aria-label={`Aset Tzolkin Nawal ${resolved.name} (${resolved.nameId})`}
      className={`${size ? 'shrink-0' : 'w-full h-full'} select-none overflow-visible ${className}`}
    >
      <defs>
        <radialGradient id={discId} cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor={palette.softBg} />
          <stop offset="100%" stopColor={palette.midTint} />
        </radialGradient>

        <linearGradient id={mainId} x1="48" y1="36" x2="152" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.midTint} />
          <stop offset="36%" stopColor={palette.primary} />
          <stop offset="100%" stopColor={palette.deep} />
        </linearGradient>

        <linearGradient id={goldId} x1="44" y1="32" x2="156" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="40%" stopColor="#FFE05A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <linearGradient id={pearlId} x1="48" y1="38" x2="152" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor={palette.softBg} />
          <stop offset="100%" stopColor={palette.midTint} />
        </linearGradient>

        <linearGradient id={deepId} x1="48" y1="38" x2="152" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.primary} />
          <stop offset="100%" stopColor={palette.ink} />
        </linearGradient>
      </defs>

      {/* Sculpted 3D Mayan Enamel Medallion Ring */}
      {showAura && (
        <MayanEnamelRing
          cx={100}
          cy={100}
          radius={84}
          primary={palette.primary}
          deep={palette.deep}
          softBg={palette.softBg}
          spark={palette.spark}
        />
      )}

      {/* Glossy Porcelain Inner Dish */}
      <circle
        cx="100"
        cy="100"
        r={showAura ? 71 : 80}
        fill={`url(#${discId})`}
        stroke={palette.border}
        strokeWidth="2.2"
      />
      {/* Top-Left Specular Crescent Glint on Dish */}
      <path
        d="M 52 72 A 54 54 0 0 1 124 48"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Precision-Crafted Specific Nawal Motif */}
      <g>{renderNawalMotif(resolved, palette, gradRefs)}</g>

      {/* Clean Static Starlight Accents */}
      {showAura && (
        <>
          <TzolkinGemSpark cx={170} cy={34} r={7.5} fill={palette.spark} stroke={palette.deep} />
          <TzolkinGemSpark cx={30} cy={166} r={5.5} fill={palette.midTint} stroke={palette.deep} />
        </>
      )}
    </svg>
  );
}
