import { useId } from 'react';
import {
  TZOLKIN_COLOR_META,
  type OriasTzolkinCastleData,
} from '../../../tokens/tzolkinCatalog';
import { Star4 } from '../shared';
import { BlueCastleArt } from './BlueCastle';
import { GreenCastleArt } from './GreenCastle';
import { RedCastleArt } from './RedCastle';
import { WhiteCastleArt } from './WhiteCastle';
import { YellowCastleArt } from './YellowCastle';

export interface OriasTzolkinCastleArtworkProps {
  castle: OriasTzolkinCastleData;
  className?: string;
}

/**
 * OriasTzolkinCastleArtwork — Whimsical Color-Matched Fantasy Citadel for Each of the 5 Tzolk'in Castles
 * Modular dispatcher mirroring all 5 web UI Tzolkin Castle subtabs 1:1.
 */
export function OriasTzolkinCastleArtwork({
  castle,
  className = '',
}: OriasTzolkinCastleArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const skyId = `orias-tz-castle-${uid}`;
  const p = TZOLKIN_COLOR_META[castle.color].palette;

  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      role="img"
      aria-label={`Aset Tzolkin Castle ${castle.name} (${castle.nameId})`}
      className={`w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id={skyId} x1="110" y1="0" x2="110" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.midTint} stopOpacity="0.72" />
          <stop offset="58%" stopColor={p.softBg} />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect x="4" y="4" width="212" height="172" rx="18" fill={`url(#${skyId})`} />

      {/* Ambient Celestial Halo Behind Citadel */}
      <circle cx="110" cy="86" r="54" fill="#FFFFFF" fillOpacity="0.68" />
      <circle
        cx="110"
        cy="86"
        r="64"
        stroke={p.border}
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />

      {/* Floating Miniature Ground Island / Pedestal */}
      <ellipse cx="110" cy="148" rx="76" ry="12" fill={p.midTint} stroke={p.primary} strokeWidth="1.5" />
      <path d="M52 150 L92 168 L110 160 L128 168 L168 150" fill={p.softBg} stroke={p.border} strokeWidth="1.3" />

      {/* Unique Architectural Silhouette per Castle Color Subtab */}
      {castle.color === 'red' && <RedCastleArt p={p} />}
      {castle.color === 'white' && <WhiteCastleArt p={p} />}
      {castle.color === 'blue' && <BlueCastleArt p={p} />}
      {castle.color === 'yellow' && <YellowCastleArt p={p} />}
      {castle.color === 'green' && <GreenCastleArt p={p} />}

      {/* Ambient Twinkles */}
      <Star4 cx={34} cy={38} r={5} fill={p.spark} />
      <Star4 cx={186} cy={42} r={5} fill={p.primary} />
    </svg>
  );
}
