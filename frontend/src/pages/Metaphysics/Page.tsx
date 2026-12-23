import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Astrology } from './Astrology/Astrology';
import { HumanDesign } from './HumanDesign/HumanDesign';
import { Tarot } from './Tarot/Tarot';
import { Tzolkin } from './Tzolkin/Tzolkin';
import { BaziPage } from './Bazi/Bazi';
import { NumerologyPage } from './Numerology/Numerology';
import { ZiWeiPage } from './ZiWei/ZiWei';

type MetafisikaSubPage =
  | 'astrology'
  | 'human-design'
  | 'tarot'
  | 'tzolkin'
  | 'bazi'
  | 'numerology'
  | 'ziwei';

const METAFISIKA_SUBPAGE_TABS: readonly { id: MetafisikaSubPage; label: string }[] = [
  { id: 'astrology', label: 'Astrology' },
  { id: 'human-design', label: 'Human Design' },
  { id: 'tarot', label: 'Tarot' },
  { id: 'tzolkin', label: 'Tzolkin' },
  { id: 'bazi', label: 'BaZi' },
  { id: 'numerology', label: 'Numerology' },
  { id: 'ziwei', label: 'Zi Wei Dou Shu' },
];

export function MetaphysicsPage() {
  const [activeSubPage, setActiveSubPage] = useState<MetafisikaSubPage>('astrology');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (6 Metaphysics Systems) */}
      <div
        data-testid="metafisika-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={METAFISIKA_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="astrology"
          ariaLabel="Sub-halaman 6 sistem Metafisika Orias"
          wandAriaLabelOpen="Sembunyikan tab sistem Metafisika"
          wandAriaLabelClosed="Tampilkan tab sistem Metafisika dengan tongkat sihir"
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
        {activeSubPage === 'astrology' ? (
          <Astrology />
        ) : activeSubPage === 'human-design' ? (
          <HumanDesign />
        ) : activeSubPage === 'tarot' ? (
          <Tarot />
        ) : activeSubPage === 'tzolkin' ? (
          <Tzolkin />
        ) : activeSubPage === 'bazi' ? (
          <BaziPage />
        ) : activeSubPage === 'numerology' ? (
          <NumerologyPage />
        ) : (
          <ZiWeiPage />
        )}
      </OriasTabPanel>
    </div>
  );
}
