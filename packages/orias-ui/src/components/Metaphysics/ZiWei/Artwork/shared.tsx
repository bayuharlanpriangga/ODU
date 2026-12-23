import type { OriasZiWeiPalette } from '../../../../lib/catalogs/Metaphysics/ziWei';

export interface ZiWeiArtRefs {
  main: string;
  gold: string;
  pearl: string;
  p: OriasZiWeiPalette;
}

/** Static 3D Imperial Celestial Medallion Halo framing all 14 Major Stars & 4 Si Hua Seals */
export function ZiWeiCelestialMedalFrame({
  p,
  isSiHua = false,
}: {
  p: OriasZiWeiPalette;
  isSiHua?: boolean;
}) {
  return (
    <g aria-hidden="true">
      {/* Soft Tactile Cushion Drop Lip */}
      <circle cx="80" cy="84" r="64" fill={p.light} opacity="0.58" />
      {/* Pearl Celestial Medallion Body */}
      <circle
        cx="80"
        cy="80"
        r="64"
        fill={p.softBg}
        stroke={p.primary}
        strokeWidth="2.8"
      />
      {/* Inner Bevel Rim */}
      <circle
        cx="80"
        cy="80"
        r="56"
        fill="#FFFFFF"
        fillOpacity="0.88"
        stroke={p.border}
        strokeWidth="1.5"
        strokeDasharray={isSiHua ? 'none' : '5 5'}
      />
      {isSiHua ? (
        /* Imperial Carved Octagon Seal Groove for Si Hua */
        <polygon
          points="80,22 121,39 138,80 121,121 80,138 39,121 22,80 39,39"
          fill="none"
          stroke={p.primary}
          strokeOpacity="0.34"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      ) : (
        /* Cardinal Compass Star Pips for Major Stars */
        <g fill={p.spark} stroke={p.deep} strokeWidth="1.1">
          <polygon points="80,12 83.5,16 80,20 76.5,16" />
          <polygon points="80,140 83.5,144 80,148 76.5,144" />
          <polygon points="12,80 16,76.5 20,80 16,83.5" />
          <polygon points="140,80 144,76.5 148,80 144,83.5" />
        </g>
      )}
    </g>
  );
}
