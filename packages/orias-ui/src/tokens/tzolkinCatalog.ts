// ============================================================================
// Orias Tzolk'in Catalog — 20 Solar Seals (Nawals) & 5 Castles (260-Day Matrix)
// Color-Harmonized Palettes: Red · White · Blue · Yellow · Green
// ============================================================================

export type OriasTzolkinNawalColor = 'red' | 'white' | 'blue' | 'yellow';
export type OriasTzolkinCastleColor = OriasTzolkinNawalColor | 'green';

export type OriasTzolkinNawalId =
  | 'red-dragon'
  | 'white-wind'
  | 'blue-night'
  | 'yellow-seed'
  | 'red-serpent'
  | 'white-worldbridger'
  | 'blue-hand'
  | 'yellow-star'
  | 'red-moon'
  | 'white-dog'
  | 'blue-monkey'
  | 'yellow-human'
  | 'red-skywalker'
  | 'white-wizard'
  | 'blue-eagle'
  | 'yellow-warrior'
  | 'red-earth'
  | 'white-mirror'
  | 'blue-storm'
  | 'yellow-sun';

export type OriasTzolkinCastleId =
  | 'red-castle'
  | 'white-castle'
  | 'blue-castle'
  | 'yellow-castle'
  | 'green-castle';

export interface OriasTzolkinPalette {
  primary: string;
  deep: string;
  softBg: string;
  midTint: string;
  border: string;
  ink: string;
  spark: string;
}

export interface OriasTzolkinColorMeta {
  id: OriasTzolkinCastleColor;
  label: string;
  labelId: string;
  direction: string;
  role: string;
  description: string;
  palette: OriasTzolkinPalette;
}

export interface OriasTzolkinNawalData {
  id: OriasTzolkinNawalId;
  number: number;
  name: string;
  nameId: string;
  mayanName: string;
  color: OriasTzolkinNawalColor;
  direction: string;
  power: string;
  action: string;
  essence: string;
  description: string;
}

export interface OriasTzolkinCastleData {
  id: OriasTzolkinCastleId;
  number: number;
  name: string;
  nameId: string;
  color: OriasTzolkinCastleColor;
  direction: string;
  kinRange: string;
  court: string;
  theme: string;
  keywords: readonly [string, string, string];
  description: string;
}

export const TZOLKIN_NAWAL_COLOR_ORDER: readonly OriasTzolkinNawalColor[] = [
  'red',
  'white',
  'blue',
  'yellow',
] as const;

export const TZOLKIN_CASTLE_COLOR_ORDER: readonly OriasTzolkinCastleColor[] = [
  'red',
  'white',
  'blue',
  'yellow',
  'green',
] as const;

export const TZOLKIN_COLOR_META: Record<OriasTzolkinCastleColor, OriasTzolkinColorMeta> = {
  red: {
    id: 'red',
    label: 'Red',
    labelId: 'Merah · Timur',
    direction: 'Timur',
    role: 'Memulai (Initiates)',
    description: 'Kelompok Timur yang menyalakan inisiatif, kelahiran gagasan, dan daya hidup.',
    palette: {
      primary: '#D93829',
      deep: '#9F1239',
      softBg: '#FFF1F0',
      midTint: '#FFD6D2',
      border: '#F79D95',
      ink: '#881337',
      spark: '#FFD426',
    },
  },
  white: {
    id: 'white',
    label: 'White',
    labelId: 'Putih · Utara',
    direction: 'Utara',
    role: 'Memurnikan (Refines)',
    description: 'Kelompok Utara yang menjernihkan pikiran, menyelaraskan batin, dan memurnikan niat.',
    palette: {
      primary: '#475569',
      deep: '#1E293B',
      softBg: '#F8FAFC',
      midTint: '#E2E8F0',
      border: '#CBD5E1',
      ink: '#1E293B',
      spark: '#49A6F2',
    },
  },
  blue: {
    id: 'blue',
    label: 'Blue',
    labelId: 'Biru · Barat',
    direction: 'Barat',
    role: 'Mentransformasi (Transforms)',
    description: 'Kelompok Barat yang membawa intuisi, penyembuhan, sihir kreatif, dan perubahan besar.',
    palette: {
      primary: '#1D63D8',
      deep: '#0A549E',
      softBg: '#EBF5FF',
      midTint: '#CBE6FF',
      border: '#7CC2FA',
      ink: '#0A4485',
      spark: '#FFD426',
    },
  },
  yellow: {
    id: 'yellow',
    label: 'Yellow',
    labelId: 'Kuning · Selatan',
    direction: 'Selatan',
    role: 'Mematangkan (Ripens)',
    description: 'Kelompok Selatan yang mematangkan kebijaksanaan, keindahan, dan cahaya pencerahan.',
    palette: {
      primary: '#CA8A04',
      deep: '#854D0E',
      softBg: '#FFFCE6',
      midTint: '#FEF08A',
      border: '#F2C72B',
      ink: '#713F12',
      spark: '#5227CC',
    },
  },
  green: {
    id: 'green',
    label: 'Green',
    labelId: 'Hijau · Tengah',
    direction: 'Tengah',
    role: 'Menyelaraskan (Synchronizes)',
    description: 'Istana Tengah yang menyatukan keempat arah dalam pesona sinkronisitas matriks galaksi.',
    palette: {
      primary: '#059669',
      deep: '#065F46',
      softBg: '#ECFDF5',
      midTint: '#A7F3D0',
      border: '#6EE7B7',
      ink: '#065F46',
      spark: '#FFD426',
    },
  },
};

export const ORIAS_TZOLKIN_NAWALS: readonly OriasTzolkinNawalData[] = [
  {
    id: 'red-dragon',
    number: 1,
    name: 'Red Dragon',
    nameId: 'Naga Merah',
    mayanName: 'Imix',
    color: 'red',
    direction: 'Timur',
    power: 'Kelahiran',
    action: 'Memelihara',
    essence: 'Keberadaan',
    description: 'Energi sumber awal yang hangat, mengasuh benih gagasan baru dan menumbuhkan rasa percaya pada semesta.',
  },
  {
    id: 'white-wind',
    number: 2,
    name: 'White Wind',
    nameId: 'Angin Putih',
    mayanName: 'Ik',
    color: 'white',
    direction: 'Utara',
    power: 'Roh',
    action: 'Berkomunikasi',
    essence: 'Napas',
    description: 'Napas inspirasi jernih yang mengalirkan pesan tulus, keterbukaan hati, dan kejernihan ucapan.',
  },
  {
    id: 'blue-night',
    number: 3,
    name: 'Blue Night',
    nameId: 'Malam Biru',
    mayanName: 'Akbal',
    color: 'blue',
    direction: 'Barat',
    power: 'Kelimpahan',
    action: 'Bermimpi',
    essence: 'Intuisi',
    description: 'Ruang tenang alam mimpi tempat intuisi paling dalam menyimpan harta kelimpahan kreatif.',
  },
  {
    id: 'yellow-seed',
    number: 4,
    name: 'Yellow Seed',
    nameId: 'Benih Kuning',
    mayanName: 'Kan',
    color: 'yellow',
    direction: 'Selatan',
    power: 'Mekar',
    action: 'Membidik',
    essence: 'Kesadaran',
    description: 'Potensi emas yang mekar melalui kesadaran penuh, fokus tujuan, dan kesabaran bertumbuh.',
  },
  {
    id: 'red-serpent',
    number: 5,
    name: 'Red Serpent',
    nameId: 'Ular Merah',
    mayanName: 'Chicchan',
    color: 'red',
    direction: 'Timur',
    power: 'Daya Hidup',
    action: 'Bertahan',
    essence: 'Insting',
    description: 'Vitalitas tubuh yang menyala, ketajaman insting alami, dan gairah hidup yang otentik.',
  },
  {
    id: 'white-worldbridger',
    number: 6,
    name: 'White Worldbridger',
    nameId: 'Penghubung Dunia Putih',
    mayanName: 'Cimi',
    color: 'white',
    direction: 'Utara',
    power: 'Pelepasan',
    action: 'Menyetarakan',
    essence: 'Peluang',
    description: 'Jembatan kristal antar-fase yang melepas pola lama agar pintu kesempatan baru terbuka lebar.',
  },
  {
    id: 'blue-hand',
    number: 7,
    name: 'Blue Hand',
    nameId: 'Tangan Biru',
    mayanName: 'Manik',
    color: 'blue',
    direction: 'Barat',
    power: 'Pencapaian',
    action: 'Mengetahui',
    essence: 'Penyembuhan',
    description: 'Sentuhan penyembuhan dan keterampilan nyata yang menuntaskan karya dengan penuh keikhlasan.',
  },
  {
    id: 'yellow-star',
    number: 8,
    name: 'Yellow Star',
    nameId: 'Bintang Kuning',
    mayanName: 'Lamat',
    color: 'yellow',
    direction: 'Selatan',
    power: 'Keanggunan',
    action: 'Memperindah',
    essence: 'Seni',
    description: 'Cahaya estetika dan harmoni yang mengubah keseharian menjadi karya seni penuh keindahan.',
  },
  {
    id: 'red-moon',
    number: 9,
    name: 'Red Moon',
    nameId: 'Bulan Merah',
    mayanName: 'Muluc',
    color: 'red',
    direction: 'Timur',
    power: 'Air Semesta',
    action: 'Memurnikan',
    essence: 'Aliran',
    description: 'Gelombang pemurnian emosional yang menuntun kita mengalir selaras dengan tanda-tanda semesta.',
  },
  {
    id: 'white-dog',
    number: 10,
    name: 'White Dog',
    nameId: 'Anjing Putih',
    mayanName: 'Oc',
    color: 'white',
    direction: 'Utara',
    power: 'Hati',
    action: 'Mencintai',
    essence: 'Kesetiaan',
    description: 'Penjaga cinta tanpa syarat, kehangatan persahabatan sejati, dan kesetiaan pada kebenaran hati.',
  },
  {
    id: 'blue-monkey',
    number: 11,
    name: 'Blue Monkey',
    nameId: 'Monyet Biru',
    mayanName: 'Chuen',
    color: 'blue',
    direction: 'Barat',
    power: 'Sihir',
    action: 'Bermain',
    essence: 'Ilusi',
    description: 'Roh keceriaan, humor magis, dan kejeniusan bermain yang mencairkan kekakuan hidup.',
  },
  {
    id: 'yellow-human',
    number: 12,
    name: 'Yellow Human',
    nameId: 'Manusia Kuning',
    mayanName: 'Eb',
    color: 'yellow',
    direction: 'Selatan',
    power: 'Kehendak Bebas',
    action: 'Memengaruhi',
    essence: 'Kebijaksanaan',
    description: 'Wadah kebijaksanaan yang merayakan kebebasan memilih jalur hidup dengan hati sadar.',
  },
  {
    id: 'red-skywalker',
    number: 13,
    name: 'Red Skywalker',
    nameId: 'Penjelajah Langit Merah',
    mayanName: 'Ben',
    color: 'red',
    direction: 'Timur',
    power: 'Ruang',
    action: 'Menjelajah',
    essence: 'Keterjagaan',
    description: 'Pilar cahaya penghubung langit dan bumi yang mengajak berani menjelajah cakrawala baru.',
  },
  {
    id: 'white-wizard',
    number: 14,
    name: 'White Wizard',
    nameId: 'Penyihir Putih',
    mayanName: 'Ix',
    color: 'white',
    direction: 'Utara',
    power: 'Keabadian',
    action: 'Memikat',
    essence: 'Keterbukaan',
    description: 'Sihir kehadiran penuh di saat ini yang menyelaraskan kehendak hati dengan keajaiban halus.',
  },
  {
    id: 'blue-eagle',
    number: 15,
    name: 'Blue Eagle',
    nameId: 'Elang Biru',
    mayanName: 'Men',
    color: 'blue',
    direction: 'Barat',
    power: 'Visi',
    action: 'Mencipta',
    essence: 'Pikiran',
    description: 'Pandangan tinggi dari puncak langit yang melihat gambaran besar dan melahirkan visi masa depan.',
  },
  {
    id: 'yellow-warrior',
    number: 16,
    name: 'Yellow Warrior',
    nameId: 'Ksatria Kuning',
    mayanName: 'Cib',
    color: 'yellow',
    direction: 'Selatan',
    power: 'Kecerdasan',
    action: 'Bertanya',
    essence: 'Keberanian',
    description: 'Keberanian bertanya secara jernih dan melangkah menembus keraguan berbekal kecerdasan hati.',
  },
  {
    id: 'red-earth',
    number: 17,
    name: 'Red Earth',
    nameId: 'Bumi Merah',
    mayanName: 'Caban',
    color: 'red',
    direction: 'Timur',
    power: 'Navigasi',
    action: 'Berevolusi',
    essence: 'Sinkronisitas',
    description: 'Kompas bumi hidup yang memandu evolusi melalui kebetulan bermakna dan pijakan mantap.',
  },
  {
    id: 'white-mirror',
    number: 18,
    name: 'White Mirror',
    nameId: 'Cermin Putih',
    mayanName: 'Etznab',
    color: 'white',
    direction: 'Utara',
    power: 'Ketakterbatasan',
    action: 'Memantulkan',
    essence: 'Keteraturan',
    description: 'Kristal cermin jernih yang memantulkan kebenaran apa adanya dan merapikan ilusi.',
  },
  {
    id: 'blue-storm',
    number: 19,
    name: 'Blue Storm',
    nameId: 'Badai Biru',
    mayanName: 'Cauac',
    color: 'blue',
    direction: 'Barat',
    power: 'Generasi Diri',
    action: 'Mengkatalisasi',
    essence: 'Energi',
    description: 'Pusaran energi pembaruan yang menyapu kejenuhan dan menyalakan transformasi kilat.',
  },
  {
    id: 'yellow-sun',
    number: 20,
    name: 'Yellow Sun',
    nameId: 'Matahari Kuning',
    mayanName: 'Ahau',
    color: 'yellow',
    direction: 'Selatan',
    power: 'Api Semesta',
    action: 'Mencerahkan',
    essence: 'Kehidupan',
    description: 'Puncak cahaya kesadaran penuh yang memancarkan kehangatan, cinta universal, dan pencerahan.',
  },
] as const;

export const ORIAS_TZOLKIN_CASTLES: readonly OriasTzolkinCastleData[] = [
  {
    id: 'red-castle',
    number: 1,
    name: 'Red Castle of Turning',
    nameId: 'Istana Merah · Timur',
    color: 'red',
    direction: 'Timur',
    kinRange: 'Kin 1 – 52',
    court: 'Pelataran Kelahiran',
    theme: 'Inisiasi & Awal Siklus',
    keywords: ['Kelahiran', 'Perubahan Arah', 'Inisiasi'],
    description: 'Istana pertama yang menyalakan putaran 260 hari: membangun fondasi, benih niat, dan lompatan awal.',
  },
  {
    id: 'white-castle',
    number: 2,
    name: 'White Castle of Crossing',
    nameId: 'Istana Putih · Utara',
    color: 'white',
    direction: 'Utara',
    kinRange: 'Kin 53 – 104',
    court: 'Pelataran Pemurnian',
    theme: 'Penyeberangan & Kejelasan',
    keywords: ['Pemurnian', 'Penyeberangan', 'Kejernihan'],
    description: 'Istana kedua tempat kita menyeberangi batas lama, menyaring esensi, dan memperhalus niat.',
  },
  {
    id: 'blue-castle',
    number: 3,
    name: 'Blue Castle of Burning',
    nameId: 'Istana Biru · Barat',
    color: 'blue',
    direction: 'Barat',
    kinRange: 'Kin 105 – 156',
    court: 'Pelataran Sihir',
    theme: 'Transformasi & Alkimia',
    keywords: ['Sihir', 'Transformasi', 'Intensitas'],
    description: 'Istana ketiga penuh energi alkimia dan kolom mistik tengah yang mengubah potensi menjadi kekuatan magis.',
  },
  {
    id: 'yellow-castle',
    number: 4,
    name: 'Yellow Castle of Giving',
    nameId: 'Istana Kuning · Selatan',
    color: 'yellow',
    direction: 'Selatan',
    kinRange: 'Kin 157 – 208',
    court: 'Pelataran Kecerdasan',
    theme: 'Pematangan & Berbagi Buah',
    keywords: ['Pematangan', 'Pemberian', 'Kebijaksanaan'],
    description: 'Istana keempat tempat hasil perjalanan matang dan dibagikan sebagai terang bagi sekitar.',
  },
  {
    id: 'green-castle',
    number: 5,
    name: 'Green Castle of Enchantment',
    nameId: 'Istana Hijau · Tengah',
    color: 'green',
    direction: 'Tengah',
    kinRange: 'Kin 209 – 260',
    court: 'Pelataran Matriks',
    theme: 'Sinkronisitas & Pesona Puncak',
    keywords: ['Pesona', 'Matriks', 'Sinkronisitas'],
    description: 'Istana kelima di pusat semesta yang mengharmoniskan keempat warna sebelum memulai putaran baru.',
  },
] as const;

const NAWAL_BY_ID = new Map(ORIAS_TZOLKIN_NAWALS.map((n) => [n.id, n]));
const CASTLE_BY_ID = new Map(ORIAS_TZOLKIN_CASTLES.map((c) => [c.id, c]));

export function getTzolkinNawalById(id: string): OriasTzolkinNawalData | undefined {
  return NAWAL_BY_ID.get(id as OriasTzolkinNawalId);
}

export function getTzolkinCastleById(id: string): OriasTzolkinCastleData | undefined {
  return CASTLE_BY_ID.get(id as OriasTzolkinCastleId);
}

export function getTzolkinNawalsByColor(
  color: OriasTzolkinNawalColor
): readonly OriasTzolkinNawalData[] {
  return ORIAS_TZOLKIN_NAWALS.filter((nawal) => nawal.color === color);
}

export function filterTzolkinNawals(
  color: OriasTzolkinNawalColor | 'all' = 'all',
  query = ''
): OriasTzolkinNawalData[] {
  const q = query.trim().toLowerCase();
  return ORIAS_TZOLKIN_NAWALS.filter((n) => {
    if (color !== 'all' && n.color !== color) return false;
    if (!q) return true;
    return (
      n.name.toLowerCase().includes(q) ||
      n.nameId.toLowerCase().includes(q) ||
      n.mayanName.toLowerCase().includes(q) ||
      n.power.toLowerCase().includes(q) ||
      n.action.toLowerCase().includes(q) ||
      n.essence.toLowerCase().includes(q)
    );
  });
}
