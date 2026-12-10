import { useId } from 'react';
import {
  OriasRatingEngine,
  RatingMagicBurst,
  type OriasBaseRatingProps,
  type OriasRatingGlyphRenderProps,
} from './shared';

/** Radiant Multi-Shard Archmage Mana Crystal Cluster (Pointed Prism + Twin Side Sprouts + Sparkle) */
export function CrystalRatingGlyph({
  fillRatio,
  px,
  hovered,
  bursting,
}: OriasRatingGlyphRenderProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `orias-crys-clip-${uid}`;
  const mainGrad = `orias-crys-main-${uid}`;
  const iceGrad = `orias-crys-ice-${uid}`;
  const facetGrad = `orias-crys-facet-${uid}`;

  const renderCluster = (filled: boolean) => (
    <g>
      {/* Left Angled Ice-Blue Crystal Sprout */}
      <polygon
        points="6.2,17.5 11.4,20.5 13.6,30.2 7.8,29.5 4.2,23.2"
        fill={filled ? `url(#${iceGrad})` : '#EEF2FA'}
        stroke={filled ? '#1A1429' : '#C7D2E8'}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Right Angled Violet-Gold Crystal Sprout */}
      <polygon
        points="29.8,18.2 31.8,23.5 28.2,29.5 22.6,30.2 24.8,20.6"
        fill={filled ? '#8B5CF6' : '#EEF2FA'}
        stroke={filled ? '#1A1429' : '#C7D2E8'}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Tall Central Faceted Mana Crystal (Sharp Radiant Crown + Tapered Crystal Root) */}
      <polygon
        points="18,3.2 24.4,12.2 22.8,29.8 18,32.6 13.2,29.8 11.6,12.2"
        fill={filled ? `url(#${mainGrad})` : '#F4F6FC'}
        stroke={filled ? '#1A1429' : '#C7D2E8'}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Inner Prismatic Facet Planes */}
      <polygon
        points="18,3.2 24.4,12.2 18,15.6 11.6,12.2"
        fill={filled ? `url(#${facetGrad})` : '#FFFFFF'}
        fillOpacity={filled ? 0.72 : 0.75}
      />
      <polygon
        points="18,15.6 24.4,12.2 22.8,29.8 18,32.6"
        fill={filled ? '#2A116B' : '#DFE7F5'}
        fillOpacity={filled ? 0.32 : 0.4}
      />

      {/* Luminous Center Ridge & Crystal Specular Glints */}
      <polyline
        points="11.8,12.2 18,15.6 24.2,12.2"
        fill="none"
        stroke={filled ? '#FFFFFF' : '#D5DEF0'}
        strokeWidth="1.3"
        strokeOpacity={filled ? 0.85 : 0.8}
      />
      <line
        x1="18"
        y1="3.8"
        x2="18"
        y2="31.8"
        stroke={filled ? '#FFFFFF' : '#D5DEF0'}
        strokeWidth="1.25"
        strokeOpacity={filled ? 0.68 : 0.7}
      />

      {filled && (
        <>
          <path
            d="M 14.5 14.5 L 15.2 23.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.82"
          />
          {/* Floating Citrine Diamond Sparkle Crown near Apex */}
          <path
            d="M 27.6 5.2 L 28.6 8 L 31.4 9 L 28.6 10 L 27.6 12.8 L 26.6 10 L 23.8 9 L 26.6 8 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
        </>
      )}
    </g>
  );

  return (
    <span
      className={`relative inline-flex items-center justify-center transition-all duration-200 ${
        bursting
          ? 'scale-125 -translate-y-1'
          : hovered
            ? 'scale-115 -translate-y-1 -rotate-3'
            : 'scale-100'
      }`}
      style={{ width: px, height: px }}
    >
      {bursting && <RatingMagicBurst px={px} />}
      <svg
        width={px}
        height={px}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={
          fillRatio > 0
            ? 'drop-shadow-[0_4px_10px_rgba(82,39,204,0.34)] overflow-visible'
            : 'overflow-visible'
        }
      >
        <defs>
          <linearGradient id={mainGrad} x1="11" y1="3" x2="25" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93D2FF" />
            <stop offset="45%" stopColor="#6D4AFF" />
            <stop offset="100%" stopColor="#431BA8" />
          </linearGradient>
          <linearGradient id={iceGrad} x1="4" y1="17" x2="14" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id={facetGrad} x1="12" y1="3" x2="23" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#93D2FF" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={fillRatio === 0.5 ? 18 : 36} height="36" />
          </clipPath>
        </defs>

        {renderCluster(false)}
        {fillRatio > 0 && <g clipPath={`url(#${clipId})`}>{renderCluster(true)}</g>}
      </svg>
    </span>
  );
}

export function OriasCrystalRating(props: OriasBaseRatingProps) {
  return (
    <OriasRatingEngine
      {...props}
      badgeTone="prism"
      testId={props.testId ?? 'orias-rating-crystal'}
      renderGlyph={(glyphProps) => <CrystalRatingGlyph {...glyphProps} />}
    />
  );
}
