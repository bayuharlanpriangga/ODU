// ============================================================================
// Orias Astrology Icon Catalog — 15 Celestial Bodies/Points + 12 Zodiac Signs
// Element-Harmonized Colors for Signs (Fire · Earth · Air · Water)
// ============================================================================

import {
  ICON_KINETIC_PROFILES,
  type IconKineticProfile,
  type IconKineticType,
} from '../../tokens/Icons/kinetics';

export type OriasAstrologyGroup = 'planet' | 'sign';
export type OriasAstrologyElement = 'api' | 'bumi' | 'udara' | 'air';

export type OriasAstrologyPlanetId =
  | 'sun'
  | 'moon'
  | 'mercury'
  | 'venus'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'pluto'
  | 'north-node'
  | 'south-node'
  | 'chiron'
  | 'lilith'
  | 'fortune';

export type OriasAstrologySignId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type OriasAstrologyIconId = OriasAstrologyPlanetId | OriasAstrologySignId;

export interface OriasAstrologyPalette {
  stroke: string;
  fill: string;
  fillOpacity: number;
  spark: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
}

export interface OriasAstrologyElementMeta {
  id: OriasAstrologyElement;
  label: string;
  labelEn: string;
  palette: OriasAstrologyPalette;
}

export interface OriasAstrologyIconMeta {
  id: OriasAstrologyIconId;
  group: OriasAstrologyGroup;
  name: string;
  label: string;
  symbol: string;
  categoryLabel: string;
  element?: OriasAstrologyElement;
  dateRange?: string;
  keywords: readonly [string, string, string];
  usage: string;
  palette: OriasAstrologyPalette;
}

export const ASTROLOGY_ELEMENT_META: Record<OriasAstrologyElement, OriasAstrologyElementMeta> = {
  api: {
    id: 'api',
    label: 'Api',
    labelEn: 'Fire',
    palette: {
      stroke: '#D94826',
      fill: '#FFD46B',
      fillOpacity: 0.45,
      spark: '#FFD426',
      badgeBg: '#FFF3E8',
      badgeBorder: '#FBC28A',
      badgeText: '#B43414',
    },
  },
  bumi: {
    id: 'bumi',
    label: 'Bumi',
    labelEn: 'Earth',
    palette: {
      stroke: '#0F766E',
      fill: '#99F6E4',
      fillOpacity: 0.5,
      spark: '#FFD426',
      badgeBg: '#E9FBF5',
      badgeBorder: '#7CE6C3',
      badgeText: '#065F46',
    },
  },
  udara: {
    id: 'udara',
    label: 'Udara',
    labelEn: 'Air',
    palette: {
      stroke: '#0A549E',
      fill: '#93D2FF',
      fillOpacity: 0.48,
      spark: '#FFD426',
      badgeBg: '#E8F5FF',
      badgeBorder: '#93D2FF',
      badgeText: '#0A549E',
    },
  },
  air: {
    id: 'air',
    label: 'Air',
    labelEn: 'Water',
    palette: {
      stroke: '#5227CC',
      fill: '#C4B5FD',
      fillOpacity: 0.48,
      spark: '#49A6F2',
      badgeBg: '#F3EEFF',
      badgeBorder: '#C9B6FA',
      badgeText: '#5227CC',
    },
  },
};

export const ORIAS_ASTROLOGY_PLANETS: readonly OriasAstrologyIconMeta[] = [
  {
    id: 'sun',
    group: 'planet',
    name: 'Sun',
    label: 'Matahari',
    symbol: '☉',
    categoryLabel: 'Luminary',
    keywords: ['Identitas', 'Vitalitas', 'Inti Diri'],
    usage: 'Penanda Sun Sign, pusat peta natal, dan energi utama harian.',
    palette: {
      stroke: '#B45309',
      fill: '#FFD426',
      fillOpacity: 0.45,
      spark: '#FFD426',
      badgeBg: '#FFF9DB',
      badgeBorder: '#F4CE4C',
      badgeText: '#92400E',
    },
  },
  {
    id: 'moon',
    group: 'planet',
    name: 'Moon',
    label: 'Bulan',
    symbol: '☽',
    categoryLabel: 'Luminary',
    keywords: ['Emosi', 'Intuisi', 'Naluri'],
    usage: 'Penanda Moon Sign, fase bulan, dan suasana batin.',
    palette: {
      stroke: '#0A549E',
      fill: '#93D2FF',
      fillOpacity: 0.5,
      spark: '#FFD426',
      badgeBg: '#E9F5FF',
      badgeBorder: '#93D2FF',
      badgeText: '#0A549E',
    },
  },
  {
    id: 'mercury',
    group: 'planet',
    name: 'Mercury',
    label: 'Merkurius',
    symbol: '☿',
    categoryLabel: 'Planet Personal',
    keywords: ['Komunikasi', 'Pikiran', 'Logika'],
    usage: 'Penanda gaya komunikasi, proses belajar, dan transit retrograde.',
    palette: {
      stroke: '#0284C7',
      fill: '#BAE6FD',
      fillOpacity: 0.52,
      spark: '#FFD426',
      badgeBg: '#EAF7FF',
      badgeBorder: '#7DD3FC',
      badgeText: '#0369A1',
    },
  },
  {
    id: 'venus',
    group: 'planet',
    name: 'Venus',
    label: 'Venus',
    symbol: '♀',
    categoryLabel: 'Planet Personal',
    keywords: ['Cinta', 'Estetika', 'Harmoni'],
    usage: 'Penanda kecocokan sinastri, nilai keindahan, dan daya tarik.',
    palette: {
      stroke: '#BE185D',
      fill: '#FBCFE8',
      fillOpacity: 0.55,
      spark: '#FFD426',
      badgeBg: '#FDF2F8',
      badgeBorder: '#F9A8D4',
      badgeText: '#9D174D',
    },
  },
  {
    id: 'mars',
    group: 'planet',
    name: 'Mars',
    label: 'Mars',
    symbol: '♂',
    categoryLabel: 'Planet Personal',
    keywords: ['Aksi', 'Keberanian', 'Dorongan'],
    usage: 'Penanda energi tindakan, ambisi, dan inisiatif.',
    palette: {
      stroke: '#D94826',
      fill: '#FED7AA',
      fillOpacity: 0.56,
      spark: '#FFD426',
      badgeBg: '#FFF3EB',
      badgeBorder: '#FDBA74',
      badgeText: '#B43414',
    },
  },
  {
    id: 'jupiter',
    group: 'planet',
    name: 'Jupiter',
    label: 'Jupiter',
    symbol: '♃',
    categoryLabel: 'Planet Sosial',
    keywords: ['Ekspansi', 'Keberuntungan', 'Kebijaksanaan'],
    usage: 'Penanda peluang besar, pertumbuhan, dan optimisme.',
    palette: {
      stroke: '#5227CC',
      fill: '#DDD6FE',
      fillOpacity: 0.52,
      spark: '#FFD426',
      badgeBg: '#F4F0FF',
      badgeBorder: '#C4B5FD',
      badgeText: '#5227CC',
    },
  },
  {
    id: 'saturn',
    group: 'planet',
    name: 'Saturn',
    label: 'Saturnus',
    symbol: '♄',
    categoryLabel: 'Planet Sosial',
    keywords: ['Struktur', 'Disiplin', 'Kedewasaan'],
    usage: 'Penanda Saturn Return, tanggung jawab, dan fondasi waktu.',
    palette: {
      stroke: '#4338CA',
      fill: '#C7D2FE',
      fillOpacity: 0.5,
      spark: '#FFD426',
      badgeBg: '#EEF2FF',
      badgeBorder: '#A5B4FC',
      badgeText: '#3730A3',
    },
  },
  {
    id: 'uranus',
    group: 'planet',
    name: 'Uranus',
    label: 'Uranus',
    symbol: '♅',
    categoryLabel: 'Planet Luar',
    keywords: ['Inovasi', 'Kebebasan', 'Kejutan'],
    usage: 'Penanda terobosan, orisinalitas, dan perubahan mendadak.',
    palette: {
      stroke: '#0E7490',
      fill: '#A5F3FC',
      fillOpacity: 0.52,
      spark: '#49A6F2',
      badgeBg: '#ECFEFF',
      badgeBorder: '#67E8F9',
      badgeText: '#155E75',
    },
  },
  {
    id: 'neptune',
    group: 'planet',
    name: 'Neptune',
    label: 'Neptunus',
    symbol: '♆',
    categoryLabel: 'Planet Luar',
    keywords: ['Mimpi', 'Spiritualitas', 'Imajinasi'],
    usage: 'Penanda inspirasi seni, empati mistis, dan visi batin.',
    palette: {
      stroke: '#3B28CC',
      fill: '#93D2FF',
      fillOpacity: 0.5,
      spark: '#93D2FF',
      badgeBg: '#EFF4FF',
      badgeBorder: '#93D2FF',
      badgeText: '#3B28CC',
    },
  },
  {
    id: 'pluto',
    group: 'planet',
    name: 'Pluto',
    label: 'Pluto',
    symbol: '♇',
    categoryLabel: 'Planet Luar',
    keywords: ['Transformasi', 'Kedalaman', 'Kelahiran Ulang'],
    usage: 'Penanda evolusi jiwa, kekuatan tersembunyi, dan pembaruan total.',
    palette: {
      stroke: '#581C87',
      fill: '#D8B4FE',
      fillOpacity: 0.5,
      spark: '#FFD426',
      badgeBg: '#FAF5FF',
      badgeBorder: '#D8B4FE',
      badgeText: '#581C87',
    },
  },
  {
    id: 'north-node',
    group: 'planet',
    name: 'North Node',
    label: 'North Node',
    symbol: '☊',
    categoryLabel: 'Titik Lunar',
    keywords: ['Arah Takdir', 'Pertumbuhan', 'Misi Jiwa'],
    usage: 'Penanda arah perkembangan jiwa (Rahu) di bagan kelahiran.',
    palette: {
      stroke: '#5227CC',
      fill: '#FFE678',
      fillOpacity: 0.48,
      spark: '#FFD426',
      badgeBg: '#F6F2FF',
      badgeBorder: '#C7B4FA',
      badgeText: '#5227CC',
    },
  },
  {
    id: 'south-node',
    group: 'planet',
    name: 'South Node',
    label: 'South Node',
    symbol: '☋',
    categoryLabel: 'Titik Lunar',
    keywords: ['Bakat Bawaan', 'Masa Lalu', 'Pelepasan'],
    usage: 'Penanda pola bawaan & kenyamanan lama (Ketu) untuk diseimbangkan.',
    palette: {
      stroke: '#475569',
      fill: '#CBD5E1',
      fillOpacity: 0.55,
      spark: '#93D2FF',
      badgeBg: '#F1F5F9',
      badgeBorder: '#CBD5E1',
      badgeText: '#334155',
    },
  },
  {
    id: 'chiron',
    group: 'planet',
    name: 'Chiron',
    label: 'Chiron',
    symbol: '⚷',
    categoryLabel: 'Asteroid',
    keywords: ['Penyembuhan', 'Kunci Batin', 'Kebijaksanaan'],
    usage: 'Penanda Wounded Healer: luka terdalam yang menjadi sumber penyembuhan.',
    palette: {
      stroke: '#0F766E',
      fill: '#99F6E4',
      fillOpacity: 0.52,
      spark: '#FFD426',
      badgeBg: '#F0FDFA',
      badgeBorder: '#5EEAD4',
      badgeText: '#115E59',
    },
  },
  {
    id: 'lilith',
    group: 'planet',
    name: 'Lilith',
    label: 'Black Moon Lilith',
    symbol: '⚸',
    categoryLabel: 'Titik Lunar',
    keywords: ['Otentisitas', 'Kemandirian', 'Sisi Liar'],
    usage: 'Penanda keberanian tampil jujur, batas personal, dan daya magnetis.',
    palette: {
      stroke: '#3B1899',
      fill: '#C4B5FD',
      fillOpacity: 0.54,
      spark: '#FFD426',
      badgeBg: '#F3EEFF',
      badgeBorder: '#B79CF8',
      badgeText: '#3B1899',
    },
  },
  {
    id: 'fortune',
    group: 'planet',
    name: 'Part of Fortune',
    label: 'Fortune',
    symbol: '⊗',
    categoryLabel: 'Titik Arab',
    keywords: ['Aliran Rezeki', 'Harmoni', 'Keberuntungan'],
    usage: 'Penanda Pars Fortunae: titik selaras Matahari, Bulan, dan Ascendant.',
    palette: {
      stroke: '#A16207',
      fill: '#FFD426',
      fillOpacity: 0.46,
      spark: '#49A6F2',
      badgeBg: '#FEFCE8',
      badgeBorder: '#FDE047',
      badgeText: '#854D0E',
    },
  },
] as const;

export const ORIAS_ASTROLOGY_SIGNS: readonly OriasAstrologyIconMeta[] = [
  {
    id: 'aries',
    group: 'sign',
    name: 'Aries',
    label: 'Aries',
    symbol: '♈',
    categoryLabel: 'Elemen Api · Kardinal',
    element: 'api',
    dateRange: '21 Mar – 19 Apr',
    keywords: ['Pelopor', 'Berani', 'Spontan'],
    usage: 'Tanda Zodiak Api pertama: energi inisiatif dan semangat mulai.',
    palette: ASTROLOGY_ELEMENT_META.api.palette,
  },
  {
    id: 'taurus',
    group: 'sign',
    name: 'Taurus',
    label: 'Taurus',
    symbol: '♉',
    categoryLabel: 'Elemen Bumi · Tetap',
    element: 'bumi',
    dateRange: '20 Apr – 20 Mei',
    keywords: ['Stabil', 'Setia', 'Kenyamanan'],
    usage: 'Tanda Zodiak Bumi: keteguhan, ketenangan, dan apresiasi keindahan nyata.',
    palette: ASTROLOGY_ELEMENT_META.bumi.palette,
  },
  {
    id: 'gemini',
    group: 'sign',
    name: 'Gemini',
    label: 'Gemini',
    symbol: '♊',
    categoryLabel: 'Elemen Udara · Mutabel',
    element: 'udara',
    dateRange: '21 Mei – 20 Jun',
    keywords: ['Komunikatif', 'Cerdas', 'Adaptif'],
    usage: 'Tanda Zodiak Udara: rasa ingin tahu cepat, ide segar, dan kelincahan kata.',
    palette: ASTROLOGY_ELEMENT_META.udara.palette,
  },
  {
    id: 'cancer',
    group: 'sign',
    name: 'Cancer',
    label: 'Cancer',
    symbol: '♋',
    categoryLabel: 'Elemen Air · Kardinal',
    element: 'air',
    dateRange: '21 Jun – 22 Jul',
    keywords: ['Empati', 'Pelindung', 'Intuitif'],
    usage: 'Tanda Zodiak Air: kehangatan rumah, kepedulian, dan kepekaan rasa.',
    palette: ASTROLOGY_ELEMENT_META.air.palette,
  },
  {
    id: 'leo',
    group: 'sign',
    name: 'Leo',
    label: 'Leo',
    symbol: '♌',
    categoryLabel: 'Elemen Api · Tetap',
    element: 'api',
    dateRange: '23 Jul – 22 Agu',
    keywords: ['Karisma', 'Kreatif', 'Hangat'],
    usage: 'Tanda Zodiak Api: ekspresi diri bersinar, kepemimpinan, dan kemurahan hati.',
    palette: ASTROLOGY_ELEMENT_META.api.palette,
  },
  {
    id: 'virgo',
    group: 'sign',
    name: 'Virgo',
    label: 'Virgo',
    symbol: '♍',
    categoryLabel: 'Elemen Bumi · Mutabel',
    element: 'bumi',
    dateRange: '23 Agu – 22 Sep',
    keywords: ['Teliti', 'Analitis', 'Penolong'],
    usage: 'Tanda Zodiak Bumi: ketajaman detail, kerapian sistem, dan dedikasi tulus.',
    palette: ASTROLOGY_ELEMENT_META.bumi.palette,
  },
  {
    id: 'libra',
    group: 'sign',
    name: 'Libra',
    label: 'Libra',
    symbol: '♎',
    categoryLabel: 'Elemen Udara · Kardinal',
    element: 'udara',
    dateRange: '23 Sep – 22 Okt',
    keywords: ['Harmoni', 'Adil', 'Diplomatis'],
    usage: 'Tanda Zodiak Udara: keseimbangan relasi, estetika halus, dan keadilan.',
    palette: ASTROLOGY_ELEMENT_META.udara.palette,
  },
  {
    id: 'scorpio',
    group: 'sign',
    name: 'Scorpio',
    label: 'Scorpio',
    symbol: '♏',
    categoryLabel: 'Elemen Air · Tetap',
    element: 'air',
    dateRange: '23 Okt – 21 Nov',
    keywords: ['Mendalam', 'Magnetis', 'Transformatif'],
    usage: 'Tanda Zodiak Air: keteguhan batin, misteri, dan ketajaman intuisi.',
    palette: ASTROLOGY_ELEMENT_META.air.palette,
  },
  {
    id: 'sagittarius',
    group: 'sign',
    name: 'Sagittarius',
    label: 'Sagittarius',
    symbol: '♐',
    categoryLabel: 'Elemen Api · Mutabel',
    element: 'api',
    dateRange: '22 Nov – 21 Des',
    keywords: ['Petualang', 'Optimis', 'Filosofis'],
    usage: 'Tanda Zodiak Api: semangat eksplorasi, kebebasan, dan wawasan luas.',
    palette: ASTROLOGY_ELEMENT_META.api.palette,
  },
  {
    id: 'capricorn',
    group: 'sign',
    name: 'Capricorn',
    label: 'Capricorn',
    symbol: '♑',
    categoryLabel: 'Elemen Bumi · Kardinal',
    element: 'bumi',
    dateRange: '22 Des – 19 Jan',
    keywords: ['Ambisius', 'Tangguh', 'Terstruktur'],
    usage: 'Tanda Zodiak Bumi: ketekunan mendaki puncak dan visi jangka panjang.',
    palette: ASTROLOGY_ELEMENT_META.bumi.palette,
  },
  {
    id: 'aquarius',
    group: 'sign',
    name: 'Aquarius',
    label: 'Aquarius',
    symbol: '♒',
    categoryLabel: 'Elemen Udara · Tetap',
    element: 'udara',
    dateRange: '20 Jan – 18 Feb',
    keywords: ['Visioner', 'Unik', 'Humanis'],
    usage: 'Tanda Zodiak Udara: pemikiran futuristik, komunitas, dan orisinalitas.',
    palette: ASTROLOGY_ELEMENT_META.udara.palette,
  },
  {
    id: 'pisces',
    group: 'sign',
    name: 'Pisces',
    label: 'Pisces',
    symbol: '♓',
    categoryLabel: 'Elemen Air · Mutabel',
    element: 'air',
    dateRange: '19 Feb – 20 Mar',
    keywords: ['Imajinatif', 'Peka', 'Puitis'],
    usage: 'Tanda Zodiak Air: welas asih luas, dunia mimpi, dan kreativitas mengalir.',
    palette: ASTROLOGY_ELEMENT_META.air.palette,
  },
] as const;

export const ORIAS_ASTROLOGY_ICONS: readonly OriasAstrologyIconMeta[] = [
  ...ORIAS_ASTROLOGY_PLANETS,
  ...ORIAS_ASTROLOGY_SIGNS,
];

const ASTROLOGY_BY_ID = new Map<OriasAstrologyIconId, OriasAstrologyIconMeta>(
  ORIAS_ASTROLOGY_ICONS.map((item) => [item.id, item])
);

export function getAstrologyIconById(id: string): OriasAstrologyIconMeta | undefined {
  return ASTROLOGY_BY_ID.get(id as OriasAstrologyIconId);
}

export function getZodiacSignsByElement(
  element: OriasAstrologyElement
): readonly OriasAstrologyIconMeta[] {
  return ORIAS_ASTROLOGY_SIGNS.filter((sign) => sign.element === element);
}

export function filterAstrologyIcons(
  group: OriasAstrologyGroup | 'all',
  query = '',
  element: OriasAstrologyElement | 'all' = 'all'
): OriasAstrologyIconMeta[] {
  const q = query.trim().toLowerCase();
  return ORIAS_ASTROLOGY_ICONS.filter((item) => {
    if (group !== 'all' && item.group !== group) return false;
    if (element !== 'all' && item.element !== element) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.label.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
      (item.element && item.element.includes(q))
    );
  });
}

const ASTROLOGY_KINETIC_MAP: Record<OriasAstrologyIconId, IconKineticType> = {
  sun: 'dial-sweep',
  moon: 'dial-sweep',
  mercury: 'vector-launch',
  venus: 'prism-snap',
  mars: 'vector-launch',
  jupiter: 'telemetry-surge',
  saturn: 'dial-sweep',
  uranus: 'prism-snap',
  neptune: 'telemetry-surge',
  pluto: 'seal-confirm',
  'north-node': 'prism-snap',
  'south-node': 'dial-sweep',
  chiron: 'seal-confirm',
  lilith: 'seal-confirm',
  fortune: 'dial-sweep',
  aries: 'vector-launch',
  taurus: 'seal-confirm',
  gemini: 'prism-snap',
  cancer: 'dial-sweep',
  leo: 'telemetry-surge',
  virgo: 'prism-snap',
  libra: 'dial-sweep',
  scorpio: 'vector-launch',
  sagittarius: 'vector-launch',
  capricorn: 'telemetry-surge',
  aquarius: 'prism-snap',
  pisces: 'seal-confirm',
};

export function getAstrologyKineticProfile(id: OriasAstrologyIconId): IconKineticProfile {
  const type = ASTROLOGY_KINETIC_MAP[id] ?? 'prism-snap';
  return ICON_KINETIC_PROFILES[type];
}
