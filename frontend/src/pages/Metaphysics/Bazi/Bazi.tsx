import { useState } from 'react';
import { OriasDropDown, OriasTabPanel, OriasTabs } from '@orias/ui';
import {
  BAZI_COMPONENT_OPTIONS,
  BaziComponents,
  type BaziComponentKind,
} from './Components/Components';
import { Bazi as BaziArtwork } from './Artwork';

type BaziSubTab = 'components' | 'artwork';

const BAZI_SUBTABS: readonly { id: BaziSubTab; label: string }[] = [
  { id: 'components', label: 'Components' },
  { id: 'artwork', label: 'Artwork' },
];

export function BaziPage() {
  const [activeTab, setActiveTab] = useState<BaziSubTab>('components');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [componentKind, setComponentKind] = useState<BaziComponentKind>('profile-banner');

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-bazi-root">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="overflow-x-auto orias-scroll-hidden" data-testid="bazi-subtabs">
          <OriasTabs<BaziSubTab>
            ariaLabel="Subtab BaZi Orias"
            value={activeTab}
            onChange={(next, dir) => {
              setDirection(dir);
              setActiveTab(next);
            }}
            size="sm"
            tabs={BAZI_SUBTABS}
          />
        </div>

        {activeTab === 'components' && (
          <div className="w-full sm:w-56 shrink-0" data-testid="bazi-subtab-filter">
            <OriasDropDown
              value={componentKind}
              onChange={(v) => setComponentKind(v as BaziComponentKind)}
              options={BAZI_COMPONENT_OPTIONS}
              size="sm"
              ariaLabel="Filter komponen BaZi"
            />
          </div>
        )}
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'components' ? (
          <BaziComponents selected={componentKind} />
        ) : (
          <BaziArtwork />
        )}
      </OriasTabPanel>
    </div>
  );
}
