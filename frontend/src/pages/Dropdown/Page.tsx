import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Dropdown } from './Dropdown';
import { ContextMenu } from './ContextMenu';

type DropdownSubPage = 'dropdown' | 'context-menu';

const DROPDOWN_SUBPAGE_TABS: readonly { id: DropdownSubPage; label: string }[] = [
  { id: 'dropdown', label: 'Dropdown' },
  { id: 'context-menu', label: 'Context Menu' },
];

export function DropdownPage() {
  const [activeSubPage, setActiveSubPage] = useState<DropdownSubPage>('dropdown');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      <div
        data-testid="dropdown-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={DROPDOWN_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="dropdown"
          ariaLabel="Sub-halaman kategori dropdown & context menu Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori dropdown"
          wandAriaLabelClosed="Tampilkan tab kategori dropdown dengan tongkat sihir"
          wandTestId="dropdown-magic-wand"
          tabsTestId="dropdown-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'dropdown' ? <Dropdown /> : <ContextMenu />}
      </OriasTabPanel>
    </div>
  );
}
