import { useId } from 'react';
import {
  ORIAS_TZOLKIN_NAWALS,
  TZOLKIN_COLOR_META,
  getTzolkinNawalById,
  type OriasTzolkinNawalData,
  type OriasTzolkinNawalId,
  type OriasTzolkinPalette,
} from '../../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../../shared';
import {
  MayanAstrolabeRing,
  TzolkinSunburst,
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
  /** Show borderless celestial halo & astrolabe ring (default true) */
  showAura?: boolean;
  /** Enable gentle ambient twinkle on outer starlight (default true) */
  animated?: boolean;
  className?: string;
}

function renderNawalMotif(
  nawal: OriasTzolkinNawalData,
  p: OriasTzolkinPalette,
  g: TzolkinGradRefs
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
 * OriasTzolkinNawalArtwork — Borderless Luxury Mayan-Orias Celestial Medallion for All 20 Tzolk'in Nawals
 */
export function OriasTzolkinNawalArtwork({
  nawal,
  nawalId,
  size,
  showAura = true,
  animated = true,
  className = '',
}: OriasTzolkinNawalArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const resolved =
    nawal ??
    (nawalId ? getTzolkinNawalById(nawalId) : undefined) ??
    ORIAS_TZOLKIN_NAWALS[0];

  const palette = TZOLKIN_COLOR_META[resolved.color].palette;

  const auraId = `orias-tz-aura-${uid}`;
  const discId = `orias-tz-disc-${uid}`;
  const mainId = `orias-tz-main-${uid}`;
  const goldId = `orias-tz-gold-${uid}`;
  const pearlId = `orias-tz-pearl-${uid}`;
  const deepId = `orias-tz-deep-${uid}`;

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
        <radialGradient id={auraId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="48%" stopColor={palette.midTint} stopOpacity="0.56" />
          <stop offset="80%" stopColor={palette.primary} stopOpacity="0.16" />
          <stop offset="100%" stopColor={palette.primary} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={discId} cx="45%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor={palette.softBg} />
          <stop offset="100%" stopColor={palette.midTint} />
        </radialGradient>

        <linearGradient id={mainId} x1="40" y1="30" x2="160" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.midTint} />
          <stop offset="42%" stopColor={palette.primary} />
          <stop offset="100%" stopColor={palette.deep} />
        </linearGradient>

        <linearGradient id={goldId} x1="25" y1="20" x2="175" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7CC" />
          <stop offset="35%" stopColor="#FFD426" />
          <stop offset="70%" stopColor="#FF9E2C" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <linearGradient id={pearlId} x1="50" y1="35" x2="150" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor={palette.softBg} />
          <stop offset="100%" stopColor={palette.midTint} />
        </linearGradient>

        <linearGradient id={deepId} x1="60" y1="40" x2="140" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.primary} />
          <stop offset="100%" stopColor={palette.deep} />
        </linearGradient>
      </defs>

      {/* Borderless Luminous Cosmic Aura */}
      {showAura && <circle cx="100" cy="100" r="94" fill={`url(#${auraId})`} />}

      {/* Sunburst Flare Behind Medallion */}
      {showAura && (
        <TzolkinSunburst
          cx={100}
          cy={100}
          inner={54}
          outer={92}
          count={20}
          colorA={palette.primary}
          colorB={palette.spark}
          opacity={0.78}
        />
      )}

      {/* Sculpted Circular Medallion Heart (Zero Rectangular Card Box) */}
      <circle
        cx="100"
        cy="100"
        r="62"
        fill={`url(#${discId})`}
        stroke={gradRefs.gold}
        strokeWidth="2.6"
      />
      <circle
        cx="100"
        cy="100"
        r="56"
        stroke={palette.border}
        strokeOpacity="0.65"
        strokeWidth="1"
      />

      {/* 20-Notch Mayan Solar Calendar Astrolabe Bezel */}
      {showAura && (
        <MayanAstrolabeRing cx={100} cy={100} r={76} p={palette} goldUrl={gradRefs.gold} />
      )}

      {/* Center Sculpted Emblem (Scaled onto 200x200 Stage) */}
      <g transform="translate(10 10)">{renderNawalMotif(resolved, palette, gradRefs)}</g>

      {/* Orbiting Floating Starlight Twinkles */}
      {showAura && (
        <g className={animated ? 'orias-bc-twinkle' : undefined}>
          <Star4 cx={26} cy={40} r={5.5} fill={palette.spark} stroke={palette.deep} strokeWidth={0.75} />
          <Star4 cx={174} cy={42} r={5} fill="#FFFFFF" stroke={palette.primary} strokeWidth={0.75} />
          <Star4 cx={28} cy={162} r={4.5} fill="#FFFFFF" stroke={palette.primary} strokeWidth={0.75} />
          <Star4 cx={172} cy={160} r={5.5} fill={palette.spark} stroke={palette.deep} strokeWidth={0.75} />
        </g>
      )}
    </svg>
  );
}
