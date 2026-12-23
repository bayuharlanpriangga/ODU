import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasNumerologyNameBlueprint,
  OriasPlaygroundCard,
  type OriasNumerologyNamePair,
  type OriasNumerologyNameSigil,
} from '@orias/ui';

const NAME_PAIRS: readonly OriasNumerologyNamePair[] = [
  {
    id: 'expression',
    primaryLabel: 'Expression',
    primaryValue: '14/5',
    secondaryLabel: 'Minor Expression',
    secondaryValue: 5,
    note: 'Total seluruh huruf nama lengkap',
  },
  {
    id: 'hearts-desire',
    primaryLabel: "Heart's Desire",
    primaryValue: '17/8',
    secondaryLabel: "Minor Heart's Desire",
    secondaryValue: '15/6',
    note: 'Getaran huruf vokal (Soul Urge)',
  },
  {
    id: 'personality',
    primaryLabel: 'Personality',
    primaryValue: '24/6',
    secondaryLabel: "Heart's Desire / Personality Bridge",
    secondaryValue: 2,
    note: 'Getaran konsonan & kesan luar',
  },
];

const NAME_SIGILS: readonly OriasNumerologyNameSigil[] = [
  {
    id: 'balance',
    label: 'Balance',
    value: '17/8',
    kind: 'number',
    caption: 'Respon saat menghadapi tekanan',
  },
  {
    id: 'cornerstone',
    label: 'Cornerstone',
    value: 'B',
    kind: 'letter',
    caption: 'Huruf pembuka nama depan',
  },
  {
    id: 'subconscious-self',
    label: 'Subconscious Self',
    value: 7,
    kind: 'number',
    caption: 'Kepercayaan diri bawah sadar',
  },
  {
    id: 'karmic-lessons',
    label: 'Karmic Lessons',
    value: '4, 6',
    kind: 'chips',
    chips: [4, 6],
    caption: 'Angka yang belum hadir di nama',
  },
];

const NAME_BLUEPRINT_CODE = [
  {
    id: 'usage',
    label: 'OriasNumerologyNameBlueprint',
    title: 'NameBlueprint.tsx — OriasNumerologyNameBlueprint',
    code: `import { OriasNumerologyNameBlueprint } from '@bayuharlanpriangga/orias-ui';

export function NameAlchemy() {
  return (
    <OriasNumerologyNameBlueprint
      pairs={namePairs}
      sigils={nameSigils}
      karmicDebtNote="Expression 14/5"
    />
  );
}`,
  },
] as const;

export function NameBlueprint() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="numerology-component-name-blueprint">
      <OriasInterpretationProvider
        system="numerology"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Name Blueprint"
          padding="lg"
          overflowVisible
          testId="numerology-name-blueprint-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasNumerologyNameBlueprint
            pairs={NAME_PAIRS}
            sigils={NAME_SIGILS}
            karmicDebtNote="Expression 14/5"
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={NAME_BLUEPRINT_CODE} />
    </div>
  );
}
