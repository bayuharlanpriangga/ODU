/**
 * Catalog metadata, intensity scaling, and persistence helpers for Orias Effect Suite:
 * - OriasClickEffect (6 click particle styles)
 * - OriasCursorTrail (6 cursor trail styles)
 * - OriasTypingEffect (4 typing particle styles)
 * - OriasExperienceProvider (per-page & global atmosphere + sound studio)
 */

import type {
  OriasBackgroundIntensity,
  OriasBackgroundStyle,
  OriasBackgroundSurface,
} from '../Backgrounds/background';
import type { OriasClickSoundStyle, OriasTypingSoundStyle } from './sound';

export type OriasClickEffectStyle =
  | 'starlight-burst'
  | 'prism-ripple'
  | 'arcane-rune'
  | 'crystal-shards'
  | 'comet-sparks'
  | 'aurora-bloom';

export type OriasClickEffectSelection = OriasClickEffectStyle | 'none';
export type OriasClickEffectIntensity = 'subtle' | 'medium' | 'vivid';

export type OriasCursorTrailStyle =
  | 'comet-ribbon'
  | 'stardust-sprinkle'
  | 'bubble-beads'
  | 'constellation-thread'
  | 'prism-triangles'
  | 'arcane-runes-trail';

export type OriasCursorTrailSelection = OriasCursorTrailStyle | 'none';

export type OriasCursorSkinStyle =
  | 'archmage-wand'
  | 'prism-arrow'
  | 'starlight-quill'
  | 'astral-key'
  | 'crescent-broom'
  | 'witch-paw';

export type OriasCursorSkinSelection = OriasCursorSkinStyle | 'none';

export type OriasTypingEffectStyle =
  | 'sparkle-caret'
  | 'floating-echo'
  | 'prism-keystroke'
  | 'comet-typing';

export type OriasTypingEffectSelection = OriasTypingEffectStyle | 'none';

export interface OriasEffectMeta<T extends string> {
  id: T;
  name: string;
  tagline: string;
  description: string;
  glyph: string;
  swatches: readonly [string, string, string];
}

export type OriasClickEffectMeta = OriasEffectMeta<OriasClickEffectStyle>;
export type OriasCursorTrailMeta = OriasEffectMeta<OriasCursorTrailStyle>;
export type OriasCursorSkinMeta = OriasEffectMeta<OriasCursorSkinStyle>;
export type OriasTypingEffectMeta = OriasEffectMeta<OriasTypingEffectStyle>;

export const ORIAS_CLICK_EFFECT_CATALOG: readonly OriasClickEffectMeta[] = [
  {
    id: 'starlight-burst',
    name: 'Starlight Burst',
    tagline: 'Ledakan Bintang 4-Sudut',
    description:
      'Letupan ceria bintang kristal Citrine, Biru Ice, dan Ungu Royal yang berputar memencar dengan cincin kejut berkilau.',
    glyph: '✦',
    swatches: ['#FFD426', '#49A6F2', '#5227CC'],
  },
  {
    id: 'prism-ripple',
    name: 'Prism Ripple',
    tagline: 'Riak Gelombang Prisma',
    description:
      'Empat cincin gelombang kristal berlapis yang memekar lembut seperti tetesan cahaya di atas air kaca.',
    glyph: '◎',
    swatches: ['#49A6F2', '#93D2FF', '#7C5AF0'],
  },
  {
    id: 'arcane-rune',
    name: 'Arcane Rune',
    tagline: 'Segel Rune Sihir',
    description:
      'Lingkaran mantra mini menyala sejenak di titik klik sembari meluncurkan simbol rune bintang & bulan ke atas.',
    glyph: '☾',
    swatches: ['#5227CC', '#FFD426', '#93D2FF'],
  },
  {
    id: 'crystal-shards',
    name: 'Crystal Shards',
    tagline: 'Serpihan Berlian Gravitasi',
    description:
      'Pecahan kristal berlian berfaset melesat ke udara, berputar dinamis, lalu jatuh melengkung dengan fisika gravitasi ringan.',
    glyph: '◆',
    swatches: ['#7C5AF0', '#49A6F2', '#FFD426'],
  },
  {
    id: 'comet-sparks',
    name: 'Comet Sparks',
    tagline: 'Percikan Komet Berekor',
    description:
      'Kumpulan komet mikro berekor cahaya melengkung melesat cepat ke segala arah meninggalkan jejak pita prisma.',
    glyph: '☄',
    swatches: ['#FFD426', '#7C5AF0', '#49A6F2'],
  },
  {
    id: 'aurora-bloom',
    name: 'Aurora Bloom',
    tagline: 'Mekar Aura Kunang-Kunang',
    description:
      'Kabut aurora pastel lembut mekar di sekitar klik ditemani kunang-kunang cahaya sihir yang melayang santai.',
    glyph: '✧',
    swatches: ['#93D2FF', '#7C5AF0', '#FFD426'],
  },
] as const;

export const ORIAS_CURSOR_TRAIL_CATALOG: readonly OriasCursorTrailMeta[] = [
  {
    id: 'comet-ribbon',
    name: 'Comet Ribbon',
    tagline: 'Pita Ekor Komet 4 Warna',
    description:
      'Pita cahaya komet mulus bergradien Ungu Royal → Biru Ice → Kuning Citrine yang meluncur elastis di belakang kursor.',
    glyph: '☄',
    swatches: ['#5227CC', '#49A6F2', '#FFD426'],
  },
  {
    id: 'stardust-sprinkle',
    name: 'Stardust Sprinkle',
    tagline: 'Taburan Debu Bintang',
    description:
      'Bintang 4-sudut mungil berkilauan yang berjatuhan ringan dan memudar seperti debu tongkat peri sepanjang jejak kursor.',
    glyph: '✦',
    swatches: ['#FFD426', '#93D2FF', '#7C5AF0'],
  },
  {
    id: 'bubble-beads',
    name: 'Bubble Beads',
    tagline: 'Gelembung Kristal Mengambang',
    description:
      'Gelembung kristal transparan berkilau yang tertinggal ringan di belakang kursor, mengambang naik lalu meletup lembut.',
    glyph: '○',
    swatches: ['#93D2FF', '#49A6F2', '#FFD426'],
  },
  {
    id: 'constellation-thread',
    name: 'Constellation Thread',
    tagline: 'Benang Rasi Bintang Tipis',
    description:
      'Titik bintang mungil terhubung garis konstelasi cahaya tipis yang tertinggal di sepanjang lintasan gerak lalu memudar.',
    glyph: '✧',
    swatches: ['#5227CC', '#49A6F2', '#FFD426'],
  },
  {
    id: 'prism-triangles',
    name: 'Prism Triangles',
    tagline: 'Serpihan Prisma Melayang',
    description:
      'Pecahan segitiga kristal geometris yang berotasi lembut dan berpendar putih di sepanjang lintasan kursor.',
    glyph: '△',
    swatches: ['#7C5AF0', '#49A6F2', '#93D2FF'],
  },
  {
    id: 'arcane-runes-trail',
    name: 'Arcane Runes',
    tagline: 'Jejak Simbol Rune Melayang',
    description:
      'Simbol mistis bintang dan bulan (✦ ☾ ✧ ◈) muncul di belakang kursor lalu melayang naik perlahan.',
    glyph: '☾',
    swatches: ['#5227CC', '#FFD426', '#93D2FF'],
  },
] as const;

export const ORIAS_CURSOR_SKIN_CATALOG: readonly OriasCursorSkinMeta[] = [
  {
    id: 'archmage-wand',
    name: 'Archmage Wand',
    tagline: 'Tongkat Sihir Bintang Citrine',
    description:
      'Tongkat penyihir ungu royal yang menyala saat hover tombol, memercikkan kilat bintang saat klik, dan menarik pita cahaya saat diseret.',
    glyph: '✦',
    swatches: ['#FFD426', '#5227CC', '#93D2FF'],
  },
  {
    id: 'prism-arrow',
    name: 'Prism Arrow',
    tagline: 'Panah Kristal & Tangan Penyihir',
    description:
      'Panah kristal tajam yang berubah menjadi jari sarung tangan penyihir saat hover elemen klik dan menggenggam saat menyeret.',
    glyph: '➤',
    swatches: ['#5227CC', '#49A6F2', '#FFD426'],
  },
  {
    id: 'starlight-quill',
    name: 'Starlight Quill',
    tagline: 'Pena Bulu Tinta Bintang',
    description:
      'Pena bulu langit berujung emas yang meneteskan tinta cahaya saat hover, mencipratkan kaligrafi saat klik, dan menggores saat diseret.',
    glyph: '✒',
    swatches: ['#93D2FF', '#7C5AF0', '#FFD426'],
  },
  {
    id: 'astral-key',
    name: 'Astral Key',
    tagline: 'Kunci Kristal Pembuka Segel',
    description:
      'Kunci emas penyihir yang memunculkan cincin lubang kunci saat hover tombol dan berputar membuka segel berkilau saat diklik.',
    glyph: '⚷',
    swatches: ['#FFD426', '#49A6F2', '#5227CC'],
  },
  {
    id: 'crescent-broom',
    name: 'Crescent Broom',
    tagline: 'Sapu Terbang & Bulan Sabit',
    description:
      'Sapu sihir mungil yang bersiap lepas landas saat hover, meletupkan awan bintang saat klik, dan melesat miring saat diseret.',
    glyph: '☾',
    swatches: ['#FFD426', '#7C5AF0', '#49A6F2'],
  },
  {
    id: 'witch-paw',
    name: 'Witch Paw',
    tagline: 'Cakar Kucing Familiar Penyihir',
    description:
      'Telapak kucing familiar menggemaskan yang menjulurkan jari bintang saat hover, memantul boop saat klik, dan mencengkeram saat diseret.',
    glyph: '🐾',
    swatches: ['#7C5AF0', '#FFD426', '#93D2FF'],
  },
] as const;

export const ORIAS_TYPING_EFFECT_CATALOG: readonly OriasTypingEffectMeta[] = [
  {
    id: 'sparkle-caret',
    name: 'Sparkle Caret',
    tagline: 'Percikan Bintang di Kursor Ketik',
    description:
      'Setiap tombol huruf yang ditekan memancarkan letupan bintang kristal mini tepat di posisi kursor pengetikan.',
    glyph: '✦',
    swatches: ['#FFD426', '#49A6F2', '#5227CC'],
  },
  {
    id: 'floating-echo',
    name: 'Floating Echo',
    tagline: 'Gema Huruf & Rune Melayang',
    description:
      'Bayangan karakter bercahaya dan kilau bintang melayang naik lembut di atas input setiap kali Anda mengetik.',
    glyph: 'Aa',
    swatches: ['#5227CC', '#7C5AF0', '#FFD426'],
  },
  {
    id: 'prism-keystroke',
    name: 'Prism Keystroke',
    tagline: 'Gelombang Riak Prisma Ketik',
    description:
      'Cincin cahaya prisma mikro berpendar lembut di posisi ketikan, memberi rasa ketikan yang hidup namun tetap bersih.',
    glyph: '◎',
    swatches: ['#49A6F2', '#93D2FF', '#FFD426'],
  },
  {
    id: 'comet-typing',
    name: 'Comet',
    tagline: 'Komet Mikro Tiap Karakter',
    description:
      'Percikan komet berekor cepat melesat ke atas dari posisi huruf yang baru diketik — makin cepat mengetik, makin meriah!',
    glyph: '☄',
    swatches: ['#FFD426', '#7C5AF0', '#49A6F2'],
  },
] as const;

export interface OriasBackgroundSetting {
  variant: OriasBackgroundStyle | 'none';
  /** @deprecated Surface mode customization is removed; kept optional for legacy compatibility */
  surface?: OriasBackgroundSurface;
  intensity: OriasBackgroundIntensity;
  animated: boolean;
}

export interface OriasExperienceState {
  globalBackground: OriasBackgroundSetting;
  pageBackgrounds: Record<string, OriasBackgroundSetting>;
  clickEffect: OriasClickEffectSelection;
  clickIntensity: OriasClickEffectIntensity;
  clickSound: OriasClickSoundStyle;
  soundVolume: number;
  cursorTrail: OriasCursorTrailSelection;
  cursorSkin: OriasCursorSkinSelection;
  cursorIntensity: OriasClickEffectIntensity;
  typingEffect: OriasTypingEffectSelection;
  typingSound: OriasTypingSoundStyle;
}

export const DEFAULT_ORIAS_BACKGROUND_SETTING: OriasBackgroundSetting = {
  variant: 'none',
  intensity: 'medium',
  animated: false,
};

export const DEFAULT_ORIAS_EXPERIENCE_STATE: OriasExperienceState = {
  globalBackground: { ...DEFAULT_ORIAS_BACKGROUND_SETTING },
  pageBackgrounds: {},
  clickEffect: 'none',
  clickIntensity: 'medium',
  clickSound: 'none',
  soundVolume: 0.45,
  cursorTrail: 'none',
  cursorSkin: 'none',
  cursorIntensity: 'medium',
  typingEffect: 'none',
  typingSound: 'none',
};

/**
 * Maps effect intensity preset to particle count & visual scale multipliers.
 */
export function resolveClickEffectScale(intensity: OriasClickEffectIntensity): {
  countMultiplier: number;
  sizeMultiplier: number;
} {
  if (intensity === 'subtle') {
    return { countMultiplier: 0.65, sizeMultiplier: 0.84 };
  }
  if (intensity === 'vivid') {
    return { countMultiplier: 1.4, sizeMultiplier: 1.2 };
  }
  return { countMultiplier: 1, sizeMultiplier: 1 };
}

/**
 * Resolves the effective background setting for a given `pageKey` (page override wins over global).
 */
export function resolveEffectiveBackground(
  state: OriasExperienceState,
  pageKey: string
): {
  setting: OriasBackgroundSetting;
  source: 'page' | 'global';
} {
  const override = state.pageBackgrounds[pageKey];
  if (override) {
    return { setting: override, source: 'page' };
  }
  return { setting: state.globalBackground, source: 'global' };
}

/**
 * Pure state reducer applying a background choice either to the current page or globally.
 */
export function applyBackgroundChoice(
  state: OriasExperienceState,
  setting: OriasBackgroundSetting,
  scope: 'page' | 'global',
  pageKey: string
): OriasExperienceState {
  if (scope === 'page') {
    return {
      ...state,
      pageBackgrounds: {
        ...state.pageBackgrounds,
        [pageKey]: { ...setting },
      },
    };
  }
  const nextPages = { ...state.pageBackgrounds };
  delete nextPages[pageKey];
  return {
    ...state,
    globalBackground: { ...setting },
    pageBackgrounds: nextPages,
  };
}

/**
 * Clears a per-page background override so the page falls back to global settings.
 */
export function clearPageBackgroundOverride(
  state: OriasExperienceState,
  pageKey: string
): OriasExperienceState {
  if (!state.pageBackgrounds[pageKey]) return state;
  const nextPages = { ...state.pageBackgrounds };
  delete nextPages[pageKey];
  return {
    ...state,
    pageBackgrounds: nextPages,
  };
}
