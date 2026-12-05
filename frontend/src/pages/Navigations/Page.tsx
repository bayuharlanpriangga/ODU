import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Desktop } from './Desktop';
import { Mobile } from './Mobile';
import { Paginasi } from './Pagination';
import { Tahapan } from './Stepper';
import { SearchBar } from './SearchBar';

type NavigationSubPage = 'desktop' | 'mobile' | 'paginasi' | 'tahapan' | 'search-bar';

const NAVIGATION_SUBPAGE_TABS: readonly { id: NavigationSubPage; label: string }[] = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'paginasi', label: 'Pagination' },
  { id: 'tahapan', label: 'Stepper' },
  { id: 'search-bar', label: 'Search Bar' },
];

export function NavigationPage() {
  const [activeSubPage, setActiveSubPage] = useState<NavigationSubPage>('desktop');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="navigations-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={NAVIGATION_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="desktop"
          ariaLabel="Sub-halaman kategori navigasi Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori navigasi"
          wandAriaLabelClosed="Tampilkan tab kategori navigasi dengan tongkat sihir"
          wandTestId="navigations-magic-wand"
          tabsTestId="navigations-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'desktop' ? (
          <Desktop />
        ) : activeSubPage === 'mobile' ? (
          <Mobile />
        ) : activeSubPage === 'paginasi' ? (
          <Paginasi />
        ) : activeSubPage === 'tahapan' ? (
          <Tahapan />
        ) : (
          <SearchBar />
        )}
      </OriasTabPanel>
    </div>
  );
}
