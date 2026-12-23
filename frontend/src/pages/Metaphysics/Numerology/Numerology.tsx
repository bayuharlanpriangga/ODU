import { useState } from 'react';
import { OriasTabPanel, OriasTabs } from '@orias/ui';
import { Numerology as NumerologyNumbers } from './Numbers';
import { NumerologyInterpretation } from './Interpretation';

type NumerologySubTab = 'numbers' | 'interpretation';

const NUMEROLOGY_SUBTABS: readonly { id: NumerologySubTab; label: string }[] = [
  { id: 'numbers', label: 'Numbers' },
  { id: 'interpretation', label: 'Interpretation' },
];

export function NumerologyPage() {
  const [activeTab, setActiveTab] = useState<NumerologySubTab>('numbers');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-numerology-root">
      <div className="overflow-x-auto orias-scroll-hidden pb-1" data-testid="numerology-subtabs">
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

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'numbers' ? <NumerologyNumbers /> : <NumerologyInterpretation />}
      </OriasTabPanel>
    </div>
  );
}
