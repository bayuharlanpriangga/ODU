import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasAstrologyChart,
  OriasAstrologyWheelFrame,
  OriasButton,
  OriasPlaygroundCard,
  type OriasAstrologyPlanetId,
  type OriasBirthChartPlacement,
} from '@orias/ui';

const BAYU_NATAL_PLACEMENTS: readonly OriasBirthChartPlacement[] = [
  { id: 'sun', longitude: 28.18 },
  { id: 'moon', longitude: 134.9 },
  { id: 'mercury', longitude: 3.15 },
  { id: 'venus', longitude: 32.82 },
  { id: 'mars', longitude: 320.57 },
  { id: 'jupiter', longitude: 192.13, retrograde: true },
  { id: 'saturn', longitude: 111.05 },
  { id: 'uranus', longitude: 339.47 },
  { id: 'neptune', longitude: 317.32 },
  { id: 'pluto', longitude: 264.25, retrograde: true },
  { id: 'north-node', longitude: 22.7 },
  { id: 'chiron', longitude: 303.2 },
  { id: 'lilith', longitude: 118.4 },
  { id: 'fortune', longitude: 198.75 },
];

const WHEEL_FRAME_CODE = [
  {
    id: 'usage',
    label: 'OriasAstrologyWheelFrame',
    title: 'WheelFrame.tsx — OriasAstrologyWheelFrame',
    code: `import {
  OriasAstrologyChart,
  OriasAstrologyWheelFrame,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';

export function NatalWheelCard() {
  return (
    <OriasAstrologyWheelFrame
      title="Natal Wheel"
      badgeLabel="Placidus · Tropical"
      action={
        <OriasButton variant="outline" size="sm" iconId="download">
          PNG
        </OriasButton>
      }
      footer="ASC Cancer 2°02′ · MC Aries 5°36′ · Sun Aries 28°11′ · Moon Leo 14°54′"
    >
      <OriasAstrologyChart
        ascendant={92.03}
        midheaven={5.6}
        placements={placements}
        showAspects
        showHouses
        size={460}
      />
    </OriasAstrologyWheelFrame>
  );
}`,
  },
] as const;

export function WheelFrame() {
  const [selectedPlanetId, setSelectedPlanetId] = useState<OriasAstrologyPlanetId | null>(null);
  const [exported, setExported] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="astrology-component-wheel-frame">
      <OriasPlaygroundCard
        title="01. Wheel Frame"
        padding="lg"
        testId="astrology-wheel-frame-playground"
      >
        <div className="max-w-2xl mx-auto">
          <OriasAstrologyWheelFrame
            title="Natal Wheel"
            badgeLabel="Placidus · Tropical"
            action={
              <OriasButton
                variant={exported ? 'ice' : 'outline'}
                size="sm"
                iconId="download"
                onClick={() => {
                  setExported(true);
                  window.setTimeout(() => setExported(false), 1600);
                }}
              >
                <span>{exported ? 'Saved PNG' : 'PNG'}</span>
              </OriasButton>
            }
            footer={
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span translate="no" className="notranslate font-bold text-[#3B1D96]">
                  ASC Cancer 2°02′ · MC Aries 5°36′
                </span>
                <span translate="no" className="notranslate text-[#6E678A]">
                  Sun Aries 28°11′ · Moon Leo 14°54′
                </span>
              </div>
            }
          >
            <OriasAstrologyChart
              placements={BAYU_NATAL_PLACEMENTS}
              ascendant={92.03}
              midheaven={5.6}
              showAspects
              showHouses
              selectedPlanetId={selectedPlanetId}
              onSelectPlanet={(pl) => setSelectedPlanetId(pl ? pl.id : null)}
              size={460}
              className="w-full"
            />
          </OriasAstrologyWheelFrame>
        </div>
      </OriasPlaygroundCard>

      <CodeBlock tabs={WHEEL_FRAME_CODE} />
    </div>
  );
}
