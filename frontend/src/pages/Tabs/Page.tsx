import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Biasa } from './Standard';
import { Sihir } from './Magic';

type TabSubPage = 'biasa' | 'sihir';

const TAB_SUBPAGE_TABS: readonly { id: TabSubPage; label: string }[] = [
  { id: 'biasa', label: 'Standard' },
  { id: 'sihir', label: 'Magic' },
];

export function TabsPage() {
  const [activeSubPage, setActiveSubPage] = useState<TabSubPage>('biasa');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="tabs-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={TAB_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="biasa"
          ariaLabel="Sub-halaman kategori tab Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori tab"
          wandAriaLabelClosed="Tampilkan tab kategori tab dengan tongkat sihir"
          wandTestId="tabs-magic-wand"
          tabsTestId="tabs-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'biasa' ? <Biasa /> : <Sihir />}
      </OriasTabPanel>
    </div>
  );
}
