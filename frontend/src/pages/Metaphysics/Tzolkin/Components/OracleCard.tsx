import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  OriasTzolkinOracleCard,
  type OriasTzolkinOracleEntry,
} from '@orias/ui';

const SAMPLE_ORACLE: readonly OriasTzolkinOracleEntry[] = [
  { role: 'Guide', direction: 'Utara', nawalId: 'red-skywalker' },
  { role: 'Analog', direction: 'Timur', nawalId: 'white-wizard' },
  { role: 'Antipode', direction: 'Barat', nawalId: 'blue-eagle' },
  { role: 'Occult', direction: 'Selatan', nawalId: 'yellow-warrior' },
];

const ORACLE_CODE = [
  {
    id: 'usage',
    label: 'OriasTzolkinOracleCard',
    title: 'OracleCard.tsx — OriasTzolkinOracleCard',
    code: `import { OriasTzolkinOracleCard } from '@bayuharlanpriangga/orias-ui';

export function DestinyOracleBoard() {
  return (
    <OriasTzolkinOracleCard
      title="Oracle"
      entries={[
        { role: 'Guide', direction: 'Utara', nawalId: 'red-skywalker' },
        { role: 'Analog', direction: 'Timur', nawalId: 'white-wizard' },
        { role: 'Antipode', direction: 'Barat', nawalId: 'blue-eagle' },
        { role: 'Occult', direction: 'Selatan', nawalId: 'yellow-warrior' },
      ]}
    />
  );
}`,
  },
] as const;

export function OracleCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="tzolkin-component-oracle-card">
      <OriasInterpretationProvider
        system="tzolkin"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Oracle Card"
          padding="lg"
          overflowVisible
          testId="tzolkin-oracle-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <div className="max-w-2xl mx-auto">
            <OriasTzolkinOracleCard title="Oracle" entries={SAMPLE_ORACLE} />
          </div>
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={ORACLE_CODE} />
    </div>
  );
}
