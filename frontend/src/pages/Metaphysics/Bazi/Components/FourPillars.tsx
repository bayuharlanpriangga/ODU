import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasBaziFourPillarsBoard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasBaziPillarEntry,
} from '@orias/ui';

const SAMPLE_PILLARS: readonly OriasBaziPillarEntry[] = [
  {
    id: 'year',
    label: 'Tahun',
    hanziLabel: '年柱',
    tenGodHeader: 'Shang Guan · 伤官',
    stemId: 'yi',
    branchId: 'you',
    hiddenStems: [{ stemId: 'xin', tenGodHanzi: '正印' }],
    naYin: 'Spring Water 泉中水',
    lifeStage: 'Bath · 沐浴',
  },
  {
    id: 'month',
    label: 'Bulan',
    hanziLabel: '月柱',
    tenGodHeader: 'Pian Yin · 偏印',
    stemId: 'geng',
    branchId: 'chen',
    hiddenStems: [
      { stemId: 'wu-stem', tenGodHanzi: '七杀' },
      { stemId: 'yi', tenGodHanzi: '伤官' },
      { stemId: 'gui', tenGodHanzi: '劫财' },
    ],
    naYin: 'White Wax Metal 白蜡金',
    lifeStage: 'Grave · 墓',
  },
  {
    id: 'day',
    label: 'Hari · Diri',
    hanziLabel: '日柱',
    tenGodHeader: 'Day Master · 日主',
    stemId: 'ren',
    branchId: 'shen',
    hiddenStems: [
      { stemId: 'geng', tenGodHanzi: '偏印' },
      { stemId: 'ren', tenGodHanzi: '比肩' },
      { stemId: 'wu-stem', tenGodHanzi: '七杀' },
    ],
    naYin: 'Sword Edge Metal 剑锋金',
    lifeStage: 'Birth · 长生',
    isDayMaster: true,
  },
  {
    id: 'hour',
    label: 'Jam',
    hanziLabel: '时柱',
    tenGodHeader: 'Shang Guan · 伤官',
    stemId: 'yi',
    branchId: 'si',
    hiddenStems: [
      { stemId: 'bing', tenGodHanzi: '偏财' },
      { stemId: 'wu-stem', tenGodHanzi: '七杀' },
      { stemId: 'geng', tenGodHanzi: '偏印' },
    ],
    naYin: 'Lamp Fire 覆灯火',
    lifeStage: 'Extinction · 绝',
  },
];

const FOUR_PILLARS_CODE = [
  {
    id: 'usage',
    label: 'OriasBaziFourPillarsBoard',
    title: 'FourPillars.tsx — OriasBaziFourPillarsBoard',
    code: `import { OriasBaziFourPillarsBoard } from '@bayuharlanpriangga/orias-ui';

export function FourPillarsChart() {
  return (
    <OriasBaziFourPillarsBoard
      title="Empat Pilar (四柱)"
      solarTerm="Qing Ming · 清明"
      pillars={pillars}
      constitution={{
        dayMasterLabel: 'Ren',
        strengthLabel: 'Seimbang (48%)',
        dominantTenGod: 'Indirect Resource (28%)',
        favorableElements: ['wood', 'fire'],
        unfavorableElements: ['metal', 'water'],
      }}
    />
  );
}`,
  },
  {
    id: 'inspection',
    label: 'Magic Inspection Modal',
    title: 'BaziInspection.tsx — OriasInterpretationProvider + OriasInterpretationBaziModal',
    code: `import {
  OriasBaziFourPillarsBoard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function InspectableFourPillars() {
  return (
    <OriasInterpretationProvider system="bazi" auraTone="prism" allowDirectOpen={false}>
      <OriasInterpretationButton size={48} />
      <OriasBaziFourPillarsBoard pillars={pillars} />
    </OriasInterpretationProvider>
  );
}`,
  },
] as const;

export function FourPillars() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="bazi-component-four-pillars">
      <OriasInterpretationProvider
        system="bazi"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Four Pillars"
          padding="lg"
          overflowVisible
          testId="bazi-four-pillars-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasBaziFourPillarsBoard
            title="Empat Pilar (四柱)"
            solarTerm="Qing Ming · 清明"
            pillars={SAMPLE_PILLARS}
            constitution={{
              dayMasterLabel: 'Ren',
              strengthLabel: 'Seimbang (48%)',
              dominantTenGod: 'Indirect Resource (28%)',
              favorableElements: ['wood', 'fire'],
              unfavorableElements: ['metal', 'water'],
            }}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={FOUR_PILLARS_CODE} />
    </div>
  );
}
