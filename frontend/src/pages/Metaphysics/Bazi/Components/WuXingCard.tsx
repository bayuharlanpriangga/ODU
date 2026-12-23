import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasBaziWuXingCard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasBaziWuXingItem,
} from '@orias/ui';

const SAMPLE_WU_XING: readonly OriasBaziWuXingItem[] = [
  { element: 'wood', percent: 24, tenGodGroup: 'Output', status: 'favorable' },
  { element: 'fire', percent: 7, tenGodGroup: 'Wealth', status: 'favorable' },
  { element: 'earth', percent: 22, tenGodGroup: 'Power', status: 'neutral' },
  { element: 'metal', percent: 43, tenGodGroup: 'Resource', status: 'unfavorable' },
  { element: 'water', percent: 4, tenGodGroup: 'Companion', status: 'unfavorable' },
];

const WU_XING_CODE = [
  {
    id: 'usage',
    label: 'OriasBaziWuXingCard',
    title: 'WuXingCard.tsx — OriasBaziWuXingCard',
    code: `import { OriasBaziWuXingCard } from '@bayuharlanpriangga/orias-ui';

export function FiveElementsPentagon() {
  return (
    <OriasBaziWuXingCard
      dayMasterElement="water"
      elements={[
        { element: 'wood', percent: 24, tenGodGroup: 'Output', status: 'favorable' },
        { element: 'fire', percent: 7, tenGodGroup: 'Wealth', status: 'favorable' },
        { element: 'earth', percent: 22, tenGodGroup: 'Power', status: 'neutral' },
        { element: 'metal', percent: 43, tenGodGroup: 'Resource', status: 'unfavorable' },
        { element: 'water', percent: 4, tenGodGroup: 'Companion', status: 'unfavorable' },
      ]}
    />
  );
}`,
  },
] as const;

export function WuXingCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="bazi-component-wuxing-card">
      <OriasInterpretationProvider
        system="bazi"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Wu Xing Card"
          padding="lg"
          overflowVisible
          testId="bazi-wuxing-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasBaziWuXingCard dayMasterElement="water" elements={SAMPLE_WU_XING} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={WU_XING_CODE} />
    </div>
  );
}
