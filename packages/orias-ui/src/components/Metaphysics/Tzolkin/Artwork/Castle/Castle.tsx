import { useId } from 'react';
import {
  ORIAS_TZOLKIN_CASTLES,
  TZOLKIN_COLOR_META,
  getTzolkinCastleById,
  type OriasTzolkinCastleData,
  type OriasTzolkinCastleId,
} from '../../../../../lib/catalogs/Metaphysics/tzolkin';
import { TzolkinGemSpark, type TzolkinGradRefs } from '../sharedTzolkinArt';
import { BlueCastleArt } from './BlueCastle';
import { GreenCastleArt } from './GreenCastle';
import { RedCastleArt } from './RedCastle';
import { WhiteCastleArt } from './WhiteCastle';
import { YellowCastleArt } from './YellowCastle';

export interface OriasTzolkinCastleArtworkProps {
  /** Direct Castle metadata object */
  castle?: OriasTzolkinCastleData;
  /** Optional shorthand Castle ID lookup ('red-castle' | 'white-castle' | 'blue-castle' | 'yellow-castle' | 'green-castle') */
  castleId?: OriasTzolkinCastleId;
  /** Optional explicit pixel width (maintains 260:210 aspect ratio) */
  size?: number;
  /** Show sculpted 3D floating crystal plinth & starlight halo (default true) */
  showAura?: boolean;
  /** Legacy prop retained for API compatibility (artwork is now crisp static 3D) */
  animated?: boolean;
  className?: string;
}

/**
 * OriasTzolkinCastleArtwork — Precision Static 3D Playful Mayan Step-Pyramid Citadels
 * 5 bespoke architectural citadels (Red · White · Blue · Yellow · Green) with crisp enamel bevels
 * and zero blinking animations.
 */
export function OriasTzolkinCastleArtwork({
  castle,
  castleId,
  size,
  showAura = true,
  className = '',
}: OriasTzolkinCastleArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const resolved =
    castle ??
    (castleId ? getTzolkinCastleById(castleId) : undefined) ??
    ORIAS_TZOLKIN_CASTLES[0];
  const p = TZOLKIN_COLOR_META[resolved.color].palette;

  const mainId = `tzc-main-${uid}`;
  const goldId = `tzc-gold-${uid}`;
  const pearlId = `tzc-pearl-${uid}`;
  const deepId = `tzc-deep-${uid}`;
  const discId = `tzc-disc-${uid}`;

  const gradRefs: TzolkinGradRefs = {
    main: `url(#${mainId})`,
    gold: `url(#${goldId})`,
    pearl: `url(#${pearlId})`,
    deep: `url(#${deepId})`,
  };

  return (
    <svg
      width={size}
      height={size ? Math.round((size * 210) / 260) : undefined}
      viewBox="0 0 260 210"
      fill="none"
      role="img"
      aria-label={`Aset Tzolkin Castle ${resolved.name} (${resolved.nameId})`}
      className={`${size ? 'shrink-0' : 'w-full h-full'} select-none overflow-visible ${className}`}
    >
      <defs>
        <radialGradient id={discId} cx="46%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor={p.softBg} />
          <stop offset="100%" stopColor={p.midTint} />
        </radialGradient>
        <linearGradient id={mainId} x1="65" y1="32" x2="195" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.midTint} />
          <stop offset="40%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.deep} />
        </linearGradient>
        <linearGradient id={goldId} x1="40" y1="20" x2="220" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="42%" stopColor="#FFE05A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={pearlId} x1="80" y1="36" x2="180" y2="166" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor={p.softBg} />
          <stop offset="100%" stopColor={p.midTint} />
        </linearGradient>
        <linearGradient id={deepId} x1="80" y1="44" x2="180" y2="172" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.ink} />
        </linearGradient>
      </defs>

      {/* Crisp Sculpted Celestial Arch Backdrop behind Pyramid */}
      {showAura && (
        <g>
          <circle
            cx="130"
            cy="104"
            r="82"
            fill={`url(#${discId})`}
            stroke={p.border}
            strokeWidth="2.4"
          />
          <circle
            cx="130"
            cy="104"
            r="73"
            fill="none"
            stroke={p.primary}
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.45"
          />
        </g>
      )}

      {/* Sculpted 3D Floating Stepped Stone Island Plinth */}
      <g>
        <path
          d="M 48 164 H 212 L 194 182 C 186 190 174 192 162 192 H 98 C 86 192 74 190 66 182 Z"
          transform="translate(0 4)"
          fill={p.ink}
          opacity="0.22"
        />
        <path
          d="M 48 162 H 212 L 194 180 C 186 188 174 190 162 190 H 98 C 86 190 74 188 66 180 Z"
          fill={gradRefs.main}
          stroke={p.ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect
          x="42"
          y="152"
          width="176"
          height="14"
          rx="7"
          fill={gradRefs.pearl}
          stroke={p.ink}
          strokeWidth="3"
        />
        <path d="M 56 157 H 204" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.88" />
      </g>

      {/* Bespoke Mayan Step-Pyramid Citadel Architecture */}
      {resolved.color === 'red' ? (
        <RedCastleArt p={p} g={gradRefs} />
      ) : resolved.color === 'white' ? (
        <WhiteCastleArt p={p} g={gradRefs} />
      ) : resolved.color === 'blue' ? (
        <BlueCastleArt p={p} g={gradRefs} />
      ) : resolved.color === 'yellow' ? (
        <YellowCastleArt p={p} g={gradRefs} />
      ) : (
        <GreenCastleArt p={p} g={gradRefs} />
      )}

      {/* Static Crisp Gem Sparkles */}
      {showAura && (
        <>
          <TzolkinGemSpark cx={46} cy={54} r={7.5} fill={p.spark} stroke={p.deep} />
          <TzolkinGemSpark cx={216} cy={58} r={6.5} fill={p.midTint} stroke={p.deep} />
          <TzolkinGemSpark cx={206} cy={136} r={5} fill={p.spark} stroke={p.deep} />
        </>
      )}
    </svg>
  );
}
