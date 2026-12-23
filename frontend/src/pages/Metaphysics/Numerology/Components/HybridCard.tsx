import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasNumerologyHybridCard,
  OriasPlaygroundCard,
  type OriasNumerologyHybridEntry,
} from '@orias/ui';

const SAMPLE_HYBRID: readonly OriasNumerologyHybridEntry[] = [
  {
    id: 'maturity',
    title: 'Maturity',
    notation: '7',
    formula: 'Life Path + Expression',
    description:
      'Arah kematangan sejati di paruh kedua hidup—menyatukan jalan takdir dengan bakat nama.',
  },
  {
    id: 'bridge',
    title: 'Life Path / Expression Bridge',
    notation: '3',
    formula: '|Life Path − Expression|',
    description:
      'Jembatan penyelarasan antara tujuan jiwa dan cara berkarya di dunia nyata.',
  },
  {
    id: 'rational-thought',
    title: 'Rational Thought',
    notation: '13/4',
    formula: 'First Name + Birth Day',
    description:
      'Pola pikir logis dan cara mengambil keputusan terstruktur saat menghadapi tantangan.',
  },
];

const HYBRID_CODE = [
  {
    id: 'usage',
    label: 'OriasNumerologyHybridCard',
    title: 'HybridCard.tsx — OriasNumerologyHybridCard',
    code: `import { OriasNumerologyHybridCard } from '@bayuharlanpriangga/orias-ui';

export function HybridSynthesis() {
  return <OriasNumerologyHybridCard items={hybridItems} />;
}`,
  },
] as const;

export function HybridCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="numerology-component-hybrid-card">
      <OriasInterpretationProvider
        system="numerology"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Hybrid Synthesis"
          padding="lg"
          overflowVisible
          testId="numerology-hybrid-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasNumerologyHybridCard items={SAMPLE_HYBRID} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={HYBRID_CODE} />
    </div>
  );
}
