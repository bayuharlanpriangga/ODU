import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasBaziShenShaPanel,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasBaziShenShaEntry,
} from '@orias/ui';

const SAMPLE_SHEN_SHA: readonly OriasBaziShenShaEntry[] = [
  {
    id: 'tian-yi',
    hanzi: '天乙贵人',
    seal: '天乙',
    name: 'Heavenly Nobleman',
    pinyin: 'Tian Yi Gui Ren',
    description:
      'Bintang pelindung tertinggi dalam BaZi; menghadirkan mentor, penolong di saat genting, serta kemudahan meredam hambatan hidup.',
    source: 'Pilar: Hari, Jam · Batang Hari Ren (壬) / Batang Tahun Yi (乙)',
    tier: 'Inti',
    polarity: 'Baik',
  },
  {
    id: 'tian-de',
    hanzi: '天德贵人',
    seal: '天德',
    name: 'Heavenly Virtue',
    pinyin: 'Tian De Gui Ren',
    description:
      'Bintang kebajikan agung yang melembutkan bintang keras, melindungi reputasi, dan menarik keberuntungan moral.',
    source: 'Pilar: Hari · Cabang Bulan Chen (辰) → Ren',
    tier: 'Inti',
    polarity: 'Baik',
  },
  {
    id: 'yue-de',
    hanzi: '月德贵人',
    seal: '月德',
    name: 'Monthly Virtue',
    pinyin: 'Yue De Gui Ren',
    description:
      'Membawa kelapangan hati, ketenangan batin, serta perlindungan dari konflik besar maupun musibah mendadak.',
    source: 'Pilar: Hari · Cabang Bulan Chen (辰) → Batang Ren',
    tier: 'Inti',
    polarity: 'Baik',
  },
  {
    id: 'tai-ji',
    hanzi: '太极贵人',
    seal: '太极',
    name: 'Tai Ji Nobleman',
    pinyin: 'Tai Ji Gui Ren',
    description:
      'Kepekaan tinggi terhadap filsafat, metafisika, dan pola tersembunyi; kuat menyelesaikan persoalan dari awal hingga tuntas.',
    source: 'Pilar: Hari, Jam · Batang Hari Ren (壬) / Batang Tahun Yi (乙)',
    tier: 'Pendukung',
    polarity: 'Baik',
  },
  {
    id: 'jiang-xing',
    hanzi: '将星',
    seal: '将星',
    name: 'General Star',
    pinyin: 'Jiang Xing',
    description:
      'Memperkuat ketegasan mengambil keputusan, daya komando, serta kemampuan menggerakkan tim atau organisasi.',
    source: 'Pilar: Tahun · Cabang Tahun/Hari (You / Shen)',
    tier: 'Pendukung',
    polarity: 'Baik',
  },
  {
    id: 'tao-hua',
    hanzi: '桃花',
    seal: '桃花',
    name: 'Peach Blossom',
    pinyin: 'Tao Hua',
    description:
      'Meningkatkan daya tarik personal, kehangatan sosial, kreativitas seni, dan peluang relasi maupun jejaring.',
    source: 'Pilar: Tahun · Cabang You (酉)',
    tier: 'Pendukung',
    polarity: 'Netral',
  },
];

const SHEN_SHA_CODE = [
  {
    id: 'usage',
    label: 'OriasBaziShenShaPanel',
    title: 'ShenShaPanel.tsx — OriasBaziShenShaPanel',
    code: `import { OriasBaziShenShaPanel } from '@bayuharlanpriangga/orias-ui';

export function ShenShaStarsBoard() {
  return <OriasBaziShenShaPanel title="Shen Sha (神煞)" stars={stars} />;
}`,
  },
] as const;

export function ShenShaPanel() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="bazi-component-shensha-panel">
      <OriasInterpretationProvider
        system="bazi"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Shen Sha Panel"
          padding="lg"
          overflowVisible
          testId="bazi-shensha-panel-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasBaziShenShaPanel title="Shen Sha (神煞)" stars={SAMPLE_SHEN_SHA} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={SHEN_SHA_CODE} />
    </div>
  );
}
