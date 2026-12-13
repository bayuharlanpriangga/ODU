import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel, OriasTabs } from '@orias/ui';
import { Diagram } from './Diagram';
import { Batang } from './Bar';
import { Donut } from './Donut';
import { Sparkline } from './Sparkline';
import { Natal as AstrologyNatal } from './Astrology/Natal';
import { Synastry as AstrologySynastry } from './Astrology/Synastry';
import { Natal as HumanDesignNatal } from './HumanDesign/Natal';
import { Synastry as HumanDesignSynastry } from './HumanDesign/Synastry';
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
  { id: 'batang', label: 'Bar' },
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

type MetaphysicsChartModeTab = 'natal' | 'synastry';

const METAPHYSICS_MODE_TABS: readonly { id: MetaphysicsChartModeTab; label: string }[] = [
  { id: 'natal', label: 'Natal' },
  { id: 'synastry', label: 'Synastry' },
];

export function ChartsPage() {
  const [activeSubPage, setActiveSubPage] = useState<ChartSubPage>('diagram');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [astrologyTab, setAstrologyTab] = useState<MetaphysicsChartModeTab>('natal');
  const [astrologyDir, setAstrologyDir] = useState<1 | -1>(1);
  const [hdTab, setHdTab] = useState<MetaphysicsChartModeTab>('natal');
  const [hdDir, setHdDir] = useState<1 | -1>(1);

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
        return (
          <div className="space-y-6" data-testid="charts-subpage-astrology">
            <OriasTabs<MetaphysicsChartModeTab>
              tabs={METAPHYSICS_MODE_TABS}
              value={astrologyTab}
              size="sm"
              ariaLabel="Sub-tab Astrology Orias"
              onChange={(next, dir) => {
                setAstrologyDir(dir);
                setAstrologyTab(next);
              }}
            />
            <OriasTabPanel panelKey={astrologyTab} direction={astrologyDir}>
              {astrologyTab === 'natal' ? <AstrologyNatal /> : <AstrologySynastry />}
            </OriasTabPanel>
          </div>
        );
      case 'human-design':
        return (
          <div className="space-y-6" data-testid="charts-subpage-human-design">
            <OriasTabs<MetaphysicsChartModeTab>
              tabs={METAPHYSICS_MODE_TABS}
              value={hdTab}
              size="sm"
              ariaLabel="Sub-tab Human Design Orias"
              onChange={(next, dir) => {
                setHdDir(dir);
                setHdTab(next);
              }}
            />
            <OriasTabPanel panelKey={hdTab} direction={hdDir}>
              {hdTab === 'natal' ? <HumanDesignNatal /> : <HumanDesignSynastry />}
            </OriasTabPanel>
          </div>
        );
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
