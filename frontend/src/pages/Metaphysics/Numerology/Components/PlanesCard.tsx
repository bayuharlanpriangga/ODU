import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasNumerologyPlanesCard,
  OriasPlaygroundCard,
  type OriasNumerologyPlaneEntry,
} from '@orias/ui';

const SAMPLE_PLANES: readonly OriasNumerologyPlaneEntry[] = [
  {
    plane: 'physical',
    notation: '0',
    letters: [],
  },
  {
    plane: 'mental',
    notation: '47/11/2',
    letters: ['A', 'H', 'A', 'L', 'A', 'N', 'P', 'A', 'N', 'G', 'G', 'A'],
  },
  {
    plane: 'emotional',
    notation: '29/11/2',
    letters: ['B', 'R', 'R', 'I'],
  },
  {
    plane: 'intuitive',
    notation: '10/1',
    letters: ['Y', 'U'],
  },
];

const PLANES_CODE = [
  {
    id: 'usage',
    label: 'OriasNumerologyPlanesCard',
    title: 'PlanesCard.tsx — OriasNumerologyPlanesCard',
    code: `import { OriasNumerologyPlanesCard } from '@bayuharlanpriangga/orias-ui';

export function PlanesOfExpression() {
  return <OriasNumerologyPlanesCard planes={planes} />;
}`,
  },
] as const;

export function PlanesCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="numerology-component-planes-card">
      <OriasInterpretationProvider
        system="numerology"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Planes of Expression"
          padding="lg"
          overflowVisible
          testId="numerology-planes-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasNumerologyPlanesCard planes={SAMPLE_PLANES} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={PLANES_CODE} />
    </div>
  );
}
