import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasHumanDesignGatesPanel,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasHumanDesignGateRow,
} from '@orias/ui';

const SAMPLE_GATES: readonly OriasHumanDesignGateRow[] = [
  {
    gate: 3,
    center: 'Sacral Center',
    theme: 'Ordering (Difficulty at the Beginning)',
    channelBadge: 'Ch 3-60',
    activations: [
      { planetLabel: 'Sun', planetId: 'sun', code: '3.2', stream: 'personality' },
      { planetLabel: 'North Node', planetId: 'north-node', code: '3.2', stream: 'design' },
    ],
  },
  {
    gate: 7,
    center: 'G-Center',
    theme: 'Role of the Self (The Army)',
    activations: [{ planetLabel: 'Moon', planetId: 'moon', code: '7.2', stream: 'personality' }],
  },
  {
    gate: 11,
    center: 'Ajna Center',
    theme: 'Ideas (Peace)',
    channelBadge: 'Ch 11-56',
    activations: [
      { planetLabel: 'Pluto', planetId: 'pluto', code: '11.2', stream: 'personality' },
      { planetLabel: 'Pluto', planetId: 'pluto', code: '11.1', stream: 'design' },
    ],
  },
  {
    gate: 13,
    center: 'G-Center',
    theme: 'The Listener (Fellowship of Man)',
    activations: [
      { planetLabel: 'Neptune', planetId: 'neptune', code: '13.5', stream: 'personality' },
      { planetLabel: 'Neptune', planetId: 'neptune', code: '13.2', stream: 'design' },
    ],
  },
  {
    gate: 20,
    center: 'Throat Center',
    theme: 'The Now (Contemplation)',
    channelBadge: 'Ch 20-57',
    activations: [{ planetLabel: 'Moon', planetId: 'moon', code: '20.3', stream: 'design' }],
  },
  {
    gate: 25,
    center: 'G-Center',
    theme: 'Spirit of the Self (Innocence)',
    activations: [
      { planetLabel: 'Mercury', planetId: 'mercury', code: '25.6', stream: 'personality' },
    ],
  },
  {
    gate: 26,
    center: 'Heart / Ego Center',
    theme: 'The Egoist (Taming Power of the Great)',
    activations: [{ planetLabel: 'Mars', planetId: 'mars', code: '26.1', stream: 'design' }],
  },
  {
    gate: 27,
    center: 'Sacral Center',
    theme: 'Caring (Nourishment)',
    channelBadge: 'Ch 27-50',
    activations: [{ planetLabel: 'Venus', planetId: 'venus', code: '27.1', stream: 'personality' }],
  },
  {
    gate: 32,
    center: 'Spleen Center',
    theme: 'Continuity (Duration)',
    activations: [
      { planetLabel: 'South Node', planetId: 'south-node', code: '32.3', stream: 'personality' },
    ],
  },
  {
    gate: 37,
    center: 'Solar Plexus',
    theme: 'Friendship (The Family)',
    activations: [
      { planetLabel: 'Uranus', planetId: 'uranus', code: '37.4', stream: 'personality' },
    ],
  },
  {
    gate: 38,
    center: 'Root Center',
    theme: 'The Fighter (Opposition)',
    activations: [
      { planetLabel: 'Mercury', planetId: 'mercury', code: '38.6', stream: 'design' },
      { planetLabel: 'Venus', planetId: 'venus', code: '38.4', stream: 'design' },
    ],
  },
  {
    gate: 42,
    center: 'Sacral Center',
    theme: 'Growth (Increase)',
    activations: [
      { planetLabel: 'North Node', planetId: 'north-node', code: '42.3', stream: 'personality' },
    ],
  },
  {
    gate: 48,
    center: 'Spleen Center',
    theme: 'Depth (The Well)',
    activations: [
      { planetLabel: 'Jupiter', planetId: 'jupiter', code: '48.3', stream: 'personality' },
    ],
  },
  {
    gate: 50,
    center: 'Spleen Center',
    theme: 'Values (The Cauldron)',
    channelBadge: 'Ch 27-50',
    activations: [
      { planetLabel: 'Earth', code: '50.2', stream: 'personality' },
      { planetLabel: 'South Node', planetId: 'south-node', code: '50.2', stream: 'design' },
    ],
  },
];

const GATES_CODE = [
  {
    id: 'usage',
    label: 'OriasHumanDesignGatesPanel',
    title: 'GatesPanel.tsx — OriasHumanDesignGatesPanel',
    code: `import { OriasHumanDesignGatesPanel } from '@bayuharlanpriangga/orias-ui';

export function ActiveGatesDirectory() {
  return (
    <OriasHumanDesignGatesPanel
      title="Active Gates"
      gates={[
        {
          gate: 3,
          center: 'Sacral Center',
          theme: 'Ordering (Difficulty at the Beginning)',
          channelBadge: 'Ch 3-60',
          activations: [
            { planetLabel: 'Sun', planetId: 'sun', code: '3.2', stream: 'personality' },
            { planetLabel: 'North Node', planetId: 'north-node', code: '3.2', stream: 'design' },
          ],
        },
      ]}
    />
  );
}`,
  },
] as const;

export function GatesPanel() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="hd-component-gates-panel">
      <OriasInterpretationProvider
        system="human-design"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Gates Panel"
          padding="lg"
          overflowVisible
          testId="hd-gates-panel-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasHumanDesignGatesPanel title="Active Gates" gates={SAMPLE_GATES} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={GATES_CODE} />
    </div>
  );
}
