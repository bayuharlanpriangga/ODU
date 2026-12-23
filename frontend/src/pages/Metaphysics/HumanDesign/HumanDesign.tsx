import { useState } from 'react';
import { OriasDropDown, OriasTabPanel, OriasTabs } from '@orias/ui';
import {
  HD_COMPONENT_OPTIONS,
  HumanDesignComponents,
  type HumanDesignComponentKind,
} from './Components/Components';
import {
  HD_CHART_OPTIONS,
  HumanDesignCharts,
  type HumanDesignChartCategory,
} from './Charts/Charts';

type HumanDesignSubTab = 'components' | 'charts';

const HD_SUBTABS: readonly { id: HumanDesignSubTab; label: string }[] = [
  { id: 'components', label: 'Components' },
  { id: 'charts', label: 'Charts' },
];

export function HumanDesign() {
  const [activeTab, setActiveTab] = useState<HumanDesignSubTab>('components');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [componentKind, setComponentKind] = useState<HumanDesignComponentKind>('profile-banner');
  const [chartCategory, setChartCategory] = useState<HumanDesignChartCategory>('natal');

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-human-design">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="overflow-x-auto orias-scroll-hidden" data-testid="hd-subtabs">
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

        {activeTab === 'components' ? (
          <div className="w-full sm:w-56 shrink-0" data-testid="hd-subtab-filter">
            <OriasDropDown
              value={componentKind}
              onChange={(v) => setComponentKind(v as HumanDesignComponentKind)}
              options={HD_COMPONENT_OPTIONS}
              size="sm"
              ariaLabel="Filter komponen Human Design"
            />
          </div>
        ) : (
          <div className="w-full sm:w-48 shrink-0" data-testid="hd-subtab-filter">
            <OriasDropDown
              value={chartCategory}
              onChange={(v) => setChartCategory(v as HumanDesignChartCategory)}
              options={HD_CHART_OPTIONS}
              size="sm"
              ariaLabel="Filter kategori Human Design Charts"
            />
          </div>
        )}
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'components' ? (
          <HumanDesignComponents selected={componentKind} />
        ) : (
          <HumanDesignCharts category={chartCategory} />
        )}
      </OriasTabPanel>
    </div>
  );
}
