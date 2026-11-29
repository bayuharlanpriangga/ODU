import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Diagram } from './Diagram';
import { Batang } from './Batang';
import { Donut } from './Donut';
import { Sparkline } from './Sparkline';
import { Astrology } from './Astrology';

type ChartSubPage = 'diagram' | 'batang' | 'donut' | 'sparkline' | 'astrology';

const CHART_SUBPAGE_TABS: readonly { id: ChartSubPage; label: string }[] = [
  { id: 'diagram', label: 'Diagram' },
  { id: 'batang', label: 'Batang' },
  { id: 'donut', label: 'Donut' },
  { id: 'sparkline', label: 'Sparkline' },
  { id: 'astrology', label: 'Astrology' },
];

export function ChartsPage() {
  const [activeSubPage, setActiveSubPage] = useState<ChartSubPage>('diagram');
  const [direction, setDirection] = useState<1 | -1>(1);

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
        {activeSubPage === 'diagram' ? (
          <Diagram />
        ) : activeSubPage === 'batang' ? (
          <Batang />
        ) : activeSubPage === 'donut' ? (
          <Donut />
        ) : activeSubPage === 'sparkline' ? (
          <Sparkline />
        ) : (
          <Astrology />
        )}
      </OriasTabPanel>
    </div>
  );
}
