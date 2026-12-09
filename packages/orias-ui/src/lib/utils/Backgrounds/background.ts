/**
 * Deterministic geometry & particle generators for Orias Background Suite (12 Styles).
 * Pure, SSR-safe seeded generators ensure zero hydration mismatch across all styles.
 */

export type OriasBackgroundStyle =
  | 'aurora-prism'
  | 'constellation-grid'
  | 'starlight-drift'
  | 'meteor-shower'
  | 'astrolabe-rings'
  | 'prism-bokeh'
  | 'crystal-caustics'
  | 'arcane-rune-snow'
  | 'gravity-star-web'
  | 'celestial-ribbons'
  | 'firefly-cloudscape'
  | 'spell-bloom';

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
    id: 'aurora-prism',
    name: 'Aurora Prism',
    tagline: 'Tirai Aurora Interaktif',
    description:
      'Tirai cahaya aurora 4 warna yang melengkung dan bergelombang nyata mengikuti gerakan kursor/sentuhan serta memekarkan gelombang prisma saat ditekan.',
    glyph: '✦',
    swatches: ['#93D2FF', '#7C5AF0', '#FFD426'],
  },
  {
    id: 'constellation-grid',
    name: 'Constellation Grid',
    tagline: 'Kisi Gravitasi Elastis',
    description:
      'Kisi geometris elastis yang melengkung tertarik kursor/jari, menyalakan bintang di persimpangan terdekat, dan bergetar memantul saat disentuh.',
    glyph: '⊞',
    swatches: ['#49A6F2', '#5227CC', '#FFD426'],
  },
  {
    id: 'starlight-drift',
    name: 'Starlight Drift',
    tagline: 'Lautan Bintang Pusaran',
    description:
      'Hamparan bintang 4-sudut yang membelah dan berpusar halus saat dilalui kursor/jari, serta memicu ledakan percikan bintang saat diklik/tap.',
    glyph: '✧',
    swatches: ['#FFD426', '#93D2FF', '#5227CC'],
  },
  {
    id: 'meteor-shower',
    name: 'Meteor Shower',
    tagline: 'Hujan Meteor Panggil',
    description:
      'Meteor prisma yang membelok melewati medan kursor dan memanggil hujan bintang jatuh langsung dari titik klik atau sentuhan layar.',
    glyph: '☄',
    swatches: ['#49A6F2', '#FFD426', '#5227CC'],
  },
  {
    id: 'astrolabe-rings',
    name: 'Astrolabe Rings',
    tagline: 'Astrolab Orbit 3D',
    description:
      'Cincin kosmik konsentris yang memiring secara 3D mengikuti arah kursor/jari dan memancarkan denyut resonansi emas saat ditekan.',
    glyph: '◎',
    swatches: ['#5227CC', '#49A6F2', '#FFD426'],
  },
  {
    id: 'prism-bokeh',
    name: 'Prism Bokeh',
    tagline: 'Gelembung Kaca Memantul',
    description:
      'Gelembung kaca buram mengambang yang memantul dan menyingkir kenyal saat tersentuh kursor/jari, serta pecah jadi gelembung mini saat di-tap.',
    glyph: '○',
    swatches: ['#93D2FF', '#FFD426', '#7C5AF0'],
  },
  {
    id: 'crystal-caustics',
    name: 'Crystal Caustics',
    tagline: 'Kolam Riak Air Kristal',
    description:
      'Permukaan air cahaya kristal yang meninggalkan jejak riak nyata saat disentuh kursor/jari dan memancarkan cincin interferensi saat ditekan.',
    glyph: '◈',
    swatches: ['#49A6F2', '#93D2FF', '#FFD426'],
  },
  {
    id: 'arcane-rune-snow',
    name: 'Arcane Rune Snow',
    tagline: 'Salju Rune Tiupan Angin',
    description:
      'Kepingan simbol rune magis yang tertiup dan berputar mengikuti arah sapuan kursor/jari serta terangkat pusaran angin saat di-tap.',
    glyph: '☾',
    swatches: ['#7C5AF0', '#93D2FF', '#FFD426'],
  },
  {
    id: 'gravity-star-web',
    name: 'Gravity Star Web',
    tagline: 'Jaring Gravitasi Interaktif',
    description:
      'Kanvas 60fps jaring bintang yang melengkung tertarik kursor/sentuhan dan memicu riak gelombang cahaya saat ditekan.',
    glyph: '✳',
    swatches: ['#5227CC', '#49A6F2', '#FFD426'],
  },
  {
    id: 'celestial-ribbons',
    name: 'Celestial Ribbons',
    tagline: 'Pita Sihir Harpa Langit',
    description:
      'Pita sutra cahaya transparan yang bergetar dan melentur seperti senar harpa magis saat disapu kursor/jari, serta memetik kord prisma saat ditekan.',
    glyph: '〰',
    swatches: ['#7C5AF0', '#49A6F2', '#FFD426'],
  },
  {
    id: 'firefly-cloudscape',
    name: 'Firefly Cloudscape',
    tagline: 'Kunang-Kunang Menari',
    description:
      'Awan pastel lembut dengan kawanan kunang-kunang emas yang mendekat mengorbit kursor/jari dan berhamburan berkilau saat di-tap.',
    glyph: '☁',
    swatches: ['#FFD426', '#93D2FF', '#7C5AF0'],
  },
  {
    id: 'spell-bloom',
    name: 'Spell Bloom',
    tagline: 'Taman Kelopak Kristal',
    description:
      'Kelopak kristal bercahaya yang berputar terbawa pusaran angin kursor/jari dan memekarkan bunga kristal bercahaya tepat di titik sentuhan.',
    glyph: '✿',
    swatches: ['#5227CC', '#FFD426', '#93D2FF'],
  },
] as const;

export interface StarlightParticle {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  color: string;
  delaySec: number;
  durationSec: number;
  kind: 'star' | 'dot';
}

export interface MeteorStreak {
  id: number;
  leftPct: number;
  topPct: number;
  lengthPx: number;
  color: string;
  delaySec: number;
  durationSec: number;
}

export interface BokehOrb {
  id: number;
  leftPct: number;
  topPct: number;
  sizePx: number;
  color: string;
  borderColor: string;
  delaySec: number;
  durationSec: number;
}

export interface ArcaneRuneFlake {
  id: number;
  leftPct: number;
  glyph: string;
  sizePx: number;
  color: string;
  delaySec: number;
  durationSec: number;
  swayPx: number;
}

export interface LevitationShardItem {
  id: number;
  side: 'left' | 'right';
  xPct: number;
  yPct: number;
  scale: number;
  rotateDeg: number;
  tone: 'amethyst' | 'ice' | 'citrine';
  delaySec: number;
  durationSec: number;
}

export interface FireflySpark {
  id: number;
  leftPct: number;
  bottomPct: number;
  sizePx: number;
  color: string;
  delaySec: number;
  durationSec: number;
}

const ORIAS_BG_COLORS = ['#5227CC', '#49A6F2', '#93D2FF', '#FFD426', '#7C5AF0'] as const;
const ARCANE_GLYPHS = ['✦', '✧', '☾', '☉', '◈', '❖', '⚹', '⊹'] as const;

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Maps intensity token into a normalized visual opacity multiplier.
 */
export function resolveBackgroundOpacityScale(
  intensity: OriasBackgroundIntensity
): number {
  if (intensity === 'subtle') return 0.55;
  if (intensity === 'vivid') return 1.28;
  return 0.92;
}

export function generateStarlightField(count = 28, seed = 2026): StarlightParticle[] {
  const safeCount = Math.max(4, Math.min(80, Math.round(count)));
  const rng = createSeededRng(seed);

  return Array.from({ length: safeCount }, (_, id) => ({
    id,
    xPct: Number((4 + rng() * 92).toFixed(2)),
    yPct: Number((4 + rng() * 92).toFixed(2)),
    size: Number((5 + rng() * 11).toFixed(1)),
    color: ORIAS_BG_COLORS[Math.floor(rng() * ORIAS_BG_COLORS.length)],
    delaySec: Number((rng() * 5.5).toFixed(2)),
    durationSec: Number((4.8 + rng() * 5.2).toFixed(2)),
    kind: id % 3 === 0 ? 'star' : 'dot',
  }));
}

export function generateMeteorTrails(count = 10, seed = 7741): MeteorStreak[] {
  const safeCount = Math.max(3, Math.min(24, Math.round(count)));
  const rng = createSeededRng(seed);
  const colors = ['#49A6F2', '#FFD426', '#7C5AF0', '#93D2FF'] as const;

  return Array.from({ length: safeCount }, (_, id) => ({
    id,
    leftPct: Number((8 + rng() * 88).toFixed(2)),
    topPct: Number((-8 + rng() * 54).toFixed(2)),
    lengthPx: Math.round(90 + rng() * 110),
    color: colors[id % colors.length],
    delaySec: Number((rng() * 6.4).toFixed(2)),
    durationSec: Number((2.6 + rng() * 2.4).toFixed(2)),
  }));
}

export function generateBokehOrbs(count = 11, seed = 5519): BokehOrb[] {
  const safeCount = Math.max(3, Math.min(24, Math.round(count)));
  const rng = createSeededRng(seed);
  const palettes = [
    { color: 'rgba(124, 90, 240, 0.22)', border: 'rgba(124, 90, 240, 0.38)' },
    { color: 'rgba(73, 166, 242, 0.24)', border: 'rgba(147, 210, 255, 0.52)' },
    { color: 'rgba(255, 212, 38, 0.24)', border: 'rgba(255, 212, 38, 0.5)' },
    { color: 'rgba(147, 210, 255, 0.26)', border: 'rgba(255, 255, 255, 0.65)' },
  ] as const;

  return Array.from({ length: safeCount }, (_, id) => {
    const pal = palettes[id % palettes.length];
    return {
      id,
      leftPct: Number((4 + rng() * 86).toFixed(2)),
      topPct: Number((6 + rng() * 82).toFixed(2)),
      sizePx: Math.round(68 + rng() * 136),
      color: pal.color,
      borderColor: pal.border,
      delaySec: Number((rng() * 5).toFixed(2)),
      durationSec: Number((7.5 + rng() * 6.5).toFixed(2)),
    };
  });
}

/**
 * Generates drifting astronomical runes & crystal glyphs for Arcane Rune Snow.
 */
export function generateRuneFlakes(count = 24, seed = 9183): ArcaneRuneFlake[] {
  const safeCount = Math.max(6, Math.min(60, Math.round(count)));
  const rng = createSeededRng(seed);
  return Array.from({ length: safeCount }, (_, id) => ({
    id,
    leftPct: Number((3 + rng() * 94).toFixed(2)),
    glyph: ARCANE_GLYPHS[id % ARCANE_GLYPHS.length],
    sizePx: Math.round(12 + rng() * 13),
    color: ORIAS_BG_COLORS[id % ORIAS_BG_COLORS.length],
    delaySec: Number((rng() * 11).toFixed(2)),
    durationSec: Number((10 + rng() * 9).toFixed(2)),
    swayPx: Math.round(14 + rng() * 22),
  }));
}

/**
 * Generates perimeter-framed 3D crystal shards (left & right flanks keep center clean!).
 */
export function generateLevitationShards(seed = 4421): LevitationShardItem[] {
  const rng = createSeededRng(seed);
  const tones: ('amethyst' | 'ice' | 'citrine')[] = ['amethyst', 'ice', 'citrine'];
  const coords: { side: 'left' | 'right'; x: number; y: number; scale: number; rot: number }[] = [
    { side: 'left', x: 5, y: 14, scale: 1.05, rot: -16 },
    { side: 'left', x: 11, y: 52, scale: 0.82, rot: 12 },
    { side: 'left', x: 6, y: 76, scale: 0.94, rot: -8 },
    { side: 'right', x: 86, y: 12, scale: 0.98, rot: 18 },
    { side: 'right', x: 82, y: 48, scale: 0.78, rot: -14 },
    { side: 'right', x: 88, y: 74, scale: 1.08, rot: 9 },
  ];

  return coords.map((c, id) => ({
    id,
    side: c.side,
    xPct: c.x,
    yPct: c.y,
    scale: c.scale,
    rotateDeg: c.rot,
    tone: tones[id % tones.length],
    delaySec: Number((rng() * 3.5).toFixed(2)),
    durationSec: Number((5.2 + rng() * 3.2).toFixed(2)),
  }));
}

/**
 * Generates glowing organic fireflies dancing above the bottom cloud horizon.
 */
export function generateFireflies(count = 18, seed = 6302): FireflySpark[] {
  const safeCount = Math.max(6, Math.min(48, Math.round(count)));
  const rng = createSeededRng(seed);
  const colors = ['#FFD426', '#FFE678', '#93D2FF', '#7C5AF0'] as const;

  return Array.from({ length: safeCount }, (_, id) => ({
    id,
    leftPct: Number((5 + rng() * 90).toFixed(2)),
    bottomPct: Number((10 + rng() * 68).toFixed(2)),
    sizePx: Math.round(5 + rng() * 6),
    color: colors[id % colors.length],
    delaySec: Number((rng() * 5).toFixed(2)),
    durationSec: Number((4.5 + rng() * 4.5).toFixed(2)),
  }));
}
