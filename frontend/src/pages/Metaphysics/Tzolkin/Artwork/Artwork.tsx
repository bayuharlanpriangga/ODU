import type { OriasDropDownOption } from '@orias/ui';
import { Nawal } from './Nawal';
import { Castle } from './Castle';

export type TzolkinArtworkCategory = 'nawal' | 'castle';

export const TZOLKIN_ARTWORK_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'nawal', label: 'Nawal' },
  { value: 'castle', label: 'Castle' },
];

export function TzolkinArtwork({ category }: { category: TzolkinArtworkCategory }) {
  return (
    <div data-testid="tzolkin-artwork-section">
      {category === 'nawal' ? <Nawal /> : <Castle />}
    </div>
  );
}
