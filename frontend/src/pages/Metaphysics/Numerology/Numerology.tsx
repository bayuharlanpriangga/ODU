import { useState } from 'react';
import { OriasDropDown, OriasTabPanel, OriasTabs } from '@orias/ui';
import { Numerology as NumerologyArtwork } from './Artwork';
import {
  NUMEROLOGY_COMPONENT_OPTIONS,
  NumerologyComponents,
  type NumerologyComponentKind,
} from './Components/Components';

type NumerologySubTab = 'components' | 'artwork';

const NUMEROLOGY_SUBTABS: readonly { id: NumerologySubTab; label: string }[] = [
  { id: 'components', label: 'Components' },
  { id: 'artwork', label: 'Artwork' },
];

export function NumerologyPage() {
  const [activeTab, setActiveTab] = useState<NumerologySubTab>('components');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [componentKind, setComponentKind] =
    useState<NumerologyComponentKind>('profile-banner');

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-numerology-root">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="overflow-x-auto orias-scroll-hidden" data-testid="numerology-subtabs">
          <OriasTabs<NumerologySubTab>
            ariaLabel="Subtab Numerology Orias"
            value={activeTab}
            onChange={(next, dir) => {
              setDirection(dir);
              setActiveTab(next);
            }}
            size="sm"
            tabs={NUMEROLOGY_SUBTABS}
          />
        </div>

        {activeTab === 'components' && (
          <div className="w-full sm:w-56 shrink-0" data-testid="numerology-subtab-filter">
            <OriasDropDown
              value={componentKind}
              onChange={(v) => setComponentKind(v as NumerologyComponentKind)}
              options={NUMEROLOGY_COMPONENT_OPTIONS}
              size="sm"
              ariaLabel="Filter komponen Numerology"
            />
          </div>
        )}
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'components' ? (
          <NumerologyComponents selected={componentKind} />
        ) : (
          <NumerologyArtwork />
        )}
      </OriasTabPanel>
    </div>
  );
}
