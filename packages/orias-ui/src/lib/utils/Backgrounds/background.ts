/**
 * Catalog metadata, legacy normalizer, and intensity helpers for the
 * Orias Full-HD Illustrated Scenery Background Suite (8 Distinct Static Worlds).
 * 100% pure static 1920x1080 high-precision storybook SVG artwork, zero animation.
 */

export type OriasBackgroundStyle =
  | 'starlight-mix'
  | 'witch-cats'
  | 'sleepy-clouds'
  | 'sweet-bakery'
  | 'crystal-garden'
  | 'cozy-desk'
  | 'chibi-pets'
  | 'celestial-toys';

export type OriasBackgroundIntensity = 'subtle' | 'medium' | 'vivid';
export type OriasBackgroundSurface = 'light' | 'twilight';

export interface OriasBackgroundMeta {
  id: OriasBackgroundStyle;
  name: string;
  tagline: string;
  description: string;
  glyph: string;
  swatches: readonly [string, string, string];
}

export const ORIAS_BACKGROUND_CATALOG: readonly OriasBackgroundMeta[] = [
  {
    id: 'starlight-mix',
    name: 'Istana Awan Orias',
    tagline: 'Kastil Kristal, Jembatan Pelangi & Kucing',
    description:
      'Pemandangan istana dongeng kristal di atas gugusan awan kapas pastel, jembatan pelangi melengkung di atas laguna bintang, balon lentera udara, dan kucing penyihir mungil di balkon awan.',
    glyph: '✦',
    swatches: ['#8E6CF8', '#93D2FF', '#FFD426'],
  },
  {
    id: 'witch-cats',
    name: 'Desa Kucing Penyihir',
    tagline: 'Atap Desa Sihir, Bulan Besar & Familiar',
    description:
      'Pemandangan kota kecil penyihir bernuansa lavender senja dengan pondok atap runcing berjendela emas, bulan purnama raksasa, lampu jalan kristal, serta kucing penyihir & burung hantu lucu di atas atap.',
    glyph: '☾',
    swatches: ['#7C5AF0', '#C9B6FF', '#FFD426'],
  },
  {
    id: 'sleepy-clouds',
    name: 'Pelabuhan Awan Langit',
    tagline: 'Mercusuar Bintang, Kapal Awan & Saturnus',
    description:
      'Pelabuhan langit biru es dengan pulau-pulau awan bertingkat, mercusuar kristal, kapal balon paus langit, planet Saturnus pastel di cakrawala, dan awan raksasa tersenyum.',
    glyph: '☁',
    swatches: ['#64B5F6', '#93D2FF', '#FFE169'],
  },
  {
    id: 'sweet-bakery',
    name: 'Desa Kue & Ramuan',
    tagline: 'Kafe Cupcake, Air Mancur Ramuan & Balon',
    description:
      'Alun-alun toko kue magis yang manis dengan kafe beratap cupcake krim, cerobong teko awan mengepul, air mancur ramuan berkilau, pohon permen kristal, dan balon makaron pastel.',
    glyph: '✿',
    swatches: ['#9B7BFF', '#F4B6E8', '#FFD426'],
  },
  {
    id: 'crystal-garden',
    name: 'Lembah Taman Kristal',
    tagline: 'Rumah Jamur, Kubah Kaca & Sungai Tenang',
    description:
      'Lembah botani sejuk dengan rumah jamur polkadot raksasa, rumah kaca kristal berkilau, aliran sungai biru jernih dengan katak daun teratai, bunga bintang, dan lebah gembul.',
    glyph: '❀',
    swatches: ['#7C5AF0', '#7FD4E6', '#FFD426'],
  },
  {
    id: 'cozy-desk',
    name: 'Menara Pustaka Sihir',
    tagline: 'Jendela Observatorium, Rak Buku & Surat',
    description:
      'Interior menara pustaka lengkung menghadap langit bintang pagi, diapit rak buku mantra pastel, teleskop kuningan-lavender, jam pasir emas, tumpukan buku dengan kucing tidur, dan surat bersayap.',
    glyph: '◈',
    swatches: ['#6E42EE', '#93D2FF', '#FFD426'],
  },
  {
    id: 'chibi-pets',
    name: 'Bukit Piknik Gemas',
    tagline: 'Pohon Sakura Pastel, Kincir & Hewan Lucu',
    description:
      'Padang rumput pastel cerah dengan kincir angin di perbukitan jauh, pohon sakura ungu muda, selimut piknik penuh kue bintang, kelinci, puppy, bebek kolam, dan beruang mungil.',
    glyph: '♡',
    swatches: ['#9E82FA', '#A6DBFF', '#FFE27A'],
  },
  {
    id: 'celestial-toys',
    name: 'Kota Mainan & Kapsul',
    tagline: 'Bianglala Gacha, Kereta Bintang & Roket',
    description:
      'Pulau taman bermain pastel penuh detail — bianglala kapsul gacha kristal, jembatan kereta bintang mini, landasan roket mainan berawan kapas, kastil balok, dan robot teman lucu.',
    glyph: '✧',
    swatches: ['#7C5AF0', '#49A6F2', '#FFD426'],
  },
] as const;

const LEGACY_VARIANT_MAP: Readonly<Record<string, OriasBackgroundStyle>> = {
  'aurora-prism': 'starlight-mix',
  'constellation-grid': 'cozy-desk',
  'starlight-drift': 'sleepy-clouds',
  'meteor-shower': 'celestial-toys',
  'astrolabe-rings': 'cozy-desk',
  'prism-bokeh': 'sweet-bakery',
  'crystal-caustics': 'sleepy-clouds',
  'arcane-rune-snow': 'witch-cats',
  'gravity-star-web': 'celestial-toys',
  'celestial-ribbons': 'starlight-mix',
  'firefly-cloudscape': 'sleepy-clouds',
  'spell-bloom': 'crystal-garden',
  'levitation-shards': 'starlight-mix',
  'prism-mandala': 'crystal-garden',
};

const VALID_STYLE_IDS = new Set<string>(ORIAS_BACKGROUND_CATALOG.map((item) => item.id));

/**
 * Normalizes any persisted legacy background ID onto the current 8 static scenic worlds.
 */
export function normalizeOriasBackgroundStyle(variant: string): OriasBackgroundStyle {
  if (VALID_STYLE_IDS.has(variant)) {
    return variant as OriasBackgroundStyle;
  }
  return LEGACY_VARIANT_MAP[variant] ?? 'starlight-mix';
}

/**
 * Maps intensity token into a clean visual opacity multiplier for static scenic illustrations.
 */
export function resolveBackgroundOpacityScale(
  intensity: OriasBackgroundIntensity
): number {
  if (intensity === 'subtle') return 0.52;
  if (intensity === 'vivid') return 1.0;
  return 0.84;
}
