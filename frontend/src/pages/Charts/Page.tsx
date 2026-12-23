import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Diagram } from './Diagram';
import { Batang } from './Bar';
import { Donut } from './Donut';
import { Sparkline } from './Sparkline';
import { Histogram } from './Histogram';
import { BoxPlot } from './BoxPlot';
import { Scatter } from './Scatter';
import { Heatmap } from './Heatmap';
import { QQPlot } from './QQPlot';

type ChartSubPage =
  | 'diagram'
  | 'batang'
  | 'donut'
  | 'sparkline'
  | 'histogram'
  | 'boxplot'
  | 'scatter'
  | 'heatmap'
  | 'qqplot';

const CHART_SUBPAGE_TABS: readonly { id: ChartSubPage; label: string }[] = [
  { id: 'diagram', label: 'Diagram' },
  { id: 'batang', label: 'Bar' },
  { id: 'donut', label: 'Donut' },
  { id: 'sparkline', label: 'Sparkline' },
  { id: 'histogram', label: 'Histogram' },
  { id: 'boxplot', label: 'Box Plot' },
  { id: 'scatter', label: 'Scatter' },
  { id: 'heatmap', label: 'Heatmap' },
  { id: 'qqplot', label: 'Q-Q Plot' },
];

export function ChartsPage() {
  const [activeSubPage, setActiveSubPage] = useState<ChartSubPage>('diagram');
  const [direction, setDirection] = useState<1 | -1>(1);

  const renderActiveChart = () => {
    switch (activeSubPage) {
      case 'diagram':
        return <Diagram />;
      case 'batang':
        return <Batang />;
      case 'donut':
        return <Donut />;
      case 'sparkline':
        return <Sparkline />;
      case 'histogram':
        return <Histogram />;
      case 'boxplot':
        return <BoxPlot />;
      case 'scatter':
        return <Scatter />;
      case 'heatmap':
        return <Heatmap />;
      case 'qqplot':
        return <QQPlot />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="charts-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={CHART_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="diagram"
          ariaLabel="Sub-halaman kategori grafik Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori grafik"
          wandAriaLabelClosed="Tampilkan tab kategori grafik dengan tongkat sihir"
          wandTestId="charts-magic-wand"
          tabsTestId="charts-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {renderActiveChart()}
      </OriasTabPanel>
    </div>
  );
}
