import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Biasa } from './Modal';
import { ConfirmDialog } from './ConfirmDialog';
import { Drawer } from './Drawer';
import { BottomSheet } from './BottomSheet';
import { Lightbox } from './Lightbox';
import { BukuPanduan } from './GuideBook';
import { Interpretation } from './Interpretation';
import { Quest } from './Quest';
import { Tooltip } from './Tooltip';
import { Popover } from './Popover';
import { PanelKustomisasi } from './AtelierPanel';
import { AiChat } from './AiChat';

interface ModalPageProps {
  onOpenExport: () => void;
}

type ModalSubPage =
  | 'biasa'
  | 'confirm-dialog'
  | 'drawer'
  | 'bottom-sheet'
  | 'lightbox'
  | 'buku-panduan'
  | 'interpretation'
  | 'quest'
  | 'tooltip'
  | 'popover'
  | 'panel-kustomisasi'
  | 'ai-chat';

const MODAL_SUBPAGE_TABS: readonly { id: ModalSubPage; label: string }[] = [
  { id: 'biasa', label: 'Modal' },
  { id: 'confirm-dialog', label: 'Confirm Dialog' },
  { id: 'drawer', label: 'Drawer' },
  { id: 'bottom-sheet', label: 'Bottom Sheet' },
  { id: 'lightbox', label: 'Lightbox' },
  { id: 'buku-panduan', label: 'Guide Book' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'quest', label: 'Quest' },
  { id: 'tooltip', label: 'Tooltip' },
  { id: 'popover', label: 'Popover' },
  { id: 'panel-kustomisasi', label: 'Atelier Panel' },
  { id: 'ai-chat', label: 'AI Chat' },
];

export function ModalPage({ onOpenExport }: ModalPageProps) {
  const [activeSubPage, setActiveSubPage] = useState<ModalSubPage>('biasa');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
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

      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'biasa' ? (
          <Biasa onOpenExport={onOpenExport} />
        ) : activeSubPage === 'confirm-dialog' ? (
          <ConfirmDialog />
        ) : activeSubPage === 'drawer' ? (
          <Drawer />
        ) : activeSubPage === 'bottom-sheet' ? (
          <BottomSheet />
        ) : activeSubPage === 'lightbox' ? (
          <Lightbox />
        ) : activeSubPage === 'buku-panduan' ? (
          <BukuPanduan />
        ) : activeSubPage === 'interpretation' ? (
          <Interpretation />
        ) : activeSubPage === 'quest' ? (
          <Quest />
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
