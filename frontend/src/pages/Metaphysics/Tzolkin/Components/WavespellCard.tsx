import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  OriasTzolkinWavespellCard,
} from '@orias/ui';

const WAVESPELL_CODE = [
  {
    id: 'usage',
    label: 'OriasTzolkinWavespellCard',
    title: 'WavespellCard.tsx — OriasTzolkinWavespellCard',
    code: `import { OriasTzolkinWavespellCard } from '@bayuharlanpriangga/orias-ui';

export function WavespellProgress() {
  return (
    <OriasTzolkinWavespellCard
      nawalId="red-dragon"
      currentTone={5}
      onSelectTone={(tone) => console.log('Selected tone', tone)}
    />
  );
}`,
  },
] as const;

export function WavespellCard() {
  const [tone, setTone] = useState(5);
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="tzolkin-component-wavespell-card">
      <OriasInterpretationProvider
        system="tzolkin"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Wavespell Card"
          padding="lg"
          overflowVisible
          testId="tzolkin-wavespell-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasTzolkinWavespellCard
            nawalId="red-dragon"
            currentTone={tone}
            onSelectTone={setTone}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={WAVESPELL_CODE} />
    </div>
  );
}
