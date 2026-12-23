import type { OriasDropDownOption } from '@orias/ui';
import { Planets } from './Planets';
import { Signs } from './Signs';

export type AstrologyIconCategory = 'planets' | 'signs';

export const ASTROLOGY_ICON_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'planets', label: 'Planets' },
  { value: 'signs', label: 'Signs' },
];

export function AstrologyIcons({ category }: { category: AstrologyIconCategory }) {
  return (
    <div data-testid="astrology-icons-section">
      {category === 'planets' ? <Planets /> : <Signs />}
    </div>
  );
}
