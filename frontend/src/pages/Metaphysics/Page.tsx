import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Bazi } from './Bazi';
import { Numerology } from './Numerology';
import { Tarot } from './Tarot/Tarot';
import { Tzolkin } from './Tzolkin/Tzolkin';

type MetafisikaSubPage = 'tarot' | 'tzolkin' | 'bazi' | 'numerology';

const METAFISIKA_SUBPAGE_TABS: readonly { id: MetafisikaSubPage; label: string }[] = [
  { id: 'tarot', label: 'Tarot' },
  { id: 'tzolkin', label: 'Tzolkin' },
  { id: 'bazi', label: 'BaZi' },
  { id: 'numerology', label: 'Numerology' },
];

export function MetaphysicsPage() {
  const [activeSubPage, setActiveSubPage] = useState<MetafisikaSubPage>('tarot');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs */}
      <div
        data-testid="metafisika-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={METAFISIKA_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="tarot"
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
        {activeSubPage === 'tarot' ? (
          <Tarot />
        ) : activeSubPage === 'tzolkin' ? (
          <Tzolkin />
        ) : activeSubPage === 'bazi' ? (
          <Bazi />
        ) : (
          <Numerology />
        )}
      </OriasTabPanel>
    </div>
  );
}
