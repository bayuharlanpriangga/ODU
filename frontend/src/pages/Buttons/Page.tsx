import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Tombol } from './Button';
import { Toggle } from './Toggle';
import { Radio } from './Radio';
import { CheckBox } from './CheckBox';

type ButtonSubPage = 'tombol' | 'toggle' | 'radio' | 'checkbox';

const BUTTON_SUBPAGE_TABS: readonly { id: ButtonSubPage; label: string }[] = [
  { id: 'tombol', label: 'Button' },
  { id: 'toggle', label: 'Toggle' },
  { id: 'radio', label: 'Radio' },
  { id: 'checkbox', label: 'CheckBox' },
];

export function ButtonsPage() {
  const [activeSubPage, setActiveSubPage] = useState<ButtonSubPage>('tombol');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs */}
      <div
        data-testid="buttons-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={BUTTON_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="tombol"
          ariaLabel="Sub-halaman kategori tombol Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori tombol"
          wandAriaLabelClosed="Tampilkan tab kategori tombol dengan tongkat sihir"
          wandTestId="buttons-magic-wand"
          tabsTestId="buttons-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'tombol' ? (
          <Tombol />
        ) : activeSubPage === 'toggle' ? (
          <Toggle />
        ) : activeSubPage === 'radio' ? (
          <Radio />
        ) : (
          <CheckBox />
        )}
      </OriasTabPanel>
    </div>
  );
}
