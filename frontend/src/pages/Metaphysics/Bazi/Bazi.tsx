import { useState } from 'react';
import { OriasTabPanel, OriasTabs } from '@orias/ui';
import { Bazi as BaziSymbols } from './Symbols';
import { BaziInterpretation } from './Interpretation';

type BaziSubTab = 'symbols' | 'interpretation';

const BAZI_SUBTABS: readonly { id: BaziSubTab; label: string }[] = [
  { id: 'symbols', label: 'Symbols' },
  { id: 'interpretation', label: 'Interpretation' },
];

export function BaziPage() {
  const [activeTab, setActiveTab] = useState<BaziSubTab>('symbols');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-bazi-root">
      <div className="overflow-x-auto orias-scroll-hidden pb-1" data-testid="bazi-subtabs">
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

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'symbols' ? <BaziSymbols /> : <BaziInterpretation />}
      </OriasTabPanel>
    </div>
  );
}
