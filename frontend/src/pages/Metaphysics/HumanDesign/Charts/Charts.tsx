import type { OriasDropDownOption } from '@orias/ui';
import { Natal } from './Natal';
import { Synastry } from './Synastry';

export type HumanDesignChartCategory = 'natal' | 'synastry';

export const HD_CHART_OPTIONS: readonly OriasDropDownOption[] = [
  { value: 'natal', label: 'Natal' },
  { value: 'synastry', label: 'Synastry' },
];

export function HumanDesignCharts({ category }: { category: HumanDesignChartCategory }) {
  return (
    <div data-testid="hd-charts-section">
      {category === 'natal' ? <Natal /> : <Synastry />}
    </div>
  );
}
