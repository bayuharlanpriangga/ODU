import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasAstrologyIcon,
  OriasAstrologyPlanetsPanel,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasAstrologyPlanetRow,
} from '@orias/ui';

const SAMPLE_PLANETS: readonly OriasAstrologyPlanetRow[] = [
  {
    id: 'sun',
    planetId: 'sun',
    signId: 'aries',
    degree: '28° 11′',
    house: 10,
    element: 'Fire',
    modality: 'Cardinal',
    interpretation: {
      id: 'pl-sun',
      eyebrow: 'Planetary Position · House 10',
      badge: '28° 11′ Aries',
      title: 'Sun in Aries',
      subtitle: 'Fire · Cardinal · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="sun" size={24} active showSpark={false} />,
      keywords: ['Kepemimpinan', 'Visi Karier', 'Inisiatif'],
      summary:
        'Matahari di House 10 memusatkan identitasmu pada karya nyata, kepemimpinan, dan kontribusi di ruang publik.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Energi pionir Aries mendorongmu tampil di garis depan, berani memulai terobosan, dan membangun reputasi dari aksi nyata.',
        },
      ],
    },
  },
  {
    id: 'moon',
    planetId: 'moon',
    signId: 'leo',
    degree: '14° 54′',
    house: 2,
    element: 'Fire',
    modality: 'Fixed',
    interpretation: {
      id: 'pl-moon',
      eyebrow: 'Planetary Position · House 2',
      badge: '14° 54′ Leo',
      title: 'Moon in Leo',
      subtitle: 'Fire · Fixed · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="moon" size={24} active showSpark={false} />,
      keywords: ['Kehangatan', 'Kreativitas', 'Loyalitas'],
      summary:
        'Bulan di Leo pada House 2 menautkan ketenangan emosional dengan rasa berharga, ekspresi kreatif, dan kemurahan hati.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Hati terasa paling stabil ketika nilai personalmu dihargai dan kamu punya ruang mencipta sesuatu yang membanggakan.',
        },
      ],
    },
  },
  {
    id: 'mercury',
    planetId: 'mercury',
    signId: 'aries',
    degree: '3° 09′',
    house: 9,
    element: 'Fire',
    modality: 'Cardinal',
    interpretation: {
      id: 'pl-mercury',
      eyebrow: 'Planetary Position · House 9',
      badge: '3° 09′ Aries',
      title: 'Mercury in Aries',
      subtitle: 'Fire · Cardinal · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="mercury" size={24} active showSpark={false} />,
      keywords: ['Cepat Tanggap', 'To The Point', 'Eksploratif'],
      summary:
        'Merkurius di Aries dalam House 9 menghasilkan pikiran tajam, lugas, dan selalu haus gagasan besar serta perspektif baru.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Cepat menangkap inti masalah dan bersemangat membagikan ide visioner tanpa bertele-tele.',
        },
      ],
    },
  },
  {
    id: 'venus',
    planetId: 'venus',
    signId: 'taurus',
    degree: '2° 49′',
    house: 10,
    element: 'Earth',
    modality: 'Fixed',
    interpretation: {
      id: 'pl-venus',
      eyebrow: 'Planetary Position · House 10',
      badge: '2° 49′ Taurus',
      title: 'Venus in Taurus',
      subtitle: 'Earth · Fixed · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="venus" size={24} active showSpark={false} />,
      keywords: ['Estetika Kuat', 'Setia', 'Kualitas Tinggi'],
      summary:
        'Venus berada di rumahnya sendiri (Taurus) pada House 10, menghadirkan selera visual matang dan daya tarik profesional yang elegan.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Menghargai detail rapi, kenyamanan autentik, dan relasi jangka panjang yang konsisten.',
        },
      ],
    },
  },
  {
    id: 'mars',
    planetId: 'mars',
    signId: 'aquarius',
    degree: '20° 34′',
    house: 8,
    element: 'Air',
    modality: 'Fixed',
    interpretation: {
      id: 'pl-mars',
      eyebrow: 'Planetary Position · House 8',
      badge: '20° 34′ Aquarius',
      title: 'Mars in Aquarius',
      subtitle: 'Air · Fixed · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="mars" size={24} active showSpark={false} />,
      keywords: ['Strategis', 'Inovatif', 'Independen'],
      summary:
        'Mars di Aquarius pada House 8 menggerakkan energimu lewat strategi tidak biasa, riset mendalam, dan kemandirian berpikir.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Lebih suka memecahkan tantangan rumit dengan pendekatan sistemik daripada mengikuti cara lama.',
        },
      ],
    },
  },
  {
    id: 'jupiter',
    planetId: 'jupiter',
    signId: 'libra',
    degree: '12° 08′',
    house: 4,
    element: 'Air',
    modality: 'Cardinal',
    retrograde: true,
    interpretation: {
      id: 'pl-jupiter',
      eyebrow: 'Planetary Position · Retrograde',
      badge: '12° 08′ Libra Rx',
      title: 'Jupiter Retrograde in Libra',
      subtitle: 'House 4 · Air · Cardinal',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="jupiter" size={24} active showSpark={false} />,
      keywords: ['Harmoni Batin', 'Keadilan', 'Refleksi'],
      summary:
        'Jupiter Retrograde di Libra mengarahkan ekspansi kebijaksanaan ke dalam: membangun keseimbangan sejati dari akar dan nilai pribadi.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Pertumbuhan terbesar datang saat kamu menyelaraskan prinsip keadilan batin dengan keharmonisan lingkungan terdekat.',
        },
      ],
    },
  },
  {
    id: 'saturn',
    planetId: 'saturn',
    signId: 'cancer',
    degree: '21° 03′',
    house: 1,
    element: 'Water',
    modality: 'Cardinal',
    interpretation: {
      id: 'pl-saturn',
      eyebrow: 'Planetary Position · House 1',
      badge: '21° 03′ Cancer',
      title: 'Saturn in Cancer',
      subtitle: 'Water · Cardinal · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="saturn" size={24} active showSpark={false} />,
      keywords: ['Tangguh', 'Tanggung Jawab', 'Pelindung'],
      summary:
        'Saturnus di House 1 menempamu menjadi pribadi yang dewasa, penuh pertimbangan, dan dapat diandalkan dalam situasi penting.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Belajar membangun batas emosional yang sehat membuat kewibawaan alamu semakin kokoh seiring waktu.',
        },
      ],
    },
  },
  {
    id: 'uranus',
    planetId: 'uranus',
    signId: 'pisces',
    degree: '9° 28′',
    house: 9,
    element: 'Water',
    modality: 'Mutable',
    interpretation: {
      id: 'pl-uranus',
      eyebrow: 'Planetary Position · House 9',
      badge: '9° 28′ Pisces',
      title: 'Uranus in Pisces',
      subtitle: 'Water · Mutable · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="uranus" size={24} active showSpark={false} />,
      keywords: ['Intuisi Kilat', 'Imajinatif', 'Visioner'],
      summary:
        'Uranus di Pisces pada House 9 memicu kilatan inspirasi intuitif dan cara pandang kreatif yang melampaui batas konvensional.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Sering menemukan ide orisinal secara tiba-tiba dari gabungan imajinasi, seni, dan wawasan lintas disiplin.',
        },
      ],
    },
  },
  {
    id: 'neptune',
    planetId: 'neptune',
    signId: 'aquarius',
    degree: '17° 19′',
    house: 8,
    element: 'Air',
    modality: 'Fixed',
    interpretation: {
      id: 'pl-neptune',
      eyebrow: 'Planetary Position · House 8',
      badge: '17° 19′ Aquarius',
      title: 'Neptune in Aquarius',
      subtitle: 'Air · Fixed · Direct',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="neptune" size={24} active showSpark={false} />,
      keywords: ['Idealis', 'Futuristik', 'Empati Kolektif'],
      summary:
        'Neptunus di Aquarius dalam House 8 memadukan kepekaan batin yang dalam dengan impian menghadirkan perubahan progresif.',
      sections: [
        {
          label: 'Esensi',
          content:
            'Peka menangkap arus zaman dan tertarik pada ide-ide transformatif yang memberi manfaat luas.',
        },
      ],
    },
  },
];

const PLANETS_PANEL_CODE = [
  {
    id: 'usage',
    label: 'OriasAstrologyPlanetsPanel',
    title: 'PlanetsPanel.tsx — OriasAstrologyPlanetsPanel',
    code: `import { OriasAstrologyPlanetsPanel } from '@bayuharlanpriangga/orias-ui';

export function PlanetaryPositionsBoard() {
  return (
    <OriasAstrologyPlanetsPanel
      title="Planetary Positions"
      planets={[
        { id: 'sun', planetId: 'sun', signId: 'aries', degree: '28° 11′', house: 10, element: 'Fire', modality: 'Cardinal' },
        { id: 'moon', planetId: 'moon', signId: 'leo', degree: '14° 54′', house: 2, element: 'Fire', modality: 'Fixed' },
        { id: 'jupiter', planetId: 'jupiter', signId: 'libra', degree: '12° 08′', house: 4, element: 'Air', modality: 'Cardinal', retrograde: true },
      ]}
    />
  );
}`,
  },
] as const;

export function PlanetsPanel() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="astrology-component-planets-panel">
      <OriasInterpretationProvider
        system="astrology"
        auraTone="prism"
        items={SAMPLE_PLANETS.flatMap((p) => (p.interpretation ? [p.interpretation] : []))}
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Planets Panel"
          padding="lg"
          overflowVisible
          testId="astrology-planets-panel-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasAstrologyPlanetsPanel title="Planetary Positions" planets={SAMPLE_PLANETS} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={PLANETS_PANEL_CODE} />
    </div>
  );
}
