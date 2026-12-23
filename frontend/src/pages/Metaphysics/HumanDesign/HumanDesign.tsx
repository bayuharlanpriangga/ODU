import { useState } from 'react';
import { OriasTabPanel, OriasTabs } from '@orias/ui';
import { Natal } from './Natal';
import { Synastry } from './Synastry';

type HumanDesignSubTab = 'natal' | 'synastry';

const HD_SUBTABS: readonly { id: HumanDesignSubTab; label: string }[] = [
  { id: 'natal', label: 'Natal BodyGraph' },
  { id: 'synastry', label: 'Synastry' },
];

export function HumanDesign() {
  const [activeTab, setActiveTab] = useState<HumanDesignSubTab>('natal');
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-human-design">
      <div className="overflow-x-auto orias-scroll-hidden pb-1" data-testid="hd-subtabs">
        <OriasTabs<HumanDesignSubTab>
          ariaLabel="Subtab Human Design Orias"
          value={activeTab}
          onChange={(next, dir) => {
            setDirection(dir);
            setActiveTab(next);
          }}
          size="sm"
          tabs={HD_SUBTABS}
        />
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'natal' ? <Natal /> : <Synastry />}
      </OriasTabPanel>
    </div>
  );
}
