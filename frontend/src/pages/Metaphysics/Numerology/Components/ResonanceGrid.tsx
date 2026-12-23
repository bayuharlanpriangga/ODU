import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasNumerologyResonanceGrid,
  OriasPlaygroundCard,
  type OriasNumerologyResonanceEntry,
} from '@orias/ui';

const SAMPLE_RESONANCE: readonly OriasNumerologyResonanceEntry[] = [
  { number: '1', percentage: 6.5, count: 2 },
  { number: '2', percentage: 32.5, count: 7 },
  { number: '3', percentage: 2.1, count: 1 },
  { number: '4', percentage: 9.3, count: 3 },
  { number: '5', percentage: 14.9, count: 2 },
  { number: '6', percentage: 8.8, count: 2 },
  { number: '7', percentage: 9.8, count: 4 },
  { number: '8', percentage: 9.8, count: 2 },
  { number: '9', percentage: 9.8, count: 2 },
];

const RESONANCE_CODE = [
  {
    id: 'usage',
    label: 'OriasNumerologyResonanceGrid',
    title: 'ResonanceGrid.tsx — OriasNumerologyResonanceGrid',
    code: `import { OriasNumerologyResonanceGrid } from '@bayuharlanpriangga/orias-ui';

export function NumberDistribution() {
  return (
    <OriasNumerologyResonanceGrid
      entries={resonanceEntries}
      dominantNumber="2"
    />
  );
}`,
  },
] as const;

export function ResonanceGrid() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="numerology-component-resonance-grid">
      <OriasInterpretationProvider
        system="numerology"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Resonance Grid"
          padding="lg"
          overflowVisible
          testId="numerology-resonance-grid-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasNumerologyResonanceGrid
            entries={SAMPLE_RESONANCE}
            dominantNumber="2"
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={RESONANCE_CODE} />
    </div>
  );
}
