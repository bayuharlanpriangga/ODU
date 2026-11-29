// ============================================================================
// Orias Tarot Deck — Complete 78-Card Arcana Catalog & Pure Utilities
// 22 Major Arcana + 56 Minor Arcana (Wands · Cups · Swords · Pentacles)
// ============================================================================

export type OriasTarotArcana = 'major' | 'minor';
export type OriasTarotMinorSuit = 'pentacles' | 'swords' | 'cups' | 'wands';
export type OriasTarotSuit = 'major' | OriasTarotMinorSuit;
export type OriasTarotElement = 'Spirit' | 'Bumi' | 'Udara' | 'Air' | 'Api';

export type OriasTarotRank =
  | 'major'
  | 'ace'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | 'page'
  | 'knight'
  | 'queen'
  | 'king';

export interface OriasTarotCardData {
  id: string;
  number: number;
  roman: string;
  name: string;
  nameId: string;
  arcana: OriasTarotArcana;
  suit: OriasTarotSuit;
  element: OriasTarotElement;
  rank: OriasTarotRank;
  /** Exact pip count (1-10) for numbered minor cards; null for Major & Court */
  pipCount: number | null;
  keywords: readonly [string, string, string];
  uprightMeaning: string;
  reversedMeaning: string;
}

export interface OriasTarotSuitMeta {
  id: OriasTarotSuit;
  label: string;
  labelId: string;
  element: OriasTarotElement;
  description: string;
  accentHex: string;
  softBgHex: string;
  borderHex: string;
  inkHex: string;
}

export const TAROT_MINOR_SUIT_ORDER: readonly OriasTarotMinorSuit[] = [
  'pentacles',
  'swords',
  'cups',
  'wands',
] as const;

export const TAROT_SUIT_META: Record<OriasTarotSuit, OriasTarotSuitMeta> = {
  major: {
    id: 'major',
    label: 'Major Arcana',
    labelId: 'Arkana Utama',
    element: 'Spirit',
    description: '22 arketipe besar perjalanan jiwa, titik balik takdir, dan pelajaran hidup utama.',
    accentHex: '#5227CC',
    softBgHex: '#F3EEFF',
    borderHex: '#D0BEF9',
    inkHex: '#3B1899',
  },
  pentacles: {
    id: 'pentacles',
    label: 'Pentacles',
    labelId: 'Pentacle · Koin',
    element: 'Bumi',
    description: 'Elemen Bumi: materi, karya nyata, kesehatan, kestabilan finansial, dan panen usaha.',
    accentHex: '#E5B800',
    softBgHex: '#FFF9DB',
    borderHex: '#F2CE46',
    inkHex: '#7A5900',
  },
  swords: {
    id: 'swords',
    label: 'Swords',
    labelId: 'Sword · Pedang',
    element: 'Udara',
    description: 'Elemen Udara: pikiran, kejernihan logika, komunikasi, keputusan tegas, dan kebenaran.',
    accentHex: '#49A6F2',
    softBgHex: '#EAF6FF',
    borderHex: '#93D2FF',
    inkHex: '#0A549E',
  },
  cups: {
    id: 'cups',
    label: 'Cups',
    labelId: 'Cup · Cawan',
    element: 'Air',
    description: 'Elemen Air: perasaan, intuisi, hubungan emosional, kasih sayang, dan imajinasi kreatif.',
    accentHex: '#7C5AF0',
    softBgHex: '#F2EEFF',
    borderHex: '#C7B4FA',
    inkHex: '#5227CC',
  },
  wands: {
    id: 'wands',
    label: 'Wands',
    labelId: 'Wand · Tongkat',
    element: 'Api',
    description: 'Elemen Api: semangat, inspirasi, keberanian bertindak, kreativitas, dan ambisi.',
    accentHex: '#D97706',
    softBgHex: '#FFF5E0',
    borderHex: '#F5C451',
    inkHex: '#8F4C00',
  },
};

export const ORIAS_MAJOR_ARCANA: readonly OriasTarotCardData[] = [
  {
    id: 'major-00',
    number: 0,
    roman: '0',
    name: 'The Fool',
    nameId: 'Sang Pengelana',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Awal Baru', 'Spontanitas', 'Keyakinan'],
    uprightMeaning: 'Petualangan baru dimulai dengan hati ringan, rasa ingin tahu murni, dan lompatan iman yang berani.',
    reversedMeaning: 'Ragu melangkah atau terlalu gegabah tanpa memperhatikan pijakan di depan.',
  },
  {
    id: 'major-01',
    number: 1,
    roman: 'I',
    name: 'The Magician',
    nameId: 'Sang Penyihir',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Manifestasi', 'Keahlian', 'Daya Cipta'],
    uprightMeaning: 'Semua perangkat dan bakat sudah ada di tanganmu untuk mewujudkan gagasan menjadi kenyataan.',
    reversedMeaning: 'Energi masih terpencar atau potensi diri belum dimanfaatkan secara fokus.',
  },
  {
    id: 'major-02',
    number: 2,
    roman: 'II',
    name: 'The High Priestess',
    nameId: 'Pendeta Agung',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Intuisi', 'Misteri', 'Kebijaksanaan'],
    uprightMeaning: 'Dengarkan suara batin dan isyarat halus; jawaban terdalam tersembunyi di balik ketenangan.',
    reversedMeaning: 'Mengabaikan firasat sendiri atau terlalu banyak kebisingan dari luar.',
  },
  {
    id: 'major-03',
    number: 3,
    roman: 'III',
    name: 'The Empress',
    nameId: 'Sang Permaisuri',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Kelimpahan', 'Kreativitas', 'Kelembutan'],
    uprightMeaning: 'Masa subur bagi ide, keindahan, kasih sayang, dan pertumbuhan yang hangat serta melimpah.',
    reversedMeaning: 'Butuh merawat diri sendiri terlebih dahulu sebelum memberi terlalu banyak untuk orang lain.',
  },
  {
    id: 'major-04',
    number: 4,
    roman: 'IV',
    name: 'The Emperor',
    nameId: 'Sang Kaisar',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Struktur', 'Otoritas', 'Perlindungan'],
    uprightMeaning: 'Fondasi yang kokoh, disiplin, dan kepemimpinan terarah membawa keteraturan jangka panjang.',
    reversedMeaning: 'Aturan terlalu kaku atau perlu menata ulang batas dan kendali dengan lebih luwes.',
  },
  {
    id: 'major-05',
    number: 5,
    roman: 'V',
    name: 'The Hierophant',
    nameId: 'Sang Pembimbing',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Tradisi', 'Pembelajaran', 'Nilai Luhur'],
    uprightMeaning: 'Belajar dari mentor, tradisi teruji, atau komunitas yang selaras dengan prinsip hidupmu.',
    reversedMeaning: 'Saatnya mempertanyakan aturan lama dan menemukan cara belajarmu yang lebih autentik.',
  },
  {
    id: 'major-06',
    number: 6,
    roman: 'VI',
    name: 'The Lovers',
    nameId: 'Sang Kekasih',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Harmoni', 'Pilihan Hati', 'Koneksi'],
    uprightMeaning: 'Penyatuan nilai, hubungan yang tulus, dan keputusan besar yang diambil sepenuh hati.',
    reversedMeaning: 'Ketidakselarasan batin atau menunda keputusan penting karena ragu.',
  },
  {
    id: 'major-07',
    number: 7,
    roman: 'VII',
    name: 'The Chariot',
    nameId: 'Kereta Kejayaan',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Tekad', 'Kemenangan', 'Arah Jelas'],
    uprightMeaning: 'Melaju mantap melewati rintangan lewat fokus tajam dan kendali atas dua sisi yang berlawanan.',
    reversedMeaning: 'Kehilangan arah sejenak; tarik napas dan luruskan kembali tujuan sebelum mengebut.',
  },
  {
    id: 'major-08',
    number: 8,
    roman: 'VIII',
    name: 'Strength',
    nameId: 'Kekuatan Batin',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Keberanian', 'Kesabaran', 'Keanggunan'],
    uprightMeaning: 'Kekuatan sejati hadir lewat kelembutan, ketenangan hati, dan keteguhan tanpa paksaan.',
    reversedMeaning: 'Keraguan diri sementara; ingat kembali ketangguhan yang sudah pernah kamu lewati.',
  },
  {
    id: 'major-09',
    number: 9,
    roman: 'IX',
    name: 'The Hermit',
    nameId: 'Sang Pertapa',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Refleksi', 'Lentera Batin', 'Kejernihan'],
    uprightMeaning: 'Menepi sejenak untuk merenung dan menyalakan cahaya kebijaksanaan dari dalam diri.',
    reversedMeaning: 'Terlalu lama menyendiri; waktunya kembali berbagi cerita dengan dunia luar.',
  },
  {
    id: 'major-10',
    number: 10,
    roman: 'X',
    name: 'Wheel of Fortune',
    nameId: 'Roda Takdir',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Siklus', 'Keberuntungan', 'Titik Balik'],
    uprightMeaning: 'Roda semesta berputar membuka peluang tak terduga dan babak baru yang menguntungkan.',
    reversedMeaning: 'Perubahan terasa melambat; ikuti arusnya tanpa melawan siklus alami.',
  },
  {
    id: 'major-11',
    number: 11,
    roman: 'XI',
    name: 'Justice',
    nameId: 'Keadilan',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Keseimbangan', 'Kebenaran', 'Integritas'],
    uprightMeaning: 'Keputusan jernih, sebab-akibat yang adil, dan kejujuran membawa hasil yang seimbang.',
    reversedMeaning: 'Hindari bias atau menunda tanggung jawab; lihat masalah dari kedua sisi.',
  },
  {
    id: 'major-12',
    number: 12,
    roman: 'XII',
    name: 'The Hanged Man',
    nameId: 'Sudut Pandang Baru',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Perspektif', 'Jeda', 'Pelepasan'],
    uprightMeaning: 'Berhenti sejenak dan balik cara pandangmu; pencerahan muncul saat berhenti memaksakan hasil.',
    reversedMeaning: 'Terjebak menunggu terlalu lama; saatnya melepas keraguan dan mulai bergerak.',
  },
  {
    id: 'major-13',
    number: 13,
    roman: 'XIII',
    name: 'Death',
    nameId: 'Transformasi',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Pembaruan', 'Penutupan', 'Lahir Kembali'],
    uprightMeaning: 'Satu fase berakhir tuntas agar ruang terbuka bagi fajar dan pertumbuhan yang jauh lebih segar.',
    reversedMeaning: 'Masih menggenggam kebiasaan lama yang sebenarnya sudah selesai perannya.',
  },
  {
    id: 'major-14',
    number: 14,
    roman: 'XIV',
    name: 'Temperance',
    nameId: 'Keseimbangan Alkimia',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Alkimia', 'Keselarasan', 'Moderasi'],
    uprightMeaning: 'Memadukan unsur berbeda dengan sabar menciptakan ketenangan, penyembuhan, dan ritme ideal.',
    reversedMeaning: 'Ritme sedang kurang seimbang; kurangi ekstrem dan kembalikan porsi yang pas.',
  },
  {
    id: 'major-15',
    number: 15,
    roman: 'XV',
    name: 'The Devil',
    nameId: 'Bayangan & Godaan',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Keterikatan', 'Kesadaran', 'Gairah'],
    uprightMeaning: 'Kenali kebiasaan atau keterikatan yang membelenggu; rantai itu sebenarnya longgar jika disadari.',
    reversedMeaning: 'Momen pembebasan dari pola lama dan mengambil kembali kendali penuh atas diri.',
  },
  {
    id: 'major-16',
    number: 16,
    roman: 'XVI',
    name: 'The Tower',
    nameId: 'Menara Petir',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Terobosan', 'Kejutan', 'Kebenaran'],
    uprightMeaning: 'Kilatan pencerahan meruntuhkan fondasi rapuh agar kamu bisa membangun sesuatu yang jauh lebih jujur.',
    reversedMeaning: 'Perubahan besar sedang terjadi secara bertahap dari dalam, lebih halus namun tetap penting.',
  },
  {
    id: 'major-17',
    number: 17,
    roman: 'XVII',
    name: 'The Star',
    nameId: 'Bintang Harapan',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Harapan', 'Inspirasi', 'Pemulihan'],
    uprightMeaning: 'Cahaya pemulihan dan inspirasi jernih menuntunmu melangkah dengan optimisme yang tenang.',
    reversedMeaning: 'Percayalah lagi pada bintangmu; kelelahan sementara tidak memadamkan arahmu.',
  },
  {
    id: 'major-18',
    number: 18,
    roman: 'XVIII',
    name: 'The Moon',
    nameId: 'Rembulan Misteri',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Mimpi', 'Imajinasi', 'Alam Bawah Sadar'],
    uprightMeaning: 'Berjalan di bawah cahaya bulan melatih kepekaan intuisi dan membedakan ilusi dari kenyataan.',
    reversedMeaning: 'Kabut mulai tersingkap; rahasia atau kebingungan perlahan menjadi terang.',
  },
  {
    id: 'major-19',
    number: 19,
    roman: 'XIX',
    name: 'The Sun',
    nameId: 'Mentari Cerah',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Sukacita', 'Kejelasan', 'Keberhasilan'],
    uprightMeaning: 'Kehangatan, tawa, vitalitas, dan keberhasilan yang bersinar terang tanpa bayangan ragu.',
    reversedMeaning: 'Kebahagiaan tetap ada, hanya perlu memberi ruang istirahat agar sinarmu kembali penuh.',
  },
  {
    id: 'major-20',
    number: 20,
    roman: 'XX',
    name: 'Judgement',
    nameId: 'Panggilan Bangkit',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Kebangkitan', 'Panggilan Jiwa', 'Evaluasi'],
    uprightMeaning: 'Panggilan untuk naik level, memaafkan masa lalu, dan menjawab tujuan hidup yang lebih besar.',
    reversedMeaning: 'Jangan terlalu keras menilai diri sendiri; dengarkan panggilan batin dengan lapang.',
  },
  {
    id: 'major-21',
    number: 21,
    roman: 'XXI',
    name: 'The World',
    nameId: 'Dunia Paripurna',
    arcana: 'major',
    suit: 'major',
    element: 'Spirit',
    rank: 'major',
    pipCount: null,
    keywords: ['Pencapaian', 'Keutuhan', 'Perayaan'],
    uprightMeaning: 'Satu perjalanan besar mencapai puncak harmoni dan keberhasilan penuh, siap menuju horison baru.',
    reversedMeaning: 'Hampir tuntas; rapikan satu kepingan terakhir sebelum merayakan garis finis.',
  },
] as const;

interface MinorSeed {
  rank: Exclude<OriasTarotRank, 'major'>;
  number: number;
  roman: string;
  enTitle: string;
  idPrefix: string;
  pipCount: number | null;
}

const MINOR_RANKS: readonly MinorSeed[] = [
  { rank: 'ace', number: 1, roman: 'A', enTitle: 'Ace', idPrefix: 'As', pipCount: 1 },
  { rank: '2', number: 2, roman: 'II', enTitle: 'Two', idPrefix: 'Dua', pipCount: 2 },
  { rank: '3', number: 3, roman: 'III', enTitle: 'Three', idPrefix: 'Tiga', pipCount: 3 },
  { rank: '4', number: 4, roman: 'IV', enTitle: 'Four', idPrefix: 'Empat', pipCount: 4 },
  { rank: '5', number: 5, roman: 'V', enTitle: 'Five', idPrefix: 'Lima', pipCount: 5 },
  { rank: '6', number: 6, roman: 'VI', enTitle: 'Six', idPrefix: 'Enam', pipCount: 6 },
  { rank: '7', number: 7, roman: 'VII', enTitle: 'Seven', idPrefix: 'Tujuh', pipCount: 7 },
  { rank: '8', number: 8, roman: 'VIII', enTitle: 'Eight', idPrefix: 'Delapan', pipCount: 8 },
  { rank: '9', number: 9, roman: 'IX', enTitle: 'Nine', idPrefix: 'Sembilan', pipCount: 9 },
  { rank: '10', number: 10, roman: 'X', enTitle: 'Ten', idPrefix: 'Sepuluh', pipCount: 10 },
  { rank: 'page', number: 11, roman: 'P', enTitle: 'Page', idPrefix: 'Pembawa', pipCount: null },
  { rank: 'knight', number: 12, roman: 'Kn', enTitle: 'Knight', idPrefix: 'Ksatria', pipCount: null },
  { rank: 'queen', number: 13, roman: 'Q', enTitle: 'Queen', idPrefix: 'Ratu', pipCount: null },
  { rank: 'king', number: 14, roman: 'K', enTitle: 'King', idPrefix: 'Raja', pipCount: null },
];

interface MinorFlavor {
  keywords: readonly [string, string, string];
  upright: string;
  reversed: string;
}

const MINOR_FLAVORS: Record<OriasTarotMinorSuit, Record<Exclude<OriasTarotRank, 'major'>, MinorFlavor>> = {
  pentacles: {
    ace: {
      keywords: ['Peluang Nyata', 'Benih Rezeki', 'Kemakmuran'],
      upright: 'Benih kemakmuran, proyek baru, atau peluang materi yang sangat menjanjikan hadir di depanmu.',
      reversed: 'Peluang membutuhkan perencanaan lebih matang sebelum ditanam.',
    },
    '2': {
      keywords: ['Keluwesan', 'Prioritas', 'Ritme'],
      upright: 'Menyeimbangkan beberapa tanggung jawab sekaligus dengan lincah dan penuh senyum.',
      reversed: 'Jadwal terlalu padat; sederhanakan prioritas agar energi tetap terjaga.',
    },
    '3': {
      keywords: ['Kolaborasi', 'Keahlian', 'Kualitas'],
      upright: 'Kerja tim yang solid dan ketekunan mengasah detail menghasilkan karya membanggakan.',
      reversed: 'Perlu menyelaraskan peran dan komunikasi di dalam tim.',
    },
    '4': {
      keywords: ['Stabilitas', 'Tabungan', 'Batas Aman'],
      upright: 'Fondasi finansial terjaga baik berkat pengelolaan yang hati-hati dan terstruktur.',
      reversed: 'Jangan terlalu takut berbagi atau berinvestasi pada hal yang menumbuhkanmu.',
    },
    '5': {
      keywords: ['Ketabahan', 'Dukungan', 'Pemulihan'],
      upright: 'Saat terasa berat, kehangatan dan bantuan sebenarnya jauh lebih dekat daripada dugaanmu.',
      reversed: 'Titik balik menuju pemulihan kondisi materi dan rasa aman.',
    },
    '6': {
      keywords: ['Kemurahan Hati', 'Timbal Balik', 'Berbagi'],
      upright: 'Aliran memberi dan menerima berjalan adil membawa berkah bagi kedua pihak.',
      reversed: 'Pastikan keseimbangan agar tidak memberi berlebihan hingga lupa diri.',
    },
    '7': {
      keywords: ['Kesabaran', 'Evaluasi', 'Panen'],
      upright: 'Usaha konsistenmu mulai menampakkan tunas; tinjau hasil dengan sabar sebelum panen besar.',
      reversed: 'Hasil butuh waktu tumbuh; hindari menyerah tepat sebelum buahnya matang.',
    },
    '8': {
      keywords: ['Dedikasi', 'Kriya', 'Penguasaan'],
      upright: 'Fokus tekun memperhalus keterampilan harian membawa penguasaan tingkat ahli.',
      reversed: 'Hindari perfeksionisme berlebihan; nikmati juga proses belajarnya.',
    },
    '9': {
      keywords: ['Kemandirian', 'Nikmat Hasil', 'Keanggunan'],
      upright: 'Menikmati kebebasan, kenyamanan, dan buah kerja keras yang dibangun dengan tangan sendiri.',
      reversed: 'Hargai pencapaianmu sendiri tanpa bergantung pada validasi luar.',
    },
    '10': {
      keywords: ['Warisan', 'Kelimpahan', 'Keluarga'],
      upright: 'Kemakmuran jangka panjang, rumah yang hangat, dan warisan nilai yang langgeng.',
      reversed: 'Tinjau ulang rencana jangka panjang agar tetap selaras dengan nilai keluarga.',
    },
    page: {
      keywords: ['Belajar', 'Rasa Ingin Tahu', 'Rencana'],
      upright: 'Semangat murid baru yang tekun mempelajari keterampilan praktis dan merintis proyek.',
      reversed: 'Ubah rencana di atas kertas menjadi langkah kecil pertama hari ini.',
    },
    knight: {
      keywords: ['Konsistensi', 'Andal', 'Langkah Pasti'],
      upright: 'Melangkah pelan tapi pasti, penuh tanggung jawab dan kesetiaan hingga tuntas.',
      reversed: 'Beri sedikit variasi agar rutinitas tidak terasa kaku atau membosankan.',
    },
    queen: {
      keywords: ['Pengasuh', 'Praktis', 'Kelimpahan'],
      upright: 'Hangat, membumi, dan bijak mengelola kenyamanan rumah maupun sumber daya.',
      reversed: 'Sisihkan waktu khusus untuk memanjakan dan memulihkan energimu.',
    },
    king: {
      keywords: ['Pengusaha', 'Keamanan', 'Kemapanan'],
      upright: 'Kepemimpinan yang tenang, dermawan, dan ahli membangun kemakmuran berkelanjutan.',
      reversed: 'Ingat bahwa kekayaan terbesar juga mencakup waktu dan ketenangan batin.',
    },
  },
  swords: {
    ace: {
      keywords: ['Terobosan Ide', 'Kejernihan', 'Kebenaran'],
      upright: 'Kilatan ide tajam membelah kebingungan, membawa kejelasan visi dan keputusan jernih.',
      reversed: 'Saring informasi terlebih dahulu agar pikiran tidak simpang siur.',
    },
    '2': {
      keywords: ['Dilema', 'Ketenangan', 'Menimbang'],
      upright: 'Jeda sejenak untuk menimbang dua pilihan secara objektif sebelum memutuskan.',
      reversed: 'Keraguan mulai terurai; waktunya membuka mata dan menentukan sikap.',
    },
    '3': {
      keywords: ['Kejujuran', 'Pelepasan', 'Penyembuhan'],
      upright: 'Mengakui rasa sedih dengan jujur adalah pintu pertama menuju kelegaan hati.',
      reversed: 'Luka lama berangsur pulih dan awan mendung mulai bergerak pergi.',
    },
    '4': {
      keywords: ['Istirahat', 'Pemulihan', 'Hening'],
      upright: 'Rehat sejenak untuk menyegarkan pikiran agar kembali tajam dan penuh tenaga.',
      reversed: 'Setelah cukup beristirahat, perlahan kembali aktif dengan ritme sehat.',
    },
    '5': {
      keywords: ['Strategi', 'Batas', 'Pelajaran'],
      upright: 'Pilih pertempuran yang benar-benar penting; ketenangan lebih berharga daripada sekadar menang debat.',
      reversed: 'Saatnya berdamai, melepas ego, dan memilih solusi menang-menang.',
    },
    '6': {
      keywords: ['Transisi', 'Perairan Tenang', 'Perjalanan'],
      upright: 'Meninggalkan ombak lama menuju fase yang jauh lebih damai dan terarah.',
      reversed: 'Lepaskan beban masa lalu agar perahu bisa melaju lebih ringan.',
    },
    '7': {
      keywords: ['Kecerdikan', 'Taktik', 'Mandiri'],
      upright: 'Menggunakan kecerdasan dan strategi kreatif untuk mencari jalan pintas yang etis.',
      reversed: 'Keterbukaan dan transparansi justru akan mempermudah jalanmu.',
    },
    '8': {
      keywords: ['Pola Pikir', 'Kesadaran', 'Kebebasan'],
      upright: 'Sebagian besar batasan berasal dari kekhawatiran pikiran; langkah kecil akan membuka jalan keluar.',
      reversed: 'Menyadari kekuatan diri dan melangkah bebas dari rasa cemas.',
    },
    '9': {
      keywords: ['Kekhawatiran', 'Perspektif', 'Fajar'],
      upright: 'Pikiran larut malam sering membesarkan masalah; tenangkan napas dan lihat faktanya di pagi hari.',
      reversed: 'Rasa cemas mereda dan kejelasan pikiran mulai kembali.',
    },
    '10': {
      keywords: ['Akhir Babak', 'Fajar Baru', 'Reset'],
      upright: 'Satu siklus sulit benar-benar selesai; cahaya fajar di cakrawala menandai awal yang bersih.',
      reversed: 'Bangkit kembali lebih kuat dan lebih bijak setelah melewati ujian.',
    },
    page: {
      keywords: ['Penasaran', 'Waspada', 'Gagasan'],
      upright: 'Pikiran gesit, penuh rasa ingin tahu, dan siap mengumpulkan wawasan serta kabar baru.',
      reversed: 'Sampaikan pendapat dengan ramah agar niat baikmu mudah diterima.',
    },
    knight: {
      keywords: ['Cepat', 'Tegas', 'Ambisius'],
      upright: 'Bergerak secepat angin mengejar tujuan dengan logika tajam dan keberanian tinggi.',
      reversed: 'Pelankan tempo sejenak agar tidak melewatkan detail penting di sekitar.',
    },
    queen: {
      keywords: ['Jernih', 'Mandiri', 'Objektif'],
      upright: 'Berpikir tajam, jujur, berpengalaman, dan menetapkan batas sehat dengan anggun.',
      reversed: 'Padukan ketajaman logika dengan kehangatan empati.',
    },
    king: {
      keywords: ['Intelektual', 'Adil', 'Otoritas'],
      upright: 'Mengambil keputusan strategis berdasarkan data, etika, dan kejernihan nalar.',
      reversed: 'Gunakan kebijaksanaan untuk membimbing, bukan menghakimi.',
    },
  },
  cups: {
    ace: {
      keywords: ['Cinta Baru', 'Intuisi', 'Meluap'],
      upright: 'Gelombang kehangatan emosional, inspirasi seni, dan awal hubungan yang menyegarkan hati.',
      reversed: 'Buka ruang bagi dirimu sendiri untuk menerima kasih sayang.',
    },
    '2': {
      keywords: ['Kemitraan', 'Saling Percaya', 'Harmoni'],
      upright: 'Pertemuan dua hati atau rekan sejati yang saling menghargai dan seirama.',
      reversed: 'Jaga komunikasi lembut agar kesalahpahaman kecil cepat mencair.',
    },
    '3': {
      keywords: ['Perayaan', 'Persahabatan', 'Tawa'],
      upright: 'Berkumpul bersama sahabat, merayakan pencapaian kecil maupun besar penuh sukacita.',
      reversed: 'Sisihkan waktu berkualitas di antara kesibukan sosial.',
    },
    '4': {
      keywords: ['Kontemplasi', 'Merenung', 'Peluang Halus'],
      upright: 'Tengok sekeliling; ada cawan kejutan indah yang mungkin terlewat saat sedang melamun.',
      reversed: 'Semangat baru kembali menyala dan siap menyambut kesempatan segar.',
    },
    '5': {
      keywords: ['Penerimaan', 'Harapan Tersisa', 'Empati'],
      upright: 'Meski ada yang tumpah, masih ada cawan utuh di belakangmu yang siap dirawat.',
      reversed: 'Memaafkan masa lalu dan menoleh ke depan dengan hati lebih ringan.',
    },
    '6': {
      keywords: ['Nostalgia', 'Ketulusan', 'Kenangan Manis'],
      upright: 'Kenangan indah, kebaikan tulus, dan semangat bermain yang menyegarkan jiwa.',
      reversed: 'Bawa kehangatan masa lalu sebagai bekal untuk melangkah di masa kini.',
    },
    '7': {
      keywords: ['Imajinasi', 'Banyak Pilihan', 'Mimpi'],
      upright: 'Beragam visi dan peluang magis bermunculan; pilih satu yang paling selaras dengan hatimu.',
      reversed: 'Kerucutkan pilihan agar mimpi indah berubah menjadi aksi nyata.',
    },
    '8': {
      keywords: ['Pencarian Makna', 'Berani Pergi', 'Bertumbuh'],
      upright: 'Meninggalkan zona nyaman lama demi mencari makna yang lebih dalam dan memuaskan jiwa.',
      reversed: 'Pastikan hatimu benar-benar siap sebelum menutup pintu lama.',
    },
    '9': {
      keywords: ['Harapan Terkabul', 'Syukur', 'Kepuasan'],
      upright: 'Kartu permohonan terkabul: rasa syukur, kebanggaan, dan kebahagiaan yang hangat.',
      reversed: 'Kebahagiaan sejati tumbuh dari rasa cukup di dalam hati.',
    },
    '10': {
      keywords: ['Pelangi Harmoni', 'Kebahagiaan', 'Keluarga'],
      upright: 'Puncak kedamaian emosional, rasa memiliki, dan harmoni bersama orang-orang tersayang.',
      reversed: 'Rawat momen kebersamaan sederhana untuk mengembalikan kehangatan.',
    },
    page: {
      keywords: ['Pesan Manis', 'Kreatif', 'Peka'],
      upright: 'Kabar menyenangkan, ide artistik yang lucu, dan keterbukaan hati pada keajaiban kecil.',
      reversed: 'Ekspresikan perasaan kreatifmu tanpa takut dinilai.',
    },
    knight: {
      keywords: ['Romantis', 'Idealis', 'Pesona'],
      upright: 'Membawa ajakan hangat, kreativitas mengalir, dan langkah yang dituntun ketulusan hati.',
      reversed: 'Jaga keseimbangan antara imajinasi indah dan realitas sehari-hari.',
    },
    queen: {
      keywords: ['Empati', 'Intuitif', 'Menenangkan'],
      upright: 'Kehadiran yang lembut, pendengar bijak, dan kepekaan intuisi yang jernih.',
      reversed: 'Jaga batas emosional agar ketenangan batinmu tetap terjaga.',
    },
    king: {
      keywords: ['Bijaksana', 'Tenang', 'Diplomatis'],
      upright: 'Kematangan emosi, kepemimpinan penuh welas asih, dan ketenangan di tengah ombak.',
      reversed: 'Izinkan dirimu merasakan emosi secara jujur tanpa perlu selalu menahannya.',
    },
  },
  wands: {
    ace: {
      keywords: ['Percikan Api', 'Inspirasi', 'Antusias'],
      upright: 'Ledakan inspirasi kreatif dan dorongan semangat membara untuk memulai karya baru.',
      reversed: 'Tunggu percikan arah yang tepat sambil menyiapkan bahan bakarnya.',
    },
    '2': {
      keywords: ['Visi Global', 'Perencanaan', 'Keberanian'],
      upright: 'Memandang horison luas dan merancang langkah ekspansi pertama keluar dari zona nyaman.',
      reversed: 'Jangan ragu bermimpi besar; buat peta langkah yang sederhana.',
    },
    '3': {
      keywords: ['Ekspansi', 'Momentum', 'Peluang Jauh'],
      upright: 'Kapal usahamu mulai berlayar; hasil awal mengonfirmasi bahwa arahmu sudah tepat.',
      reversed: 'Bersabarlah terhadap jeda kecil sembari menyempurnakan persiapan.',
    },
    '4': {
      keywords: ['Selebrasi', 'Tonggak', 'Kebersamaan'],
      upright: 'Momen merayakan tonggak keberhasilan di bawah gerbang bunga penuh kegembiraan.',
      reversed: 'Hargai setiap kemajuan kecil meski tujuan besar masih berjalan.',
    },
    '5': {
      keywords: ['Dinamika', 'Kompetisi Sehat', 'Energi'],
      upright: 'Adu gagasan penuh semangat yang justru memicu inovasi bila dikelola dengan sportif.',
      reversed: 'Redakan gesekan kecil dan satukan energi menuju target bersama.',
    },
    '6': {
      keywords: ['Apresiasi', 'Kemenangan', 'Percaya Diri'],
      upright: 'Usahamu mendapat pengakuan dan sorak dukungan; nikmati rasa percaya diri yang sehat.',
      reversed: 'Tetap bangga pada progres pribadi meski belum terlihat semua orang.',
    },
    '7': {
      keywords: ['Keteguhan', 'Berdiri Mantap', 'Tantangan'],
      upright: 'Berani mempertahankan prinsip dan posisi terbaikmu dengan penuh determinasi.',
      reversed: 'Pilih mana yang perlu dipertahankan dan mana yang lebih baik dilepaskan.',
    },
    '8': {
      keywords: ['Kecepatan', 'Kabar Cepat', 'Aliran Lancar'],
      upright: 'Segalanya melesat cepat tanpa hambatan: pesan, progres, dan kejutan menyenangkan datang beruntun.',
      reversed: 'Atur napas di tengah ritme cepat agar tetap akurat.',
    },
    '9': {
      keywords: ['Ketangguhan', 'Sedikit Lagi', 'Waspada'],
      upright: 'Kamu sudah melewati banyak hal dan hampir tiba di puncak; satu dorongan lagi!',
      reversed: 'Bagi bebanmu dengan tim agar stamina tetap prima.',
    },
    '10': {
      keywords: ['Tanggung Jawab', 'Kerja Keras', 'Delegasi'],
      upright: 'Beban memang penuh namun garis finis sudah tampak; prioritaskan yang paling utama.',
      reversed: 'Waktunya mendelegasikan sebagian tugas agar langkah kembali ringan.',
    },
    page: {
      keywords: ['Petualang', 'Antusias', 'Ide Segar'],
      upright: 'Semangat eksplorasi tinggi, kabar seru, dan keberanian mencoba pengalaman baru.',
      reversed: 'Fokuskan rasa antusiasmu pada satu ide favorit terlebih dahulu.',
    },
    knight: {
      keywords: ['Berani', 'Dinamis', 'Penuh Gairah'],
      upright: 'Aksi spontan penuh karisma dan keberanian menerobos tantangan dengan energi tinggi.',
      reversed: 'Arahkan semangat membara dengan sedikit rencana agar hasilnya maksimal.',
    },
    queen: {
      keywords: ['Karisma', 'Hangat', 'Percaya Diri'],
      upright: 'Memancarkan kehangatan, daya tarik kreatif, dan keberanian menjadi diri sendiri.',
      reversed: 'Nyalakan kembali rasa percaya dirimu; pesonamu tidak pernah padam.',
    },
    king: {
      keywords: ['Visioner', 'Pemimpin', 'Inspiratif'],
      upright: 'Pemimpin kreatif bervisi jauh yang menggerakkan orang lain lewat teladan dan optimisme.',
      reversed: 'Seimbangkan ambisi besar dengan kesabaran mendengarkan sekitar.',
    },
  },
};

const SUIT_LABEL_EN: Record<OriasTarotMinorSuit, string> = {
  pentacles: 'Pentacles',
  swords: 'Swords',
  cups: 'Cups',
  wands: 'Wands',
};

const SUIT_LABEL_ID: Record<OriasTarotMinorSuit, string> = {
  pentacles: 'Pentacle',
  swords: 'Pedang',
  cups: 'Cawan',
  wands: 'Tongkat',
};

function buildMinorSuitCards(suit: OriasTarotMinorSuit): OriasTarotCardData[] {
  const meta = TAROT_SUIT_META[suit];
  const flavors = MINOR_FLAVORS[suit];
  return MINOR_RANKS.map((r) => {
    const flavor = flavors[r.rank];
    const idSuffix = r.pipCount !== null && r.pipCount >= 2 ? String(r.pipCount).padStart(2, '0') : r.rank;
    return {
      id: `${suit}-${idSuffix}`,
      number: r.number,
      roman: r.roman,
      name: `${r.enTitle} of ${SUIT_LABEL_EN[suit]}`,
      nameId: `${r.idPrefix} ${SUIT_LABEL_ID[suit]}`,
      arcana: 'minor',
      suit,
      element: meta.element,
      rank: r.rank,
      pipCount: r.pipCount,
      keywords: flavor.keywords,
      uprightMeaning: flavor.upright,
      reversedMeaning: flavor.reversed,
    };
  });
}

export const ORIAS_MINOR_ARCANA: readonly OriasTarotCardData[] = [
  ...buildMinorSuitCards('pentacles'),
  ...buildMinorSuitCards('swords'),
  ...buildMinorSuitCards('cups'),
  ...buildMinorSuitCards('wands'),
];

export const ORIAS_TAROT_DECK: readonly OriasTarotCardData[] = [
  ...ORIAS_MAJOR_ARCANA,
  ...ORIAS_MINOR_ARCANA,
];

const TAROT_CARD_BY_ID = new Map<string, OriasTarotCardData>(
  ORIAS_TAROT_DECK.map((card) => [card.id, card])
);

export function getTarotCardById(id: string): OriasTarotCardData | undefined {
  return TAROT_CARD_BY_ID.get(id);
}

export function getMajorArcana(): readonly OriasTarotCardData[] {
  return ORIAS_MAJOR_ARCANA;
}

export function getMinorArcanaBySuit(suit: OriasTarotMinorSuit): readonly OriasTarotCardData[] {
  return ORIAS_MINOR_ARCANA.filter((card) => card.suit === suit);
}

export interface FilterTarotDeckOptions {
  arcana?: OriasTarotArcana | 'all';
  suit?: OriasTarotSuit | 'all';
  query?: string;
}

export function filterTarotDeck(options: FilterTarotDeckOptions = {}): OriasTarotCardData[] {
  const { arcana = 'all', suit = 'all', query = '' } = options;
  const q = query.trim().toLowerCase();

  return ORIAS_TAROT_DECK.filter((card) => {
    if (arcana !== 'all' && card.arcana !== arcana) return false;
    if (suit !== 'all' && card.suit !== suit) return false;
    if (!q) return true;
    return (
      card.name.toLowerCase().includes(q) ||
      card.nameId.toLowerCase().includes(q) ||
      card.element.toLowerCase().includes(q) ||
      card.roman.toLowerCase().includes(q) ||
      card.keywords.some((kw) => kw.toLowerCase().includes(q))
    );
  });
}

export interface DrawnTarotCard {
  card: OriasTarotCardData;
  reversed: boolean;
}

export interface DrawTarotOptions {
  pool?: readonly OriasTarotCardData[];
  allowReversed?: boolean;
  reversedChance?: number;
  rng?: () => number;
}

/**
 * Pure Fisher-Yates draw helper for Tarot spreads (1-card, 3-card, Celtic Cross, etc.)
 */
export function drawRandomTarotCards(
  count: number,
  options: DrawTarotOptions = {}
): DrawnTarotCard[] {
  const {
    pool = ORIAS_TAROT_DECK,
    allowReversed = true,
    reversedChance = 0.25,
    rng = Math.random,
  } = options;

  const safeCount = Math.max(0, Math.min(Math.floor(count), pool.length));
  const copy = [...pool];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, safeCount).map((card) => ({
    card,
    reversed: allowReversed ? rng() < reversedChance : false,
  }));
}
