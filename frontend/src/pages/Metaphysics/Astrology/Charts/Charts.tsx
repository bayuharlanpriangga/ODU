import type { OriasDropDownOption } from '@orias/ui';
import { Natal } from './Natal';
import { Synastry } from './Synastry';

export type AstrologyChartCategory = 'natal' | 'synastry';

export const ASTROLOGY_CHART_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'natal', label: 'Natal' },
  { value: 'synastry', label: 'Synastry' },
];

export function AstrologyCharts({ category }: { category: AstrologyChartCategory }) {
  return (
    <div data-testid="astrology-charts-section">
      {category === 'natal' ? <Natal /> : <Synastry />}
    </div>
  );
}
