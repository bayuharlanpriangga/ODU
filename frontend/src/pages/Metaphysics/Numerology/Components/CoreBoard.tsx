import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasNumerologyCoreBoard,
  OriasPlaygroundCard,
  type OriasNumerologyCoreItem,
} from '@orias/ui';

const LIFE_PATH: OriasNumerologyCoreItem = {
  id: 'life-path',
  role: 'Life Path',
  notation: '20/2',
  archetype: 'The Harmonious Diplomat',
  motto: 'Cooperation, Intuition & Partnership',
  keywords: ['Receptivity', 'Balance', 'Empathy', 'Peacemaker'],
};

const NAME_TRIAD: readonly [
  OriasNumerologyCoreItem,
  OriasNumerologyCoreItem,
  OriasNumerologyCoreItem,
] = [
  {
    id: 'expression',
    role: 'Expression',
    notation: '14/5',
    archetype: 'The Dynamic Catalyst',
    keywords: ['Versatility', 'Expansion'],
  },
  {
    id: 'soul-urge',
    role: 'Soul Urge',
    notation: '17/8',
    archetype: 'The Sovereign Manifestor',
    keywords: ['Authority', 'Material Mastery'],
  },
  {
    id: 'personality',
    role: 'Personality',
    notation: '24/6',
    archetype: 'The Sacred Caregiver',
    keywords: ['Nurturance', 'Harmonization'],
  },
];

const BIRTH_ANCHORS: readonly [OriasNumerologyCoreItem, OriasNumerologyCoreItem] = [
  {
    id: 'birthday',
    role: 'Birthday',
    notation: '18/9',
    archetype: 'The Universal Humanitarian',
    keywords: ['Altruism', 'Wisdom'],
  },
  {
    id: 'maturity',
    role: 'Maturity',
    notation: '7',
    archetype: 'The Solitary Mystic',
    keywords: ['Truth-Seeker', 'Depth'],
  },
];

const CORE_BOARD_CODE = [
  {
    id: 'usage',
    label: 'OriasNumerologyCoreBoard',
    title: 'CoreBoard.tsx — Pythagorean 3-Tier Sanctuary',
    code: `import { OriasNumerologyCoreBoard } from '@bayuharlanpriangga/orias-ui';

export function NumerologyCore() {
  return (
    <OriasNumerologyCoreBoard
      lifePath={lifePath}
      personalYear={{ year: 2026, number: 5, label: 'Tahun 2026' }}
      nameTriad={nameTriad}
      birthAnchors={birthAnchors}
    />
  );
}`,
  },
  {
    id: 'inspection',
    label: 'Magic Inspection Modal',
    title: 'NumerologyInspection.tsx — OriasInterpretationProvider + OriasInterpretationNumerologyModal',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasNumerologyCoreBoard,
} from '@bayuharlanpriangga/orias-ui';

export function InspectableCoreBoard() {
  return (
    <OriasInterpretationProvider system="numerology" auraTone="prism" allowDirectOpen={false}>
      <OriasInterpretationButton size={48} />
      <OriasNumerologyCoreBoard
        lifePath={lifePath}
        personalYear={{ year: 2026, number: 5 }}
        nameTriad={nameTriad}
        birthAnchors={birthAnchors}
      />
    </OriasInterpretationProvider>
  );
}`,
  },
] as const;

export function CoreBoard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="numerology-component-core-board">
      <OriasInterpretationProvider
        system="numerology"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Core Board"
          padding="lg"
          overflowVisible
          testId="numerology-core-board-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasNumerologyCoreBoard
            lifePath={LIFE_PATH}
            personalYear={{ year: 2026, number: 5, label: 'Tahun 2026' }}
            nameTriad={NAME_TRIAD}
            birthAnchors={BIRTH_ANCHORS}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={CORE_BOARD_CODE} />
    </div>
  );
}
