import { useId } from 'react';
import {
  ORIAS_TZOLKIN_CASTLES,
  TZOLKIN_COLOR_META,
  getTzolkinCastleById,
  type OriasTzolkinCastleData,
  type OriasTzolkinCastleId,
} from '../../../../lib/catalogs/Metaphysics/tzolkin';
import { Star4 } from '../../shared';
import { TzolkinAuroraRibbon, TzolkinSunburst, type TzolkinGradRefs } from '../sharedTzolkinArt';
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
  /** Show borderless celestial aurora halo & orbiting sparks (default true) */
  showAura?: boolean;
  /** Enable gentle ambient twinkle on stars (default true) */
  animated?: boolean;
  className?: string;
}

/**
 * OriasTzolkinCastleArtwork — Borderless Monumental Floating Sky Citadel for the 5 Tzolk'in Castles
 */
export function OriasTzolkinCastleArtwork({
  castle,
  castleId,
  size,
  showAura = true,
  animated = true,
  className = '',
}: OriasTzolkinCastleArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const resolved =
    castle ??
    (castleId ? getTzolkinCastleById(castleId) : undefined) ??
    ORIAS_TZOLKIN_CASTLES[0];
  const p = TZOLKIN_COLOR_META[resolved.color].palette;

  const auraId = `orias-tzc-aura-${uid}`;
  const mainId = `orias-tzc-main-${uid}`;
  const goldId = `orias-tzc-gold-${uid}`;
  const pearlId = `orias-tzc-pearl-${uid}`;
  const deepId = `orias-tzc-deep-${uid}`;
  const islandId = `orias-tzc-island-${uid}`;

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
        <radialGradient id={auraId} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="46%" stopColor={p.midTint} stopOpacity="0.62" />
          <stop offset="80%" stopColor={p.primary} stopOpacity="0.18" />
          <stop offset="100%" stopColor={p.primary} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={mainId} x1="65" y1="32" x2="195" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.midTint} />
          <stop offset="45%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.deep} />
        </linearGradient>
        <linearGradient id={goldId} x1="40" y1="20" x2="220" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7CC" />
          <stop offset="42%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={pearlId} x1="80" y1="40" x2="180" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor={p.softBg} />
          <stop offset="100%" stopColor={p.midTint} />
        </linearGradient>
        <linearGradient id={deepId} x1="80" y1="50" x2="180" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.deep} />
        </linearGradient>
        <linearGradient id={islandId} x1="50" y1="146" x2="210" y2="198" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.midTint} />
          <stop offset="55%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.deep} />
        </linearGradient>
      </defs>

      {/* Borderless Luminous Atmospheric Sky Glow (Zero Rectangular Box) */}
      {showAura && <ellipse cx="130" cy="96" rx="118" ry="88" fill={`url(#${auraId})`} />}

      {/* Radiant Solar Corona & Orbital Astrolabe Arcs */}
      {showAura && (
        <>
          <TzolkinSunburst
            cx={130}
            cy={94}
            inner={46}
            outer={98}
            count={20}
            colorA={p.primary}
            colorB={p.spark}
            opacity={0.76}
          />
          <circle
            cx="130"
            cy="94"
            r="78"
            stroke={gradRefs.gold}
            strokeWidth="1.7"
            strokeOpacity="0.82"
          />
          <circle
            cx="130"
            cy="94"
            r="68"
            stroke={p.primary}
            strokeWidth="1.15"
            strokeDasharray="4 6"
            strokeOpacity="0.55"
          />
          <TzolkinAuroraRibbon
            d="M 28 124 Q 130 164 232 120"
            colorA={p.spark}
            colorB="#FFFFFF"
            width={3.6}
            opacity={0.72}
          />
        </>
      )}

      {/* Sculpted Floating Mesoamerican Crystal Sky-Island */}
      <path
        d="M 52 152 L 96 184 L 116 172 L 130 198 L 146 172 L 166 184 L 208 152 Z"
        fill={`url(#${islandId})`}
        stroke={p.deep}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M 96 184 L 118 154 L 130 198 L 142 154 L 166 184"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        fill="none"
      />
      <ellipse
        cx="130"
        cy="152"
        rx="82"
        ry="13"
        fill={`url(#${pearlId})`}
        stroke={gradRefs.gold}
        strokeWidth="2.2"
      />

      {/* Fluffy Cloud Cushions Under Floating Island */}
      <g opacity="0.92">
        <path
          d="M 38 156 C 32 156 28 152 29 147 C 30 142 36 140 41 142 C 45 136 56 136 60 143 C 66 143 70 148 68 153 C 67 156 63 156 58 156 Z"
          fill="#FFFFFF"
          stroke={p.border}
          strokeWidth="1.3"
        />
        <path
          d="M 192 156 C 187 156 183 153 184 148 C 185 143 191 141 196 143 C 201 136 212 136 216 143 C 222 143 226 148 224 153 C 223 156 219 156 214 156 Z"
          fill="#FFFFFF"
          stroke={p.border}
          strokeWidth="1.3"
        />
      </g>

      {/* Monumental Architectural Citadel Centered at (20, 4) -> aligned with original 220x180 coordinates */}
      <g transform="translate(20 6)">
        {resolved.color === 'red' && <RedCastleArt p={p} g={gradRefs} />}
        {resolved.color === 'white' && <WhiteCastleArt p={p} g={gradRefs} />}
        {resolved.color === 'blue' && <BlueCastleArt p={p} g={gradRefs} />}
        {resolved.color === 'yellow' && <YellowCastleArt p={p} g={gradRefs} />}
        {resolved.color === 'green' && <GreenCastleArt p={p} g={gradRefs} />}
      </g>

      {/* Orbiting Floating Starlight Twinkles */}
      {showAura && (
        <g className={animated ? 'orias-bc-twinkle' : undefined}>
          <Star4 cx={34} cy={46} r={6} fill={p.spark} stroke={p.deep} strokeWidth={0.8} />
          <Star4 cx={226} cy={48} r={5.5} fill={p.primary} stroke="#FFFFFF" strokeWidth={0.8} />
          <Star4 cx={46} cy={182} r={4.5} fill="#FFFFFF" stroke={p.primary} strokeWidth={0.7} />
          <Star4 cx={214} cy={180} r={4.8} fill={p.spark} stroke={p.deep} strokeWidth={0.7} />
        </g>
      )}
    </svg>
  );
}
