import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { TarotMayor } from './TarotMayor';
import { TarotMinor } from './TarotMinor';
import { TzolkinNawal } from './TzolkinNawal';
import { TzolkinCastle } from './TzolkinCastle';

type MetafisikaSubPage =
  | 'tarot-mayor'
  | 'tarot-minor'
  | 'tzolkin-nawal'
  | 'tzolkin-castle';

const METAFISIKA_SUBPAGE_TABS: readonly { id: MetafisikaSubPage; label: string }[] = [
  { id: 'tarot-mayor', label: 'Tarot Mayor' },
  { id: 'tarot-minor', label: 'Tarot Minor' },
  { id: 'tzolkin-nawal', label: 'Tzolkin Nawal' },
  { id: 'tzolkin-castle', label: 'Tzolkin Castle' },
];

export function MetafisikaPage() {
  const [activeSubPage, setActiveSubPage] = useState<MetafisikaSubPage>('tarot-mayor');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="metafisika-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={METAFISIKA_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="tarot-mayor"
          ariaLabel="Sub-halaman kategori aset Metafisika Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori Metafisika"
          wandAriaLabelClosed="Tampilkan tab kategori Metafisika dengan tongkat sihir"
          wandTestId="metafisika-magic-wand"
          tabsTestId="metafisika-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'tarot-mayor' ? (
          <TarotMayor />
        ) : activeSubPage === 'tarot-minor' ? (
          <TarotMinor />
        ) : activeSubPage === 'tzolkin-nawal' ? (
          <TzolkinNawal />
        ) : (
          <TzolkinCastle />
        )}
      </OriasTabPanel>
    </div>
  );
}
