// ============================================================================
// Orias BaZi (Four Pillars of Destiny) Catalog
// 10 Heavenly Stems (Tian Gan) + 12 Earthly Branches (Di Zhi) = 22 Hanzi Symbols
// Grouped across 5 Wu Xing Elements: Wood · Fire · Earth · Metal · Water
// ============================================================================

export type OriasBaziElement = 'wood' | 'fire' | 'earth' | 'metal' | 'water';
export type OriasBaziPolarity = 'yang' | 'yin';
export type OriasBaziKind = 'stem' | 'branch';

export type OriasBaziStemId =
  | 'jia'
  | 'yi'
  | 'bing'
  | 'ding'
  | 'wu-stem'
  | 'ji'
  | 'geng'
  | 'xin'
  | 'ren'
  | 'gui';

export type OriasBaziBranchId =
  | 'zi'
  | 'chou'
  | 'yin'
  | 'mao'
  | 'chen'
  | 'si'
  | 'wu-branch'
  | 'wei'
  | 'shen'
  | 'you'
  | 'xu'
  | 'hai';

export type OriasBaziId = OriasBaziStemId | OriasBaziBranchId;

export type OriasBaziHanzi =
  | '甲'
  | '乙'
  | '丙'
  | '丁'
  | '戊'
  | '己'
  | '庚'
  | '辛'
  | '壬'
  | '癸'
  | '子'
  | '丑'
  | '寅'
  | '卯'
  | '辰'
  | '巳'
  | '午'
  | '未'
  | '申'
  | '酉'
  | '戌'
  | '亥';

export interface OriasBaziPalette {
  primary: string;
  light: string;
  rich: string;
  deep: string;
  glow: string;
  spark: string;
  accent: string;
  softBg: string;
  border: string;
  text: string;
}

export interface OriasBaziElementMeta {
  id: OriasBaziElement;
  hanzi: '木' | '火' | '土' | '金' | '水';
  pinyin: string;
  label: string;
  labelEn: string;
  season: string;
  direction: string;
  description: string;
  palette: OriasBaziPalette;
}

export interface OriasBaziSymbolData {
  id: OriasBaziId;
  hanzi: OriasBaziHanzi;
  pinyin: string;
  kind: OriasBaziKind;
  order: number;
  element: OriasBaziElement;
  polarity: OriasBaziPolarity;
  label: string;
  zodiacAnimal?: string;
  zodiacAnimalId?: string;
  hours?: string;
  keywords: readonly [string, string, string];
  description: string;
}

export const BAZI_ELEMENT_ORDER: readonly OriasBaziElement[] = [
  'wood',
  'fire',
  'earth',
  'metal',
  'water',
] as const;

export const BAZI_ELEMENT_META: Record<OriasBaziElement, OriasBaziElementMeta> = {
  wood: {
    id: 'wood',
    hanzi: '木',
    pinyin: 'Mù',
    label: 'Kayu',
    labelEn: 'Wood',
    season: 'Musim Semi',
    direction: 'Timur',
    description: 'Pertumbuhan, visi pionir, kelenturan hidup, dan kreativitas yang terus bertunas.',
    palette: {
      primary: '#10B981',
      light: '#6EE7B7',
      rich: '#059669',
      deep: '#064E3B',
      glow: 'rgba(16, 185, 129, 0.28)',
      spark: '#FFD426',
      accent: '#34D399',
      softBg: '#ECFDF5',
      border: '#A7F3D0',
      text: '#065F46',
    },
  },
  fire: {
    id: 'fire',
    hanzi: '火',
    pinyin: 'Huǒ',
    label: 'Api',
    labelEn: 'Fire',
    season: 'Musim Panas',
    direction: 'Selatan',
    description: 'Cahaya karisma, gairah ekspresif, intuisi cepat, dan kehangatan inspirasi.',
    palette: {
      primary: '#F43F5E',
      light: '#FDA4AF',
      rich: '#E11D48',
      deep: '#881337',
      glow: 'rgba(244, 63, 94, 0.28)',
      spark: '#FFD426',
      accent: '#FB923C',
      softBg: '#FFF1F2',
      border: '#FECDD3',
      text: '#9F1239',
    },
  },
  earth: {
    id: 'earth',
    hanzi: '土',
    pinyin: 'Tǔ',
    label: 'Tanah',
    labelEn: 'Earth',
    season: 'Peralihan Musim',
    direction: 'Pusat',
    description: 'Stabilitas fondasi, kebijaksanaan membumi, kepercayaan, dan daya tampung.',
    palette: {
      primary: '#F59E0B',
      light: '#FDE68A',
      rich: '#D97706',
      deep: '#78350F',
      glow: 'rgba(245, 158, 11, 0.28)',
      spark: '#FFD426',
      accent: '#FBBF24',
      softBg: '#FFFBEB',
      border: '#FDE68A',
      text: '#92400E',
    },
  },
  metal: {
    id: 'metal',
    hanzi: '金',
    pinyin: 'Jīn',
    label: 'Logam',
    labelEn: 'Metal',
    season: 'Musim Gugur',
    direction: 'Barat',
    description: 'Ketajaman prinsip, presisi struktur, keberanian tegas, dan kilau integritas.',
    palette: {
      primary: '#64748B',
      light: '#E2E8F0',
      rich: '#475569',
      deep: '#1E293B',
      glow: 'rgba(100, 116, 139, 0.26)',
      spark: '#FFD426',
      accent: '#93D2FF',
      softBg: '#F8FAFC',
      border: '#CBD5E1',
      text: '#334155',
    },
  },
  water: {
    id: 'water',
    hanzi: '水',
    pinyin: 'Shuǐ',
    label: 'Air',
    labelEn: 'Water',
    season: 'Musim Dingin',
    direction: 'Utara',
    description: 'Kedalaman kebijaksanaan, arus adaptif, ketenangan reflektif, dan kecerdasan strategis.',
    palette: {
      primary: '#0EA5E9',
      light: '#93D2FF',
      rich: '#0284C7',
      deep: '#0C4A6E',
      glow: 'rgba(14, 165, 233, 0.28)',
      spark: '#FFD426',
      accent: '#38BDF8',
      softBg: '#F0F9FF',
      border: '#BAE6FD',
      text: '#075985',
    },
  },
};

export const ORIAS_BAZI_STEMS: readonly OriasBaziSymbolData[] = [
  {
    id: 'jia',
    hanzi: '甲',
    pinyin: 'Jiǎ',
    kind: 'stem',
    order: 1,
    element: 'wood',
    polarity: 'yang',
    label: 'Kayu Yang',
    keywords: ['Pohon Besar', 'Pionir', 'Integritas'],
    description: 'Pohon ek kokoh yang menjulang lurus ke langit; teguh berprinsip, pelindung, dan berjiwa pemimpin.',
  },
  {
    id: 'yi',
    hanzi: '乙',
    pinyin: 'Yǐ',
    kind: 'stem',
    order: 2,
    element: 'wood',
    polarity: 'yin',
    label: 'Kayu Yin',
    keywords: ['Sulur Lentur', 'Diplomasi', 'Adaptif'],
    description: 'Bunga dan sulur merambat yang anggun; luwes menghadapi badai, diplomatis, dan peka estetika.',
  },
  {
    id: 'bing',
    hanzi: '丙',
    pinyin: 'Bǐng',
    kind: 'stem',
    order: 3,
    element: 'fire',
    polarity: 'yang',
    label: 'Api Yang',
    keywords: ['Matahari', 'Generositas', 'Radiasi'],
    description: 'Mentari siang yang menyinari semua tanpa pamrih; hangat, antusias, terbuka, dan membangkitkan semangat.',
  },
  {
    id: 'ding',
    hanzi: '丁',
    pinyin: 'Dīng',
    kind: 'stem',
    order: 4,
    element: 'fire',
    polarity: 'yin',
    label: 'Api Yin',
    keywords: ['Lentera', 'Fokus Tajam', 'Reflektif'],
    description: 'Nyala lilin dan cahaya bintang di malam sunyi; penuh perhatian detail, hangat secara intim, dan penuh dedikasi.',
  },
  {
    id: 'wu-stem',
    hanzi: '戊',
    pinyin: 'Wù',
    kind: 'stem',
    order: 5,
    element: 'earth',
    polarity: 'yang',
    label: 'Tanah Yang',
    keywords: ['Gunung', 'Penjaga', 'Ketenangan'],
    description: 'Pegunungan megah yang tak tergoyahkan waktu; dapat diandalkan, sabar, dan menjadi jangkar bagi sekitarnya.',
  },
  {
    id: 'ji',
    hanzi: '己',
    pinyin: 'Jǐ',
    kind: 'stem',
    order: 6,
    element: 'earth',
    polarity: 'yin',
    label: 'Tanah Yin',
    keywords: ['Taman Subur', 'Pengasuh', 'Produktif'],
    description: 'Tanah kebun yang subur menumbuhkan benih kehidupan; rendah hati, praktis, dan tekun merawat hasil.',
  },
  {
    id: 'geng',
    hanzi: '庚',
    pinyin: 'Gēng',
    kind: 'stem',
    order: 7,
    element: 'metal',
    polarity: 'yang',
    label: 'Logam Yang',
    keywords: ['Pedang Tempa', 'Ketegasan', 'Keadilan'],
    description: 'Baja dan kapak yang ditempa api; lugas, berani menegakkan keadilan, dan tangguh menghadapi tantangan.',
  },
  {
    id: 'xin',
    hanzi: '辛',
    pinyin: 'Xīn',
    kind: 'stem',
    order: 8,
    element: 'metal',
    polarity: 'yin',
    label: 'Logam Yin',
    keywords: ['Permata Halus', 'Elegan', 'Perfeksionis'],
    description: 'Perhiasan dan kristal berfaset indah; cermat, memikat, menghargai keindahan, dan berstandar tinggi.',
  },
  {
    id: 'ren',
    hanzi: '壬',
    pinyin: 'Rén',
    kind: 'stem',
    order: 9,
    element: 'water',
    polarity: 'yang',
    label: 'Air Yang',
    keywords: ['Samudra', 'Dinamis', 'Wawasan Luas'],
    description: 'Sungai besar dan samudra bebas yang mengalir jauh; cerdas, visioner, cepat beradaptasi, dan berani bermimpi besar.',
  },
  {
    id: 'gui',
    hanzi: '癸',
    pinyin: 'Guǐ',
    kind: 'stem',
    order: 10,
    element: 'water',
    polarity: 'yin',
    label: 'Air Yin',
    keywords: ['Embun Pagi', 'Intuisi', 'Imajinasi'],
    description: 'Hujan lembut dan embun pagi yang meresap senyap; penuh empati, imajinatif, dan intuitif membaca suasana.',
  },
] as const;

export const ORIAS_BAZI_BRANCHES: readonly OriasBaziSymbolData[] = [
  {
    id: 'zi',
    hanzi: '子',
    pinyin: 'Zǐ',
    kind: 'branch',
    order: 1,
    element: 'water',
    polarity: 'yang',
    label: 'Air Yang · Tikus',
    zodiacAnimal: 'Rat',
    zodiacAnimalId: 'Tikus',
    hours: '23:00 – 01:00',
    keywords: ['Kecerdikan', 'Awal Siklus', 'Gerak Cepat'],
    description: 'Titik tengah malam tempat siklus baru bermula; lincah mencari peluang, jeli, dan penuh daya cipta.',
  },
  {
    id: 'chou',
    hanzi: '丑',
    pinyin: 'Chǒu',
    kind: 'branch',
    order: 2,
    element: 'earth',
    polarity: 'yin',
    label: 'Tanah Yin · Kerbau',
    zodiacAnimal: 'Ox',
    zodiacAnimalId: 'Kerbau',
    hours: '01:00 – 03:00',
    keywords: ['Ketekunan', 'Gudang Logam', 'Disiplin'],
    description: 'Tanah beku akhir musim dingin yang menyimpan harta terpendam; sabar, konsisten, dan tahan banting.',
  },
  {
    id: 'yin',
    hanzi: '寅',
    pinyin: 'Yín',
    kind: 'branch',
    order: 3,
    element: 'wood',
    polarity: 'yang',
    label: 'Kayu Yang · Macan',
    zodiacAnimal: 'Tiger',
    zodiacAnimalId: 'Macan',
    hours: '03:00 – 05:00',
    keywords: ['Fajar Musim Semi', 'Keberanian', 'Inisiatif'],
    description: 'Energi fajar ketika tunas pertama menembus tanah; berani melangkah, penuh ambisi, dan berjiwa ksatria.',
  },
  {
    id: 'mao',
    hanzi: '卯',
    pinyin: 'Mǎo',
    kind: 'branch',
    order: 4,
    element: 'wood',
    polarity: 'yin',
    label: 'Kayu Yin · Kelinci',
    zodiacAnimal: 'Rabbit',
    zodiacAnimalId: 'Kelinci',
    hours: '05:00 – 07:00',
    keywords: ['Kelembutan', 'Seni', 'Harmoni'],
    description: 'Puncak musim semi yang mekar lembut; halus budi, artistik, cerdik dalam diplomasi, dan menjaga kedamaian.',
  },
  {
    id: 'chen',
    hanzi: '辰',
    pinyin: 'Chén',
    kind: 'branch',
    order: 5,
    element: 'earth',
    polarity: 'yang',
    label: 'Tanah Yang · Naga',
    zodiacAnimal: 'Dragon',
    zodiacAnimalId: 'Naga',
    hours: '07:00 – 09:00',
    keywords: ['Transformasi', 'Wibawa', 'Reservoir Air'],
    description: 'Awan naga dan waduk subur peralihan semi ke panas; karismatik, visioner, dan menyimpan potensi besar.',
  },
  {
    id: 'si',
    hanzi: '巳',
    pinyin: 'Sì',
    kind: 'branch',
    order: 6,
    element: 'fire',
    polarity: 'yin',
    label: 'Api Yin · Ular',
    zodiacAnimal: 'Snake',
    zodiacAnimalId: 'Ular',
    hours: '09:00 – 11:00',
    keywords: ['Strategi', 'Misteri', 'Transformasi'],
    description: 'Api awal musim panas yang tenang namun tajam; penuh perhitungan matang, persuasif, dan tajam intuisinya.',
  },
  {
    id: 'wu-branch',
    hanzi: '午',
    pinyin: 'Wǔ',
    kind: 'branch',
    order: 7,
    element: 'fire',
    polarity: 'yang',
    label: 'Api Yang · Kuda',
    zodiacAnimal: 'Horse',
    zodiacAnimalId: 'Kuda',
    hours: '11:00 – 13:00',
    keywords: ['Puncak Tengah Hari', 'Kebebasan', 'Vitalitas'],
    description: 'Cahaya paling terang di tengah hari; bersemangat bebas, ekspresif, cepat bergerak, dan menginspirasi.',
  },
  {
    id: 'wei',
    hanzi: '未',
    pinyin: 'Wèi',
    kind: 'branch',
    order: 8,
    element: 'earth',
    polarity: 'yin',
    label: 'Tanah Yin · Kambing',
    zodiacAnimal: 'Goat',
    zodiacAnimalId: 'Kambing',
    hours: '13:00 – 15:00',
    keywords: ['Kebaikan Hati', 'Gudang Kayu', 'Kreatif'],
    description: 'Tanah hangat akhir musim panas yang mematangkan buah; lembut hati, artistik, dan peduli sesama.',
  },
  {
    id: 'shen',
    hanzi: '申',
    pinyin: 'Shēn',
    kind: 'branch',
    order: 9,
    element: 'metal',
    polarity: 'yang',
    label: 'Logam Yang · Monyet',
    zodiacAnimal: 'Monkey',
    zodiacAnimalId: 'Monyet',
    hours: '15:00 – 17:00',
    keywords: ['Kecerdasan Lincah', 'Inovasi', 'Ketangkasan'],
    description: 'Angin awal musim gugur yang cekatan; cepat belajar, pandai memecahkan masalah, dan penuh akal.',
  },
  {
    id: 'you',
    hanzi: '酉',
    pinyin: 'Yǒu',
    kind: 'branch',
    order: 10,
    element: 'metal',
    polarity: 'yin',
    label: 'Logam Yin · Ayam',
    zodiacAnimal: 'Rooster',
    zodiacAnimalId: 'Ayam',
    hours: '17:00 – 19:00',
    keywords: ['Presisi', 'Estetika', 'Ketelitian'],
    description: 'Kilau logam murni saat senja musim gugur; tertata rapi, jeli melihat detail, dan berjiwa perfeksionis.',
  },
  {
    id: 'xu',
    hanzi: '戌',
    pinyin: 'Xū',
    kind: 'branch',
    order: 11,
    element: 'earth',
    polarity: 'yang',
    label: 'Tanah Yang · Anjing',
    zodiacAnimal: 'Dog',
    zodiacAnimalId: 'Anjing',
    hours: '19:00 – 21:00',
    keywords: ['Kesetiaan', 'Gudang Api', 'Protektif'],
    description: 'Benteng senja peralihan gugur ke dingin yang menjaga bara api; setia kawan, jujur, dan teguh menjaga amanah.',
  },
  {
    id: 'hai',
    hanzi: '亥',
    pinyin: 'Hài',
    kind: 'branch',
    order: 12,
    element: 'water',
    polarity: 'yin',
    label: 'Air Yin · Babi',
    zodiacAnimal: 'Pig',
    zodiacAnimalId: 'Babi',
    hours: '21:00 – 23:00',
    keywords: ['Kedermawanan', 'Kedalaman', 'Ketulusan'],
    description: 'Air malam yang tenang dan lapang; tulus, murah hati, filosofis, dan menikmati kelimpahan hidup.',
  },
] as const;

export const ORIAS_BAZI_SYMBOLS: readonly OriasBaziSymbolData[] = [
  ...ORIAS_BAZI_STEMS,
  ...ORIAS_BAZI_BRANCHES,
] as const;

export function getBaziSymbolById(id: string): OriasBaziSymbolData | undefined {
  return ORIAS_BAZI_SYMBOLS.find((item) => item.id === id);
}

export function getBaziSymbolByHanzi(hanzi: string): OriasBaziSymbolData | undefined {
  const trimmed = hanzi.trim();
  return ORIAS_BAZI_SYMBOLS.find((item) => item.hanzi === trimmed);
}

export function getBaziSymbolsByElement(
  element: OriasBaziElement,
  kind?: OriasBaziKind
): readonly OriasBaziSymbolData[] {
  return ORIAS_BAZI_SYMBOLS.filter(
    (item) => item.element === element && (kind ? item.kind === kind : true)
  );
}

export function filterBaziSymbols(
  element: OriasBaziElement | 'all' = 'all',
  query = '',
  kind: OriasBaziKind | 'all' = 'all'
): readonly OriasBaziSymbolData[] {
  const q = query.trim().toLowerCase();
  return ORIAS_BAZI_SYMBOLS.filter((item) => {
    if (element !== 'all' && item.element !== element) return false;
    if (kind !== 'all' && item.kind !== kind) return false;
    if (!q) return true;
    const elemMeta = BAZI_ELEMENT_META[item.element];
    return (
      item.hanzi.includes(query.trim()) ||
      item.id.toLowerCase().includes(q) ||
      item.pinyin.toLowerCase().includes(q) ||
      item.label.toLowerCase().includes(q) ||
      (item.zodiacAnimal?.toLowerCase().includes(q) ?? false) ||
      (item.zodiacAnimalId?.toLowerCase().includes(q) ?? false) ||
      elemMeta.label.toLowerCase().includes(q) ||
      elemMeta.labelEn.toLowerCase().includes(q) ||
      item.keywords.some((kw) => kw.toLowerCase().includes(q))
    );
  });
}

/**
 * Resolves a BaZi symbol from a pillar display string (e.g. "戊 Wu", "寅 Yin", "甲")
 */
export function resolveBaziSymbolFromText(
  text: string,
  preferredKind?: OriasBaziKind
): OriasBaziSymbolData | undefined {
  const trimmed = text.trim();
  if (!trimmed) return undefined;

  for (const ch of trimmed) {
    const byHanzi = getBaziSymbolByHanzi(ch);
    if (byHanzi) return byHanzi;
  }

  const normalized = trimmed.toLowerCase().replace(/[^a-z\s-]/g, ' ').trim();
  const tokens = normalized.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    if (token === 'wu') {
      if (preferredKind === 'branch') return getBaziSymbolById('wu-branch');
      return getBaziSymbolById('wu-stem');
    }
    const found = ORIAS_BAZI_SYMBOLS.find((item) => {
      if (preferredKind && item.kind !== preferredKind) return false;
      const cleanId = item.id.replace(/-(stem|branch)$/, '');
      return (
        cleanId === token ||
        item.zodiacAnimal?.toLowerCase() === token ||
        item.zodiacAnimalId?.toLowerCase() === token
      );
    });
    if (found) return found;
  }
  return undefined;
}
