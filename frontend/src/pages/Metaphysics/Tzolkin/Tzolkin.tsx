import { useState } from 'react';
import { OriasTabPanel, OriasTabs } from '@orias/ui';
import { Castle } from './Castle';
import { Nawal } from './Nawal';
import { TzolkinInterpretation } from './Interpretation';

type TzolkinSubTab = 'nawal' | 'castle' | 'interpretation';

const TZOLKIN_SUBTABS: readonly { id: TzolkinSubTab; label: string }[] = [
  { id: 'nawal', label: 'Nawal' },
  { id: 'castle', label: 'Castle' },
  { id: 'interpretation', label: 'Interpretation' },
];

export function Tzolkin() {
  const [activeTab, setActiveTab] = useState<TzolkinSubTab>('nawal');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-tzolkin">
      <div className="overflow-x-auto orias-scroll-hidden pb-1" data-testid="tzolkin-subtabs">
        <OriasTabs<TzolkinSubTab>
          ariaLabel="Subtab Tzolkin Nawal dan Castle"
          value={activeTab}
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveTab(next);
          }}
          size="sm"
          tabs={TZOLKIN_SUBTABS}
        />
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'nawal' ? (
          <Nawal />
        ) : activeTab === 'castle' ? (
          <Castle />
        ) : (
          <TzolkinInterpretation />
        )}
      </OriasTabPanel>
    </div>
  );
}
