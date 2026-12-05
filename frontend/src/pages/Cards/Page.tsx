import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Kpi } from './Kpi';
import { Product } from './Product';
import { Article } from './Article';
import { Accordion } from './Accordion';

type CardSubPage = 'kpi' | 'produk' | 'artikel' | 'accordion';

const CARD_SUBPAGE_TABS: readonly { id: CardSubPage; label: string }[] = [
  { id: 'kpi', label: 'KPI' },
  { id: 'produk', label: 'Product' },
  { id: 'artikel', label: 'Article & Wiki' },
  { id: 'accordion', label: 'Accordion' },
];

export function CardsPage() {
  const [activeSubPage, setActiveSubPage] = useState<CardSubPage>('kpi');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="cards-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={CARD_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="kpi"
          ariaLabel="Sub-halaman kategori kartu Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori kartu"
          wandAriaLabelClosed="Tampilkan tab kategori kartu dengan tongkat sihir"
          wandTestId="cards-magic-wand"
          tabsTestId="cards-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'kpi' ? (
          <Kpi />
        ) : activeSubPage === 'produk' ? (
          <Product />
        ) : activeSubPage === 'artikel' ? (
          <Article />
        ) : (
          <Accordion />
        )}
      </OriasTabPanel>
    </div>
  );
}
