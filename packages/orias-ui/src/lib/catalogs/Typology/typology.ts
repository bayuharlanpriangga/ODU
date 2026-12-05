// ============================================================================
// Orias Typology Catalog — 16 Handcrafted Fluid-Rigged MBTI Vector Characters
// Distinct Orias Crystal Storybook silhouettes, expressions, costumes & props,
// color-coded by the 4 classic MBTI groups:
//   - Analyst  (Ungu / Purple)
//   - Diplomat (Hijau / Green)
//   - Sentinel (Biru / Blue)
//   - Explorer (Kuning / Yellow)
// ============================================================================

export type OriasTypologyCategory = 'mbti';

export type OriasMbtiGroupId = 'analyst' | 'diplomat' | 'sentinel' | 'explorer';

export type OriasMbtiCode =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP';

export type OriasMbtiTopStyle =
  | 'trench-coat'
  | 'lab-coat'
  | 'commander-blazer'
  | 'debater-vest'
  | 'sage-cloak'
  | 'knit-sweater'
  | 'diplomat-tunic'
  | 'cropped-jacket'
  | 'formal-shirt-tie'
  | 'warm-cardigan'
  | 'executive-suit'
  | 'consul-blazer'
  | 'mechanic-jacket'
  | 'artist-jacket'
  | 'rebel-biker-jacket'
  | 'stage-bomber';

export type OriasMbtiBottomStyle =
  | 'tailored-trousers'
  | 'relaxed-chinos'
  | 'formal-slacks'
  | 'slim-denim'
  | 'flowing-trousers'
  | 'pleated-skirt'
  | 'knight-trousers'
  | 'playful-overalls'
  | 'pressed-trousers'
  | 'midi-skirt'
  | 'cargo-pants'
  | 'painter-pants'
  | 'rebel-street-jeans'
  | 'stage-joggers';

export type OriasMbtiFootwearStyle =
  | 'dress-boots'
  | 'casual-sneakers'
  | 'commander-boots'
  | 'smart-loafers'
  | 'ankle-boots'
  | 'mary-janes'
  | 'diplomat-boots'
  | 'chunky-sneakers'
  | 'polished-oxfords'
  | 'soft-flats'
  | 'work-boots'
  | 'canvas-sneakers'
  | 'rebel-hightops'
  | 'platform-sneakers';

export type OriasMbtiHairStyle =
  | 'sleek-part'
  | 'messy-fluff'
  | 'slick-back'
  | 'spiky-dynamic'
  | 'soft-fringe'
  | 'wavy-dreamer'
  | 'voluminous-hero'
  | 'bouncy-twintails'
  | 'neat-sidepart'
  | 'gentle-bob'
  | 'crisp-short'
  | 'polished-bob'
  | 'cool-undercut'
  | 'artsy-layered'
  | 'rebel-spikes'
  | 'glam-waves';

export type OriasMbtiEyewearStyle =
  | 'none'
  | 'square-glasses'
  | 'round-glasses'
  | 'half-rim-glasses'
  | 'rebel-shades'
  | 'star-shades';

export type OriasMbtiHeadwearStyle =
  | 'none'
  | 'leaf-beret'
  | 'star-clips'
  | 'ribbon-band'
  | 'mechanic-goggles'
  | 'artist-beret'
  | 'commander-crest'
  | 'headset-band';

export type OriasMbtiExpressionStyle =
  | 'focused'
  | 'curious'
  | 'confident'
  | 'smirk'
  | 'serene'
  | 'dreamy'
  | 'warm-smile'
  | 'sparkle-joy'
  | 'composed'
  | 'gentle'
  | 'determined'
  | 'cheerful'
  | 'cool-calm'
  | 'artistic'
  | 'rebel-grin'
  | 'star-wink';

export type OriasMbtiPropStyle =
  | 'chess-king'
  | 'beaker-orb'
  | 'command-baton'
  | 'idea-card'
  | 'crystal-lantern'
  | 'poetry-book'
  | 'light-sword'
  | 'star-wand'
  | 'clipboard'
  | 'heart-shield'
  | 'gavel'
  | 'star-bouquet'
  | 'wrench'
  | 'paint-palette'
  | 'skateboard'
  | 'microphone';

export interface OriasMbtiGroupMeta {
  id: OriasMbtiGroupId;
  name: string;
  nameId: string;
  colorLabel: string;
  tagline: string;
  primaryHex: string;
  deepHex: string;
  accentHex: string;
  softBgHex: string;
  borderHex: string;
  inkHex: string;
  stageBgHex: string;
}

export interface OriasMbtiCostumeSpec {
  top: OriasMbtiTopStyle;
  topLabel: string;
  bottom: OriasMbtiBottomStyle;
  bottomLabel: string;
  footwear: OriasMbtiFootwearStyle;
  footwearLabel: string;
  hair: OriasMbtiHairStyle;
  hairColor: string;
  skinTone: string;
  eyewear: OriasMbtiEyewearStyle;
  eyewearLabel: string;
  headwear: OriasMbtiHeadwearStyle;
  headwearLabel: string;
  expression: OriasMbtiExpressionStyle;
  prop: OriasMbtiPropStyle;
  propLabel: string;
  /** Group-harmonized colors for outfit pieces */
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bottomColor: string;
  shoeColor: string;
  shoeSoleColor: string;
  hasCapeOrCoatTail?: boolean;
  hasTieOrScarf?: 'tie' | 'loose-tie' | 'scarf' | 'sash' | 'ribbon' | 'bandana' | 'none';
  hasBeltChain?: boolean;
}

export interface OriasMbtiCharacterData {
  code: OriasMbtiCode;
  pascalName: string;
  group: OriasMbtiGroupId;
  titleEn: string;
  titleId: string;
  cognitiveStack: readonly [string, string, string, string];
  archetypeSummary: string;
  costumeNote: string;
  keywords: readonly [string, string, string];
  costume: OriasMbtiCostumeSpec;
}

export const MBTI_GROUP_ORDER: readonly OriasMbtiGroupId[] = [
  'analyst',
  'diplomat',
  'sentinel',
  'explorer',
];

export const MBTI_GROUP_META: Record<OriasMbtiGroupId, OriasMbtiGroupMeta> = {
  analyst: {
    id: 'analyst',
    name: 'Analysts',
    nameId: 'Analis',
    colorLabel: 'Ungu',
    tagline: 'Rasional, strategis, dan arsitek sistem visioner.',
    primaryHex: '#7C3AED',
    deepHex: '#4C1D95',
    accentHex: '#C084FC',
    softBgHex: '#F5F3FF',
    borderHex: '#C4B5FD',
    inkHex: '#5B21B6',
    stageBgHex: '#F3EEFF',
  },
  diplomat: {
    id: 'diplomat',
    name: 'Diplomats',
    nameId: 'Diplomat',
    colorLabel: 'Hijau',
    tagline: 'Empatik, idealis, dan penghubung harmoni antarmanusia.',
    primaryHex: '#10B981',
    deepHex: '#065F46',
    accentHex: '#34D399',
    softBgHex: '#ECFDF5',
    borderHex: '#6EE7B7',
    inkHex: '#047857',
    stageBgHex: '#EAFBF3',
  },
  sentinel: {
    id: 'sentinel',
    name: 'Sentinels',
    nameId: 'Penjaga',
    colorLabel: 'Biru',
    tagline: 'Terstruktur, dapat diandalkan, dan penjaga ketertiban.',
    primaryHex: '#2563EB',
    deepHex: '#1E3A8A',
    accentHex: '#60A5FA',
    softBgHex: '#EFF6FF',
    borderHex: '#93C5FD',
    inkHex: '#1D4ED8',
    stageBgHex: '#EBF3FF',
  },
  explorer: {
    id: 'explorer',
    name: 'Explorers',
    nameId: 'Penjelajah',
    colorLabel: 'Kuning',
    tagline: 'Spontan, berani, dan lincah menghadapi momen nyata.',
    primaryHex: '#EAB308',
    deepHex: '#854D0E',
    accentHex: '#FACC15',
    softBgHex: '#FEFCE8',
    borderHex: '#FDE047',
    inkHex: '#A16207',
    stageBgHex: '#FFFBE6',
  },
};

export const ORIAS_MBTI_CHARACTERS: readonly OriasMbtiCharacterData[] = [
  // ==========================================================================
  // 1. ANALYSTS — UNGU (INTJ, INTP, ENTJ, ENTP)
  // ==========================================================================
  {
    code: 'INTJ',
    pascalName: 'Intj',
    group: 'analyst',
    titleEn: 'The Architect',
    titleId: 'Sang Arsitek',
    cognitiveStack: ['Ni', 'Te', 'Fi', 'Se'],
    archetypeSummary:
      'Pemikir strategis independen yang merancang rencana jangka panjang dengan presisi tinggi.',
    costumeNote:
      'Trench coat berkerah tinggi ungu gelap di atas turtleneck obsidian, celana tailored, dan kacamata kotak tipis.',
    keywords: ['Strategis', 'Visioner', 'Presisi'],
    costume: {
      top: 'trench-coat',
      topLabel: 'Trench Coat Berkerah Tinggi Ungu Tua + Turtleneck',
      bottom: 'tailored-trousers',
      bottomLabel: 'Celana Tailored Gelap',
      footwear: 'dress-boots',
      footwearLabel: 'Dress Boots Kulit Hitam-Ungu',
      hair: 'sleek-part',
      hairColor: '#2B1E4A',
      skinTone: '#FDE2CC',
      eyewear: 'square-glasses',
      eyewearLabel: 'Kacamata Kotak Frame Perak',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'focused',
      prop: 'chess-king',
      propLabel: 'Bidak Raja Catur Kristal',
      primaryColor: '#5B21B6',
      secondaryColor: '#271A42',
      accentColor: '#C4B5FD',
      bottomColor: '#1F1933',
      shoeColor: '#1E1630',
      shoeSoleColor: '#7C3AED',
      hasCapeOrCoatTail: true,
      hasTieOrScarf: 'none',
    },
  },
  {
    code: 'INTP',
    pascalName: 'Intp',
    group: 'analyst',
    titleEn: 'The Logician',
    titleId: 'Sang Ahli Logika',
    cognitiveStack: ['Ti', 'Ne', 'Si', 'Fe'],
    archetypeSummary:
      'Peneliti rasa ingin tahu tinggi yang membedah pola tersembunyi dan teori baru tanpa henti.',
    costumeNote:
      'Jas lab ungu-lavender santai di atas kaus dalam, celana chinos nyaman, kacamata bulat besar, dan labu energi.',
    keywords: ['Analitis', 'Eksperimental', 'Kritis'],
    costume: {
      top: 'lab-coat',
      topLabel: 'Jas Lab Lavender-Ungu + Kaus Dalam',
      bottom: 'relaxed-chinos',
      bottomLabel: 'Celana Chinos Santai Ungu Abu',
      footwear: 'casual-sneakers',
      footwearLabel: 'Sneakers Kasual Putih-Ungu',
      hair: 'messy-fluff',
      hairColor: '#3B285C',
      skinTone: '#FCE0CA',
      eyewear: 'round-glasses',
      eyewearLabel: 'Kacamata Bulat Besar',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'curious',
      prop: 'beaker-orb',
      propLabel: 'Labu Erlenmeyer Bercahaya',
      primaryColor: '#8B5CF6',
      secondaryColor: '#F3EEFF',
      accentColor: '#A78BFA',
      bottomColor: '#3D315B',
      shoeColor: '#7C3AED',
      shoeSoleColor: '#F8FAFC',
      hasCapeOrCoatTail: true,
      hasTieOrScarf: 'none',
    },
  },
  {
    code: 'ENTJ',
    pascalName: 'Entj',
    group: 'analyst',
    titleEn: 'The Commander',
    titleId: 'Sang Komandan',
    cognitiveStack: ['Te', 'Ni', 'Se', 'Fi'],
    archetypeSummary:
      'Pemimpin tegas dan ambisius yang menyatukan visi besar menjadi eksekusi terukur.',
    costumeNote:
      'Blazer komando ungu royal dengan epaulette emas, sabuk tegas, celana formal, dan boots tinggi.',
    keywords: ['Tegas', 'Kepemimpinan', 'Ambisius'],
    costume: {
      top: 'commander-blazer',
      topLabel: 'Blazer Komando Ungu Royal + Epaulette Emas',
      bottom: 'formal-slacks',
      bottomLabel: 'Celana Formal Terstruktur',
      footwear: 'commander-boots',
      footwearLabel: 'Boots Tinggi Trim Emas',
      hair: 'slick-back',
      hairColor: '#26173F',
      skinTone: '#F7D3B5',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'commander-crest',
      headwearLabel: 'Pin Crest Komandan',
      expression: 'confident',
      prop: 'command-baton',
      propLabel: 'Tongkat Komando Kristal',
      primaryColor: '#6D28D9',
      secondaryColor: '#3B1478',
      accentColor: '#F5C438',
      bottomColor: '#23163B',
      shoeColor: '#2E1065',
      shoeSoleColor: '#F5C438',
      hasCapeOrCoatTail: true,
      hasTieOrScarf: 'tie',
    },
  },
  {
    code: 'ENTP',
    pascalName: 'Entp',
    group: 'analyst',
    titleEn: 'The Debater',
    titleId: 'Sang Pendebat',
    cognitiveStack: ['Ne', 'Ti', 'Fe', 'Si'],
    archetypeSummary:
      'Inovator lincah yang suka menguji asumsi, berdebat cerdas, dan memantik ide tak terduga.',
    costumeNote:
      'Rompi modern ungu cerah di atas kemeja putih dengan dasi agak longgar, celana slim, dan kacamata half-rim.',
    keywords: ['Cerdik', 'Inovatif', 'Spontan'],
    costume: {
      top: 'debater-vest',
      topLabel: 'Rompi Modern Ungu + Kemeja & Dasi Longgar',
      bottom: 'slim-denim',
      bottomLabel: 'Celana Slim Ungu Gelap',
      footwear: 'smart-loafers',
      footwearLabel: 'Smart Loafers Ungu-Perak',
      hair: 'spiky-dynamic',
      hairColor: '#4C2A85',
      skinTone: '#FCDDC4',
      eyewear: 'half-rim-glasses',
      eyewearLabel: 'Kacamata Half-Rim Gaya Modern',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'smirk',
      prop: 'idea-card',
      propLabel: 'Kartu Argumen Prisma',
      primaryColor: '#7C3AED',
      secondaryColor: '#FFFFFF',
      accentColor: '#E879F9',
      bottomColor: '#312352',
      shoeColor: '#4C1D95',
      shoeSoleColor: '#E9D5FF',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'loose-tie',
    },
  },

  // ==========================================================================
  // 2. DIPLOMATS — HIJAU (INFJ, INFP, ENFJ, ENFP)
  // ==========================================================================
  {
    code: 'INFJ',
    pascalName: 'Infj',
    group: 'diplomat',
    titleEn: 'The Advocate',
    titleId: 'Sang Advokat',
    cognitiveStack: ['Ni', 'Fe', 'Ti', 'Se'],
    archetypeSummary:
      'Penasihat reflektif berwawasan dalam yang membimbing orang lain menuju makna sejati.',
    costumeNote:
      'Jubah sage hijau menenangkan dengan syal putih-mint lembut, celana mengalir, ankle boots, dan lentera kristal.',
    keywords: ['Bijaksana', 'Intuitif', 'Teduh'],
    costume: {
      top: 'sage-cloak',
      topLabel: 'Jubah Panjang Hijau Sage + Syal Putih',
      bottom: 'flowing-trousers',
      bottomLabel: 'Celana Kain Lembut Hijau Tua',
      footwear: 'ankle-boots',
      footwearLabel: 'Ankle Boots Hijau Zamrud',
      hair: 'soft-fringe',
      hairColor: '#1E4638',
      skinTone: '#FDE4CF',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'serene',
      prop: 'crystal-lantern',
      propLabel: 'Lentera Cahaya Sage',
      primaryColor: '#059669',
      secondaryColor: '#ECFDF5',
      accentColor: '#A7F3D0',
      bottomColor: '#064E3B',
      shoeColor: '#065F46',
      shoeSoleColor: '#D1FAE5',
      hasCapeOrCoatTail: true,
      hasTieOrScarf: 'scarf',
    },
  },
  {
    code: 'INFP',
    pascalName: 'Infp',
    group: 'diplomat',
    titleEn: 'The Mediator',
    titleId: 'Sang Mediator',
    cognitiveStack: ['Fi', 'Ne', 'Si', 'Te'],
    archetypeSummary:
      'Pemimpi puitis berhati tulus yang menjaga nilai otentik, imajinasi, dan kelembutan.',
    costumeNote:
      'Sweater rajut hijau pastel hangat, rok lipit hijau lembut, topi baret daun, mary-janes, dan buku puisi.',
    keywords: ['Puitis', 'Otentik', 'Imajinatif'],
    costume: {
      top: 'knit-sweater',
      topLabel: 'Sweater Rajut Hangat Hijau Pastel',
      bottom: 'pleated-skirt',
      bottomLabel: 'Rok Lipit Hijau Botani',
      footwear: 'mary-janes',
      footwearLabel: 'Sepatu Mary-Janes Hijau-Krem',
      hair: 'wavy-dreamer',
      hairColor: '#3B5E4B',
      skinTone: '#FDE6D4',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'leaf-beret',
      headwearLabel: 'Baret Daun Botani',
      expression: 'dreamy',
      prop: 'poetry-book',
      propLabel: 'Buku Puisi & Jurnal',
      primaryColor: '#34D399',
      secondaryColor: '#F0FDF4',
      accentColor: '#FDE68A',
      bottomColor: '#047857',
      shoeColor: '#065F46',
      shoeSoleColor: '#FEF9C3',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'ribbon',
    },
  },
  {
    code: 'ENFJ',
    pascalName: 'Enfj',
    group: 'diplomat',
    titleEn: 'The Protagonist',
    titleId: 'Sang Protagonis',
    cognitiveStack: ['Fe', 'Ni', 'Se', 'Ti'],
    archetypeSummary:
      'Mentor karismatik yang menginspirasi kelompoknya dengan kehangatan dan visi bersama.',
    costumeNote:
      'Tunik diplomat hijau zamrud berselempang emas, celana putih rapi, boots hijau-emas, dan pedang cahaya inspirasi.',
    keywords: ['Karismatik', 'Inspiratif', 'Empatik'],
    costume: {
      top: 'diplomat-tunic',
      topLabel: 'Tunik Diplomat Hijau Zamrud + Selempang Emas',
      bottom: 'knight-trousers',
      bottomLabel: 'Celana Diplomat Putih-Gading',
      footwear: 'diplomat-boots',
      footwearLabel: 'Boots Diplomat Hijau Trim Emas',
      hair: 'voluminous-hero',
      hairColor: '#1B4332',
      skinTone: '#F8D5B8',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'warm-smile',
      prop: 'light-sword',
      propLabel: 'Pedang Cahaya Diplomat',
      primaryColor: '#10B981',
      secondaryColor: '#FFFFFF',
      accentColor: '#FBBF24',
      bottomColor: '#F1F5F9',
      shoeColor: '#047857',
      shoeSoleColor: '#FBBF24',
      hasCapeOrCoatTail: true,
      hasTieOrScarf: 'sash',
    },
  },
  {
    code: 'ENFP',
    pascalName: 'Enfp',
    group: 'diplomat',
    titleEn: 'The Campaigner',
    titleId: 'Sang Juru Kampanye',
    cognitiveStack: ['Ne', 'Fi', 'Te', 'Si'],
    archetypeSummary:
      'Jiwa bebas penuh antusiasme yang menularkan energi kreatif dan koneksi hangat di mana saja.',
    costumeNote:
      'Jaket cropped hijau ceria dengan syal ceria, overall santai, jepit bintang di rambut, dan chunky sneakers.',
    keywords: ['Antusias', 'Kreatif', 'Ekspresif'],
    costume: {
      top: 'cropped-jacket',
      topLabel: 'Jaket Cropped Hijau Mint + Syal Ceria',
      bottom: 'playful-overalls',
      bottomLabel: 'Overall Kasual Hijau Teal',
      footwear: 'chunky-sneakers',
      footwearLabel: 'Chunky Sneakers Mint-Kuning',
      hair: 'bouncy-twintails',
      hairColor: '#2D6A4F',
      skinTone: '#FDE0C6',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'star-clips',
      headwearLabel: 'Jepit Rambut Bintang Kembar',
      expression: 'sparkle-joy',
      prop: 'star-wand',
      propLabel: 'Tongkat Bintang Konfeti',
      primaryColor: '#22C55E',
      secondaryColor: '#FEF08A',
      accentColor: '#FACC15',
      bottomColor: '#0F766E',
      shoeColor: '#10B981',
      shoeSoleColor: '#FFFFFF',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'scarf',
    },
  },

  // ==========================================================================
  // 3. SENTINELS — BIRU (ISTJ, ISFJ, ESTJ, ESFJ)
  // ==========================================================================
  {
    code: 'ISTJ',
    pascalName: 'Istj',
    group: 'sentinel',
    titleEn: 'The Logistician',
    titleId: 'Sang Ahli Logistik',
    cognitiveStack: ['Si', 'Te', 'Fi', 'Ne'],
    archetypeSummary:
      'Pekerja teliti berintegritas tinggi yang menjaga fakta, jadwal, dan standar kualitas.',
    costumeNote:
      'Kemeja biru formal rapi berkancing dengan dasi biru navy, celana bahan disetrika licin, sepatu pantofel, dan kacamata kotak.',
    keywords: ['Teliti', 'Disiplin', 'Andal'],
    costume: {
      top: 'formal-shirt-tie',
      topLabel: 'Kemeja Formal Biru Rapi + Dasi Navy',
      bottom: 'pressed-trousers',
      bottomLabel: 'Celana Bahan Lurus Biru Tua',
      footwear: 'polished-oxfords',
      footwearLabel: 'Sepatu Pantofel Oxford Mengkilap',
      hair: 'neat-sidepart',
      hairColor: '#1E293B',
      skinTone: '#FBDCC2',
      eyewear: 'square-glasses',
      eyewearLabel: 'Kacamata Kotak Klasik',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'composed',
      prop: 'clipboard',
      propLabel: 'Clipboard & Ceklis Audit',
      primaryColor: '#3B82F6',
      secondaryColor: '#EFF6FF',
      accentColor: '#1E3A8A',
      bottomColor: '#1E3A5F',
      shoeColor: '#0F172A',
      shoeSoleColor: '#475569',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'tie',
    },
  },
  {
    code: 'ISFJ',
    pascalName: 'Isfj',
    group: 'sentinel',
    titleEn: 'The Defender',
    titleId: 'Sang Pelindung',
    cognitiveStack: ['Si', 'Fe', 'Ti', 'Ne'],
    archetypeSummary:
      'Penjaga setia yang penuh perhatian pada detail kecil demi kenyamanan orang-orang terdekatnya.',
    costumeNote:
      'Cardigan rajut biru langit lembut dengan kerah putih, rok midi biru, bando pita, sepatu flat, dan perisai hati.',
    keywords: ['Setia', 'Hangat', 'Pelindung'],
    costume: {
      top: 'warm-cardigan',
      topLabel: 'Cardigan Biru Langit + Kerah Putih',
      bottom: 'midi-skirt',
      bottomLabel: 'Rok Midi Biru Klasik',
      footwear: 'soft-flats',
      footwearLabel: 'Sepatu Flat Biru-Putih',
      hair: 'gentle-bob',
      hairColor: '#283B5E',
      skinTone: '#FDE5D1',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'ribbon-band',
      headwearLabel: 'Bando Pita Biru Lembut',
      expression: 'gentle',
      prop: 'heart-shield',
      propLabel: 'Perisai Hati Kristal',
      primaryColor: '#60A5FA',
      secondaryColor: '#FFFFFF',
      accentColor: '#93C5FD',
      bottomColor: '#1D4ED8',
      shoeColor: '#2563EB',
      shoeSoleColor: '#EFF6FF',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'ribbon',
    },
  },
  {
    code: 'ESTJ',
    pascalName: 'Estj',
    group: 'sentinel',
    titleEn: 'The Executive',
    titleId: 'Sang Eksekutif',
    cognitiveStack: ['Te', 'Si', 'Ne', 'Fi'],
    archetypeSummary:
      'Penggerak organisasi yang menjaga aturan, efisiensi, dan kejelasan tanggung jawab.',
    costumeNote:
      'Jas eksekutif biru navy berkancing ganda dengan dasi tegas, celana formal, sepatu oxford, dan palu keputusan.',
    keywords: ['Terorganisir', 'Tegas', 'Objektif'],
    costume: {
      top: 'executive-suit',
      topLabel: 'Jas Eksekutif Biru Navy + Kemeja & Dasi',
      bottom: 'formal-slacks',
      bottomLabel: 'Celana Formal Biru Navy',
      footwear: 'polished-oxfords',
      footwearLabel: 'Sepatu Oxford Kulit Gelap',
      hair: 'crisp-short',
      hairColor: '#1B2A4A',
      skinTone: '#F5CFAF',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'determined',
      prop: 'gavel',
      propLabel: 'Palu Keputusan Eksekutif',
      primaryColor: '#1D4ED8',
      secondaryColor: '#FFFFFF',
      accentColor: '#F5C438',
      bottomColor: '#172554',
      shoeColor: '#0F172A',
      shoeSoleColor: '#334155',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'tie',
    },
  },
  {
    code: 'ESFJ',
    pascalName: 'Esfj',
    group: 'sentinel',
    titleEn: 'The Consul',
    titleId: 'Sang Konsul',
    cognitiveStack: ['Fe', 'Si', 'Ne', 'Ti'],
    archetypeSummary:
      'Tuan rumah penuh perhatian yang menyatukan komunitas dengan keramahan dan kepedulian sosial.',
    costumeNote:
      'Blazer kasual rapi biru cerah dengan syal leher, rok/celana lipit biru, sepatu rapi, dan buket bintang.',
    keywords: ['Ramah', 'Kooperatif', 'Peduli'],
    costume: {
      top: 'consul-blazer',
      topLabel: 'Blazer Rapi Biru Cerah + Syal Leher',
      bottom: 'pleated-skirt',
      bottomLabel: 'Rok Lipit Biru Elegan',
      footwear: 'smart-loafers',
      footwearLabel: 'Sepatu Loafers Biru-Putih',
      hair: 'polished-bob',
      hairColor: '#243C63',
      skinTone: '#FCE0C8',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'cheerful',
      prop: 'star-bouquet',
      propLabel: 'Buket Bintang Komunitas',
      primaryColor: '#2563EB',
      secondaryColor: '#F8FAFC',
      accentColor: '#38BDF8',
      bottomColor: '#1E40AF',
      shoeColor: '#1E3A8A',
      shoeSoleColor: '#DBEAFE',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'scarf',
    },
  },

  // ==========================================================================
  // 4. EXPLORERS — KUNING (ISTP, ISFP, ESTP, ESFP)
  // ==========================================================================
  {
    code: 'ISTP',
    pascalName: 'Istp',
    group: 'explorer',
    titleEn: 'The Virtuoso',
    titleId: 'Sang Virtuoso',
    cognitiveStack: ['Ti', 'Se', 'Ni', 'Fe'],
    archetypeSummary:
      'Pengrajin praktis berdarah dingin yang gemar membongkar, memperbaiki, dan menguasai alat nyata.',
    costumeNote:
      'Jaket mekanik kuning-hitam dengan banyak kantong, celana kargo, sepatu boots kerja, goggles di dahi, dan kunci inggris.',
    keywords: ['Praktis', 'Tangkas', 'Mekanis'],
    costume: {
      top: 'mechanic-jacket',
      topLabel: 'Jaket Utilitas Mekanik Kuning-Hitam',
      bottom: 'cargo-pants',
      bottomLabel: 'Celana Kargo Gelap Multi-Saku',
      footwear: 'work-boots',
      footwearLabel: 'Boots Kerja Tahan Banting',
      hair: 'cool-undercut',
      hairColor: '#292524',
      skinTone: '#F6D2B4',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata (Goggles di Dahi)',
      headwear: 'mechanic-goggles',
      headwearLabel: 'Goggles Mekanik Kuning-Perak',
      expression: 'cool-calm',
      prop: 'wrench',
      propLabel: 'Kunci Inggris Baja',
      primaryColor: '#EAB308',
      secondaryColor: '#27272A',
      accentColor: '#FDE047',
      bottomColor: '#292524',
      shoeColor: '#451A03',
      shoeSoleColor: '#EAB308',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'none',
    },
  },
  {
    code: 'ISFP',
    pascalName: 'Isfp',
    group: 'explorer',
    titleEn: 'The Adventurer',
    titleId: 'Sang Petualang',
    cognitiveStack: ['Fi', 'Se', 'Ni', 'Te'],
    archetypeSummary:
      'Seniman estetis berjiwa bebas yang mengekspresikan perasaan melalui warna, gaya, dan momen indah.',
    costumeNote:
      'Jaket kanvas kuning mustard dengan syal artistik, celana santai, baret seniman, sneakers kanvas, dan palet cat.',
    keywords: ['Estetis', 'Sensitif', 'Bebas'],
    costume: {
      top: 'artist-jacket',
      topLabel: 'Jaket Kanvas Kuning Mustard + Syal Artistik',
      bottom: 'painter-pants',
      bottomLabel: 'Celana Kanvas Santai Cokelat Hangat',
      footwear: 'canvas-sneakers',
      footwearLabel: 'Sneakers Kanvas Kuning-Krem',
      hair: 'artsy-layered',
      hairColor: '#4A3520',
      skinTone: '#FDE3CE',
      eyewear: 'none',
      eyewearLabel: 'Tanpa Kacamata',
      headwear: 'artist-beret',
      headwearLabel: 'Baret Seniman Kuning Emas',
      expression: 'artistic',
      prop: 'paint-palette',
      propLabel: 'Palet Cat & Kuas',
      primaryColor: '#F59E0B',
      secondaryColor: '#FFFBEB',
      accentColor: '#FDE68A',
      bottomColor: '#57422E',
      shoeColor: '#D97706',
      shoeSoleColor: '#FFFBEB',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'scarf',
    },
  },
  {
    code: 'ESTP',
    pascalName: 'Estp',
    group: 'explorer',
    titleEn: 'The Entrepreneur',
    titleId: 'Sang Pengusaha',
    cognitiveStack: ['Se', 'Ti', 'Fe', 'Ni'],
    archetypeSummary:
      'Pemecah masalah penuh adrenalin yang berani ambil risiko, cepat membaca peluang, dan tampil standout.',
    costumeNote:
      'Kostum kuning rebel: jaket biker kulit kuning-hitam kerah terbuka, celana streetwear berantai, kacamata hitam shades, dan sepatu high-top kuning-hitam.',
    keywords: ['Berani', 'Rebel', 'Energik'],
    costume: {
      top: 'rebel-biker-jacket',
      topLabel: 'Jaket Biker Rebel Kuning-Hitam + Kaus Gelap',
      bottom: 'rebel-street-jeans',
      bottomLabel: 'Celana Streetwear Jeans Gelap + Rantai',
      footwear: 'rebel-hightops',
      footwearLabel: 'Sepatu High-Top Sneakers Kuning-Hitam',
      hair: 'rebel-spikes',
      hairColor: '#1C1917',
      skinTone: '#F6D0B1',
      eyewear: 'rebel-shades',
      eyewearLabel: 'Kacamata Hitam Shades Rebel',
      headwear: 'none',
      headwearLabel: 'Tanpa Topi',
      expression: 'rebel-grin',
      prop: 'skateboard',
      propLabel: 'Skateboard Kuning-Hitam',
      primaryColor: '#FACC15',
      secondaryColor: '#18181B',
      accentColor: '#FEF08A',
      bottomColor: '#1F2937',
      shoeColor: '#EAB308',
      shoeSoleColor: '#18181B',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'bandana',
      hasBeltChain: true,
    },
  },
  {
    code: 'ESFP',
    pascalName: 'Esfp',
    group: 'explorer',
    titleEn: 'The Entertainer',
    titleId: 'Sang Penghibur',
    cognitiveStack: ['Se', 'Fi', 'Te', 'Ni'],
    archetypeSummary:
      'Bintang panggung spontan yang mengubah setiap ruangan menjadi perayaan penuh tawa dan gaya.',
    costumeNote:
      'Jaket bomber panggung kuning berkilau, celana joggers trendi, kacamata bintang, sepatu platform, dan mikrofon.',
    keywords: ['Spontan', 'Karisma', 'Meriah'],
    costume: {
      top: 'stage-bomber',
      topLabel: 'Jaket Bomber Panggung Kuning Emas',
      bottom: 'stage-joggers',
      bottomLabel: 'Celana Joggers Trendi Kuning-Hitam',
      footwear: 'platform-sneakers',
      footwearLabel: 'Sepatu Platform Sneakers Emas-Putih',
      hair: 'glam-waves',
      hairColor: '#5C3A1E',
      skinTone: '#FCDDC4',
      eyewear: 'star-shades',
      eyewearLabel: 'Kacamata Bintang Panggung',
      headwear: 'headset-band',
      headwearLabel: 'Band Panggung Emas',
      expression: 'star-wink',
      prop: 'microphone',
      propLabel: 'Mikrofon Panggung Bintang',
      primaryColor: '#FDE047',
      secondaryColor: '#FFFFFF',
      accentColor: '#F59E0B',
      bottomColor: '#3F3F46',
      shoeColor: '#F59E0B',
      shoeSoleColor: '#FFFFFF',
      hasCapeOrCoatTail: false,
      hasTieOrScarf: 'none',
    },
  },
];

export const ORIAS_MBTI_BY_CODE: Record<OriasMbtiCode, OriasMbtiCharacterData> =
  Object.fromEntries(
    ORIAS_MBTI_CHARACTERS.map((char) => [char.code, char])
  ) as Record<OriasMbtiCode, OriasMbtiCharacterData>;

export function getMbtiCharacter(code: string): OriasMbtiCharacterData | undefined {
  const normalized = code.trim().toUpperCase() as OriasMbtiCode;
  return ORIAS_MBTI_BY_CODE[normalized];
}

export function getMbtiCharactersByGroup(
  group: OriasMbtiGroupId
): OriasMbtiCharacterData[] {
  return ORIAS_MBTI_CHARACTERS.filter((char) => char.group === group);
}

export function filterMbtiCharacters(options?: {
  group?: OriasMbtiGroupId | 'all';
  query?: string;
}): OriasMbtiCharacterData[] {
  const group = options?.group ?? 'all';
  const query = options?.query?.trim().toLowerCase() ?? '';

  return ORIAS_MBTI_CHARACTERS.filter((char) => {
    if (group !== 'all' && char.group !== group) return false;
    if (!query) return true;
    return (
      char.code.toLowerCase().includes(query) ||
      char.titleEn.toLowerCase().includes(query) ||
      char.titleId.toLowerCase().includes(query) ||
      char.costumeNote.toLowerCase().includes(query) ||
      char.costume.topLabel.toLowerCase().includes(query) ||
      char.keywords.some((kw) => kw.toLowerCase().includes(query))
    );
  });
}
