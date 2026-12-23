import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  OriasZiWeiMingPanBoard,
  type OriasZiWeiCenterSummary,
  type OriasZiWeiPalaceEntry,
} from '@orias/ui';

const SAMPLE_PALACES: readonly OriasZiWeiPalaceEntry[] = [
  {
    branch: 'Si',
    stemBranch: 'Xin Si',
    title: 'Travel & Migration',
    hanzi: '迁移宫',
    majorStars: [{ name: 'Tian Xiang', brightness: 'De' }],
    auspiciousStars: ['Wen Chang'],
    lifeStage: '臨官',
    ageRange: '65-74',
  },
  {
    branch: 'Wu',
    stemBranch: 'Ren Wu',
    title: 'Health & Well-being',
    hanzi: '疾厄宫',
    majorStars: [{ name: 'Tian Liang', brightness: 'Miao' }],
    auspiciousStars: ['Zuo Fu'],
    maleficStars: ['Di Kong'],
    siHua: ['hua-quan'],
    lifeStage: '冠帶',
    ageRange: '55-64',
  },
  {
    branch: 'Wei',
    stemBranch: 'Gui Wei',
    title: 'Wealth & Prosperity',
    hanzi: '财帛宫',
    majorStars: [
      { name: 'Lian Zhen', brightness: 'Li' },
      { name: 'Qi Sha', brightness: 'Miao' },
    ],
    lifeStage: '沐浴',
    ageRange: '45-54',
  },
  {
    branch: 'Shen',
    stemBranch: 'Jia Shen',
    title: 'Children',
    hanzi: '子女宫',
    majorStars: [],
    auspiciousStars: ['You Bi', 'Tian Yue'],
    maleficStars: ['Huo Xing'],
    lifeStage: '長生',
    ageRange: '35-44',
  },
  {
    branch: 'Chen',
    stemBranch: 'Geng Chen',
    title: 'Friends & Allies',
    hanzi: '交友宫',
    majorStars: [{ name: 'Ju Men', brightness: 'Li' }],
    maleficStars: ['Qing Yang', 'Di Jie'],
    lifeStage: '帝旺',
    ageRange: '75-84',
  },
  {
    branch: 'You',
    stemBranch: 'Yi You',
    title: 'Spouse / Marriage',
    hanzi: '夫妻宫',
    majorStars: [],
    auspiciousStars: ['Wen Qu'],
    lifeStage: '養',
    ageRange: '25-34',
    isBodyPalace: true,
  },
  {
    branch: 'Mao',
    stemBranch: 'Ji Mao',
    title: 'Career & Ambition',
    hanzi: '官禄宫',
    majorStars: [
      { name: 'Zi Wei', brightness: 'Wang' },
      { name: 'Tan Lang', brightness: 'Li' },
    ],
    maleficStars: ['Ling Xing'],
    siHua: ['hua-ke'],
    lifeStage: '衰',
    ageRange: '85-94',
  },
  {
    branch: 'Xu',
    stemBranch: 'Bing Xu',
    title: 'Siblings',
    hanzi: '兄弟宫',
    majorStars: [{ name: 'Tian Tong', brightness: 'Ping' }],
    lifeStage: '胎',
    ageRange: '15-24',
  },
  {
    branch: 'Yin',
    stemBranch: 'Wu Yin',
    title: 'Property & Real Estate',
    hanzi: '田宅宫',
    majorStars: [
      { name: 'Tian Ji', brightness: 'De' },
      { name: 'Tai Yin', brightness: 'Wang' },
    ],
    maleficStars: ['Tuo Luo'],
    siHua: ['hua-lu', 'hua-ji'],
    lifeStage: '病',
    ageRange: '95-104',
  },
  {
    branch: 'Chou',
    stemBranch: 'Ji Chou',
    title: 'Mental / Karma',
    hanzi: '福德宫',
    majorStars: [{ name: 'Tian Fu', brightness: 'Miao' }],
    lifeStage: '死',
    ageRange: '105-114',
  },
  {
    branch: 'Zi',
    stemBranch: 'Wu Zi',
    title: 'Parents & Ancestry',
    hanzi: '父母宫',
    majorStars: [{ name: 'Tai Yang', brightness: 'Xian' }],
    auspiciousStars: ['Tian Kui'],
    lifeStage: '墓',
    ageRange: '115-124',
  },
  {
    branch: 'Hai',
    stemBranch: 'Ding Hai',
    title: 'Life Palace',
    hanzi: '命宫',
    majorStars: [
      { name: 'Wu Qu', brightness: 'Li' },
      { name: 'Po Jun', brightness: 'Li' },
    ],
    lifeStage: '絕',
    ageRange: '5-14',
    isLifePalace: true,
  },
];

const SAMPLE_CENTER: OriasZiWeiCenterSummary = {
  bureauTitle: 'Earth 5th · 土五局',
  polarityLabel: 'Yin Male · 阴男',
  lunarCaption: 'Yi You (乙酉) · Lunar Month 3, Day 10',
  solarCaption: 'Si (巳時 · 09:00–10:59) · True Solar 2005-04-18 10:35:50',
  lifePalaceLabel: 'Hai (亥)',
  bodyPalaceLabel: 'You (酉)',
  mingZhu: 'Ju Men (巨门)',
  shenZhu: 'Tian Tong (天同)',
  daXianDirection: 'Da Xian 逆行 (Berlawanan)',
  siHuaBindings: [
    { id: 'hua-lu', starName: 'Tian Ji' },
    { id: 'hua-quan', starName: 'Tian Liang' },
    { id: 'hua-ke', starName: 'Zi Wei' },
    { id: 'hua-ji', starName: 'Tai Yin' },
  ],
};

const MING_PAN_CODE = [
  {
    id: 'usage',
    label: 'OriasZiWeiMingPanBoard',
    title: 'MingPanBoard.tsx — Interactive 4×4 Ming Pan + San Fang Si Zheng',
    code: `import { OriasZiWeiMingPanBoard } from '@bayuharlanpriangga/orias-ui';

export function ZiWeiMingPan() {
  return (
    <OriasZiWeiMingPanBoard
      palaces={palaces}
      center={centerSummary}
      defaultFocusBranch="Hai"
    />
  );
}`,
  },
  {
    id: 'inspection',
    label: 'Magic Inspection Modal',
    title: 'ZiWeiInspection.tsx — OriasInterpretationProvider + OriasInterpretationZiWeiModal',
    code: `import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasZiWeiMingPanBoard,
} from '@bayuharlanpriangga/orias-ui';

export function InspectableMingPan() {
  return (
    <OriasInterpretationProvider system="ziwei" auraTone="prism" allowDirectOpen={false}>
      <OriasInterpretationButton size={48} />
      <OriasZiWeiMingPanBoard palaces={palaces} center={centerSummary} />
    </OriasInterpretationProvider>
  );
}`,
  },
] as const;

export function MingPanBoard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="ziwei-component-ming-pan">
      <OriasInterpretationProvider
        system="ziwei"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Ming Pan (12 Palaces)"
          padding="lg"
          overflowVisible
          testId="ziwei-ming-pan-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasZiWeiMingPanBoard
            palaces={SAMPLE_PALACES}
            center={SAMPLE_CENTER}
            defaultFocusBranch="Hai"
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={MING_PAN_CODE} />
    </div>
  );
}
