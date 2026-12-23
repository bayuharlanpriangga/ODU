import { useState } from 'react';
import { OriasDropDown, OriasTabPanel, OriasTabs } from '@orias/ui';
import { ZiWeiArtwork } from './Artwork';
import {
  ZIWEI_COMPONENT_OPTIONS,
  ZiWeiComponents,
  type ZiWeiComponentKind,
} from './Components/Components';

type ZiWeiSubTab = 'components' | 'artwork';

const ZIWEI_SUBTABS: readonly { id: ZiWeiSubTab; label: string }[] = [
  { id: 'components', label: 'Components' },
  { id: 'artwork', label: 'Artwork' },
];

export function ZiWeiPage() {
  const [activeTab, setActiveTab] = useState<ZiWeiSubTab>('components');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [componentKind, setComponentKind] =
    useState<ZiWeiComponentKind>('profile-banner');

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-ziwei-root">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="overflow-x-auto orias-scroll-hidden" data-testid="ziwei-subtabs">
          <OriasTabs<ZiWeiSubTab>
            ariaLabel="Subtab Zi Wei Dou Shu Orias"
            value={activeTab}
            onChange={(next, dir) => {
              setDirection(dir);
              setActiveTab(next);
            }}
            size="sm"
            tabs={ZIWEI_SUBTABS}
          />
        </div>

        {activeTab === 'components' && (
          <div className="w-full sm:w-56 shrink-0" data-testid="ziwei-subtab-filter">
            <OriasDropDown
              value={componentKind}
              onChange={(v) => setComponentKind(v as ZiWeiComponentKind)}
              options={ZIWEI_COMPONENT_OPTIONS}
              size="sm"
              ariaLabel="Filter komponen Zi Wei Dou Shu"
            />
          </div>
        )}
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'components' ? (
          <ZiWeiComponents selected={componentKind} />
        ) : (
          <ZiWeiArtwork />
        )}
      </OriasTabPanel>
    </div>
  );
}
