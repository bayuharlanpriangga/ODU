import { useId } from 'react';
import {
  TZOLKIN_COLOR_META,
  type OriasTzolkinNawalData,
  type OriasTzolkinPalette,
} from '../../../tokens/tzolkinCatalog';
import { renderBlueNawalMotif } from './Blue';
import { renderRedNawalMotif } from './Red';
import { renderWhiteNawalMotif } from './White';
import { renderYellowNawalMotif } from './Yellow';

export interface OriasTzolkinNawalArtworkProps {
  nawal: OriasTzolkinNawalData;
  className?: string;
}

function renderNawalMotif(nawal: OriasTzolkinNawalData, p: OriasTzolkinPalette) {
  switch (nawal.color) {
    case 'red':
      return renderRedNawalMotif(nawal, p);
    case 'white':
      return renderWhiteNawalMotif(nawal, p);
    case 'blue':
      return renderBlueNawalMotif(nawal, p);
    case 'yellow':
    default:
      return renderYellowNawalMotif(nawal, p);
  }
}

/**
 * OriasTzolkinNawalArtwork — Bespoke Magical-Playful Vector Asset for All 20 Tzolk'in Nawals
 * Modular dispatcher mirroring all 4 web UI Tzolkin Nawal color subtabs (`Red`, `White`, `Blue`, `Yellow`).
 */
export function OriasTzolkinNawalArtwork({
  nawal,
  className = '',
}: OriasTzolkinNawalArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `orias-tz-nawal-${uid}`;
  const palette = TZOLKIN_COLOR_META[nawal.color].palette;

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      role="img"
      aria-label={`Aset Tzolkin Nawal ${nawal.name} (${nawal.nameId})`}
      className={`w-full h-full ${className}`}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor={palette.softBg} />
          <stop offset="100%" stopColor={palette.midTint} stopOpacity="0.65" />
        </radialGradient>
      </defs>

      {/* Color-Matched Medallion Canvas */}
      <rect x="6" y="6" width="168" height="168" rx="22" fill={`url(#${bgId})`} />

      {/* Mesoamerican-Orias Stepped Crystal Inner Frame */}
      <rect
        x="14"
        y="14"
        width="152"
        height="152"
        rx="16"
        stroke={palette.border}
        strokeWidth="1.4"
        strokeDasharray="6 4"
      />

      {/* Corner Accent Dots */}
      <circle cx="24" cy="24" r="2.5" fill={palette.primary} />
      <circle cx="156" cy="24" r="2.5" fill={palette.spark} />
      <circle cx="24" cy="156" r="2.5" fill={palette.spark} />
      <circle cx="156" cy="156" r="2.5" fill={palette.primary} />

      {renderNawalMotif(nawal, palette)}
    </svg>
  );
}
