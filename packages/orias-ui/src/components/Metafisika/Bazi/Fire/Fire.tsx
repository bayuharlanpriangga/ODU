import type { BaziGlyphProps } from '../shared';
import { Bing } from './Bing';
import { Ding } from './Ding';
import { Si } from './Si';
import { Wu } from './Wu';

/**
 * Fire (火) BaZi Hanzi Artworks:
 * - Stems: 丙 (Bing - Yang Fire), 丁 (Ding - Yin Fire)
 * - Branches: 巳 (Si - Snake), 午 (Wu - Horse)
 */
export function FireBaziGlyph({ symbol, p, gradUrl }: BaziGlyphProps) {
  switch (symbol.id) {
    case 'bing':
      return <Bing p={p} gradUrl={gradUrl} />;
    case 'ding':
      return <Ding p={p} gradUrl={gradUrl} />;
    case 'si':
      return <Si p={p} gradUrl={gradUrl} />;
    case 'wu-branch':
    default:
      return <Wu p={p} gradUrl={gradUrl} />;
  }
}
