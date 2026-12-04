import type { BaziGlyphProps } from '../shared';
import { Geng } from './Geng';
import { Xin } from './Xin';
import { Shen } from './Shen';
import { You } from './You';

/**
 * Metal (金) BaZi Hanzi Artworks:
 * - Stems: 庚 (Geng - Yang Metal), 辛 (Xin - Yin Metal)
 * - Branches: 申 (Shen - Monkey), 酉 (You - Rooster)
 */
export function MetalBaziGlyph({ symbol, p, gradUrl }: BaziGlyphProps) {
  switch (symbol.id) {
    case 'geng':
      return <Geng p={p} gradUrl={gradUrl} />;
    case 'xin':
      return <Xin p={p} gradUrl={gradUrl} />;
    case 'shen':
      return <Shen p={p} gradUrl={gradUrl} />;
    case 'you':
    default:
      return <You p={p} gradUrl={gradUrl} />;
  }
}
