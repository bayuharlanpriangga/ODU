import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Biasa } from './Biasa';
import { Drawer } from './Drawer';
import { BukuPanduan } from './BukuPanduan';
import { Tooltip } from './Tooltip';
import { Popover } from './Popover';
import { PanelKustomisasi } from './PanelKustomisasi';
import { AiChat } from './AiChat';

interface ModalPageProps {
  onOpenExport: () => void;
}

type ModalSubPage =
  | 'biasa'
  | 'drawer'
  | 'buku-panduan'
  | 'tooltip'
  | 'popover'
  | 'panel-kustomisasi'
  | 'ai-chat';

const MODAL_SUBPAGE_TABS: readonly { id: ModalSubPage; label: string }[] = [
  { id: 'biasa', label: 'Biasa' },
  { id: 'drawer', label: 'Drawer' },
  { id: 'buku-panduan', label: 'Buku Panduan' },
  { id: 'tooltip', label: 'Tooltip' },
  { id: 'popover', label: 'Popover' },
  { id: 'panel-kustomisasi', label: 'Panel Kustomisasi' },
  { id: 'ai-chat', label: 'AI Chat' },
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
        ) : activeSubPage === 'drawer' ? (
          <Drawer />
        ) : activeSubPage === 'buku-panduan' ? (
          <BukuPanduan />
        ) : activeSubPage === 'tooltip' ? (
          <Tooltip />
        ) : activeSubPage === 'popover' ? (
          <Popover />
        ) : activeSubPage === 'panel-kustomisasi' ? (
          <PanelKustomisasi />
        ) : (
          <AiChat />
        )}
      </OriasTabPanel>
    </div>
  );
}
