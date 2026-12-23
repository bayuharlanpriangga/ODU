import { useState } from 'react';
import { OriasDropDown, OriasTabPanel, OriasTabs } from '@orias/ui';
import {
  ASTROLOGY_COMPONENT_OPTIONS,
  AstrologyComponents,
  type AstrologyComponentKind,
} from './Components/Components';
import {
  ASTROLOGY_ICON_OPTIONS,
  AstrologyIcons,
  type AstrologyIconCategory,
} from './Icons/Icons';
import {
  ASTROLOGY_CHART_OPTIONS,
  AstrologyCharts,
  type AstrologyChartCategory,
} from './Charts/Charts';

type AstrologySubTab = 'components' | 'icons' | 'charts';

const ASTROLOGY_SUBTABS: readonly { id: AstrologySubTab; label: string }[] = [
  { id: 'components', label: 'Components' },
  { id: 'icons', label: 'Icons' },
  { id: 'charts', label: 'Charts' },
];

export function Astrology() {
  const [activeTab, setActiveTab] = useState<AstrologySubTab>('components');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [componentKind, setComponentKind] = useState<AstrologyComponentKind>('profile-banner');
  const [iconCategory, setIconCategory] = useState<AstrologyIconCategory>('planets');
  const [chartCategory, setChartCategory] = useState<AstrologyChartCategory>('natal');

  return (
    <div className="space-y-8" data-testid="metafisika-subpage-astrology">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="overflow-x-auto orias-scroll-hidden" data-testid="astrology-subtabs">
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

        {activeTab === 'components' && (
          <div className="w-full sm:w-56 shrink-0" data-testid="astrology-subtab-filter">
            <OriasDropDown
              value={componentKind}
              onChange={(v) => setComponentKind(v as AstrologyComponentKind)}
              options={ASTROLOGY_COMPONENT_OPTIONS}
              size="sm"
              ariaLabel="Filter komponen Astrology"
            />
          </div>
        )}

        {activeTab === 'icons' && (
          <div className="w-full sm:w-48 shrink-0" data-testid="astrology-subtab-filter">
            <OriasDropDown
              value={iconCategory}
              onChange={(v) => setIconCategory(v as AstrologyIconCategory)}
              options={ASTROLOGY_ICON_OPTIONS}
              size="sm"
              ariaLabel="Filter kategori Astrology Icons"
            />
          </div>
        )}

        {activeTab === 'charts' && (
          <div className="w-full sm:w-48 shrink-0" data-testid="astrology-subtab-filter">
            <OriasDropDown
              value={chartCategory}
              onChange={(v) => setChartCategory(v as AstrologyChartCategory)}
              options={ASTROLOGY_CHART_OPTIONS}
              size="sm"
              ariaLabel="Filter kategori Astrology Charts"
            />
          </div>
        )}
      </div>

      <OriasTabPanel panelKey={activeTab} direction={direction}>
        {activeTab === 'components' ? (
          <AstrologyComponents selected={componentKind} />
        ) : activeTab === 'icons' ? (
          <AstrologyIcons category={iconCategory} />
        ) : (
          <AstrologyCharts category={chartCategory} />
        )}
      </OriasTabPanel>
    </div>
  );
}
