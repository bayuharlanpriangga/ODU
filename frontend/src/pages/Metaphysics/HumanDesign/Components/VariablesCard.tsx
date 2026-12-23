import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasHumanDesignVariablesCard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasHumanDesignVariableEntry,
} from '@orias/ui';

const SAMPLE_VARIABLES: readonly OriasHumanDesignVariableEntry[] = [
  {
    id: 'environment',
    label: 'Lingkungan',
    value: 'Internal Markets',
    meta: 'Color 2 · Observed (Left)',
    direction: 'left',
    stream: 'design',
  },
  {
    id: 'motivation',
    label: 'Motivasi',
    value: 'Innocence',
    meta: 'Receptive · Transference: Desire',
    direction: 'right',
    stream: 'personality',
  },
  {
    id: 'perspective',
    label: 'Perspektif',
    value: 'Survival',
    meta: 'Peripheral · Distraction: Wanting',
    direction: 'right',
    stream: 'personality',
  },
  {
    id: 'digestion',
    label: 'Pencernaan',
    value: 'Hunter (Consecutive)',
    meta: 'Color 1 · Active Brain',
    direction: 'left',
    stream: 'design',
  },
  {
    id: 'cognition',
    label: 'Kognisi',
    value: 'Outer Vision (Observation)',
    meta: 'Tone 3 · Kepekaan visual terhadap detail sekitar',
    stream: 'design',
  },
  {
    id: 'mind',
    label: 'Pikiran',
    value: 'Judgment',
    meta: 'Tone 5 · Evaluasi pola & nilai praktis',
    stream: 'personality',
  },
  {
    id: 'archetype',
    label: 'Arketipe',
    value: 'Janus (Initiation)',
    meta: 'The Fertility of Mind · Gates 42, 3, 27, 24',
    stream: 'personality',
  },
  {
    id: 'sleep',
    label: 'Tidur Ideal',
    value: 'Habiskan Energi Sebelum Tidur',
    meta: 'Defined Sacral · Gunakan energi harian hingga lelah alami agar tidur nyenyak',
    stream: 'design',
  },
];

const VARIABLES_CODE = [
  {
    id: 'usage',
    label: 'OriasHumanDesignVariablesCard',
    title: 'VariablesCard.tsx — OriasHumanDesignVariablesCard',
    code: `import { OriasHumanDesignVariablesCard } from '@bayuharlanpriangga/orias-ui';

export function CognitionVariables() {
  return (
    <OriasHumanDesignVariablesCard
      title="Cognition & Variables"
      variableCode="PLL · DRR"
      entries={[
        { id: 'environment', label: 'Lingkungan', value: 'Internal Markets', meta: 'Color 2 · Observed (Left)', direction: 'left', stream: 'design' },
        { id: 'motivation', label: 'Motivasi', value: 'Innocence', meta: 'Receptive · Transference: Desire', direction: 'right', stream: 'personality' },
      ]}
    />
  );
}`,
  },
] as const;

export function VariablesCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="hd-component-variables-card">
      <OriasInterpretationProvider
        system="human-design"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Variables Card"
          padding="lg"
          overflowVisible
          testId="hd-variables-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasHumanDesignVariablesCard
            title="Cognition & Variables"
            variableCode="PLL · DRR"
            entries={SAMPLE_VARIABLES}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={VARIABLES_CODE} />
    </div>
  );
}
