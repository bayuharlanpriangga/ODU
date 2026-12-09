import { OriasBookmarkTag } from './Bookmark';
import { OriasCharmTag } from './Charm';
import { OriasJellyTag } from './Jelly';
import { OriasStampTag } from './Stamp';
import type { OriasTagProps } from './shared';

export type {
  OriasTagBaseProps,
  OriasTagProps,
  OriasTagShape,
  OriasTagSize,
  OriasTagStatus,
  OriasTagVariant,
} from './shared';
export { OriasCharmTag } from './Charm';
export { OriasBookmarkTag } from './Bookmark';
export { OriasStampTag } from './Stamp';
export { OriasJellyTag } from './Jelly';

/**
 * OriasTag — Playful & Iconic Magical Tag / Filter Charm / Status Relic
 * Dispatches to 4 modular Orias silhouettes:
 * - `'charm'` (default): Enchanted pointed hang-tag with sculpted eyelet rivet (`OriasCharmTag`)
 * - `'bookmark'`: Grimoire swallowtail bookmark tab with prism spine (`OriasBookmarkTag`)
 * - `'stamp'`: Collectible perforated magic postage stamp (`OriasStampTag`)
 * - `'jelly'`: Juicy 3D glossy crystal capsule (`OriasJellyTag`)
 */
export function OriasTag({ shape = 'charm', ...props }: OriasTagProps) {
  switch (shape) {
    case 'bookmark':
      return <OriasBookmarkTag {...props} />;
    case 'stamp':
      return <OriasStampTag {...props} />;
    case 'jelly':
      return <OriasJellyTag {...props} />;
    case 'charm':
    default:
      return <OriasCharmTag {...props} />;
  }
}
