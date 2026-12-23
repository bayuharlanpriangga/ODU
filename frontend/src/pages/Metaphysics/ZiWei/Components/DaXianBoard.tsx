import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  OriasZiWeiDaXianBoard,
  type OriasZiWeiDaXianEntry,
} from '@orias/ui';

const SAMPLE_DECADES: readonly OriasZiWeiDaXianEntry[] = [
  { id: 'd1', ageLabel: 'Usia 5–14', stemBranchHanzi: '丁亥', palaceTitle: 'Life Palace', stars: ['Wu Qu', 'Po Jun'], lifeStage: '絕 · Jue' },
  { id: 'd2', ageLabel: 'Usia 15–24', stemBranchHanzi: '丙戌', palaceTitle: 'Siblings', stars: ['Tian Tong'], lifeStage: '胎 · Tai', isCurrent: true },
  { id: 'd3', ageLabel: 'Usia 25–34', stemBranchHanzi: '乙酉', palaceTitle: 'Spouse / Marriage', stars: [], lifeStage: '養 · Yang' },
  { id: 'd4', ageLabel: 'Usia 35–44', stemBranchHanzi: '甲申', palaceTitle: 'Children', stars: [], lifeStage: '長生 · Chang Sheng' },
  { id: 'd5', ageLabel: 'Usia 45–54', stemBranchHanzi: '癸未', palaceTitle: 'Wealth & Prosperity', stars: ['Lian Zhen', 'Qi Sha'], lifeStage: '沐浴 · Mu Yu' },
  { id: 'd6', ageLabel: 'Usia 55–64', stemBranchHanzi: '壬午', palaceTitle: 'Health & Well-being', stars: ['Tian Liang'], lifeStage: '冠帶 · Guan Dai', siHua: 'hua-quan' },
  { id: 'd7', ageLabel: 'Usia 65–74', stemBranchHanzi: '辛巳', palaceTitle: 'Travel & Migration', stars: ['Tian Xiang'], lifeStage: '臨官 · Lin Guan' },
  { id: 'd8', ageLabel: 'Usia 75–84', stemBranchHanzi: '庚辰', palaceTitle: 'Friends & Allies', stars: ['Ju Men'], lifeStage: '帝旺 · Di Wang' },
  { id: 'd9', ageLabel: 'Usia 85–94', stemBranchHanzi: '己卯', palaceTitle: 'Career & Ambition', stars: ['Zi Wei', 'Tan Lang'], lifeStage: '衰 · Shuai', siHua: 'hua-ke' },
  { id: 'd10', ageLabel: 'Usia 95–104', stemBranchHanzi: '戊寅', palaceTitle: 'Property & Real Estate', stars: ['Tian Ji', 'Tai Yin'], lifeStage: '病 · Bing', siHua: 'hua-lu' },
  { id: 'd11', ageLabel: 'Usia 105–114', stemBranchHanzi: '己丑', palaceTitle: 'Mental / Karma', stars: ['Tian Fu'], lifeStage: '死 · Si' },
  { id: 'd12', ageLabel: 'Usia 115–124', stemBranchHanzi: '戊子', palaceTitle: 'Parents & Ancestry', stars: ['Tai Yang'], lifeStage: '墓 · Mu' },
];

const DA_XIAN_CODE = [
  {
    id: 'usage',
    label: 'OriasZiWeiDaXianBoard',
    title: 'DaXianBoard.tsx — OriasZiWeiDaXianBoard',
    code: `import { OriasZiWeiDaXianBoard } from '@bayuharlanpriangga/orias-ui';

export function DaXianCycles() {
  return (
    <OriasZiWeiDaXianBoard
      subtitle="Yin Male (阴男) · Arah Berlawanan Jarum Jam (逆行) · Usia saat ini 21 tahun"
      startAgeBadge="Mulai Usia 5"
      currentAge={21}
      direction="ccw"
      decades={decades}
    />
  );
}`,
  },
] as const;

export function DaXianBoard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="ziwei-component-da-xian">
      <OriasInterpretationProvider
        system="ziwei"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Da Xian (10-Year Cycles)"
          padding="lg"
          overflowVisible
          testId="ziwei-da-xian-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasZiWeiDaXianBoard
            subtitle="Yin Male (阴男) · Arah Berlawanan Jarum Jam (逆行) · Usia saat ini 21 tahun"
            startAgeBadge="Mulai Usia 5"
            currentAge={21}
            direction="ccw"
            decades={SAMPLE_DECADES}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={DA_XIAN_CODE} />
    </div>
  );
}
