import type { BaziGlyphProps } from '../shared';
import { Wu } from './Wu';
import { Ji } from './Ji';
import { Chen } from './Chen';
import { Xu } from './Xu';
import { Chou } from './Chou';
import { Wei } from './Wei';

/**
 * Earth (土) BaZi Hanzi Artworks:
 * - Stems: 戊 (Wu - Yang Earth), 己 (Ji - Yin Earth)
 * - Branches: 辰 (Chen - Dragon), 戌 (Xu - Dog), 丑 (Chou - Ox), 未 (Wei - Goat)
 */
export function EarthBaziGlyph({ symbol, p, gradUrl }: BaziGlyphProps) {
  switch (symbol.id) {
    case 'wu-stem':
      return <Wu p={p} gradUrl={gradUrl} />;
    case 'ji':
      return <Ji p={p} gradUrl={gradUrl} />;
    case 'chen':
      return <Chen p={p} gradUrl={gradUrl} />;
    case 'xu':
      return <Xu p={p} gradUrl={gradUrl} />;
    case 'chou':
      return <Chou p={p} gradUrl={gradUrl} />;
    case 'wei':
    default:
      return <Wei p={p} gradUrl={gradUrl} />;
  }
}
