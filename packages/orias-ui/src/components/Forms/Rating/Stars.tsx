import { useId } from 'react';
import {
  OriasRatingEngine,
  RatingMagicBurst,
  type OriasBaseRatingProps,
  type OriasRatingGlyphRenderProps,
} from './shared';

/** Plump Storybook Celestial Wishing Star with orbiting ice-blue starlet & pearl glint */
export function StarsRatingGlyph({
  fillRatio,
  px,
  hovered,
  bursting,
}: OriasRatingGlyphRenderProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `orias-stars-clip-${uid}`;
  const gradId = `orias-stars-grad-${uid}`;
  const innerGradId = `orias-stars-core-${uid}`;

  // Smooth, chubby, playful storybook star path (curved tips, never sharp flat clip-art!)
  const starPath =
    'M 18 3.6 C 19.3 3.6, 21.1 9.8, 22.3 11.1 C 23.6 12.2, 30.8 11.7, 31.8 13.1 C 32.8 14.5, 27.6 18.8, 27.1 20.4 C 26.6 22.1, 29.1 28.8, 27.7 29.9 C 26.3 31, 20.2 27.3, 18 27.3 C 15.8 27.3, 9.7 31, 8.3 29.9 C 6.9 28.8, 9.4 22.1, 8.9 20.4 C 8.4 18.8, 3.2 14.5, 4.2 13.1 C 5.2 11.7, 12.4 12.2, 13.7 11.1 C 14.9 9.8, 16.7 3.6, 18 3.6 Z';

  const renderStar = (filled: boolean) => (
    <g>
      {/* Plump Star Body */}
      <path
        d={starPath}
        fill={filled ? `url(#${gradId})` : '#F4F6FC'}
        stroke={filled ? '#1A1429' : '#C7D2E8'}
        strokeWidth="1.95"
        strokeLinejoin="round"
      />
      {/* Warm Inner Star Glow Facet */}
      {filled && (
        <>
          <circle cx="18" cy="18.2" r="5.6" fill={`url(#${innerGradId})`} opacity="0.65" />
          {/* Playful Pearl Specular Gleam along Upper-Left Arm */}
          <path
            d="M 16.8 8.2 C 15.6 10.6, 14.8 12.5, 11.6 13.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.92"
          />
          <circle cx="10.2" cy="16.2" r="1.15" fill="#FFFFFF" opacity="0.88" />
          {/* Cute Tiny Orbiting Ice-Blue Starlet at Top-Right */}
          <path
            d="M 31 3.4 L 31.8 5.6 L 34 6.4 L 31.8 7.2 L 31 9.4 L 30.2 7.2 L 28 6.4 L 30.2 5.6 Z"
            fill="#93D2FF"
            stroke="#1A1429"
            strokeWidth="0.8"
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
          ? 'scale-125 -rotate-6'
          : hovered
            ? 'scale-115 -translate-y-1 rotate-6'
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
            ? 'drop-shadow-[0_4px_8px_rgba(245,158,11,0.36)] overflow-visible'
            : 'overflow-visible'
        }
      >
        <defs>
          <linearGradient id={gradId} x1="7" y1="3" x2="28" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF7B2" />
            <stop offset="46%" stopColor="#FFD426" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <radialGradient id={innerGradId} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFD426" stopOpacity="0" />
          </radialGradient>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={fillRatio === 0.5 ? 18 : 36} height="36" />
          </clipPath>
        </defs>

        {renderStar(false)}
        {fillRatio > 0 && <g clipPath={`url(#${clipId})`}>{renderStar(true)}</g>}
      </svg>
    </span>
  );
}

export function OriasStarsRating(props: OriasBaseRatingProps) {
  return (
    <OriasRatingEngine
      {...props}
      badgeTone="citrine"
      testId={props.testId ?? 'orias-rating-stars'}
      renderGlyph={(glyphProps) => <StarsRatingGlyph {...glyphProps} />}
    />
  );
}
