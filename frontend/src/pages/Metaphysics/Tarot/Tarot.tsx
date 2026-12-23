import { useState } from 'react';
import { OriasTabPanel, OriasTabs } from '@orias/ui';
import { Mayor } from './Major';
import { Minor } from './Minor';
import { TarotInterpretation } from './Interpretation';

type TarotSubTab = 'minor' | 'mayor' | 'interpretation';

const TAROT_SUBTABS: readonly { id: TarotSubTab; label: string }[] = [
  { id: 'minor', label: 'Minor' },
  { id: 'mayor', label: 'Mayor' },
  { id: 'interpretation', label: 'Interpretation' },
];

export function Tarot() {
  const [activeTab, setActiveTab] = useState<TarotSubTab>('minor');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-tarot">
      <div className="overflow-x-auto orias-scroll-hidden pb-1" data-testid="tarot-subtabs">
        <OriasTabs<TarotSubTab>
          ariaLabel="Subtab Tarot Minor dan Mayor"
          value={activeTab}
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveTab(next);
          }}
          size="sm"
          tabs={TAROT_SUBTABS}
        />
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'minor' ? (
          <Minor />
        ) : activeTab === 'mayor' ? (
          <Mayor />
        ) : (
          <TarotInterpretation />
        )}
      </OriasTabPanel>
    </div>
  );
}
