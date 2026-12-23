import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasButton,
  OriasHumanDesignChart,
  OriasPlaygroundCard,
  type OriasHdActivation,
  type OriasHdSelection,
  type OriasHdVariables,
} from '@orias/ui';

const DEFAULT_HD_NATAL = {
  caption: 'Manifesting Generator 3/5 · Kanal Karisma (20–34) & Komunitas (40–37)',
  variables: {
    digestion: 'left',
    environment: 'right',
    perspective: 'right',
    motivation: 'left',
  } as OriasHdVariables,
  design: [
    { planet: 'sun', gate: 34, line: 5 },
    { planet: 'earth', gate: 20, line: 5 },
    { planet: 'north-node', gate: 10, line: 2 },
    { planet: 'south-node', gate: 15, line: 2 },
    { planet: 'moon', gate: 40, line: 4 },
    { planet: 'mercury', gate: 57, line: 3 },
    { planet: 'venus', gate: 6, line: 1 },
    { planet: 'mars', gate: 42, line: 6 },
    { planet: 'jupiter', gate: 1, line: 2 },
    { planet: 'saturn', gate: 53, line: 4 },
    { planet: 'uranus', gate: 64, line: 5 },
    { planet: 'neptune', gate: 41, line: 1 },
    { planet: 'pluto', gate: 38, line: 3 },
  ] as readonly OriasHdActivation[],
  personality: [
    { planet: 'sun', gate: 34, line: 3 },
    { planet: 'earth', gate: 37, line: 3 },
    { planet: 'north-node', gate: 8, line: 6 },
    { planet: 'south-node', gate: 14, line: 6 },
    { planet: 'moon', gate: 59, line: 2 },
    { planet: 'mercury', gate: 23, line: 5 },
    { planet: 'venus', gate: 25, line: 4 },
    { planet: 'mars', gate: 3, line: 1 },
    { planet: 'jupiter', gate: 24, line: 3 },
    { planet: 'saturn', gate: 50, line: 2 },
    { planet: 'uranus', gate: 19, line: 6 },
    { planet: 'neptune', gate: 60, line: 4 },
    { planet: 'pluto', gate: 58, line: 2 },
  ] as readonly OriasHdActivation[],
};

const HD_NATAL_CODE_TABS = [
  {
    id: 'component',
    label: 'OriasHumanDesignChart',
    title: 'NatalBodyGraph.tsx — BodyGraph 9 Pusat, 36 Kanal & 64 Gate',
    code: `import { OriasHumanDesignChart, type OriasHdActivation } from '@bayuharlanpriangga/orias-ui';

const design: OriasHdActivation[] = [
  { planet: 'sun', gate: 34, line: 5 },
  { planet: 'earth', gate: 20, line: 5 },
  { planet: 'moon', gate: 40, line: 4 },
];

const personality: OriasHdActivation[] = [
  { planet: 'sun', gate: 34, line: 3 },
  { planet: 'earth', gate: 37, line: 3 },
  { planet: 'moon', gate: 59, line: 2 },
];

export function NatalBodyGraph() {
  return (
    <OriasHumanDesignChart
      designActivations={design}
      personalityActivations={personality}
      showPlanetColumns
      showVariables
      showInactiveGates
    />
  );
}`,
  },
  {
    id: 'engine',
    label: 'Engine Kalkulasi',
    title: 'humanDesignMath.ts — Hitung Tipe, Otoritas, Profil & Definisi Otomatis',
    code: `import { computeHumanDesignChart } from '@bayuharlanpriangga/orias-ui';

const chart = computeHumanDesignChart(designActivations, personalityActivations);

console.log(chart.type);             // 'Manifesting Generator' | 'Generator' | 'Projector' | 'Manifestor' | 'Reflector'
console.log(chart.authorityLabel);   // 'Emosional (Pleksus Surya)' | 'Sakral (Respons Perut)' | ...
console.log(chart.profile);          // '3/5'
console.log(chart.definition);       // 'Single Definition' | 'Split Definition' | ...
console.log(chart.definedChannels);  // Daftar kanal terdefinisi penuh`,
  },
] as const;

export function Natal() {
  const [showPlanetColumns, setShowPlanetColumns] = useState(true);
  const [showInactiveGates, setShowInactiveGates] = useState(true);
  const [showVariables, setShowVariables] = useState(true);
  const [selection, setSelection] = useState<OriasHdSelection>(null);

  return (
    <div className="space-y-10 pb-12" data-testid="charts-subpage-hd-natal">
      <OriasPlaygroundCard
        title="01. Natal Human Design"
        testId="charts-human-design-playground"
        padding="lg"
        toolbar={
          <div className="flex flex-wrap items-center justify-end gap-2 w-full">
            <OriasButton
              variant={showPlanetColumns ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setShowPlanetColumns((v) => !v)}
            >
              <span>{showPlanetColumns ? 'Planet: Aktif' : 'Planet: Sembunyi'}</span>
            </OriasButton>
            <OriasButton
              variant={showInactiveGates ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setShowInactiveGates((v) => !v)}
            >
              <span>{showInactiveGates ? '64 Gate: Semua' : '64 Gate: Aktif'}</span>
            </OriasButton>
            <OriasButton
              variant={showVariables ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setShowVariables((v) => !v)}
            >
              <span>{showVariables ? 'Variabel: Aktif' : 'Variabel: Off'}</span>
            </OriasButton>
          </div>
        }
        footer={DEFAULT_HD_NATAL.caption}
      >
        <OriasHumanDesignChart
          designActivations={DEFAULT_HD_NATAL.design}
          personalityActivations={DEFAULT_HD_NATAL.personality}
          variables={DEFAULT_HD_NATAL.variables}
          showPlanetColumns={showPlanetColumns}
          showInactiveGates={showInactiveGates}
          showVariables={showVariables}
          selection={selection}
          onSelectionChange={setSelection}
          testId="demo-human-design-chart"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Natal Human Design
        </h2>
        <CodeBlock tabs={HD_NATAL_CODE_TABS} />
      </section>
    </div>
  );
}
