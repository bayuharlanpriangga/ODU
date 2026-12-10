import { useId } from 'react';

export interface OriasBloopIconProps {
  /** Pixel width & height (default `18`) */
  size?: number;
  /** Visual bundle tier for Top Up packages (`1` = single vial, `2` = twin vials, `3` = grand flask + mini vials) */
  tier?: 1 | 2 | 3;
  /** Optional soft circular porcelain-lavender medallion backing (great for 36–46px headers) */
  medallion?: boolean;
  className?: string;
}

/**
 * OriasBloopIcon — Official Orias Ecosystem Currency Icon ("Bloop").
 * A plump magical mini glass potion vial filled with luminous ice-amethyst elixir,
 * rising bloop bubbles, and a glowing 4-point Citrine star floating inside.
 */
export function OriasBloopIcon({
  size = 18,
  tier = 1,
  medallion = false,
  className = '',
}: OriasBloopIconProps) {
  const uid = useId().replace(/:/g, '');

  const renderSingleVial = (
    offsetX = 0,
    offsetY = 0,
    scale = 1,
    rotate = 0,
    suffix = ''
  ) => (
    <g
      transform={`translate(${offsetX}, ${offsetY}) rotate(${rotate} 22 24) scale(${scale})`}
    >
      {/* Cork / Golden Stopper Cap */}
      <rect
        x="16.2"
        y="4.2"
        width="11.6"
        height="5.2"
        rx="2.3"
        fill={`url(#${uid}-cork${suffix})`}
        stroke="#1A1429"
        strokeWidth="2.1"
      />
      {/* Glass Bottle Neck Collar */}
      <rect
        x="14.5"
        y="8.8"
        width="15"
        height="4.4"
        rx="2.1"
        fill="#EEF6FF"
        stroke="#1A1429"
        strokeWidth="2.1"
      />
      {/* Round Apothecary Potion Flask Body */}
      <circle
        cx="22"
        cy="26.5"
        r="13.2"
        fill={`url(#${uid}-glass${suffix})`}
        stroke="#1A1429"
        strokeWidth="2.2"
      />
      {/* Luminous Ice-to-Amethyst Magic Elixir Inside */}
      <path
        d="M10.4 24.4 Q16.2 21.8 22 24.4 Q27.8 27 33.6 24.4 A11.8 11.8 0 1 1 10.4 24.4 Z"
        fill={`url(#${uid}-elixir${suffix})`}
      />
      {/* Soft Glow Behind Floating Star */}
      <circle cx="22" cy="27.2" r="6.8" fill="#FFD426" fillOpacity="0.34" />
      {/* Glowing 4-Point Citrine Star Floating Inside the Vial */}
      <path
        d="M22 19.6 L24.2 25 L29.6 27.2 L24.2 29.4 L22 34.8 L19.8 29.4 L14.4 27.2 L19.8 25 Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="27.2" r="1.4" fill="#FFFFFF" />
      {/* Tiny Rising "Bloop" Potion Bubbles */}
      <circle cx="15.8" cy="20.6" r="1.7" fill="#FFFFFF" fillOpacity="0.92" />
      <circle cx="27.4" cy="21.4" r="1.35" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.75" />
      {/* Glossy Curved Glass Specular Shine */}
      <path
        d="M12.6 21.6 A10.2 10.2 0 0 1 16.4 16.8"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.92"
      />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 align-middle overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={`${uid}-cork`} x1="16" y1="4" x2="28" y2="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="55%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D69A00" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="10" y1="13" x2="34" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EBF5FF" />
          <stop offset="100%" stopColor="#DFD2FF" />
        </linearGradient>
        <linearGradient id={`${uid}-elixir`} x1="10" y1="22" x2="34" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49A6F2" />
          <stop offset="52%" stopColor="#6D41EA" />
          <stop offset="100%" stopColor="#3B1A9E" />
        </linearGradient>
      </defs>

      {medallion && (
        <circle
          cx="22"
          cy="22"
          r="20.5"
          fill="#F4EFFF"
          stroke="#D7C8FA"
          strokeWidth="1.5"
        />
      )}

      {tier === 1 && renderSingleVial(0, 0, medallion ? 0.84 : 1, 0)}

      {tier === 2 && (
        <>
          {renderSingleVial(-5.5, 2.5, 0.76, -12)}
          {renderSingleVial(6.5, 1.5, 0.82, 10)}
        </>
      )}

      {tier === 3 && (
        <>
          {renderSingleVial(-8.5, 4.5, 0.68, -16)}
          {renderSingleVial(10.5, 4.5, 0.68, 16)}
          {renderSingleVial(0, -1, 0.9, 0)}
        </>
      )}
    </svg>
  );
}
