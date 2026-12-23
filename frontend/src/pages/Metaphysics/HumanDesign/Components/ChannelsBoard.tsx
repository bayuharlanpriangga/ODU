import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasHumanDesignChannelsBoard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasHumanDesignChannelRow,
} from '@orias/ui';

const SAMPLE_CHANNELS: readonly OriasHumanDesignChannelRow[] = [
  {
    id: '11-56',
    gateA: 11,
    gateB: 56,
    name: 'Curiosity',
    archetype: 'A Searcher',
    centers: 'Ajna ↔ Throat',
    circuit: 'Abstract',
    stream: 'both',
    interpretation: {
      id: 'hd-ch-11-56',
      eyebrow: 'Active Channel · Abstract Circuit',
      badge: 'Channel 11–56',
      title: 'Channel 11–56 — Curiosity',
      subtitle: 'Ajna ↔ Throat · A Searcher',
      tone: 'prism',
      keywords: ['Storyteller', 'Eksplorasi Ide', 'Stimulasi'],
      summary:
        'Menghubungkan gudang ide di Ajna dengan ekspresi Throat sehingga kamu berbakat merangkai pengalaman menjadi cerita yang menginspirasi.',
    },
  },
  {
    id: '20-57',
    gateA: 20,
    gateB: 57,
    name: 'The Brainwave',
    archetype: 'Penetrating Awareness',
    centers: 'Throat ↔ Spleen',
    circuit: 'Integration',
    stream: 'personality',
    interpretation: {
      id: 'hd-ch-20-57',
      eyebrow: 'Active Channel · Integration',
      badge: 'Channel 20–57',
      title: 'Channel 20–57 — The Brainwave',
      subtitle: 'Throat ↔ Spleen · Penetrating Awareness',
      tone: 'prism',
      keywords: ['Intuisi Kilat', 'Spontan', 'Kejernihan Saat Ini'],
      summary:
        'Kesadaran intuitif dari Spleen langsung tersambung ke Throat—sering memunculkan kalimat jujur dan keputusan naluriah yang sangat tepat di momen sekarang.',
    },
  },
  {
    id: '27-50',
    gateA: 27,
    gateB: 50,
    name: 'Preservation',
    archetype: 'Custodianship',
    centers: 'Sacral ↔ Spleen',
    circuit: 'Defense',
    stream: 'both',
    interpretation: {
      id: 'hd-ch-27-50',
      eyebrow: 'Active Channel · Defense Circuit',
      badge: 'Channel 27–50',
      title: 'Channel 27–50 — Preservation',
      subtitle: 'Sacral ↔ Spleen · Custodianship',
      tone: 'prism',
      keywords: ['Pelindung', 'Nilai & Etika', 'Merawat'],
      summary:
        'Energi pengasuhan Sacral menyatu dengan kompas nilai Spleen, menjadikanmu penjaga kualitas, etika, dan kesejahteraan lingkaran terdekat.',
    },
  },
  {
    id: '3-60',
    gateA: 3,
    gateB: 60,
    name: 'Mutation',
    archetype: 'Energy Which Fluctuates and Initiates Pulse',
    centers: 'Sacral ↔ Root',
    circuit: 'Individual',
    stream: 'design',
    interpretation: {
      id: 'hd-ch-3-60',
      eyebrow: 'Active Channel · Individual Knowing',
      badge: 'Channel 3–60',
      title: 'Channel 3–60 — Mutation',
      subtitle: 'Sacral ↔ Root · Pulse of Change',
      tone: 'prism',
      keywords: ['Terobosan', 'Pulsasi Energi', 'Inovasi'],
      summary:
        'Energi perubahan bergerak dalam gelombang: ada fase hening menabung momentum, lalu lonjakan mutasi yang melahirkan bentuk baru.',
    },
  },
];

const CHANNELS_CODE = [
  {
    id: 'usage',
    label: 'OriasHumanDesignChannelsBoard',
    title: 'ChannelsBoard.tsx — OriasHumanDesignChannelsBoard',
    code: `import { OriasHumanDesignChannelsBoard } from '@bayuharlanpriangga/orias-ui';

export function ActiveChannelsBoard() {
  return (
    <OriasHumanDesignChannelsBoard
      title="Active Channels"
      channels={[
        { id: '11-56', gateA: 11, gateB: 56, name: 'Curiosity', archetype: 'A Searcher', centers: 'Ajna ↔ Throat', circuit: 'Abstract', stream: 'both' },
        { id: '20-57', gateA: 20, gateB: 57, name: 'The Brainwave', archetype: 'Penetrating Awareness', centers: 'Throat ↔ Spleen', circuit: 'Integration', stream: 'personality' },
      ]}
    />
  );
}`,
  },
] as const;

export function ChannelsBoard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="hd-component-channels-board">
      <OriasInterpretationProvider
        system="human-design"
        auraTone="prism"
        items={SAMPLE_CHANNELS.flatMap((c) => (c.interpretation ? [c.interpretation] : []))}
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Channels Board"
          padding="lg"
          overflowVisible
          testId="hd-channels-board-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasHumanDesignChannelsBoard title="Active Channels" channels={SAMPLE_CHANNELS} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={CHANNELS_CODE} />
    </div>
  );
}
