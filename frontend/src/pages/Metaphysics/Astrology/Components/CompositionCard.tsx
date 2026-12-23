import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasAstrologyCompositionCard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
} from '@orias/ui';

const COMPOSITION_CODE = [
  {
    id: 'usage',
    label: 'OriasAstrologyCompositionCard',
    title: 'CompositionCard.tsx — OriasAstrologyCompositionCard',
    code: `import { OriasAstrologyCompositionCard } from '@bayuharlanpriangga/orias-ui';

export function ChartComposition() {
  return (
    <OriasAstrologyCompositionCard
      title="Komposisi"
      elements={{ fire: 4, earth: 1, air: 3, water: 2 }}
      modalities={{ cardinal: 4, fixed: 4, mutable: 2 }}
    />
  );
}`,
  },
] as const;

export function CompositionCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="astrology-component-composition-card">
      <OriasInterpretationProvider
        system="astrology"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Composition Card"
          padding="lg"
          overflowVisible
          testId="astrology-composition-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <div className="max-w-xl mx-auto">
            <OriasAstrologyCompositionCard
              title="Komposisi"
              elements={{ fire: 4, earth: 1, air: 3, water: 2 }}
              modalities={{ cardinal: 4, fixed: 4, mutable: 2 }}
            />
          </div>
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={COMPOSITION_CODE} />
    </div>
  );
}
