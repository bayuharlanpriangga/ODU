import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasAstrologyBigThreeCard,
  OriasAstrologyIcon,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasInterpretationItem,
} from '@orias/ui';

const SUN_ITEM: OriasInterpretationItem = {
  id: 'big3-sun-aries',
  eyebrow: 'Big Three · Sun Sign',
  badge: '28° Aries',
  title: 'Sun in Aries',
  subtitle: 'House 10 · Pionir & Energi Kepemimpinan',
  tone: 'prism',
  icon: <OriasAstrologyIcon id="sun" size={24} active showSpark={false} />,
  keywords: ['Berani', 'Inisiator', 'Autentik'],
  summary:
    'Matahari di derajat akhir Aries memberi dorongan kuat untuk memulai hal baru dengan keyakinan tinggi dan ekspresi diri yang jelas.',
  sections: [
    {
      label: 'Esensi',
      content: 'Memancarkan keberanian alami, cepat mengambil keputusan, dan gemar membuka jalan baru.',
    },
  ],
};

const MOON_ITEM: OriasInterpretationItem = {
  id: 'big3-moon-leo',
  eyebrow: 'Big Three · Moon Sign',
  badge: '14° Leo',
  title: 'Moon in Leo',
  subtitle: 'House 2 · Kehangatan & Kreativitas Emosional',
  tone: 'prism',
  icon: <OriasAstrologyIcon id="moon" size={24} active showSpark={false} />,
  keywords: ['Hangat', 'Loyal', 'Ekspresif'],
  summary:
    'Bulan di Leo menghadirkan hati yang besar, kebutuhan akan penghargaan tulus, dan cara mencintai yang penuh kehangatan.',
  sections: [
    {
      label: 'Esensi',
      content: 'Rasa aman batin tumbuh saat karya, ketulusan, dan kepedulianmu mendapat ruang untuk bersinar.',
    },
  ],
};

const ASC_ITEM: OriasInterpretationItem = {
  id: 'big3-asc-cancer',
  eyebrow: 'Big Three · Ascendant',
  badge: '2° Cancer',
  title: 'Cancer Rising',
  subtitle: 'House 1 · Pelindung yang Peka & Intuitif',
  tone: 'prism',
  icon: <OriasAstrologyIcon id="cancer" size={24} active showSpark={false} />,
  keywords: ['Empatis', 'Intuitif', 'Protektif'],
  summary:
    'Ascendant Cancer menciptakan kesan pertama yang ramah, penuh perhatian, dan peka membaca suasana sekitar.',
  sections: [
    {
      label: 'Esensi',
      content: 'Membawa energi rumah yang menenangkan bagi orang terdekat sekaligus insting perlindungan yang kuat.',
    },
  ],
};

const BIG_THREE_CODE = [
  {
    id: 'usage',
    label: 'OriasAstrologyBigThreeCard',
    title: 'BigThreeCard.tsx — OriasAstrologyBigThreeCard',
    code: `import { OriasAstrologyBigThreeCard } from '@bayuharlanpriangga/orias-ui';

export function BigThreeSummary() {
  return (
    <OriasAstrologyBigThreeCard
      title="Big Three"
      systemNote="Placidus · Tropical · True Node"
      sun={{ signId: 'aries', degree: '28°', caption: 'House 10 · Core Identity' }}
      moon={{ signId: 'leo', degree: '14°', caption: 'House 2 · Emotional World' }}
      ascendant={{ signId: 'cancer', degree: '2°', caption: 'House 1 · First Impression' }}
    />
  );
}`,
  },
  {
    id: 'inspection',
    label: 'Magic Inspection Modal',
    title: 'AstrologyInspection.tsx — OriasInterpretationProvider + OriasInterpretationAstrologyModal',
    code: `import {
  OriasAstrologyBigThreeCard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function InspectableBigThree() {
  return (
    <OriasInterpretationProvider system="astrology" auraTone="prism" allowDirectOpen={false}>
      <OriasInterpretationButton size={48} />
      <OriasAstrologyBigThreeCard
        sun={{ signId: 'aries', degree: '28°' }}
        moon={{ signId: 'leo', degree: '14°' }}
        ascendant={{ signId: 'cancer', degree: '2°' }}
      />
    </OriasInterpretationProvider>
  );
}`,
  },
] as const;

export function BigThreeCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="astrology-component-big-three">
      <OriasInterpretationProvider
        system="astrology"
        auraTone="prism"
        items={[SUN_ITEM, MOON_ITEM, ASC_ITEM]}
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Big Three Card"
          padding="lg"
          overflowVisible
          testId="astrology-big-three-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <div className="max-w-xl mx-auto">
            <OriasAstrologyBigThreeCard
              title="Big Three"
              systemNote="Placidus · Tropical · True Node"
              sun={{
                signId: 'aries',
                degree: '28°',
                caption: 'House 10 · Core Identity',
                interpretation: SUN_ITEM,
              }}
              moon={{
                signId: 'leo',
                degree: '14°',
                caption: 'House 2 · Emotional World',
                interpretation: MOON_ITEM,
              }}
              ascendant={{
                signId: 'cancer',
                degree: '2°',
                caption: 'House 1 · First Impression',
                interpretation: ASC_ITEM,
              }}
            />
          </div>
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={BIG_THREE_CODE} />
    </div>
  );
}
