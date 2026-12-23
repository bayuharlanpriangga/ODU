import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasBaziInteractionsBoard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasBaziInteractionRow,
} from '@orias/ui';

const SAMPLE_INTERACTIONS: readonly OriasBaziInteractionRow[] = [
  {
    id: 'chen-you-liuhe',
    symbolA: 'chen',
    pillarA: 'Bulan',
    symbolB: 'you',
    pillarB: 'Tahun',
    typeLabel: 'Six Harmony',
    hanzi: '六合',
    nature: 'harmonious',
    resultElement: 'metal',
    summary:
      'Chen dan You menyatu harmonis menghasilkan resonansi Logam, memperkuat kecerdasan strategis dan dukungan struktur.',
  },
  {
    id: 'si-shen-liuhe',
    symbolA: 'shen',
    pillarA: 'Hari',
    symbolB: 'si',
    pillarB: 'Jam',
    typeLabel: 'Six Harmony',
    hanzi: '六合',
    nature: 'harmonious',
    resultElement: 'water',
    summary:
      'Shen dan Si berpadu membentuk aliran Air yang mendukung kelincahan ide serta adaptasi karier.',
  },
  {
    id: 'yi-geng-stem',
    symbolA: 'yi',
    pillarA: 'Tahun',
    symbolB: 'geng',
    pillarB: 'Bulan',
    typeLabel: 'Stem Combine',
    hanzi: '天干合',
    nature: 'harmonious',
    resultElement: 'metal',
    summary:
      'Yi (Yin Wood) dan Geng (Yang Metal) membentuk ikatan mulia yang menyelaraskan diplomasi dengan ketegasan.',
  },
  {
    id: 'si-shen-xing',
    symbolA: 'shen',
    pillarA: 'Hari',
    symbolB: 'si',
    pillarB: 'Jam',
    typeLabel: 'Punishment',
    hanzi: '相刑',
    nature: 'challenging',
    summary:
      'Gesekan halus antara dorongan bergerak cepat dan perfeksionisme; melatih ketenangan sebelum mengeksekusi rencana besar.',
  },
];

const INTERACTIONS_CODE = [
  {
    id: 'usage',
    label: 'OriasBaziInteractionsBoard',
    title: 'InteractionsBoard.tsx — OriasBaziInteractionsBoard',
    code: `import { OriasBaziInteractionsBoard } from '@bayuharlanpriangga/orias-ui';

export function PillarInteractions() {
  return (
    <OriasBaziInteractionsBoard
      title="Interaksi Pilar (合冲刑害)"
      interactions={interactions}
    />
  );
}`,
  },
] as const;

export function InteractionsBoard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="bazi-component-interactions-board">
      <OriasInterpretationProvider
        system="bazi"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Interactions Board"
          padding="lg"
          overflowVisible
          testId="bazi-interactions-board-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasBaziInteractionsBoard
            title="Interaksi Pilar (合冲刑害)"
            interactions={SAMPLE_INTERACTIONS}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={INTERACTIONS_CODE} />
    </div>
  );
}
