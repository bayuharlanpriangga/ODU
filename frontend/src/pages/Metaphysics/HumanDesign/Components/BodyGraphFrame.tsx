import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasButton,
  OriasHumanDesignBodyGraphFrame,
  OriasHumanDesignChart,
  OriasPlaygroundCard,
  type OriasHdActivation,
  type OriasHdSelection,
  type OriasHdVariables,
} from '@orias/ui';

const BAYU_HD_VARIABLES: OriasHdVariables = {
  digestion: 'left',
  environment: 'left',
  perspective: 'right',
  motivation: 'right',
};

const BAYU_HD_DESIGN: readonly OriasHdActivation[] = [
  { planet: 'sun', gate: 60, line: 5 },
  { planet: 'earth', gate: 56, line: 5 },
  { planet: 'north-node', gate: 3, line: 2 },
  { planet: 'south-node', gate: 50, line: 2 },
  { planet: 'moon', gate: 20, line: 3 },
  { planet: 'mercury', gate: 38, line: 6 },
  { planet: 'venus', gate: 38, line: 4 },
  { planet: 'mars', gate: 26, line: 1 },
  { planet: 'jupiter', gate: 48, line: 3 },
  { planet: 'saturn', gate: 11, line: 1 },
  { planet: 'uranus', gate: 37, line: 4 },
  { planet: 'neptune', gate: 13, line: 2 },
  { planet: 'pluto', gate: 11, line: 1 },
];

const BAYU_HD_PERSONALITY: readonly OriasHdActivation[] = [
  { planet: 'sun', gate: 3, line: 2 },
  { planet: 'earth', gate: 50, line: 2 },
  { planet: 'north-node', gate: 42, line: 3 },
  { planet: 'south-node', gate: 32, line: 3 },
  { planet: 'moon', gate: 7, line: 2 },
  { planet: 'mercury', gate: 25, line: 6 },
  { planet: 'venus', gate: 27, line: 1 },
  { planet: 'mars', gate: 49, line: 2 },
  { planet: 'jupiter', gate: 48, line: 3 },
  { planet: 'saturn', gate: 57, line: 4 },
  { planet: 'uranus', gate: 55, line: 5 },
  { planet: 'neptune', gate: 13, line: 5 },
  { planet: 'pluto', gate: 11, line: 2 },
];

const BODYGRAPH_FRAME_CODE = [
  {
    id: 'usage',
    label: 'OriasHumanDesignBodyGraphFrame',
    title: 'BodyGraphFrame.tsx — OriasHumanDesignBodyGraphFrame',
    code: `import {
  OriasButton,
  OriasHumanDesignBodyGraphFrame,
  OriasHumanDesignChart,
} from '@bayuharlanpriangga/orias-ui';

export function BodyGraphStage() {
  return (
    <OriasHumanDesignBodyGraphFrame
      title="BodyGraph"
      badgeLabel="Manifesting Generator 2/5"
      action={
        <OriasButton variant="outline" size="sm" iconId="download">
          PNG
        </OriasButton>
      }
    >
      <OriasHumanDesignChart
        designActivations={designActivations}
        personalityActivations={personalityActivations}
        variables={variables}
        showPlanetColumns
        showVariables
      />
    </OriasHumanDesignBodyGraphFrame>
  );
}`,
  },
] as const;

export function BodyGraphFrame() {
  const [selection, setSelection] = useState<OriasHdSelection | null>(null);
  const [exported, setExported] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="hd-component-bodygraph-frame">
      <OriasPlaygroundCard
        title="01. BodyGraph Frame"
        padding="lg"
        testId="hd-bodygraph-frame-playground"
      >
        <OriasHumanDesignBodyGraphFrame
          title="BodyGraph"
          badgeLabel="Manifesting Generator 2/5"
          action={
            <OriasButton
              variant={exported ? 'ice' : 'outline'}
              size="sm"
              iconId="download"
              onClick={() => {
                setExported(true);
                window.setTimeout(() => setExported(false), 1600);
              }}
            >
              <span>{exported ? 'Saved PNG' : 'PNG'}</span>
            </OriasButton>
          }
        >
          <OriasHumanDesignChart
            designActivations={BAYU_HD_DESIGN}
            personalityActivations={BAYU_HD_PERSONALITY}
            variables={BAYU_HD_VARIABLES}
            showPlanetColumns
            showVariables
            selection={selection}
            onSelectionChange={setSelection}
            className="w-full"
          />
        </OriasHumanDesignBodyGraphFrame>
      </OriasPlaygroundCard>

      <CodeBlock tabs={BODYGRAPH_FRAME_CODE} />
    </div>
  );
}
