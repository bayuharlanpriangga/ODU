// ============================================================================
// Orias Zi Wei Dou Shu (紫微斗数 · Purple Star Astrology) Catalog
// 14 Major Stars (6 Northern Dipper + 8 Southern Dipper) + 4 Si Hua Seals
// ============================================================================

export type OriasZiWeiStarId =
  | 'zi-wei'
  | 'tian-ji'
  | 'tai-yang'
  | 'wu-qu'
  | 'tian-tong'
  | 'lian-zhen'
  | 'tian-fu'
  | 'tai-yin'
  | 'tan-lang'
  | 'ju-men'
  | 'tian-xiang'
  | 'tian-liang'
  | 'qi-sha'
  | 'po-jun';

export type OriasZiWeiSiHuaId = 'hua-lu' | 'hua-quan' | 'hua-ke' | 'hua-ji';

export type OriasZiWeiArtworkId = OriasZiWeiStarId | OriasZiWeiSiHuaId;

export type OriasZiWeiStarGroup = 'north' | 'south';

export type OriasZiWeiBrightness = 'Miao' | 'Wang' | 'De' | 'Li' | 'Ping' | 'Bu' | 'Xian';

export type OriasZiWeiBranch =
  | 'Zi'
  | 'Chou'
  | 'Yin'
  | 'Mao'
  | 'Chen'
  | 'Si'
  | 'Wu'
  | 'Wei'
  | 'Shen'
  | 'You'
  | 'Xu'
  | 'Hai';

export interface OriasZiWeiPalette {
  primary: string;
  light: string;
  rich: string;
  deep: string;
  spark: string;
  softBg: string;
  border: string;
}

export interface OriasZiWeiStarData {
  id: OriasZiWeiStarId;
  name: string;
  hanzi: string;
  group: OriasZiWeiStarGroup;
  title: string;
  titleId: string;
  element: string;
  keywords: readonly [string, string, string];
  description: string;
  palette: OriasZiWeiPalette;
}

export interface OriasZiWeiSiHuaData {
  id: OriasZiWeiSiHuaId;
  name: string;
  hanzi: string;
  shortHanzi: string;
  title: string;
  titleId: string;
  keywords: readonly [string, string, string];
  description: string;
  palette: OriasZiWeiPalette;
}

export const ZIWEI_BRANCH_ORDER: readonly OriasZiWeiBranch[] = [
  'Zi',
  'Chou',
  'Yin',
  'Mao',
  'Chen',
  'Si',
  'Wu',
  'Wei',
  'Shen',
  'You',
  'Xu',
  'Hai',
] as const;

export const ZIWEI_BRIGHTNESS_META: Record<
  OriasZiWeiBrightness,
  { label: string; hanzi: string; color: string; bg: string; border: string }
> = {
  Miao: { label: 'Miao', hanzi: '庙', color: '#5227CC', bg: '#F4F0FF', border: '#D4C5FA' },
  Wang: { label: 'Wang', hanzi: '旺', color: '#0369A1', bg: '#EFF8FF', border: '#B6DEFC' },
  De: { label: 'De', hanzi: '得', color: '#047857', bg: '#ECFDF5', border: '#A7E8D0' },
  Li: { label: 'Li', hanzi: '利', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE' },
  Ping: { label: 'Ping', hanzi: '平', color: '#64748B', bg: '#F8FAFC', border: '#CBD5E1' },
  Bu: { label: 'Bu', hanzi: '不', color: '#B45309', bg: '#FFFBEB', border: '#FDE68A' },
  Xian: { label: 'Xian', hanzi: '陷', color: '#BE123C', bg: '#FFF1F5', border: '#FBCFE8' },
};

export const ORIAS_ZIWEI_MAJOR_STARS: readonly OriasZiWeiStarData[] = [
  {
    id: 'zi-wei',
    name: 'Zi Wei',
    hanzi: '紫微',
    group: 'north',
    title: 'The Emperor Star',
    titleId: 'Bintang Kaisar Utara',
    element: 'Yin Earth',
    keywords: ['Kedaulatan', 'Wibawa', 'Kepemimpinan'],
    description:
      'Bintang kutub tertinggi dalam Zi Wei Dou Shu—lambang kehormatan, pengendalian diri, dan visi agung.',
    palette: {
      primary: '#6D3AE6',
      light: '#DDD6FE',
      rich: '#4C1D95',
      deep: '#1E1042',
      spark: '#FFD426',
      softBg: '#F6F2FF',
      border: '#D4C5FA',
    },
  },
  {
    id: 'tian-ji',
    name: 'Tian Ji',
    hanzi: '天机',
    group: 'north',
    title: 'The Celestial Strategist',
    titleId: 'Ahli Strategi Langit',
    element: 'Yin Wood',
    keywords: ['Kecerdasan', 'Strategi', 'Adaptasi'],
    description:
      'Bintang kebijaksanaan dan kelincahan berpikir—cepat membaca pola serta piawai merancang solusi.',
    palette: {
      primary: '#10B981',
      light: '#A7F3D0',
      rich: '#047857',
      deep: '#064E3B',
      spark: '#FFD426',
      softBg: '#ECFDF5',
      border: '#A7E8D0',
    },
  },
  {
    id: 'tai-yang',
    name: 'Tai Yang',
    hanzi: '太阳',
    group: 'north',
    title: 'The Radiant Sun',
    titleId: 'Surya Penjaga Kemuliaan',
    element: 'Yang Fire',
    keywords: ['Kedermawanan', 'Cahaya', 'Reputasi'],
    description:
      'Bintang matahari yang menyinari sekeliling—tulus memberi, penuh energi, dan kuat dalam peran publik.',
    palette: {
      primary: '#F59E0B',
      light: '#FDE68A',
      rich: '#D97706',
      deep: '#451A03',
      spark: '#FFFBEB',
      softBg: '#FFFBEB',
      border: '#F7DC94',
    },
  },
  {
    id: 'wu-qu',
    name: 'Wu Qu',
    hanzi: '武曲',
    group: 'north',
    title: 'The Treasury General',
    titleId: 'Jenderal Kekayaan',
    element: 'Yin Metal',
    keywords: ['Eksekusi', 'Finansial', 'Ketegasan'],
    description:
      'Bintang kekayaan dan disiplin baja—pragmatis, fokus hasil nyata, serta tangguh mengelola sumber daya.',
    palette: {
      primary: '#475569',
      light: '#CBD5E1',
      rich: '#334155',
      deep: '#0F172A',
      spark: '#FFD426',
      softBg: '#F8FAFC',
      border: '#CBD5E1',
    },
  },
  {
    id: 'tian-tong',
    name: 'Tian Tong',
    hanzi: '天同',
    group: 'north',
    title: 'The Fortunate Harmonizer',
    titleId: 'Bintang Berkah & Harmoni',
    element: 'Yang Water',
    keywords: ['Ketenangan', 'Berkah', 'Kelembutan'],
    description:
      'Bintang keberuntungan dan hati yang lapang—membawa rasa nyaman, empati hangat, serta pemulihan.',
    palette: {
      primary: '#38BDF8',
      light: '#BAE6FD',
      rich: '#0284C7',
      deep: '#0C4A6E',
      spark: '#FFD426',
      softBg: '#F0F9FF',
      border: '#BAE6FD',
    },
  },
  {
    id: 'lian-zhen',
    name: 'Lian Zhen',
    hanzi: '廉贞',
    group: 'north',
    title: 'The Scarlet Judge',
    titleId: 'Bintang Karisma & Prinsip',
    element: 'Yin Fire',
    keywords: ['Karisma', 'Ambisi', 'Kreativitas'],
    description:
      'Bintang daya pikat dan standar tinggi—memadukan kecerdikan diplomasi dengan gairah berkarya.',
    palette: {
      primary: '#F43F5E',
      light: '#FECDD3',
      rich: '#BE123C',
      deep: '#4C0519',
      spark: '#FFD426',
      softBg: '#FFF1F5',
      border: '#FBCFE8',
    },
  },
  {
    id: 'tian-fu',
    name: 'Tian Fu',
    hanzi: '天府',
    group: 'south',
    title: 'The Southern Empress',
    titleId: 'Bendahara Istana Selatan',
    element: 'Yang Earth',
    keywords: ['Stabilitas', 'Perlindungan', 'Kelimpahan'],
    description:
      'Bintang penjaga perbendaharaan langit—bijaksana, tenang, dan piawai menjaga kemakmuran jangka panjang.',
    palette: {
      primary: '#D97706',
      light: '#FDE68A',
      rich: '#B45309',
      deep: '#451A03',
      spark: '#FFD426',
      softBg: '#FFFBF2',
      border: '#F6DC84',
    },
  },
  {
    id: 'tai-yin',
    name: 'Tai Yin',
    hanzi: '太阴',
    group: 'south',
    title: 'The Lunar Treasury',
    titleId: 'Rembulan Kelembutan',
    element: 'Yin Water',
    keywords: ['Intuisi', 'Estetika', 'Kepekaan'],
    description:
      'Bintang bulan yang teduh dan kaya rasa seni—peka, teliti, serta menumbuhkan aset secara tenang.',
    palette: {
      primary: '#6366F1',
      light: '#C7D2FE',
      rich: '#4338CA',
      deep: '#1E1B4B',
      spark: '#FFD426',
      softBg: '#EEF2FF',
      border: '#C7D2FE',
    },
  },
  {
    id: 'tan-lang',
    name: 'Tan Lang',
    hanzi: '贪狼',
    group: 'south',
    title: 'The Enchanted Wolf',
    titleId: 'Bintang Hasrat & Bakat',
    element: 'Yang Wood · Water',
    keywords: ['Pesona', 'Eksplorasi', 'Multitalenta'],
    description:
      'Bintang bakat serba bisa dan rasa ingin tahu tinggi—mudah memikat jejaring serta berani mencoba hal baru.',
    palette: {
      primary: '#EC4899',
      light: '#FBCFE8',
      rich: '#BE185D',
      deep: '#500724',
      spark: '#FFD426',
      softBg: '#FDF2F8',
      border: '#FBCFE8',
    },
  },
  {
    id: 'ju-men',
    name: 'Ju Men',
    hanzi: '巨门',
    group: 'south',
    title: 'The Grand Oracle Gate',
    titleId: 'Gerbang Analisa & Tutur',
    element: 'Yin Water',
    keywords: ['Investigasi', 'Retorika', 'Kedalaman'],
    description:
      'Bintang gerbang misteri dan kekuatan kata—tajam meneliti detail tersembunyi serta meyakinkan lewat argumen.',
    palette: {
      primary: '#0EA5E9',
      light: '#BAE6FD',
      rich: '#0369A1',
      deep: '#0C2D48',
      spark: '#FFD426',
      softBg: '#F0F9FF',
      border: '#93D2FF',
    },
  },
  {
    id: 'tian-xiang',
    name: 'Tian Xiang',
    hanzi: '天相',
    group: 'south',
    title: 'The Imperial Chancellor',
    titleId: 'Menteri Segel Giok',
    element: 'Yang Water',
    keywords: ['Keadilan', 'Diplomasi', 'Loyalitas'],
    description:
      'Bintang pemegang stempel kekaisaran—penengah yang adil, beretika tinggi, dan dipercaya memimpin koordinasi.',
    palette: {
      primary: '#2563EB',
      light: '#BFDBFE',
      rich: '#1D4ED8',
      deep: '#172554',
      spark: '#FFD426',
      softBg: '#EFF6FF',
      border: '#BFDBFE',
    },
  },
  {
    id: 'tian-liang',
    name: 'Tian Liang',
    hanzi: '天梁',
    group: 'south',
    title: 'The Celestial Pillar',
    titleId: 'Pilar Pelindung Bijak',
    element: 'Yang Earth',
    keywords: ['Pelindung', 'Integritas', 'Umur Panjang'],
    description:
      'Bintang penopang langit dan penyembuh—berjiwa mentor, kokoh menjaga prinsip, dan meredam krisis.',
    palette: {
      primary: '#059669',
      light: '#A7F3D0',
      rich: '#065F46',
      deep: '#022C22',
      spark: '#FFD426',
      softBg: '#ECFDF5',
      border: '#A7E8D0',
    },
  },
  {
    id: 'qi-sha',
    name: 'Qi Sha',
    hanzi: '七杀',
    group: 'south',
    title: 'The Seven Killings General',
    titleId: 'Panglima Penakluk Medan',
    element: 'Yin Metal · Fire',
    keywords: ['Keberanian', 'Kemandirian', 'Terobosan'],
    description:
      'Bintang jenderal garis depan—tegas mengambil keputusan besar, tak gentar tantangan, dan cepat menembus batas.',
    palette: {
      primary: '#E11D48',
      light: '#FECDD3',
      rich: '#9F1239',
      deep: '#4C0519',
      spark: '#FFD426',
      softBg: '#FFF1F5',
      border: '#FDA4AF',
    },
  },
  {
    id: 'po-jun',
    name: 'Po Jun',
    hanzi: '破军',
    group: 'south',
    title: 'The Pioneer Vanguard',
    titleId: 'Pembuka Era Baru',
    element: 'Yin Water',
    keywords: ['Transformasi', 'Inovasi', 'Perintis'],
    description:
      'Bintang perombak tradisi lama—penuh daya cipta untuk membangun ulang sistem yang lebih maju.',
    palette: {
      primary: '#7C3AED',
      light: '#DDD6FE',
      rich: '#5B21B6',
      deep: '#2E1065',
      spark: '#FFD426',
      softBg: '#F5F3FF',
      border: '#C4B5FD',
    },
  },
] as const;

export const ORIAS_ZIWEI_SI_HUA: readonly OriasZiWeiSiHuaData[] = [
  {
    id: 'hua-lu',
    name: 'Hua Lu',
    hanzi: '化禄',
    shortHanzi: '禄',
    title: 'Transformation of Prosperity',
    titleId: 'Transformasi Kemakmuran',
    keywords: ['Rezeki', 'Peluang', 'Kelancaran'],
    description:
      'Membuka pintu kemakmuran, kemudahan rezeki, dan daya tarik positif pada bintang yang disinggahi.',
    palette: {
      primary: '#10B981',
      light: '#A7F3D0',
      rich: '#047857',
      deep: '#064E3B',
      spark: '#FFD426',
      softBg: '#ECFDF5',
      border: '#A7E8D0',
    },
  },
  {
    id: 'hua-quan',
    name: 'Hua Quan',
    hanzi: '化权',
    shortHanzi: '权',
    title: 'Transformation of Authority',
    titleId: 'Transformasi Otoritas',
    keywords: ['Kendali', 'Pengaruh', 'Ambisi'],
    description:
      'Menguatkan daya kepemimpinan, inisiatif eksekusi, dan kendali aktif atas arah pencapaian.',
    palette: {
      primary: '#D97706',
      light: '#FDE68A',
      rich: '#B45309',
      deep: '#451A03',
      spark: '#FFFBEB',
      softBg: '#FFFBEB',
      border: '#F6DC84',
    },
  },
  {
    id: 'hua-ke',
    name: 'Hua Ke',
    hanzi: '化科',
    shortHanzi: '科',
    title: 'Transformation of Eminence',
    titleId: 'Transformasi Reputasi',
    keywords: ['Nama Baik', 'Ilmu', 'Bantuan Mentor'],
    description:
      'Menghadirkan kejernihan intelektual, keharuman nama, serta penolong bijak di saat genting.',
    palette: {
      primary: '#2563EB',
      light: '#BFDBFE',
      rich: '#1D4ED8',
      deep: '#172554',
      spark: '#FFD426',
      softBg: '#EFF6FF',
      border: '#B6DEFC',
    },
  },
  {
    id: 'hua-ji',
    name: 'Hua Ji',
    hanzi: '化忌',
    shortHanzi: '忌',
    title: 'Transformation of Karma',
    titleId: 'Transformasi Ujian & Fokus',
    keywords: ['Pelajaran', 'Keterikatan', 'Pendalaman'],
    description:
      'Menandai area perhatian mendalam dan ujian ketekunan yang menempa kematangan jiwa.',
    palette: {
      primary: '#E11D48',
      light: '#FECDD3',
      rich: '#BE123C',
      deep: '#4C0519',
      spark: '#FFD426',
      softBg: '#FFF1F5',
      border: '#FDA4AF',
    },
  },
] as const;

export function getZiWeiStarById(id: string): OriasZiWeiStarData | undefined {
  const key = id.trim().toLowerCase();
  return ORIAS_ZIWEI_MAJOR_STARS.find(
    (s) => s.id === key || s.name.toLowerCase() === key || s.hanzi === id.trim(),
  );
}

export function getZiWeiSiHuaById(id: string): OriasZiWeiSiHuaData | undefined {
  const key = id.trim().toLowerCase();
  return ORIAS_ZIWEI_SI_HUA.find(
    (s) => s.id === key || s.name.toLowerCase() === key || s.hanzi === id.trim(),
  );
}

/**
 * Computes the authentic San Fang Si Zheng (三方四正) connected branch set for any palace:
 * Self + Opposite (+6) + Triad A (+4) + Triad B (+8).
 */
export function getZiWeiSanFangSiZheng(branch: OriasZiWeiBranch): {
  self: OriasZiWeiBranch;
  opposite: OriasZiWeiBranch;
  triad: readonly [OriasZiWeiBranch, OriasZiWeiBranch];
  all: readonly OriasZiWeiBranch[];
} {
  const idx = ZIWEI_BRANCH_ORDER.indexOf(branch);
  const safeIdx = idx >= 0 ? idx : 0;
  const opposite = ZIWEI_BRANCH_ORDER[(safeIdx + 6) % 12];
  const triadA = ZIWEI_BRANCH_ORDER[(safeIdx + 4) % 12];
  const triadB = ZIWEI_BRANCH_ORDER[(safeIdx + 8) % 12];
  return {
    self: branch,
    opposite,
    triad: [triadA, triadB],
    all: [branch, opposite, triadA, triadB],
  };
}
