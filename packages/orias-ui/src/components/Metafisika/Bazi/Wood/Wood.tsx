import type { BaziGlyphProps } from '../shared';
import { Jia } from './Jia';
import { Yi } from './Yi';
import { Yin } from './Yin';
import { Mao } from './Mao';

/**
 * Wood (木) BaZi Hanzi Artworks:
 * - Stems: 甲 (Jia - Yang Wood), 乙 (Yi - Yin Wood)
 * - Branches: 寅 (Yin - Tiger), 卯 (Mao - Rabbit)
 */
export function WoodBaziGlyph({ symbol, p, gradUrl }: BaziGlyphProps) {
  switch (symbol.id) {
    case 'jia':
      return <Jia p={p} gradUrl={gradUrl} />;
    case 'yi':
      return <Yi p={p} gradUrl={gradUrl} />;
    case 'yin':
      return <Yin p={p} gradUrl={gradUrl} />;
    case 'mao':
    default:
      return <Mao p={p} gradUrl={gradUrl} />;
  }
}
