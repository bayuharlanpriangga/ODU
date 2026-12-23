import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasBaziTenGodsCard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasBaziTenGodEntry,
} from '@orias/ui';

const SAMPLE_TEN_GODS: readonly OriasBaziTenGodEntry[] = [
  {
    id: 'pian-yin',
    hanzi: '偏印',
    name: 'Indirect Resource',
    motto: 'Intuisi & Pengetahuan Unik',
    group: 'resource',
    element: 'metal',
    polarity: 'Indirect',
    percent: 28,
    pillars: ['Bulan', 'Hari', 'Jam'],
  },
  {
    id: 'zheng-yin',
    hanzi: '正印',
    name: 'Direct Resource',
    motto: 'Kebijaksanaan & Perlindungan',
    group: 'resource',
    element: 'metal',
    polarity: 'Direct',
    percent: 15,
    pillars: ['Tahun'],
  },
  {
    id: 'shang-guan',
    hanzi: '伤官',
    name: 'Hurting Officer',
    motto: 'Inovator & Ekspresi Tajam',
    group: 'output',
    element: 'wood',
    polarity: 'Indirect',
    percent: 24,
    pillars: ['Tahun', 'Bulan', 'Jam'],
  },
  {
    id: 'shi-shen',
    hanzi: '食神',
    name: 'Eating God',
    motto: 'Kreativitas & Cita Rasa Tenang',
    group: 'output',
    element: 'wood',
    polarity: 'Direct',
    percent: 0,
  },
  {
    id: 'qi-sha',
    hanzi: '七杀',
    name: 'Seven Killings',
    motto: 'Ketegasan & Strategi Berani',
    group: 'power',
    element: 'earth',
    polarity: 'Indirect',
    percent: 22,
    pillars: ['Bulan', 'Hari', 'Jam'],
  },
  {
    id: 'zheng-guan',
    hanzi: '正官',
    name: 'Direct Officer',
    motto: 'Disiplin & Tata Kelola',
    group: 'power',
    element: 'earth',
    polarity: 'Direct',
    percent: 0,
  },
  {
    id: 'pian-cai',
    hanzi: '偏财',
    name: 'Indirect Wealth',
    motto: 'Peluang & Kelincahan Finansial',
    group: 'wealth',
    element: 'fire',
    polarity: 'Indirect',
    percent: 7,
    pillars: ['Jam'],
  },
  {
    id: 'zheng-cai',
    hanzi: '正财',
    name: 'Direct Wealth',
    motto: 'Stabilitas & Nilai Terukur',
    group: 'wealth',
    element: 'fire',
    polarity: 'Direct',
    percent: 0,
  },
  {
    id: 'bi-jian',
    hanzi: '比肩',
    name: 'Friend',
    motto: 'Kemandirian & Prinsip Kuat',
    group: 'companion',
    element: 'water',
    polarity: 'Direct',
    percent: 2,
    pillars: ['Hari'],
  },
  {
    id: 'jie-cai',
    hanzi: '劫财',
    name: 'Rob Wealth',
    motto: 'Kolaborasi & Daya Saing',
    group: 'companion',
    element: 'water',
    polarity: 'Indirect',
    percent: 2,
    pillars: ['Bulan'],
  },
];

const TEN_GODS_CODE = [
  {
    id: 'usage',
    label: 'OriasBaziTenGodsCard',
    title: 'TenGodsCard.tsx — OriasBaziTenGodsCard',
    code: `import { OriasBaziTenGodsCard } from '@bayuharlanpriangga/orias-ui';

export function TenGodsMatrix() {
  return (
    <OriasBaziTenGodsCard
      title="Ten Gods (十神)"
      defaultView="groups"
      gods={tenGods}
    />
  );
}`,
  },
] as const;

export function TenGodsCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="bazi-component-ten-gods">
      <OriasInterpretationProvider
        system="bazi"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Ten Gods Card"
          padding="lg"
          overflowVisible
          testId="bazi-ten-gods-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasBaziTenGodsCard title="Ten Gods (十神)" gods={SAMPLE_TEN_GODS} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={TEN_GODS_CODE} />
    </div>
  );
}
