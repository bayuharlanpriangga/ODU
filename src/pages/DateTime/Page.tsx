import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Kalender } from './Kalender';
import { Waktu } from './Waktu';

type DateTimeSubPage = 'kalender' | 'waktu';

const DATETIME_SUBPAGE_TABS: readonly { id: DateTimeSubPage; label: string }[] = [
  { id: 'kalender', label: 'Kalender' },
  { id: 'waktu', label: 'Waktu' },
];

export function DateTimePage() {
  const [activeSubPage, setActiveSubPage] = useState<DateTimeSubPage>('kalender');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="datetime-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={DATETIME_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="kalender"
          ariaLabel="Sub-halaman kategori Kalender dan Waktu Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori kalender dan waktu"
          wandAriaLabelClosed="Tampilkan tab kategori kalender dan waktu dengan tongkat sihir"
          wandTestId="datetime-magic-wand"
          tabsTestId="datetime-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'kalender' ? <Kalender /> : <Waktu />}
      </OriasTabPanel>
    </div>
  );
}
