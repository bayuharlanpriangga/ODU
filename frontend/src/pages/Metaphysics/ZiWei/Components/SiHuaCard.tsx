import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  OriasZiWeiSiHuaCard,
  type OriasZiWeiRulingStarEntry,
  type OriasZiWeiSiHuaBindingEntry,
} from '@orias/ui';

const RULING_STARS: readonly [OriasZiWeiRulingStarEntry, OriasZiWeiRulingStarEntry] = [
  {
    role: 'Ming Zhu',
    hanziRole: '命主',
    starId: 'ju-men',
    caption: 'Bintang penguasa watak dasar & cara berpikir',
  },
  {
    role: 'Shen Zhu',
    hanziRole: '身主',
    starId: 'tian-tong',
    caption: 'Bintang penguasa aksi & pertumbuhan paruh hidup',
  },
];

const SI_HUA_BINDINGS: readonly OriasZiWeiSiHuaBindingEntry[] = [
  { siHuaId: 'hua-lu', starId: 'tian-ji', palaceLabel: 'Property & Real Estate' },
  { siHuaId: 'hua-quan', starId: 'tian-liang', palaceLabel: 'Health & Well-being' },
  { siHuaId: 'hua-ke', starId: 'zi-wei', palaceLabel: 'Career & Ambition' },
  { siHuaId: 'hua-ji', starId: 'tai-yin', palaceLabel: 'Property & Real Estate' },
];

const SI_HUA_CODE = [
  {
    id: 'usage',
    label: 'OriasZiWeiSiHuaCard',
    title: 'SiHuaCard.tsx — OriasZiWeiSiHuaCard',
    code: `import { OriasZiWeiSiHuaCard } from '@bayuharlanpriangga/orias-ui';

export function ZiWeiSiHua() {
  return (
    <OriasZiWeiSiHuaCard
      rulingStars={rulingStars}
      transformations={transformations}
    />
  );
}`,
  },
] as const;

export function SiHuaCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="ziwei-component-si-hua">
      <OriasInterpretationProvider
        system="ziwei"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Si Hua & Ruling Stars"
          padding="lg"
          overflowVisible
          testId="ziwei-si-hua-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasZiWeiSiHuaCard
            rulingStars={RULING_STARS}
            transformations={SI_HUA_BINDINGS}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={SI_HUA_CODE} />
    </div>
  );
}
