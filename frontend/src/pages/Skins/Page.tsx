import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { BorderAvatar } from './AvatarBorder';
import { BannerProfil } from './ProfileBanner';
import { TransisiProfil } from './ProfileTransition';
import { SkinNama } from './NameSkin';
import { BubbleChat } from './ChatBubble';

type SkinSubPage = 'border' | 'banner' | 'transisi' | 'nama' | 'bubble';

const SKIN_TABS: readonly { id: SkinSubPage; label: string }[] = [
  { id: 'border', label: 'Avatar Border' },
  { id: 'banner', label: 'Profile Banner' },
  { id: 'transisi', label: 'Profile Transition' },
  { id: 'nama', label: 'Name Skin' },
  { id: 'bubble', label: 'Chat Bubble' },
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
