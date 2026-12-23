import { useState } from 'react';
import { OriasDropDown, OriasTabPanel, OriasTabs } from '@orias/ui';
import {
  TZOLKIN_COMPONENT_OPTIONS,
  TzolkinComponents,
  type TzolkinComponentKind,
} from './Components/Components';
import {
  TZOLKIN_ARTWORK_OPTIONS,
  TzolkinArtwork,
  type TzolkinArtworkCategory,
} from './Artwork/Artwork';

type TzolkinSubTab = 'components' | 'artwork';

const TZOLKIN_SUBTABS: readonly { id: TzolkinSubTab; label: string }[] = [
  { id: 'components', label: 'Components' },
  { id: 'artwork', label: 'Artwork' },
];

export function Tzolkin() {
  const [activeTab, setActiveTab] = useState<TzolkinSubTab>('components');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [componentKind, setComponentKind] = useState<TzolkinComponentKind>('profile-banner');
  const [artworkCategory, setArtworkCategory] = useState<TzolkinArtworkCategory>('nawal');

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-tzolkin">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="overflow-x-auto orias-scroll-hidden" data-testid="tzolkin-subtabs">
          <OriasTabs<TzolkinSubTab>
            ariaLabel="Subtab Tzolkin Orias"
            value={activeTab}
            onChange={(next, dir) => {
              setDirection(dir);
              setActiveTab(next);
            }}
            size="sm"
            tabs={TZOLKIN_SUBTABS}
          />
        </div>

        {activeTab === 'components' ? (
          <div className="w-full sm:w-56 shrink-0" data-testid="tzolkin-subtab-filter">
            <OriasDropDown
              value={componentKind}
              onChange={(v) => setComponentKind(v as TzolkinComponentKind)}
              options={TZOLKIN_COMPONENT_OPTIONS}
              size="sm"
              ariaLabel="Filter komponen Tzolkin"
            />
          </div>
        ) : (
          <div className="w-full sm:w-48 shrink-0" data-testid="tzolkin-subtab-filter">
            <OriasDropDown
              value={artworkCategory}
              onChange={(v) => setArtworkCategory(v as TzolkinArtworkCategory)}
              options={TZOLKIN_ARTWORK_OPTIONS}
              size="sm"
              ariaLabel="Filter artwork Tzolkin"
            />
          </div>
        )}
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'components' ? (
          <TzolkinComponents selected={componentKind} />
        ) : (
          <TzolkinArtwork category={artworkCategory} />
        )}
      </OriasTabPanel>
    </div>
  );
}
