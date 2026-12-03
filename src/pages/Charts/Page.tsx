import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Diagram } from './Diagram';
import { Batang } from './Batang';
import { Donut } from './Donut';
import { Sparkline } from './Sparkline';
import { Astrology } from './Astrology';
import { HumanDesign } from './HumanDesign';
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
  | 'astrology'
  | 'human-design'
  | 'histogram'
  | 'boxplot'
  | 'scatter'
  | 'heatmap'
  | 'qqplot';

const CHART_SUBPAGE_TABS: readonly { id: ChartSubPage; label: string }[] = [
  { id: 'diagram', label: 'Diagram' },
  { id: 'batang', label: 'Batang' },
  { id: 'donut', label: 'Donut' },
  { id: 'sparkline', label: 'Sparkline' },
  { id: 'astrology', label: 'Astrology' },
  { id: 'human-design', label: 'Human Design' },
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
      case 'astrology':
        return <Astrology />;
      case 'human-design':
        return <HumanDesign />;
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
          ariaLabel="Sub-halaman kategori chart Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori chart"
          wandAriaLabelClosed="Tampilkan tab kategori chart dengan tongkat sihir"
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
