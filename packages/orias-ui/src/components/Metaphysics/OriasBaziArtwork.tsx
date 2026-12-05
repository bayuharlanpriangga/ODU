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
} from '../../lib/catalogs/Metaphysics/bazi';
import { Star4 } from './shared';
import { WoodBaziGlyph } from './Bazi/Wood/Wood';
import { FireBaziGlyph } from './Bazi/Fire/Fire';
import { EarthBaziGlyph } from './Bazi/Earth/Earth';
import { MetalBaziGlyph } from './Bazi/Metal/Metal';
import { WaterBaziGlyph } from './Bazi/Water/Water';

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

/**
 * OriasBaziArtwork — Borderless Magical-Playful Hanzi Vector Emblems for BaZi
 * Covers all 10 Heavenly Stems (Tian Gan) and 12 Earthly Branches (Di Zhi) across the
 * 5 Wu Xing elements (`Wood`, `Fire`, `Earth`, `Metal`, `Water`), rendered cleanly without
 * any surrounding card frame so glyphs float seamlessly on any canvas or pillar grid.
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

  const auraId = `orias-bazi-aura-${uid}`;
  const bodyGradId = `orias-bazi-body-${uid}`;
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
        <radialGradient id={auraId} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor={p.light} stopOpacity="0.48" />
          <stop offset="52%" stopColor={p.primary} stopOpacity="0.16" />
          <stop offset="100%" stopColor={p.primary} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={bodyGradId} x1="24" y1="22" x2="136" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="48%" stopColor={p.primary} />
          <stop offset="100%" stopColor={p.rich} />
        </linearGradient>
      </defs>

      {/* Borderless Soft Radial Aura */}
      {showAura && (
        <circle cx="80" cy="80" r="68" fill={`url(#${auraId})`} />
      )}

      {/* Subtle Floating Constellation Ring */}
      {showAura && (
        <circle
          cx="80"
          cy="80"
          r="62"
          stroke={p.primary}
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeDasharray="4 7"
        />
      )}

      {/* Handcrafted Elemental Hanzi Artwork */}
      {renderElementGlyph()}

      {/* Orbiting Citrine & Elemental Sparkles */}
      {showSparkles && (
        <g className={animated ? 'orias-bc-twinkle' : undefined}>
          <Star4 cx={24} cy={38} r={4.2} fill={p.accent} stroke={p.deep} />
          <Star4 cx={136} cy={126} r={3.8} fill={p.spark} stroke={p.deep} />
        </g>
      )}
    </svg>
  );
}
