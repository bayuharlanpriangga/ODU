// ============================================================================
// Orias Numerology Catalog
// 9 Core Vibrations (1–9) + 3 Master Numbers (11, 22, 33) = 12 Arcane Numbers
// ============================================================================

export type OriasNumerologyId =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '11'
  | '22'
  | '33';

export type OriasNumerologyGroup = 'core' | 'master';

export interface OriasNumerologyPalette {
  primary: string;
  light: string;
  rich: string;
  deep: string;
  spark: string;
  accent: string;
  softBg: string;
  border: string;
  text: string;
}

export interface OriasNumerologyData {
  id: OriasNumerologyId;
  value: number;
  group: OriasNumerologyGroup;
  archetype: string;
  archetypeId: string;
  planet: string;
  element: string;
  keywords: readonly [string, string, string];
  description: string;
  palette: OriasNumerologyPalette;
}

export const NUMEROLOGY_GROUP_META: Record<
  OriasNumerologyGroup,
  { id: OriasNumerologyGroup; label: string; subtitle: string }
> = {
  core: {
    id: 'core',
    label: 'Core Numbers (1–9)',
    subtitle: 'Sembilan getaran dasar perjalanan jiwa dalam numerologi Pythagoras',
  },
  master: {
    id: 'master',
    label: 'Master Numbers (11, 22, 33)',
    subtitle: 'Tiga angka gerbang frekuensi tinggi dengan aura penyihir agung',
  },
};

export const ORIAS_NUMEROLOGY_NUMBERS: readonly OriasNumerologyData[] = [
  {
    id: '1',
    value: 1,
    group: 'core',
    archetype: 'The Solar Pioneer',
    archetypeId: 'Pionir Surya',
    planet: 'Matahari',
    element: 'Api',
    keywords: ['Inisiatif', 'Kepemimpinan', 'Keberanian'],
    description:
      'Percikan awal segala ciptaan—mandiri, berani membuka jalan baru, dan memancarkan tekad secerah mentari pagi.',
    palette: {
      primary: '#F59E0B',
      light: '#FDE68A',
      rich: '#D97706',
      deep: '#451A03',
      spark: '#FFD426',
      accent: '#FB923C',
      softBg: '#FFFBEB',
      border: '#FDE68A',
      text: '#92400E',
    },
  },
  {
    id: '2',
    value: 2,
    group: 'core',
    archetype: 'The Lunar Diplomat',
    archetypeId: 'Diplomat Rembulan',
    planet: 'Bulan',
    element: 'Air',
    keywords: ['Harmoni', 'Intuisi', 'Empati'],
    description:
      'Kelembutan dua sisi yang saling melengkapi—peka membaca perasaan, menyatukan perbedaan, dan menjaga keseimbangan.',
    palette: {
      primary: '#49A6F2',
      light: '#BAE6FD',
      rich: '#2563EB',
      deep: '#172554',
      spark: '#FFD426',
      accent: '#93D2FF',
      softBg: '#F0F9FF',
      border: '#BAE6FD',
      text: '#1E40AF',
    },
  },
  {
    id: '3',
    value: 3,
    group: 'core',
    archetype: 'The Prism Muse',
    archetypeId: 'Musi Prisma',
    planet: 'Jupiter',
    element: 'Api',
    keywords: ['Kreativitas', 'Ekspresi', 'Sukacita'],
    description:
      'Pesta warna, imajinasi, dan daya tutur memikat—mengubah ide sederhana menjadi karya yang menghidupkan ruangan.',
    palette: {
      primary: '#A855F7',
      light: '#E9D5FF',
      rich: '#7E22CE',
      deep: '#2E1065',
      spark: '#FFD426',
      accent: '#F472B6',
      softBg: '#FAF5FF',
      border: '#E9D5FF',
      text: '#6B21A8',
    },
  },
  {
    id: '4',
    value: 4,
    group: 'core',
    archetype: 'The Sacred Architect',
    archetypeId: 'Arsitek Sakral',
    planet: 'Uranus / Bumi',
    element: 'Tanah',
    keywords: ['Struktur', 'Ketekunan', 'Fondasi'],
    description:
      'Empat penjuru kompas yang kokoh—membangun sistem nyata, rapi, dan dapat diandalkan dari mimpi yang terukur.',
    palette: {
      primary: '#10B981',
      light: '#A7F3D0',
      rich: '#059669',
      deep: '#064E3B',
      spark: '#FFD426',
      accent: '#34D399',
      softBg: '#ECFDF5',
      border: '#A7F3D0',
      text: '#065F46',
    },
  },
  {
    id: '5',
    value: 5,
    group: 'core',
    archetype: 'The Celestial Voyager',
    archetypeId: 'Pengelana Langit',
    planet: 'Merkurius',
    element: 'Udara',
    keywords: ['Kebebasan', 'Adaptasi', 'Petualangan'],
    description:
      'Angin perubahan yang lincah dan penuh rasa ingin tahu—cepat belajar, dinamis, dan membawa kejutan segar.',
    palette: {
      primary: '#06B6D4',
      light: '#A5F3FC',
      rich: '#0891B2',
      deep: '#164E63',
      spark: '#FFD426',
      accent: '#38BDF8',
      softBg: '#ECFEFF',
      border: '#A5F3FC',
      text: '#155E75',
    },
  },
  {
    id: '6',
    value: 6,
    group: 'core',
    archetype: 'The Crystal Guardian',
    archetypeId: 'Penjaga Kristal',
    planet: 'Venus',
    element: 'Tanah',
    keywords: ['Kasih', 'Tanggung Jawab', 'Estetika'],
    description:
      'Pelindung hangat dengan cita rasa keindahan—merawat orang tersayang serta menciptakan ruang yang damai dan selaras.',
    palette: {
      primary: '#EC4899',
      light: '#FBCFE8',
      rich: '#DB2777',
      deep: '#500724',
      spark: '#FFD426',
      accent: '#FB7185',
      softBg: '#FDF2F8',
      border: '#FBCFE8',
      text: '#9D174D',
    },
  },
  {
    id: '7',
    value: 7,
    group: 'core',
    archetype: 'The Astral Mystic',
    archetypeId: 'Mistikus Astral',
    planet: 'Neptunus',
    element: 'Air',
    keywords: ['Kebijaksanaan', 'Analisis', 'Kontemplasi'],
    description:
      'Penyelam rahasia semesta—tajam mengamati pola tersembunyi, tenang dalam refleksi, dan kaya wawasan spiritual.',
    palette: {
      primary: '#5227CC',
      light: '#C4B5FD',
      rich: '#3B1899',
      deep: '#1A1429',
      spark: '#FFD426',
      accent: '#818CF8',
      softBg: '#F5F3FF',
      border: '#DDD6FE',
      text: '#4C1D95',
    },
  },
  {
    id: '8',
    value: 8,
    group: 'core',
    archetype: 'The Sovereign Infinity',
    archetypeId: 'Kedaulatan Abadi',
    planet: 'Saturnus',
    element: 'Logam',
    keywords: ['Kelimpahan', 'Otoritas', 'Manifestasi'],
    description:
      'Simbol putaran tak terbatas antara niat dan hasil—strategis, berwibawa, dan piawai mewujudkan visi besar.',
    palette: {
      primary: '#EAB308',
      light: '#FEF08A',
      rich: '#B45309',
      deep: '#422006',
      spark: '#FFFBEB',
      accent: '#F59E0B',
      softBg: '#FEFCE8',
      border: '#FDE047',
      text: '#854D0E',
    },
  },
  {
    id: '9',
    value: 9,
    group: 'core',
    archetype: 'The Cosmic Lantern',
    archetypeId: 'Lentera Kosmik',
    planet: 'Mars / Pluto',
    element: 'Api',
    keywords: ['Kemanusiaan', 'Penyelesaian', 'Welasan Asih'],
    description:
      'Puncak siklus sembilan—berjiwa luas, pemurah, dan menyalakan lentera inspirasi bagi banyak orang di sekitarnya.',
    palette: {
      primary: '#6366F1',
      light: '#C7D2FE',
      rich: '#4338CA',
      deep: '#1E1B4B',
      spark: '#FFD426',
      accent: '#60A5FA',
      softBg: '#EEF2FF',
      border: '#C7D2FE',
      text: '#3730A3',
    },
  },
  {
    id: '11',
    value: 11,
    group: 'master',
    archetype: 'Master Illuminator',
    archetypeId: 'Penerang Agung',
    planet: 'Uranus · Bulan',
    element: 'Cahaya',
    keywords: ['Ilham', 'Visioner', 'Katalis'],
    description:
      'Gerbang kembar intuisi murni—menangkap kilatan ide melampaui zaman dan menyalakan kesadaran baru bagi dunia.',
    palette: {
      primary: '#6D28D9',
      light: '#DDD6FE',
      rich: '#4C1D95',
      deep: '#1A1429',
      spark: '#FFD426',
      accent: '#49A6F2',
      softBg: '#F5F3FF',
      border: '#C4B5FD',
      text: '#4C1D95',
    },
  },
  {
    id: '22',
    value: 22,
    group: 'master',
    archetype: 'Master Architect',
    archetypeId: 'Mahakarya Arsitek',
    planet: 'Pluto · Saturnus',
    element: 'Kristal',
    keywords: ['Warisan', 'Skala Besar', 'Presisi'],
    description:
      'Pemimpi pragmatis tingkat legendaris—menerjemahkan visi kosmik menjadi struktur nyata yang bertahan lintas generasi.',
    palette: {
      primary: '#0EA5E9',
      light: '#BAE6FD',
      rich: '#0369A1',
      deep: '#0C2D48',
      spark: '#FFD426',
      accent: '#34D399',
      softBg: '#F0F9FF',
      border: '#7DD3FC',
      text: '#075985',
    },
  },
  {
    id: '33',
    value: 33,
    group: 'master',
    archetype: 'Master Archmage',
    archetypeId: 'Mahaguru Penyihir',
    planet: 'Neptunus · Venus',
    element: 'Aether',
    keywords: ['Bimbingan', 'Penyembuhan', 'Alkimia Kasih'],
    description:
      'Frekuensi guru agung penuh sukacita—memadukan visi, kreativitas, dan empati untuk mengangkat potensi sesama.',
    palette: {
      primary: '#D946EF',
      light: '#F5D0FE',
      rich: '#86198F',
      deep: '#2E1065',
      spark: '#FFD426',
      accent: '#F59E0B',
      softBg: '#FDF4FF',
      border: '#F0ABFC',
      text: '#86198F',
    },
  },
] as const;

export function getNumerologyById(
  id: OriasNumerologyId | number | string
): OriasNumerologyData | undefined {
  const key = String(id).trim();
  return ORIAS_NUMEROLOGY_NUMBERS.find((item) => item.id === key);
}

export function getNumerologyByGroup(
  group: OriasNumerologyGroup
): readonly OriasNumerologyData[] {
  return ORIAS_NUMEROLOGY_NUMBERS.filter((item) => item.group === group);
}
