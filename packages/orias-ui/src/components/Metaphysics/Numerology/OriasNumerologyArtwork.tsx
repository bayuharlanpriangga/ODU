import { useId } from 'react';
import {
  ORIAS_NUMEROLOGY_NUMBERS,
  getNumerologyById,
  type OriasNumerologyData,
  type OriasNumerologyId,
} from '../../../lib/catalogs/Metaphysics/numerology';
import { Star4 } from '../shared';
import { Number1 } from './Artwork/Number1';
import { Number2 } from './Artwork/Number2';
import { Number3 } from './Artwork/Number3';
import { Number4 } from './Artwork/Number4';
import { Number5 } from './Artwork/Number5';
import { Number6 } from './Artwork/Number6';
import { Number7 } from './Artwork/Number7';
import { Number8 } from './Artwork/Number8';
import { Number9 } from './Artwork/Number9';
import { Number11 } from './Artwork/Number11';
import { Number22 } from './Artwork/Number22';
import { Number33 } from './Artwork/Number33';

export {
  Number1,
  Number2,
  Number3,
  Number4,
  Number5,
  Number6,
  Number7,
  Number8,
  Number9,
  Number11,
  Number22,
  Number33,
};

export interface OriasNumerologyArtworkProps {
  /** Numerology number (`'1'`–`'9'`, `'11'`, `'22'`, `'33'`, or numeric equivalent) */
  number?: OriasNumerologyId | number;
  /** Optional direct metadata object (takes precedence when provided) */
  data?: OriasNumerologyData;
  /** Optional explicit pixel size (defaults to fluid `w-full h-full`) */
  size?: number;
  /** Show soft borderless sacred aura & astrolabe seal behind the numeral (default true) */
  showAura?: boolean;
  /** Show orbiting Citrine & elemental Archmage sparkles (default true) */
  showSparkles?: boolean;
  /** Enable gentle ambient twinkle animation on sparkles (default true) */
  animated?: boolean;
  className?: string;
  testId?: string;
}

/**
 * OriasNumerologyArtwork — Legendary Archmage Magical-Playful Vector Numerals
 * Renders all 9 Core Vibrations (1–9) and 3 Master Numbers (11, 22, 33),
 * each organized in its own dedicated modular style file (`Number1.tsx`..`Number33.tsx`).
 */
export function OriasNumerologyArtwork({
  number = '1',
  data,
  size,
  showAura = true,
  showSparkles = true,
  animated = true,
  className = '',
  testId,
}: OriasNumerologyArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const resolved = data ?? getNumerologyById(number) ?? ORIAS_NUMEROLOGY_NUMBERS[0];
  const p = resolved.palette;
  const isMaster = resolved.group === 'master';

  const auraId = `orias-num-aura-${uid}`;
  const coreId = `orias-num-core-${uid}`;
  const bodyGradId = `orias-num-body-${uid}`;
  const shadowId = `orias-num-shadow-${uid}`;
  const gradUrl = `url(#${bodyGradId})`;

  const renderNumberGlyph = () => {
    switch (resolved.id) {
      case '1':
        return <Number1 p={p} gradUrl={gradUrl} />;
      case '2':
        return <Number2 p={p} gradUrl={gradUrl} />;
      case '3':
        return <Number3 p={p} gradUrl={gradUrl} />;
      case '4':
        return <Number4 p={p} gradUrl={gradUrl} />;
      case '5':
        return <Number5 p={p} gradUrl={gradUrl} />;
      case '6':
        return <Number6 p={p} gradUrl={gradUrl} />;
      case '7':
        return <Number7 p={p} gradUrl={gradUrl} />;
      case '8':
        return <Number8 p={p} gradUrl={gradUrl} />;
      case '9':
        return <Number9 p={p} gradUrl={gradUrl} />;
      case '11':
        return <Number11 p={p} gradUrl={gradUrl} />;
      case '22':
        return <Number22 p={p} gradUrl={gradUrl} />;
      case '33':
      default:
        return <Number33 p={p} gradUrl={gradUrl} />;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      role="img"
      aria-label={`Angka Numerologi ${resolved.id} (${resolved.archetype} · ${resolved.archetypeId})`}
      data-testid={testId ?? `orias-numerology-artwork-${resolved.id}`}
      data-numerology-id={resolved.id}
      data-numerology-group={resolved.group}
      className={`${size ? 'shrink-0' : 'w-full h-full'} select-none overflow-visible ${className}`}
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="34%" stopColor={p.light} stopOpacity="0.54" />
          <stop offset="68%" stopColor={p.primary} stopOpacity="0.22" />
          <stop offset="100%" stopColor={p.primary} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={coreId} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
          <stop offset="60%" stopColor={p.softBg} stopOpacity="0.52" />
          <stop offset="100%" stopColor={p.light} stopOpacity="0.24" />
        </radialGradient>

        <linearGradient id={bodyGradId} x1="26" y1="22" x2="134" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="46%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.rich} />
        </linearGradient>

        <filter id={shadowId} x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="3.5" stdDeviation="2.5" floodColor={p.deep} floodOpacity="0.24" />
        </filter>
      </defs>

      {/* Borderless Archmage Sacred Aura & Numerology Seal */}
      {showAura && (
        <g aria-hidden="true">
          <circle cx="80" cy="80" r="74" fill={`url(#${auraId})`} />
          <circle
            cx="80"
            cy="80"
            r="56"
            fill={`url(#${coreId})`}
            stroke={p.primary}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />

          {isMaster ? (
            /* Double Royal Gilded Astrolabe Halo for Master Numbers (11, 22, 33) */
            <g>
              <circle
                cx="80"
                cy="80"
                r="67"
                stroke={p.spark}
                strokeOpacity="0.75"
                strokeWidth="1.7"
              />
              <circle
                cx="80"
                cy="80"
                r="61"
                stroke={p.primary}
                strokeOpacity="0.45"
                strokeWidth="1.4"
                strokeDasharray="6 5"
              />
              <polygon
                points="80,10 132,31 150,80 132,129 80,150 28,129 10,80 28,31"
                fill="none"
                stroke={p.primary}
                strokeOpacity="0.22"
                strokeWidth="1.1"
              />
              {/* Cardinal Master Star Pips */}
              <polygon points="80,143 84,147 80,151 76,147" fill={p.spark} stroke={p.deep} strokeWidth="1" />
              <polygon points="13,80 17,76 21,80 17,84" fill={p.spark} stroke={p.deep} strokeWidth="1" />
              <polygon points="147,80 143,76 139,80 143,84" fill={p.spark} stroke={p.deep} strokeWidth="1" />
            </g>
          ) : (
            /* Crisp Celestial Astrolabe Orbit for Core Numbers (1–9) */
            <g>
              <circle
                cx="80"
                cy="80"
                r="64"
                stroke={p.primary}
                strokeOpacity="0.34"
                strokeWidth="1.4"
                strokeDasharray="5 6"
              />
              <circle
                cx="80"
                cy="80"
                r="59"
                stroke={p.spark}
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              <polygon points="80,141 83,144 80,147 77,144" fill={p.spark} stroke={p.deep} strokeWidth="0.9" />
            </g>
          )}
        </g>
      )}

      {/* Handcrafted Modular Numeral Artwork with Tactile 3D Sticker Shadow */}
      <g filter={`url(#${shadowId})`}>{renderNumberGlyph()}</g>

      {/* Orbiting Archmage Sparkle Constellation */}
      {showSparkles && (
        <g className={animated ? 'orias-bc-twinkle' : undefined}>
          <Star4 cx={24} cy={34} r={isMaster ? 5.8 : 5.0} fill={p.spark} stroke={p.deep} />
          <Star4 cx={136} cy={36} r={isMaster ? 4.8 : 3.8} fill={p.light} stroke={p.deep} />
          <Star4 cx={136} cy={126} r={isMaster ? 5.6 : 4.8} fill={p.accent} stroke={p.deep} />
          <Star4 cx={26} cy={128} r={3.8} fill="#FFFFFF" stroke={p.deep} />
          <circle cx={42} cy={22} r={1.8} fill={p.spark} />
          <circle cx={118} cy={138} r={1.8} fill={p.spark} />
        </g>
      )}
    </svg>
  );
}
