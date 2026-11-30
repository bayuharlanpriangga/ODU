import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Biasa } from './Biasa';
import { BukuPanduan } from './BukuPanduan';
import { Tooltip } from './Tooltip';
import { PanelKustomisasi } from './PanelKustomisasi';

interface ModalPageProps {
  onOpenExport: () => void;
}

type ModalSubPage = 'biasa' | 'buku-panduan' | 'tooltip' | 'panel-kustomisasi';

const MODAL_SUBPAGE_TABS: readonly { id: ModalSubPage; label: string }[] = [
  { id: 'biasa', label: 'Biasa' },
  { id: 'buku-panduan', label: 'Buku Panduan' },
  { id: 'tooltip', label: 'Tooltip' },
  { id: 'panel-kustomisasi', label: 'Panel Kustomisasi' },
];

export function ModalPage({ onOpenExport }: ModalPageProps) {
  const [activeSubPage, setActiveSubPage] = useState<ModalSubPage>('biasa');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      {/* Standalone Page-Level Magic Wand Category Tabs (Closed by Default) */}
      <div
        data-testid="modals-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={MODAL_SUBPAGE_TABS}
          value={activeSubPage}
          defaultTabId="biasa"
          ariaLabel="Sub-halaman kategori modal, tooltip, dan panel kustomisasi Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori modal"
          wandAriaLabelClosed="Tampilkan tab kategori modal dengan tongkat sihir"
          wandTestId="modals-magic-wand"
          tabsTestId="modals-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      {/* Dedicated Sub-Page View */}
      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'biasa' ? (
          <Biasa onOpenExport={onOpenExport} />
        ) : activeSubPage === 'buku-panduan' ? (
          <BukuPanduan />
        ) : activeSubPage === 'tooltip' ? (
          <Tooltip />
        ) : (
          <PanelKustomisasi />
        )}
      </OriasTabPanel>
    </div>
  );
}
