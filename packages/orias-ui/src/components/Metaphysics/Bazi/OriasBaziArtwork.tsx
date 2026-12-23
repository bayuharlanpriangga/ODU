import { useId } from 'react';
import {
  BAZI_ELEMENT_META,
  ORIAS_BAZI_SYMBOLS,
  getBaziSymbolByHanzi,
  getBaziSymbolById,
  type OriasBaziElement,
  type OriasBaziHanzi,
  type OriasBaziId,
  type OriasBaziSymbolData,
} from '../../../lib/catalogs/Metaphysics/bazi';
import { Star4 } from '../shared';
import { WoodBaziGlyph } from './Artwork/Wood/Wood';
import { FireBaziGlyph } from './Artwork/Fire/Fire';
import { EarthBaziGlyph } from './Artwork/Earth/Earth';
import { MetalBaziGlyph } from './Artwork/Metal/Metal';
import { WaterBaziGlyph } from './Artwork/Water/Water';

export interface OriasBaziArtworkProps {
  /** BaZi symbol ID (`'jia'`, `'wu-stem'`, `'wu-branch'`, etc.) or Hanzi character (`'甲'`, `'戊'`, `'午'`, etc.) */
  symbol?: OriasBaziId | OriasBaziHanzi;
  /** Optional direct symbol metadata object (takes precedence when provided) */
  data?: OriasBaziSymbolData;
  /** Optional explicit pixel size (defaults to fluid `w-full h-full`) */
  size?: number;
  /** Optional Wu Xing element palette override */
  elementOverride?: OriasBaziElement;
  /** Show soft borderless radial elemental aura behind the glyph (default true) */
  showAura?: boolean;
  /** Show orbiting Citrine 4-point Orias stars around the glyph (default true) */
  showSparkles?: boolean;
  /** Enable gentle ambient twinkle animation on sparkles (default true) */
  animated?: boolean;
  className?: string;
  testId?: string;
}

/** Bespoke magical-playful elemental perimeter charms that frame the glyph without obscuring strokes */
function ElementalArcaneFraming({
  element,
  p,
}: {
  element: OriasBaziElement;
  p: { primary: string; light: string; rich: string; deep: string; spark: string; accent: string };
}) {
  switch (element) {
    case 'wood':
      return (
        <g aria-hidden="true">
          {/* Curling Enchanted Emerald Vines (Bottom-Left & Top-Right) */}
          <path
            d="M 22 104 C 14 86, 17 62, 29 44"
            stroke={p.primary}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          <path
            d="M 138 56 C 146 74, 143 98, 131 116"
            stroke={p.primary}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          {/* Playful Sprouting Magic Leaves */}
          <path
            d="M 21 90 C 10 86, 8 76, 16 74 C 22 73, 25 81, 21 90 Z"
            fill={p.light}
            stroke={p.deep}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M 139 70 C 150 74, 152 84, 144 86 C 138 87, 135 79, 139 70 Z"
            fill={p.accent}
            stroke={p.deep}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="44" r="2.6" fill={p.spark} stroke={p.deep} strokeWidth="1.1" />
          <circle cx="132" cy="116" r="2.6" fill={p.spark} stroke={p.deep} strokeWidth="1.1" />
        </g>
      );

    case 'fire':
      return (
        <g aria-hidden="true">
          {/* Rising Solar Flame Ribbons */}
          <path
            d="M 24 114 C 12 96, 14 70, 26 52"
            stroke={p.accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.78"
          />
          <path
            d="M 136 114 C 148 96, 146 70, 134 52"
            stroke={p.primary}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.78"
          />
          {/* Twin Playful Ember Wisps */}
          <path
            d="M 19 86 C 23 79, 27 77, 25 71 C 21 74, 15 78, 15 84 C 15 88, 18 90, 19 86 Z"
            fill={p.spark}
            stroke={p.deep}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 141 86 C 137 79, 133 77, 135 71 C 139 74, 145 78, 145 84 C 145 88, 142 90, 141 86 Z"
            fill={p.light}
            stroke={p.deep}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="48" r="2.3" fill={p.spark} stroke={p.deep} strokeWidth="1" />
          <circle cx="134" cy="48" r="2.3" fill={p.spark} stroke={p.deep} strokeWidth="1" />
        </g>
      );

    case 'earth':
      return (
        <g aria-hidden="true">
          {/* Floating Faceted Amber Crystal Shards */}
          <polygon
            points="18,74 24,80 18,88 12,80"
            fill={p.light}
            stroke={p.deep}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon
            points="142,72 148,79 142,87 136,79"
            fill={p.accent}
            stroke={p.deep}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Sacred Geomantic Corner Brackets */}
          <path
            d="M 32 134 L 22 126 L 26 115"
            stroke={p.primary}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.75"
          />
          <path
            d="M 128 134 L 138 126 L 134 115"
            stroke={p.primary}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.75"
          />
          <circle cx="80" cy="145" r="3" fill={p.spark} stroke={p.deep} strokeWidth="1.2" />
        </g>
      );

    case 'metal':
      return (
        <g aria-hidden="true">
          {/* Twin Golden Astrolabe Crescent Blades */}
          <path
            d="M 24 56 A 62 62 0 0 0 24 104 A 56 56 0 0 1 24 56 Z"
            fill={p.light}
            stroke={p.deep}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M 136 56 A 62 62 0 0 1 136 104 A 56 56 0 0 0 136 56 Z"
            fill={p.accent}
            stroke={p.deep}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Crisp Precision Compass Pointers */}
          <polygon points="80,141 84,148 80,152 76,148" fill={p.spark} stroke={p.deep} strokeWidth="1.2" />
        </g>
      );

    case 'water':
    default:
      return (
        <g aria-hidden="true">
          {/* Sweeping Iridescent Wave Arcs */}
          <path
            d="M 24 112 C 14 96, 14 70, 26 52"
            stroke={p.light}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          <path
            d="M 136 112 C 146 96, 146 70, 134 52"
            stroke={p.primary}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.78"
          />
          {/* Floating Crystal Dew Pearls */}
          <path
            d="M 18 76 C 22 81, 22 86, 18 88 C 14 86, 14 81, 18 76 Z"
            fill={p.light}
            stroke={p.deep}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 142 76 C 146 81, 146 86, 142 88 C 138 86, 138 81, 142 76 Z"
            fill={p.accent}
            stroke={p.deep}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="30" cy="126" r="2.7" fill="#FFFFFF" stroke={p.deep} strokeWidth="1.2" />
          <circle cx="130" cy="126" r="2.7" fill={p.spark} stroke={p.deep} strokeWidth="1.2" />
        </g>
      );
  }
}

/**
 * OriasBaziArtwork — Legendary Archmage Magical-Playful Hanzi Talisman Emblems for BaZi
 * Covers all 10 Heavenly Stems (Tian Gan) and 12 Earthly Branches (Di Zhi) across the
 * 5 Wu Xing elements (`Wood`, `Fire`, `Earth`, `Metal`, `Water`), framed with bespoke
 * celestial Yang/Yin crests, sacred astrolabe halos, and playful elemental charms.
 */
export function OriasBaziArtwork({
  symbol = 'jia',
  data,
  size,
  elementOverride,
  showAura = true,
  showSparkles = true,
  animated = true,
  className = '',
  testId,
}: OriasBaziArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const resolved =
    data ??
    getBaziSymbolById(symbol) ??
    getBaziSymbolByHanzi(symbol) ??
    ORIAS_BAZI_SYMBOLS[0];

  const activeElement = elementOverride ?? resolved.element;
  const elementMeta = BAZI_ELEMENT_META[activeElement];
  const p = elementMeta.palette;
  const isYang = resolved.polarity === 'yang';
  const isStem = resolved.kind === 'stem';

  const auraId = `orias-bazi-aura-${uid}`;
  const prismCoreId = `orias-bazi-core-${uid}`;
  const bodyGradId = `orias-bazi-body-${uid}`;
  const shadowFilterId = `orias-bazi-shadow-${uid}`;
  const gradUrl = `url(#${bodyGradId})`;

  const renderElementGlyph = () => {
    switch (resolved.element) {
      case 'wood':
        return <WoodBaziGlyph symbol={resolved} p={p} gradUrl={gradUrl} />;
      case 'fire':
        return <FireBaziGlyph symbol={resolved} p={p} gradUrl={gradUrl} />;
      case 'earth':
        return <EarthBaziGlyph symbol={resolved} p={p} gradUrl={gradUrl} />;
      case 'metal':
        return <MetalBaziGlyph symbol={resolved} p={p} gradUrl={gradUrl} />;
      case 'water':
      default:
        return <WaterBaziGlyph symbol={resolved} p={p} gradUrl={gradUrl} />;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      role="img"
      aria-label={`Simbol BaZi ${resolved.hanzi} (${resolved.pinyin} · ${resolved.label})`}
      data-testid={testId ?? `orias-bazi-artwork-${resolved.id}`}
      data-bazi-id={resolved.id}
      data-bazi-element={activeElement}
      className={`${size ? 'shrink-0' : 'w-full h-full'} select-none overflow-visible ${className}`}
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="32%" stopColor={p.light} stopOpacity="0.52" />
          <stop offset="68%" stopColor={p.primary} stopOpacity="0.2" />
          <stop offset="100%" stopColor={p.primary} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={prismCoreId} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="58%" stopColor={p.softBg} stopOpacity="0.48" />
          <stop offset="100%" stopColor={p.light} stopOpacity="0.22" />
        </radialGradient>

        <linearGradient id={bodyGradId} x1="24" y1="20" x2="136" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="46%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.rich} />
        </linearGradient>

        <filter id={shadowFilterId} x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="3.5" stdDeviation="2.5" floodColor={p.deep} floodOpacity="0.24" />
        </filter>
      </defs>

      {/* Borderless Archmage Sacred Aura & Elemental Seal */}
      {showAura && (
        <g aria-hidden="true">
          {/* Luminous Soft Outer Aura */}
          <circle cx="80" cy="80" r="74" fill={`url(#${auraId})`} />

          {/* Translucent Inner Crystal Medallion Glow */}
          <circle
            cx="80"
            cy="80"
            r="56"
            fill={`url(#${prismCoreId})`}
            stroke={p.primary}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />

          {/* Sacred Geometry Frame: Celestial Astrolabe (Stem) vs Enchanted Octagram Seal (Branch) */}
          {isStem ? (
            <g>
              <circle
                cx="80"
                cy="80"
                r="65"
                stroke={p.primary}
                strokeOpacity="0.34"
                strokeWidth="1.4"
                strokeDasharray="5 6"
              />
              <circle
                cx="80"
                cy="80"
                r="60"
                stroke={p.spark}
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              {/* Cardinal Astrolabe Diamond Pips */}
              <polygon points="80,142 83.2,145.2 80,148.4 76.8,145.2" fill={p.spark} stroke={p.deep} strokeWidth="0.9" />
              <polygon points="15,80 18.2,76.8 21.4,80 18.2,83.2" fill={p.light} stroke={p.deep} strokeWidth="0.9" />
              <polygon points="145,80 141.8,76.8 138.6,80 141.8,83.2" fill={p.light} stroke={p.deep} strokeWidth="0.9" />
            </g>
          ) : (
            <g>
              {/* Enchanted Bagua Octagon Filigree */}
              <polygon
                points="80,16 125,35 144,80 125,125 80,144 35,125 16,80 35,35"
                fill="none"
                stroke={p.primary}
                strokeOpacity="0.32"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <polygon
                points="80,22 121,39 138,80 121,121 80,138 39,121 22,80 39,39"
                fill="none"
                stroke={p.spark}
                strokeOpacity="0.42"
                strokeWidth="1"
                strokeDasharray="3 5"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Top Celestial Polarity Crest: Solar Starburst (Yang) vs Lunar Crescent (Yin) */}
          {isYang ? (
            <g transform="translate(80, 15)">
              <circle cx="0" cy="0" r="7.5" fill={p.spark} stroke={p.deep} strokeWidth="1.6" />
              <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
              <path
                d="M 0 -11.5 L 0 -9.2 M -8.5 -8 L -6.8 -6.4 M 8.5 -8 L 6.8 -6.4 M -11.5 0 L -9.2 0 M 11.5 0 L 9.2 0"
                stroke={p.deep}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <g transform="translate(80, 15)">
              <path
                d="M 3.8 -6.6 A 7.6 7.6 0 1 0 3.8 6.6 A 5.4 5.4 0 1 1 3.8 -6.6 Z"
                fill={p.spark}
                stroke={p.deep}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="5.2" cy="-1.2" r="1.6" fill="#FFFFFF" stroke={p.deep} strokeWidth="0.8" />
            </g>
          )}

          {/* Bespoke Playful Elemental Framing */}
          <ElementalArcaneFraming element={activeElement} p={p} />
        </g>
      )}

      {/* Handcrafted Elemental Hanzi Artwork with Tactile 3D Sticker Shadow */}
      <g filter={`url(#${shadowFilterId})`}>{renderElementGlyph()}</g>

      {/* Orbiting Archmage Citrine & Elemental Sparkle Constellation */}
      {showSparkles && (
        <g className={animated ? 'orias-bc-twinkle' : undefined}>
          <Star4 cx={24} cy={34} r={5.4} fill={p.spark} stroke={p.deep} />
          <Star4 cx={136} cy={36} r={3.8} fill={p.light} stroke={p.deep} />
          <Star4 cx={136} cy={126} r={5.0} fill={p.accent} stroke={p.deep} />
          <Star4 cx={26} cy={128} r={3.6} fill="#FFFFFF" stroke={p.deep} />
          <circle cx={42} cy={22} r={1.8} fill={p.spark} />
          <circle cx={118} cy={138} r={1.8} fill={p.spark} />
        </g>
      )}
    </svg>
  );
}
