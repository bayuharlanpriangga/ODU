import { OriasCrystalRating } from './Crystal';
import { OriasPotionRating } from './Potion';
import { OriasStarsRating } from './Stars';
import type { OriasBaseRatingProps, OriasRatingGlyph, OriasRatingStyle } from './shared';

export type { OriasBaseRatingProps, OriasRatingGlyph, OriasRatingStyle };
export { OriasStarsRating, StarsRatingGlyph } from './Stars';
export { OriasCrystalRating, CrystalRatingGlyph } from './Crystal';
export { OriasPotionRating, PotionRatingGlyph } from './Potion';

export interface OriasRatingProps extends OriasBaseRatingProps {
  /** Magical rating style (`'stars' | 'crystal' | 'potion'`, default `'stars'`) */
  glyph?: OriasRatingGlyph;
}

/**
 * OriasRating — Enchanted Rating Suite (1 File per Style: Stars, Crystal, Potion)
 * Unified wrapper routing to `OriasStarsRating`, `OriasCrystalRating`, or `OriasPotionRating`.
 */
export function OriasRating({ glyph = 'stars', ...rest }: OriasRatingProps) {
  if (glyph === 'crystal') return <OriasCrystalRating {...rest} />;
  if (glyph === 'potion') return <OriasPotionRating {...rest} />;
  return <OriasStarsRating {...rest} />;
}
