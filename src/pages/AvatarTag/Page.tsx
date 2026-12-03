import { useState } from 'react';
import { OriasMagicTabs, OriasTabPanel } from '@orias/ui';
import { Avatar } from './Avatar';
import { Tag } from './Tag';
import { Badge } from './Badge';

type AvatarTagSubPage = 'avatar' | 'tag' | 'badge';

const AVATAR_TAG_TABS: readonly { id: AvatarTagSubPage; label: string }[] = [
  { id: 'avatar', label: 'Avatar' },
  { id: 'tag', label: 'Tag' },
  { id: 'badge', label: 'Badge' },
];

export function AvatarTagPage() {
  const [activeSubPage, setActiveSubPage] = useState<AvatarTagSubPage>('avatar');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-6">
      <div
        data-testid="avatar-tag-subpage-nav"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <OriasMagicTabs
          tabs={AVATAR_TAG_TABS}
          value={activeSubPage}
          defaultTabId="avatar"
          ariaLabel="Sub-halaman kategori avatar, tag, dan badge Orias"
          wandAriaLabelOpen="Sembunyikan tab kategori avatar, tag, dan badge"
          wandAriaLabelClosed="Tampilkan tab kategori avatar, tag, dan badge dengan tongkat sihir"
          wandTestId="avatar-tag-magic-wand"
          tabsTestId="avatar-tag-magic-tabs"
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveSubPage(next);
          }}
        />
      </div>

      <OriasTabPanel panelKey={activeSubPage} direction={direction}>
        {activeSubPage === 'avatar' ? (
          <Avatar />
        ) : activeSubPage === 'tag' ? (
          <Tag />
        ) : (
          <Badge />
        )}
      </OriasTabPanel>
    </div>
  );
}
