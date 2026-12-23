import { useState } from 'react';
import { OriasTabPanel, OriasTabs } from '@orias/ui';
import { Planet, Tanda } from './Icons';
import { Natal } from './Natal';
import { Synastry } from './Synastry';
import { AstrologyInterpretation } from './Interpretation';

type AstrologySubTab = 'interpretation' | 'planets' | 'signs' | 'natal' | 'synastry';

const ASTROLOGY_SUBTABS: readonly { id: AstrologySubTab; label: string }[] = [
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'planets', label: 'Planets' },
  { id: 'signs', label: 'Signs' },
  { id: 'natal', label: 'Natal Chart' },
  { id: 'synastry', label: 'Synastry' },
];

export function Astrology() {
  const [activeTab, setActiveTab] = useState<AstrologySubTab>('interpretation');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-astrology">
      <div className="overflow-x-auto orias-scroll-hidden pb-1" data-testid="astrology-subtabs">
        <OriasTabs<AstrologySubTab>
          ariaLabel="Subtab Astrology Orias"
          value={activeTab}
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveTab(next);
          }}
          size="sm"
          tabs={ASTROLOGY_SUBTABS}
        />
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'interpretation' ? (
          <AstrologyInterpretation />
        ) : activeTab === 'planets' ? (
          <Planet />
        ) : activeTab === 'signs' ? (
          <Tanda />
        ) : activeTab === 'natal' ? (
          <Natal />
        ) : (
          <Synastry />
        )}
      </OriasTabPanel>
    </div>
  );
}
