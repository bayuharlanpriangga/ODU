import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasAstrologyHousesGrid,
  OriasAstrologyIcon,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  type OriasAstrologyHouseRow,
} from '@orias/ui';

const SAMPLE_HOUSES: readonly OriasAstrologyHouseRow[] = [
  {
    house: 1,
    signId: 'cancer',
    degree: '2° 02′',
    rulerId: 'moon',
    interpretation: {
      id: 'house-1',
      eyebrow: 'Angular House · Ascendant (ASC)',
      badge: '2° 02′ Cancer',
      title: 'House 1 in Cancer',
      subtitle: 'Ruled by Moon · Self & Identity',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="cancer" size={24} active showSpark={false} />,
      keywords: ['Intuisi', 'Kehangatan', 'Kesan Pertama'],
      summary:
        'Rumah pertama di Cancer menjadikan kepekaan emosional dan naluri pelindung sebagai pintu utama caramu hadir di dunia.',
    },
  },
  {
    house: 2,
    signId: 'leo',
    degree: '1° 17′',
    rulerId: 'sun',
    interpretation: {
      id: 'house-2',
      eyebrow: 'House Cusp · House 2',
      badge: '1° 17′ Leo',
      title: 'House 2 in Leo',
      subtitle: 'Ruled by Sun · Values & Resources',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="leo" size={24} active showSpark={false} />,
      keywords: ['Nilai Diri', 'Kemandirian', 'Kemurahan Hati'],
      summary:
        'House 2 di Leo menumbuhkan rasa percaya diri melalui karya orisinal serta pengelolaan sumber daya yang berani dan bermartabat.',
    },
  },
  {
    house: 3,
    signId: 'virgo',
    degree: '2° 46′',
    rulerId: 'mercury',
    interpretation: {
      id: 'house-3',
      eyebrow: 'House Cusp · House 3',
      badge: '2° 46′ Virgo',
      title: 'House 3 in Virgo',
      subtitle: 'Ruled by Mercury · Mind & Voice',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="virgo" size={24} active showSpark={false} />,
      keywords: ['Analitis', 'Rapi', 'Komunikatif'],
      summary:
        'House 3 di Virgo memberi gaya komunikasi yang terstruktur, teliti pada detail, dan piawai menyederhanakan konsep rumit.',
    },
  },
  {
    house: 4,
    signId: 'libra',
    degree: '5° 36′',
    rulerId: 'venus',
    interpretation: {
      id: 'house-4',
      eyebrow: 'Angular House · Imum Coeli (IC)',
      badge: '5° 36′ Libra',
      title: 'House 4 in Libra',
      subtitle: 'Ruled by Venus · Home & Roots',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="libra" size={24} active showSpark={false} />,
      keywords: ['Harmoni Rumah', 'Estetika', 'Keseimbangan'],
      summary:
        'Imum Coeli di Libra mencari ketenangan batin melalui ruang tinggal yang selaras, estetis, dan relasi keluarga yang seimbang.',
    },
  },
  {
    house: 5,
    signId: 'scorpio',
    degree: '6° 56′',
    rulerId: 'pluto',
    interpretation: {
      id: 'house-5',
      eyebrow: 'House Cusp · House 5',
      badge: '6° 56′ Scorpio',
      title: 'House 5 in Scorpio',
      subtitle: 'Ruled by Pluto · Joy & Creativity',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="scorpio" size={24} active showSpark={false} />,
      keywords: ['Intensitas Kreatif', 'Passion', 'Mendalam'],
      summary:
        'House 5 di Scorpio melahirkan ekspresi kreatif yang total, penuh gairah, dan mampu menyentuh lapisan emosi yang dalam.',
    },
  },
  {
    house: 6,
    signId: 'sagittarius',
    degree: '5° 20′',
    rulerId: 'jupiter',
    interpretation: {
      id: 'house-6',
      eyebrow: 'House Cusp · House 6',
      badge: '5° 20′ Sagittarius',
      title: 'House 6 in Sagittarius',
      subtitle: 'Ruled by Jupiter · Craft & Ritual',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="sagittarius" size={24} active showSpark={false} />,
      keywords: ['Fleksibel', 'Pembelajar', 'Antusias'],
      summary:
        'House 6 di Sagittarius membuat rutinitas kerja paling hidup ketika punya ruang eksplorasi, makna luas, dan tantangan baru.',
    },
  },
  {
    house: 7,
    signId: 'capricorn',
    degree: '2° 02′',
    rulerId: 'saturn',
    interpretation: {
      id: 'house-7',
      eyebrow: 'Angular House · Descendant (DSC)',
      badge: '2° 02′ Capricorn',
      title: 'House 7 in Capricorn',
      subtitle: 'Ruled by Saturn · Partners & Mirrors',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="capricorn" size={24} active showSpark={false} />,
      keywords: ['Komitmen', 'Dewasa', 'Kolaborasi Solid'],
      summary:
        'Descendant di Capricorn menghargai kemitraan yang serius, saling menopang secara nyata, dan bertumbuh kuat dalam jangka panjang.',
    },
  },
  {
    house: 8,
    signId: 'aquarius',
    degree: '1° 17′',
    rulerId: 'uranus',
    interpretation: {
      id: 'house-8',
      eyebrow: 'House Cusp · House 8',
      badge: '1° 17′ Aquarius',
      title: 'House 8 in Aquarius',
      subtitle: 'Ruled by Uranus · Depth & Alchemy',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="aquarius" size={24} active showSpark={false} />,
      keywords: ['Transformasi', 'Objektif', 'Terobosan'],
      summary:
        'House 8 di Aquarius membantumu melewati fase perubahan besar dengan kejernihan nalar dan keberanian melepas pola usang.',
    },
  },
  {
    house: 9,
    signId: 'pisces',
    degree: '2° 46′',
    rulerId: 'neptune',
    interpretation: {
      id: 'house-9',
      eyebrow: 'House Cusp · House 9',
      badge: '2° 46′ Pisces',
      title: 'House 9 in Pisces',
      subtitle: 'Ruled by Neptune · Horizon & Wisdom',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="pisces" size={24} active showSpark={false} />,
      keywords: ['Filosofis', 'Intuitif', 'Wawasan Luas'],
      summary:
        'House 9 di Pisces memperluas cara pandang hidup lewat empati universal, ketertarikan spiritual, dan imajinasi yang kaya.',
    },
  },
  {
    house: 10,
    signId: 'aries',
    degree: '5° 36′',
    rulerId: 'mars',
    interpretation: {
      id: 'house-10',
      eyebrow: 'Angular House · Midheaven (MC)',
      badge: '5° 36′ Aries',
      title: 'House 10 in Aries',
      subtitle: 'Ruled by Mars · Calling & Legacy',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="aries" size={24} active showSpark={false} />,
      keywords: ['Pionir', 'Karier', 'Keberanian'],
      summary:
        'Midheaven di Aries mendorongmu membangun reputasi lewat inisiatif mandiri, keberanian mengambil peran depan, dan eksekusi cepat.',
    },
  },
  {
    house: 11,
    signId: 'taurus',
    degree: '6° 56′',
    rulerId: 'venus',
    interpretation: {
      id: 'house-11',
      eyebrow: 'House Cusp · House 11',
      badge: '6° 56′ Taurus',
      title: 'House 11 in Taurus',
      subtitle: 'Ruled by Venus · Tribe & Vision',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="taurus" size={24} active showSpark={false} />,
      keywords: ['Komunitas Loyal', 'Visi Nyata', 'Stabil'],
      summary:
        'House 11 di Taurus menarik lingkaran pertemanan yang hangat, setia, dan kolaboratif dalam mewujudkan impian secara bertahap.',
    },
  },
  {
    house: 12,
    signId: 'gemini',
    degree: '5° 20′',
    rulerId: 'mercury',
    interpretation: {
      id: 'house-12',
      eyebrow: 'House Cusp · House 12',
      badge: '5° 20′ Gemini',
      title: 'House 12 in Gemini',
      subtitle: 'Ruled by Mercury · Dreams & Unseen',
      tone: 'prism',
      icon: <OriasAstrologyIcon id="gemini" size={24} active showSpark={false} />,
      keywords: ['Reflektif', 'Bawah Sadar Aktif', 'Kreatif'],
      summary:
        'House 12 di Gemini menyimpan gudang gagasan bawah sadar yang sangat aktif; menulis atau merenung tenang membantu menjernihkan pikiran.',
    },
  },
];

const HOUSE_GRID_CODE = [
  {
    id: 'usage',
    label: 'OriasAstrologyHousesGrid',
    title: 'HouseGrid.tsx — OriasAstrologyHousesGrid',
    code: `import { OriasAstrologyHousesGrid } from '@bayuharlanpriangga/orias-ui';

export function NatalHousesBoard() {
  return (
    <OriasAstrologyHousesGrid
      title="House Cusps (1–12)"
      houses={[
        { house: 1, signId: 'cancer', degree: '2° 02′', rulerId: 'moon' },
        { house: 4, signId: 'libra', degree: '5° 36′', rulerId: 'venus' },
        { house: 7, signId: 'capricorn', degree: '2° 02′', rulerId: 'saturn' },
        { house: 10, signId: 'aries', degree: '5° 36′', rulerId: 'mars' },
      ]}
    />
  );
}`,
  },
] as const;

export function HouseGrid() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="astrology-component-house-grid">
      <OriasInterpretationProvider
        system="astrology"
        auraTone="prism"
        items={SAMPLE_HOUSES.flatMap((h) => (h.interpretation ? [h.interpretation] : []))}
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. House Grid"
          padding="lg"
          overflowVisible
          testId="astrology-house-grid-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasAstrologyHousesGrid title="House Cusps (1–12)" houses={SAMPLE_HOUSES} />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={HOUSE_GRID_CODE} />
    </div>
  );
}
