import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasNumerologyCyclesTimeline,
  OriasPlaygroundCard,
  type OriasNumerologyBirthCoreStat,
  type OriasNumerologyLifeCycle,
  type OriasNumerologyPinnacleChallengePair,
} from '@orias/ui';

const CORE_STATS: readonly OriasNumerologyBirthCoreStat[] = [
  { id: 'life-path', label: 'Life Path', value: '20/2', caption: 'Poros Utama' },
  { id: 'birth-day', label: 'Birth Day', value: '18/9', caption: 'Bakat Bawaan' },
  { id: 'karmic-debt', label: 'Karmic Debt', value: 0, caption: 'Dari Tanggal Lahir' },
  { id: 'personal-year', label: 'Personal Year', value: 5, caption: 'Tahun 2026' },
];

const LIFE_CYCLES: readonly OriasNumerologyLifeCycle[] = [
  { id: 'cycle-1', label: 'First Cycle', ageRange: 'Age 0–25', number: 4, isCurrent: true },
  { id: 'cycle-2', label: 'Second Cycle', ageRange: 'Age 26–52', number: 9 },
  { id: 'cycle-3', label: 'Third Cycle', ageRange: 'Age 53+', number: 7 },
];

const PINNACLE_CHALLENGES: readonly OriasNumerologyPinnacleChallengePair[] = [
  {
    id: 'stage-1',
    stageLabel: 'First Stage',
    ageRange: 'Age 0–34',
    pinnacle: 4,
    challenge: 5,
    isCurrent: true,
  },
  {
    id: 'stage-2',
    stageLabel: 'Second Stage',
    ageRange: 'Age 35–43',
    pinnacle: 7,
    challenge: 2,
  },
  {
    id: 'stage-3',
    stageLabel: 'Third Stage',
    ageRange: 'Age 44–52',
    pinnacle: 11,
    challenge: 7,
  },
  {
    id: 'stage-4',
    stageLabel: 'Fourth Stage',
    ageRange: 'Age 53+',
    pinnacle: 11,
    challenge: 2,
  },
];

const CYCLES_CODE = [
  {
    id: 'usage',
    label: 'OriasNumerologyCyclesTimeline',
    title: 'CyclesTimeline.tsx — OriasNumerologyCyclesTimeline',
    code: `import { OriasNumerologyCyclesTimeline } from '@bayuharlanpriangga/orias-ui';

export function BirthCycles() {
  return (
    <OriasNumerologyCyclesTimeline
      coreStats={coreStats}
      lifeCycles={lifeCycles}
      pinnacleChallenges={pinnacleChallenges}
    />
  );
}`,
  },
] as const;

export function CyclesTimeline() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="numerology-component-cycles-timeline">
      <OriasInterpretationProvider
        system="numerology"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Cycles Timeline"
          padding="lg"
          overflowVisible
          testId="numerology-cycles-timeline-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasNumerologyCyclesTimeline
            coreStats={CORE_STATS}
            lifeCycles={LIFE_CYCLES}
            pinnacleChallenges={PINNACLE_CHALLENGES}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={CYCLES_CODE} />
    </div>
  );
}
