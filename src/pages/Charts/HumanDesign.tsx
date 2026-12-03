import { useMemo, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  ORIAS_HD_PLANETS,
  OriasButton,
  OriasHumanDesignChart,
  OriasPlaygroundCard,
  OriasTabs,
  computeHumanDesignChart,
  type OriasHdActivation,
  type OriasHdSelection,
  type OriasHdVariables,
} from '@orias/ui';

type HdPresetId = 'mg' | 'generator' | 'projector' | 'manifestor' | 'reflector';

interface HdPresetConfig {
  id: HdPresetId;
  label: string;
  caption: string;
  variables: OriasHdVariables;
  design: readonly OriasHdActivation[];
  personality: readonly OriasHdActivation[];
}

const HD_PRESETS: Record<HdPresetId, HdPresetConfig> = {
  mg: {
    id: 'mg',
    label: 'Manifesting Gen',
    caption: 'Manifesting Generator 3/5 · Kanal Karisma (20–34) & Komunitas (40–37)',
    variables: { digestion: 'left', environment: 'right', perspective: 'right', motivation: 'left' },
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
    ],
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
    ],
  },
  generator: {
    id: 'generator',
    label: 'Generator',
    caption: 'Generator 2/4 · Otoritas Sakral dengan Split Definition (Head–Ajna & G–Sacral–Root)',
    variables: { digestion: 'right', environment: 'left', perspective: 'left', motivation: 'right' },
    design: [
      { planet: 'sun', gate: 2, line: 4 },
      { planet: 'earth', gate: 14, line: 4 },
      { planet: 'north-node', gate: 5, line: 1 },
      { planet: 'south-node', gate: 35, line: 1 },
      { planet: 'moon', gate: 42, line: 6 },
      { planet: 'mercury', gate: 64, line: 3 },
      { planet: 'venus', gate: 29, line: 5 },
      { planet: 'mars', gate: 53, line: 2 },
      { planet: 'jupiter', gate: 15, line: 4 },
      { planet: 'saturn', gate: 9, line: 1 },
      { planet: 'uranus', gate: 47, line: 6 },
      { planet: 'neptune', gate: 52, line: 3 },
      { planet: 'pluto', gate: 32, line: 2 },
    ],
    personality: [
      { planet: 'sun', gate: 14, line: 2 },
      { planet: 'earth', gate: 8, line: 2 },
      { planet: 'north-node', gate: 46, line: 5 },
      { planet: 'south-node', gate: 25, line: 5 },
      { planet: 'moon', gate: 63, line: 4 },
      { planet: 'mercury', gate: 4, line: 1 },
      { planet: 'venus', gate: 27, line: 3 },
      { planet: 'mars', gate: 3, line: 6 },
      { planet: 'jupiter', gate: 60, line: 2 },
      { planet: 'saturn', gate: 17, line: 5 },
      { planet: 'uranus', gate: 19, line: 1 },
      { planet: 'neptune', gate: 58, line: 4 },
      { planet: 'pluto', gate: 38, line: 3 },
    ],
  },
  projector: {
    id: 'projector',
    label: 'Projector',
    caption: 'Splenic Projector 4/6 · Intuisi Tajam (16–48), Kepemimpinan (31–7) & Penataan (43–23)',
    variables: { digestion: 'left', environment: 'left', perspective: 'right', motivation: 'right' },
    design: [
      { planet: 'sun', gate: 48, line: 6 },
      { planet: 'earth', gate: 16, line: 6 },
      { planet: 'north-node', gate: 7, line: 3 },
      { planet: 'south-node', gate: 13, line: 3 },
      { planet: 'moon', gate: 43, line: 2 },
      { planet: 'mercury', gate: 23, line: 5 },
      { planet: 'venus', gate: 11, line: 4 },
      { planet: 'mars', gate: 57, line: 1 },
      { planet: 'jupiter', gate: 33, line: 6 },
      { planet: 'saturn', gate: 18, line: 2 },
      { planet: 'uranus', gate: 62, line: 4 },
      { planet: 'neptune', gate: 64, line: 1 },
      { planet: 'pluto', gate: 32, line: 5 },
    ],
    personality: [
      { planet: 'sun', gate: 31, line: 4 },
      { planet: 'earth', gate: 41, line: 4 },
      { planet: 'north-node', gate: 56, line: 1 },
      { planet: 'south-node', gate: 60, line: 1 },
      { planet: 'moon', gate: 10, line: 3 },
      { planet: 'mercury', gate: 17, line: 6 },
      { planet: 'venus', gate: 1, line: 2 },
      { planet: 'mars', gate: 26, line: 5 },
      { planet: 'jupiter', gate: 48, line: 4 },
      { planet: 'saturn', gate: 22, line: 3 },
      { planet: 'uranus', gate: 47, line: 2 },
      { planet: 'neptune', gate: 25, line: 6 },
      { planet: 'pluto', gate: 52, line: 1 },
    ],
  },
  manifestor: {
    id: 'manifestor',
    label: 'Manifestor',
    caption: 'Emotional Manifestor 5/1 · Jalur Otoritas Material (45–21) & Keterbukaan (12–22)',
    variables: { digestion: 'right', environment: 'right', perspective: 'left', motivation: 'left' },
    design: [
      { planet: 'sun', gate: 21, line: 1 },
      { planet: 'earth', gate: 45, line: 1 },
      { planet: 'north-node', gate: 22, line: 4 },
      { planet: 'south-node', gate: 47, line: 4 },
      { planet: 'moon', gate: 36, line: 6 },
      { planet: 'mercury', gate: 35, line: 3 },
      { planet: 'venus', gate: 12, line: 2 },
      { planet: 'mars', gate: 40, line: 5 },
      { planet: 'jupiter', gate: 37, line: 1 },
      { planet: 'saturn', gate: 26, line: 4 },
      { planet: 'uranus', gate: 61, line: 2 },
      { planet: 'neptune', gate: 30, line: 6 },
      { planet: 'pluto', gate: 38, line: 3 },
    ],
    personality: [
      { planet: 'sun', gate: 45, line: 5 },
      { planet: 'earth', gate: 26, line: 5 },
      { planet: 'north-node', gate: 12, line: 2 },
      { planet: 'south-node', gate: 11, line: 2 },
      { planet: 'moon', gate: 51, line: 4 },
      { planet: 'mercury', gate: 23, line: 1 },
      { planet: 'venus', gate: 49, line: 6 },
      { planet: 'mars', gate: 35, line: 3 },
      { planet: 'jupiter', gate: 55, line: 5 },
      { planet: 'saturn', gate: 39, line: 2 },
      { planet: 'uranus', gate: 19, line: 4 },
      { planet: 'neptune', gate: 44, line: 1 },
      { planet: 'pluto', gate: 58, line: 6 },
    ],
  },
  reflector: {
    id: 'reflector',
    label: 'Reflector',
    caption: 'Lunar Reflector 6/2 · Seluruh 9 Pusat Energi Terbuka, Cermin Jernih Lingkungan',
    variables: { digestion: 'right', environment: 'right', perspective: 'right', motivation: 'right' },
    design: [
      { planet: 'sun', gate: 64, line: 2 },
      { planet: 'earth', gate: 63, line: 2 },
      { planet: 'north-node', gate: 17, line: 5 },
      { planet: 'south-node', gate: 18, line: 5 },
      { planet: 'moon', gate: 31, line: 1 },
      { planet: 'mercury', gate: 33, line: 4 },
      { planet: 'venus', gate: 15, line: 6 },
      { planet: 'mars', gate: 25, line: 3 },
      { planet: 'jupiter', gate: 42, line: 2 },
      { planet: 'saturn', gate: 3, line: 5 },
      { planet: 'uranus', gate: 49, line: 1 },
      { planet: 'neptune', gate: 55, line: 4 },
      { planet: 'pluto', gate: 32, line: 6 },
    ],
    personality: [
      { planet: 'sun', gate: 1, line: 6 },
      { planet: 'earth', gate: 2, line: 6 },
      { planet: 'north-node', gate: 11, line: 3 },
      { planet: 'south-node', gate: 12, line: 3 },
      { planet: 'moon', gate: 16, line: 2 },
      { planet: 'mercury', gate: 35, line: 5 },
      { planet: 'venus', gate: 21, line: 1 },
      { planet: 'mars', gate: 27, line: 4 },
      { planet: 'jupiter', gate: 9, line: 6 },
      { planet: 'saturn', gate: 30, line: 2 },
      { planet: 'uranus', gate: 28, line: 3 },
      { planet: 'neptune', gate: 59, line: 5 },
      { planet: 'pluto', gate: 61, line: 1 },
    ],
  },
};

const PRESET_TABS: readonly { id: HdPresetId; label: string }[] = [
  { id: 'mg', label: 'Manifesting Gen' },
  { id: 'generator', label: 'Generator' },
  { id: 'projector', label: 'Projector' },
  { id: 'manifestor', label: 'Manifestor' },
  { id: 'reflector', label: 'Reflector' },
];

const HD_CODE_TABS = [
  {
    id: 'component',
    label: 'OriasHumanDesignChart',
    title: 'OriasHumanDesignChart.tsx — BodyGraph 9 Pusat, 36 Kanal & 64 Gate',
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

export function MyBodyGraph() {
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
    title: 'humanDesignUtils.ts — Hitung Tipe, Otoritas, Profil & Definisi Otomatis',
    code: `import { computeHumanDesignChart } from '@bayuharlanpriangga/orias-ui';

const chart = computeHumanDesignChart(designActivations, personalityActivations);

console.log(chart.type);             // 'Manifesting Generator' | 'Generator' | 'Projector' | 'Manifestor' | 'Reflector'
console.log(chart.authorityLabel);   // 'Emosional (Pleksus Surya)' | 'Sakral (Respons Perut)' | ...
console.log(chart.profile);          // '3/5'
console.log(chart.definition);       // 'Single Definition' | 'Split Definition' | ...
console.log(chart.definedChannels);  // Daftar kanal terdefinisi penuh`,
  },
] as const;

export function HumanDesign() {
  const [presetId, setPresetId] = useState<HdPresetId>('mg');
  const [customChart, setCustomChart] = useState<{
    variables: OriasHdVariables;
    design: OriasHdActivation[];
    personality: OriasHdActivation[];
  } | null>(null);
  const [showPlanetColumns, setShowPlanetColumns] = useState(true);
  const [showInactiveGates, setShowInactiveGates] = useState(true);
  const [showVariables, setShowVariables] = useState(true);
  const [selection, setSelection] = useState<OriasHdSelection>(null);

  const activePreset = HD_PRESETS[presetId];
  const designActivations = customChart ? customChart.design : activePreset.design;
  const personalityActivations = customChart ? customChart.personality : activePreset.personality;
  const variables = customChart ? customChart.variables : activePreset.variables;

  const computed = useMemo(
    () => computeHumanDesignChart(designActivations, personalityActivations),
    [designActivations, personalityActivations]
  );

  const handleSelectPreset = (next: HdPresetId) => {
    setPresetId(next);
    setCustomChart(null);
    setSelection(null);
  };

  const handleRandomize = () => {
    const pickDir = () => (Math.random() < 0.5 ? 'left' : 'right') as 'left' | 'right';
    const makeColumn = (): OriasHdActivation[] =>
      ORIAS_HD_PLANETS.map((p) => ({
        planet: p.id,
        gate: Math.floor(Math.random() * 64) + 1,
        line: Math.floor(Math.random() * 6) + 1,
      }));

    setCustomChart({
      variables: {
        digestion: pickDir(),
        environment: pickDir(),
        perspective: pickDir(),
        motivation: pickDir(),
      },
      design: makeColumn(),
      personality: makeColumn(),
    });
    setSelection(null);
  };

  return (
    <div className="space-y-10 pb-12" data-testid="charts-subpage-human-design">
      <OriasPlaygroundCard
        title="01. Human Design"
        testId="charts-human-design-playground"
        padding="lg"
        headerAction={
          <OriasButton
            variant="citrine"
            size="sm"
            iconId="spark-magic"
            data-testid="hd-randomize-btn"
            onClick={handleRandomize}
          >
            <span>Acak Simulasi</span>
          </OriasButton>
        }
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-3 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold text-[#545A6E]">
                Preset:
              </span>
              <OriasTabs<HdPresetId>
                ariaLabel="Pilih preset tipe Human Design"
                value={presetId}
                onChange={handleSelectPreset}
                size="xs"
                tabs={PRESET_TABS}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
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
          </div>
        }
        footer={
          customChart
            ? `Mode simulasi acak aktif · ${computed.type} (${computed.profile}) — ${computed.definedCenters.size}/9 pusat terdefinisi.`
            : activePreset.caption
        }
      >
        <OriasHumanDesignChart
          designActivations={designActivations}
          personalityActivations={personalityActivations}
          variables={variables}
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
          Spesifikasi Kode Human Design
        </h2>
        <CodeBlock tabs={HD_CODE_TABS} />
      </section>
    </div>
  );
}
