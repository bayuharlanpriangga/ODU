import { useId } from 'react';
import {
  OriasRatingEngine,
  RatingMagicBurst,
  type OriasBaseRatingProps,
  type OriasRatingGlyphRenderProps,
} from './shared';

/** Playful Chubby Round-Bellied Witch Elixir Flask with Cork, Golden Ribbon, Swirling Magic & Star Puff */
export function PotionRatingGlyph({
  fillRatio,
  px,
  hovered,
  bursting,
}: OriasRatingGlyphRenderProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `orias-pot-clip-${uid}`;
  const liquidGrad = `orias-pot-liq-${uid}`;
  const glassGrad = `orias-pot-glass-${uid}`;

  const renderPotion = (filled: boolean) => (
    <g>
      {/* Cute Cork Stopper */}
      <rect
        x="14.2"
        y="4.2"
        width="7.6"
        height="4.4"
        rx="1.8"
        fill={filled ? '#F59E0B' : '#DCE4F4'}
        stroke={filled ? '#1A1429' : '#B8C4DC'}
        strokeWidth="1.6"
      />
      {/* Flared Glass Bottle Lip */}
      <rect
        x="12.6"
        y="7.8"
        width="10.8"
        height="3.2"
        rx="1.6"
        fill={filled ? '#FFFFFF' : '#F4F6FC'}
        stroke={filled ? '#1A1429' : '#C7D2E8'}
        strokeWidth="1.65"
      />

      {/* Round-Bellied Alchemy Bottle Glass Body */}
      <path
        d="M 14.4 11 L 14.4 14.2 C 9.2 15.6, 6.2 20.1, 6.8 25.2 C 7.4 29.8, 12.2 32.8, 18 32.8 C 23.8 32.8, 28.6 29.8, 29.2 25.2 C 29.8 20.1, 26.8 15.6, 21.6 14.2 L 21.6 11 Z"
        fill={filled ? `url(#${glassGrad})` : '#F4F6FC'}
        stroke={filled ? '#1A1429' : '#C7D2E8'}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Swirling Luminous Witch Elixir inside the Flask */}
      {filled && (
        <>
          <path
            d="M 8.6 22.8 C 12 20.6, 15.8 24.4, 19.6 22.4 C 22.6 20.8, 25.4 21.6, 27.4 23 C 27.9 27.6, 23.6 31.1, 18 31.1 C 12.4 31.1, 8.1 27.6, 8.6 22.8 Z"
            fill={`url(#${liquidGrad})`}
          />
          {/* Luminous Liquid Surface Foam Wave */}
          <path
            d="M 9.6 22.8 C 12.8 21, 16.2 24.2, 19.8 22.4 C 22.4 21.2, 24.8 21.8, 26.5 22.9"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* Rising Playful Fizz Bubbles */}
          <circle cx="14.5" cy="26.4" r="1.7" fill="#FFFFFF" opacity="0.88" />
          <circle cx="20.6" cy="27.4" r="1.35" fill="#FFD426" opacity="0.95" />
          <circle cx="18.2" cy="18.6" r="1.25" fill="#6EE7B7" opacity="0.9" />
          {/* Curved Glass Highlight */}
          <path
            d="M 10.4 18.6 C 9.2 20.8, 9.2 23.6, 10.4 25.8"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.88"
          />
          {/* Golden Ribbon Tie Around Bottle Neck */}
          <path
            d="M 13.5 13.6 L 22.5 13.6"
            stroke="#FFD426"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="18" cy="13.6" r="2" fill="#FFD426" stroke="#1A1429" strokeWidth="1" />
          {/* Tiny Floating Magic Star Puff Popping Out Top-Right */}
          <path
            d="M 28.4 5.2 L 29.3 7.6 L 31.7 8.5 L 29.3 9.4 L 28.4 11.8 L 27.5 9.4 L 25.1 8.5 L 27.5 7.6 Z"
            fill="#FFD426"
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
          ? 'scale-125 rotate-6'
          : hovered
            ? 'scale-115 -translate-y-1 -rotate-6'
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
            ? 'drop-shadow-[0_4px_9px_rgba(16,185,129,0.34)] overflow-visible'
            : 'overflow-visible'
        }
      >
        <defs>
          <linearGradient id={glassGrad} x1="8" y1="11" x2="28" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E6FAF3" />
          </linearGradient>
          <linearGradient id={liquidGrad} x1="9" y1="21" x2="27" y2="31" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="52%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#49A6F2" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={fillRatio === 0.5 ? 18 : 36} height="36" />
          </clipPath>
        </defs>

        {renderPotion(false)}
        {fillRatio > 0 && <g clipPath={`url(#${clipId})`}>{renderPotion(true)}</g>}
      </svg>
    </span>
  );
}

export function OriasPotionRating(props: OriasBaseRatingProps) {
  return (
    <OriasRatingEngine
      {...props}
      badgeTone="emerald"
      testId={props.testId ?? 'orias-rating-potion'}
      renderGlyph={(glyphProps) => <PotionRatingGlyph {...glyphProps} />}
    />
  );
}
