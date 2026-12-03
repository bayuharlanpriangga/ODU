import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { BorderAvatar } from './BorderAvatar';
import { BannerProfil } from './BannerProfil';
import { TransisiProfil } from './TransisiProfil';
import { SkinNama } from './SkinNama';
import { BubbleChat } from './BubbleChat';

type SkinSubPage = 'border' | 'banner' | 'transisi' | 'nama' | 'bubble';

const SKIN_TABS: readonly { id: SkinSubPage; label: string }[] = [
  { id: 'border', label: 'Border Avatar' },
  { id: 'banner', label: 'Banner Profil' },
  { id: 'transisi', label: 'Transisi Profil' },
  { id: 'nama', label: 'Skin Nama' },
  { id: 'bubble', label: 'Bubble Chat' },
];

export function SkinsPage() {
  const [activeSubPage, setActiveSubPage] = useState<SkinSubPage>('border');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      <div
        data-testid="skins-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={SKIN_TABS}
          value={activeSubPage}
          defaultTabId="border"
          ariaLabel="Sub-halaman kategori skin Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori skin"
          wandAriaLabelClosed="Tampilkan tab kategori skin dengan tongkat sihir"
          wandTestId="skins-magic-wand"
          tabsTestId="skins-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'border' ? (
          <BorderAvatar />
        ) : activeSubPage === 'banner' ? (
          <BannerProfil />
        ) : activeSubPage === 'transisi' ? (
          <TransisiProfil />
        ) : activeSubPage === 'nama' ? (
          <SkinNama />
        ) : (
          <BubbleChat />
        )}
      </OriasTabPanel>
    </div>
  );
}
