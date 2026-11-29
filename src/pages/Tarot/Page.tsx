import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Major } from './Major';
import { Minor } from './Minor';

type TarotSubPage = 'major' | 'minor';

const TAROT_SUBPAGE_TABS: readonly { id: TarotSubPage; label: string }[] = [
  { id: 'major', label: 'Major Arcana' },
  { id: 'minor', label: 'Minor Arcana' },
];

export function TarotPage() {
  const [activeSubPage, setActiveSubPage] = useState<TarotSubPage>('major');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="tarot-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={TAROT_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="major"
          ariaLabel="Sub-halaman kategori Tarot Arcana Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori Tarot"
          wandAriaLabelClosed="Tampilkan tab kategori Tarot dengan tongkat sihir"
          wandTestId="tarot-magic-wand"
          tabsTestId="tarot-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'major' ? <Major /> : <Minor />}
      </OriasTabPanel>
    </div>
  );
}
