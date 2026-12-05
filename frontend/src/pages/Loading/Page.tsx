import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Halaman } from './PageLoading';
import { Aksi } from './Action';
import { Skeleton } from './Skeleton';

type LoadingSubPage = 'halaman' | 'aksi' | 'skeleton';

const LOADING_SUBPAGE_TABS: readonly { id: LoadingSubPage; label: string }[] = [
  { id: 'halaman', label: 'Page' },
  { id: 'aksi', label: 'Action' },
  { id: 'skeleton', label: 'Skeleton' },
];

export function LoadingPage() {
  const [activeSubPage, setActiveSubPage] = useState<LoadingSubPage>('halaman');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="loading-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={LOADING_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="halaman"
          ariaLabel="Sub-halaman kategori loading Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori loading"
          wandAriaLabelClosed="Tampilkan tab kategori loading dengan tongkat sihir"
          wandTestId="loading-magic-wand"
          tabsTestId="loading-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'halaman' ? (
          <Halaman />
        ) : activeSubPage === 'aksi' ? (
          <Aksi />
        ) : (
          <Skeleton />
        )}
      </OriasTabPanel>
    </div>
  );
}
