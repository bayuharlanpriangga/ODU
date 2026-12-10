import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { RangeSlider } from './RangeSlider';
import { ScrollBar } from './ScrollBar';
import { ReadingProgressBar } from './ReadingProgressBar';
import { Divider } from './Divider';

type BarSubPage = 'range-slider' | 'scroll-bar' | 'reading-progress-bar' | 'divider';

const BAR_SUBPAGE_TABS: readonly { id: BarSubPage; label: string }[] = [
  { id: 'range-slider', label: 'Range Slider' },
  { id: 'scroll-bar', label: 'Scroll Bar' },
  { id: 'reading-progress-bar', label: 'Reading Progress Bar' },
  { id: 'divider', label: 'Divider' },
];

export function BarsPage() {
  const [activeSubPage, setActiveSubPage] = useState<BarSubPage>('range-slider');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6" data-testid="bars-page-root">
      <div
        data-testid="bars-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={BAR_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="range-slider"
          ariaLabel="Sub-halaman kategori Bar Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori bar"
          wandAriaLabelClosed="Tampilkan 4 kategori bar dengan tongkat sihir"
          wandTestId="bars-magic-wand"
          tabsTestId="bars-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'range-slider' ? (
          <RangeSlider />
        ) : activeSubPage === 'scroll-bar' ? (
          <ScrollBar />
        ) : activeSubPage === 'reading-progress-bar' ? (
          <ReadingProgressBar />
        ) : (
          <Divider />
        )}
      </OriasTabPanel>
    </div>
  );
}
