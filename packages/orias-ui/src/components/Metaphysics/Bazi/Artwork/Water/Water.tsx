import type { BaziGlyphProps } from '../shared';
import { Ren } from './Ren';
import { Gui } from './Gui';
import { Hai } from './Hai';
import { Zi } from './Zi';

/**
 * Water (水) BaZi Hanzi Artworks:
 * - Stems: 壬 (Ren - Yang Water), 癸 (Gui - Yin Water)
 * - Branches: 亥 (Hai - Pig), 子 (Zi - Rat)
 */
export function WaterBaziGlyph({ symbol, p, gradUrl }: BaziGlyphProps) {
  switch (symbol.id) {
    case 'ren':
      return <Ren p={p} gradUrl={gradUrl} />;
    case 'gui':
      return <Gui p={p} gradUrl={gradUrl} />;
    case 'hai':
      return <Hai p={p} gradUrl={gradUrl} />;
    case 'zi':
    default:
      return <Zi p={p} gradUrl={gradUrl} />;
  }
}
