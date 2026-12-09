import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  OriasTabs,
  type OriasTagShape,
} from '@orias/ui';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Charm } from './Tag/Charm';
import { Bookmark } from './Tag/Bookmark';
import { Stamp } from './Tag/Stamp';
import { Jelly } from './Tag/Jelly';

type AvatarTagSubPage = 'avatar' | 'tag' | 'badge';

const AVATAR_TAG_TABS: readonly { id: AvatarTagSubPage; label: string }[] = [
  { id: 'avatar', label: 'Avatar' },
  { id: 'tag', label: 'Tag' },
  { id: 'badge', label: 'Badge' },
];

const TAG_STYLE_SUB_TABS: readonly { id: OriasTagShape; label: string }[] = [
  { id: 'charm', label: 'Charm' },
  { id: 'bookmark', label: 'Bookmark' },
  { id: 'stamp', label: 'Stamp' },
  { id: 'jelly', label: 'Jelly 3D' },
];

export function AvatarTagPage() {
  const [activeSubPage, setActiveSubPage] = useState<AvatarTagSubPage>('avatar');
  const [direction, setDirection] = useState<1 | -1>(1);

  const [tagStyle, setTagStyle] = useState<OriasTagShape>('charm');
  const [tagDir, setTagDir] = useState<1 | -1>(1);

  const renderTagStyle = () => {
    switch (tagStyle) {
      case 'bookmark':
        return <Bookmark />;
      case 'stamp':
        return <Stamp />;
      case 'jelly':
        return <Jelly />;
      case 'charm':
      default:
        return <Charm />;
    }
  };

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
          <div className="space-y-6" data-testid="avatar-tag-subpage-tag">
            <OriasTabs<OriasTagShape>
              tabs={TAG_STYLE_SUB_TABS}
              value={tagStyle}
              size="sm"
              ariaLabel="Sub-tab 4 style Tag Orias"
              onChange={(next, dir) => {
                setTagDir(dir);
                setTagStyle(next);
              }}
            />
            <OriasTabPanel panelKey={tagStyle} direction={tagDir}>
              {renderTagStyle()}
            </OriasTabPanel>
          </div>
        ) : (
          <Badge />
        )}
      </OriasTabPanel>
    </div>
  );
}
