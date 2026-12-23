import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  OriasTzolkinKinCard,
} from '@orias/ui';

const KIN_CARD_CODE = [
  {
    id: 'usage',
    label: 'OriasTzolkinKinCard',
    title: 'KinCard.tsx — OriasTzolkinKinCard',
    code: `import { OriasTzolkinKinCard } from '@bayuharlanpriangga/orias-ui';

export function GalacticSignatureCard() {
  return (
    <OriasTzolkinKinCard
      kin={5}
      tone={5}
      nawalId="red-serpent"
      title="Red Overtone Serpent"
      affirmation="I harmonize in order to surviving, modeling instinct. I seal the output of life force with the overtone tone of empower."
      actionLabel="Surviving"
      powerLabel="Life Force"
      essenceLabel="Instinct"
    />
  );
}`,
  },
  {
    id: 'inspection',
    label: 'Magic Inspection Modal',
    title: 'TzolkinInspection.tsx — OriasInterpretationProvider + OriasInterpretationTzolkinModal',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasTzolkinKinCard,
} from '@bayuharlanpriangga/orias-ui';

export function InspectableTzolkin() {
  return (
    <OriasInterpretationProvider system="tzolkin" auraTone="prism" allowDirectOpen={false}>
      <OriasInterpretationButton size={48} />
      <OriasTzolkinKinCard kin={5} tone={5} nawalId="red-serpent" />
    </OriasInterpretationProvider>
  );
}`,
  },
] as const;

export function KinCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="tzolkin-component-kin-card">
      <OriasInterpretationProvider
        system="tzolkin"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Kin Card"
          padding="lg"
          overflowVisible
          testId="tzolkin-kin-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <div className="max-w-2xl mx-auto">
            <OriasTzolkinKinCard
              kin={5}
              tone={5}
              nawalId="red-serpent"
              title="Red Overtone Serpent"
              affirmation="I harmonize in order to surviving, modeling instinct. I seal the output of life force with the overtone tone of empower."
              actionLabel="Surviving"
              powerLabel="Life Force"
              essenceLabel="Instinct"
            />
          </div>
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={KIN_CARD_CODE} />
    </div>
  );
}
