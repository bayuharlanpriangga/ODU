import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  OriasTzolkinCastleCard,
  type OriasTzolkinCastleId,
} from '@orias/ui';

const CASTLE_CARD_CODE = [
  {
    id: 'usage',
    label: 'OriasTzolkinCastleCard',
    title: 'CastleCard.tsx — OriasTzolkinCastleCard',
    code: `import { OriasTzolkinCastleCard } from '@bayuharlanpriangga/orias-ui';

export function GalacticCastleCard() {
  return (
    <OriasTzolkinCastleCard
      castleId="red-castle"
      onSelectCastle={(id) => console.log(id)}
    />
  );
}`,
  },
] as const;

export function CastleCard() {
  const [castleId, setCastleId] = useState<OriasTzolkinCastleId>('red-castle');
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="tzolkin-component-castle-card">
      <OriasInterpretationProvider
        system="tzolkin"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Castle Card"
          padding="lg"
          overflowVisible
          testId="tzolkin-castle-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <div className="max-w-xl mx-auto">
            <OriasTzolkinCastleCard castleId={castleId} onSelectCastle={setCastleId} />
          </div>
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={CASTLE_CARD_CODE} />
    </div>
  );
}
