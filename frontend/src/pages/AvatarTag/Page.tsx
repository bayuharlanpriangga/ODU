import { useState } from 'react';
import {
  OriasMagicTabs,
  OriasTabPanel,
  OriasTabs,
  type OriasBadgeShape,
  type OriasTagShape,
} from '@orias/ui';
import { Avatar } from './Avatar';
import { Charm } from './Tag/Charm';
import { Bookmark } from './Tag/Bookmark';
import { Stamp } from './Tag/Stamp';
import { Jelly } from './Tag/Jelly';
import { Cloud } from './Badge/Cloud';
import { Sprout } from './Badge/Sprout';
import { Shield } from './Badge/Shield';
import { Bolt } from './Badge/Bolt';
import { Crown } from './Badge/Crown';
import { Seal } from './Badge/Seal';
import { Radar } from './Badge/Radar';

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

const BADGE_STYLE_SUB_TABS: readonly { id: OriasBadgeShape; label: string }[] = [
  { id: 'cloud', label: 'Cloud' },
  { id: 'sprout', label: 'Sprout' },
  { id: 'shield', label: 'Shield' },
  { id: 'bolt', label: 'Bolt' },
  { id: 'crown', label: 'Crown' },
  { id: 'seal', label: 'Seal' },
  { id: 'radar', label: 'Radar' },
];

export function AvatarTagPage() {
  const [activeSubPage, setActiveSubPage] = useState<AvatarTagSubPage>('avatar');
  const [direction, setDirection] = useState<1 | -1>(1);

  const [tagStyle, setTagStyle] = useState<OriasTagShape>('charm');
  const [tagDir, setTagDir] = useState<1 | -1>(1);

  const [badgeStyle, setBadgeStyle] = useState<OriasBadgeShape>('cloud');
  const [badgeDir, setBadgeDir] = useState<1 | -1>(1);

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

  const renderBadgeStyle = () => {
    switch (badgeStyle) {
      case 'sprout':
        return <Sprout />;
      case 'shield':
        return <Shield />;
      case 'bolt':
        return <Bolt />;
      case 'crown':
        return <Crown />;
      case 'seal':
        return <Seal />;
      case 'radar':
        return <Radar />;
      case 'cloud':
      default:
        return <Cloud />;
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
          <div className="space-y-6" data-testid="avatar-tag-subpage-badge">
            <OriasTabs<OriasBadgeShape>
              tabs={BADGE_STYLE_SUB_TABS}
              value={badgeStyle}
              size="sm"
              ariaLabel="Sub-tab 7 style Badge Orias"
              onChange={(next, dir) => {
                setBadgeDir(dir);
                setBadgeStyle(next);
              }}
            />
            <OriasTabPanel panelKey={badgeStyle} direction={badgeDir}>
              {renderBadgeStyle()}
            </OriasTabPanel>
          </div>
        )}
      </OriasTabPanel>
    </div>
  );
}
