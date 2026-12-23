import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasAstrologyAspectsBoard,
  OriasAstrologyIcon,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasAstrologyAspectRow,
} from '@orias/ui';

const SAMPLE_ASPECTS: readonly OriasAstrologyAspectRow[] = [
  {
    id: 'mercury-sextile-chiron',
    bodyA: 'mercury',
    bodyB: 'chiron',
    aspect: 'sextile',
    angle: '60.14°',
    orb: 0.14,
    phase: 'Separating',
    interpretation: {
      id: 'asp-mercury-chiron',
      eyebrow: 'Major Aspect · Sextile',
      badge: 'Orb 0.14°',
      title: 'Mercury Sextile Chiron',
      subtitle: '60.14° · Separating · Healing Voice',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="mercury" size={24} active showSpark={false} />,
      keywords: ['Komunikasi Penyembuh', 'Empati', 'Kejernihan'],
      summary:
        'Kata-kata dan caramu menjelaskan hal rumit punya daya menenangkan serta membantu orang lain memahami proses penyembuhannya.',
    },
  },
  {
    id: 'venus-square-chiron',
    bodyA: 'venus',
    bodyB: 'chiron',
    aspect: 'square',
    angle: '89.8°',
    orb: 0.2,
    phase: 'Applying',
    interpretation: {
      id: 'asp-venus-chiron',
      eyebrow: 'Major Aspect · Square',
      badge: 'Orb 0.2°',
      title: 'Venus Square Chiron',
      subtitle: '89.8° · Applying · Heart Refinement',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="venus" size={24} active showSpark={false} />,
      keywords: ['Kepekaan Hati', 'Nilai Diri', 'Kedalaman Relasi'],
      summary:
        'Mengajakmu memeluk kerentanan dalam relasi agar rasa cinta diri tumbuh autentik tanpa harus selalu sempurna.',
    },
  },
  {
    id: 'sun-square-lilith',
    bodyA: 'sun',
    bodyB: 'lilith',
    aspect: 'square',
    angle: '90.57°',
    orb: 0.57,
    phase: 'Applying',
    interpretation: {
      id: 'asp-sun-lilith',
      eyebrow: 'Major Aspect · Square',
      badge: 'Orb 0.57°',
      title: 'Sun Square Lilith',
      subtitle: '90.57° · Applying · Bold Authenticity',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="sun" size={24} active showSpark={false} />,
      keywords: ['Autentik', 'Independen', 'Berani Beda'],
      summary:
        'Menyalakan keberanian untuk tetap jujur pada jati diri dan tidak mudah tunduk pada ekspektasi sempit dari luar.',
    },
  },
  {
    id: 'venus-sextile-asc',
    bodyA: 'venus',
    bodyB: 'ascendant',
    aspect: 'sextile',
    angle: '59.23°',
    orb: 0.77,
    phase: 'Separating',
    interpretation: {
      id: 'asp-venus-asc',
      eyebrow: 'Major Aspect · Sextile',
      badge: 'Orb 0.77°',
      title: 'Venus Sextile Ascendant',
      subtitle: '59.23° · Separating · Natural Grace',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="venus" size={24} active showSpark={false} />,
      keywords: ['Karisma Ramah', 'Estetis', 'Mudah Akrab'],
      summary:
        'Kehadiranmu mudah menimbulkan rasa nyaman, didukung kepekaan gaya personal dan keramahan sosial yang tulus.',
    },
  },
  {
    id: 'mercury-square-asc',
    bodyA: 'mercury',
    bodyB: 'ascendant',
    aspect: 'square',
    angle: '88.89°',
    orb: 1.11,
    phase: 'Separating',
    interpretation: {
      id: 'asp-mercury-asc',
      eyebrow: 'Major Aspect · Square',
      badge: 'Orb 1.11°',
      title: 'Mercury Square Ascendant',
      subtitle: '88.89° · Separating · Dynamic Expression',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="mercury" size={24} active showSpark={false} />,
      keywords: ['Lugas', 'Kritis', 'Cepat Berpikir'],
      summary:
        'Pikiran bergerak cepat melampaui kesan awal; menyelaraskan tempo bicara dengan empati membuat pesanmu semakin kuat.',
    },
  },
  {
    id: 'neptune-trine-fortune',
    bodyA: 'neptune',
    bodyB: 'fortune',
    bodyBLabel: 'Part of Fortune',
    aspect: 'trine',
    angle: '118.57°',
    orb: 1.43,
    phase: 'Applying',
    interpretation: {
      id: 'asp-neptune-fortune',
      eyebrow: 'Major Aspect · Trine',
      badge: 'Orb 1.43°',
      title: 'Neptune Trine Part of Fortune',
      subtitle: '118.57° · Applying · Inspired Flow',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="neptune" size={24} active showSpark={false} />,
      keywords: ['Sinkronisitas', 'Imajinasi', 'Aliran Rezeki'],
      summary:
        'Keberuntungan mengalir lancar ketika kamu memercayai intuisi kreatif dan berkarya dengan niat yang jernih.',
    },
  },
  {
    id: 'pluto-trine-north-node',
    bodyA: 'pluto',
    bodyB: 'north-node',
    bodyBLabel: 'North Node',
    aspect: 'trine',
    angle: '118.37°',
    orb: 1.63,
    phase: 'Applying',
    interpretation: {
      id: 'asp-pluto-nn',
      eyebrow: 'Major Aspect · Trine',
      badge: 'Orb 1.63°',
      title: 'Pluto Trine North Node',
      subtitle: '118.37° · Applying · Purposeful Power',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="pluto" size={24} active showSpark={false} />,
      keywords: ['Daya Transformasi', 'Misi Hidup', 'Keteguhan'],
      summary:
        'Setiap fase pembaruan diri justru mendorongmu semakin dekat ke jalur pertumbuhan dan dampak jangka panjang.',
    },
  },
  {
    id: 'pluto-sextile-south-node',
    bodyA: 'pluto',
    bodyB: 'south-node',
    bodyBLabel: 'South Node',
    aspect: 'sextile',
    angle: '61.63°',
    orb: 1.63,
    phase: 'Applying',
    interpretation: {
      id: 'asp-pluto-sn',
      eyebrow: 'Major Aspect · Sextile',
      badge: 'Orb 1.63°',
      title: 'Pluto Sextile South Node',
      subtitle: '61.63° · Applying · Deep Resourcefulness',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="pluto" size={24} active showSpark={false} />,
      keywords: ['Pengalaman Batin', 'Strategi', 'Resiliensi'],
      summary:
        'Ketangguhan dari pengalaman masa lalu menjadi modal strategis yang memudahkanmu beradaptasi menghadapi tantangan baru.',
    },
  },
];

const ASPECTS_BOARD_CODE = [
  {
    id: 'usage',
    label: 'OriasAstrologyAspectsBoard',
    title: 'AspectsBoard.tsx — OriasAstrologyAspectsBoard',
    code: `import { OriasAstrologyAspectsBoard } from '@bayuharlanpriangga/orias-ui';

export function MajorAspectsSection() {
  return (
    <OriasAstrologyAspectsBoard
      title="Major Aspects"
      aspects={[
        { id: 'merc-chiron', bodyA: 'mercury', bodyB: 'chiron', aspect: 'sextile', angle: '60.14°', orb: 0.14, phase: 'Separating' },
        { id: 'venus-chiron', bodyA: 'venus', bodyB: 'chiron', aspect: 'square', angle: '89.8°', orb: 0.2, phase: 'Applying' },
        { id: 'neptune-fortune', bodyA: 'neptune', bodyB: 'fortune', bodyBLabel: 'Part of Fortune', aspect: 'trine', angle: '118.57°', orb: 1.43, phase: 'Applying' },
      ]}
    />
  );
}`,
  },
] as const;

export function AspectsBoard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="astrology-component-aspects-board">
      <OriasInterpretationProvider
        system="astrology"
        auraTone="prism"
        items={SAMPLE_ASPECTS.flatMap((a) => (a.interpretation ? [a.interpretation] : []))}
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Aspects Board"
          padding="lg"
          overflowVisible
          testId="astrology-aspects-board-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasAstrologyAspectsBoard title="Major Aspects" aspects={SAMPLE_ASPECTS} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={ASPECTS_BOARD_CODE} />
    </div>
  );
}
