// ============================================================================
// Orias Skin & Avatar Frame Asset Catalog
// 40 handcrafted, high-detail SVG cosmetic themes across 6 categories for @orias/ui
// Synced 1:1 across Border Avatar, Banner Profil, Transisi Profil, Skin Nama & Bubble Chat
// ============================================================================

export type OriasAvatarFrameId =
  // Astral (8)
  | 'prism-orbit'
  | 'celestial-astrolabe'
  | 'arcane-rune'
  | 'citrine-sunburst'
  | 'eclipse-halo'
  | 'yin-yang'
  | 'chrono-hour'
  | 'cosmic-nebula'
  // Kristal (5)
  | 'crystal-crown'
  | 'frost-aurora'
  | 'royal-laurel'
  | 'cyber-prism'
  | 'amethyst-geode'
  // Elemental (10)
  | 'botanical-wreath'
  | 'sakura-bloom'
  | 'inferno-blaze'
  | 'abyssal-tide'
  | 'thunder-volt'
  | 'zephyr-gale'
  | 'terra-monolith'
  | 'magma-core'
  | 'venom-acid'
  | 'blizzard-snow'
  // Bayangan (6)
  | 'umbra-void'
  | 'nightmare-thorn'
  | 'phantom-wisp'
  | 'crimson-blood'
  | 'mirage-prism'
  | 'demon-abyss'
  // Energi (6)
  | 'plasma-arc'
  | 'sonic-pulse'
  | 'nuclear-reactor'
  | 'vitalis-heal'
  | 'gravity-well'
  | 'aether-levitate'
  // Kreatif (5)
  | 'neko-crystal'
  | 'angelic-wings'
  | 'starlight-cloud'
  | 'arcane-horns'
  | 'pixel-arcade';

export type OriasAvatarFrameCategory =
  | 'Astral'
  | 'Elemental'
  | 'Bayangan'
  | 'Energi'
  | 'Kristal'
  | 'Kreatif';

export interface OriasAvatarFrameMeta {
  id: OriasAvatarFrameId;
  /** Short, iconic single-word display name */
  name: string;
  category: OriasAvatarFrameCategory;
}

export const ORIAS_AVATAR_FRAME_CATEGORIES: readonly OriasAvatarFrameCategory[] = [
  'Astral',
  'Elemental',
  'Bayangan',
  'Energi',
  'Kristal',
  'Kreatif',
] as const;

export const ORIAS_AVATAR_FRAMES: readonly OriasAvatarFrameMeta[] = [
  // Astral (8)
  { id: 'prism-orbit', name: 'Orbit', category: 'Astral' },
  { id: 'celestial-astrolabe', name: 'Astrolabe', category: 'Astral' },
  { id: 'arcane-rune', name: 'Grimoire', category: 'Astral' },
  { id: 'citrine-sunburst', name: 'Solstice', category: 'Astral' },
  { id: 'eclipse-halo', name: 'Eclipse', category: 'Astral' },
  { id: 'yin-yang', name: 'YinYang', category: 'Astral' },
  { id: 'chrono-hour', name: 'Chrono', category: 'Astral' },
  { id: 'cosmic-nebula', name: 'Cosmic', category: 'Astral' },

  // Elemental (10)
  { id: 'botanical-wreath', name: 'Sylvan', category: 'Elemental' },
  { id: 'sakura-bloom', name: 'Sakura', category: 'Elemental' },
  { id: 'inferno-blaze', name: 'Ignis', category: 'Elemental' },
  { id: 'abyssal-tide', name: 'Tide', category: 'Elemental' },
  { id: 'thunder-volt', name: 'Volt', category: 'Elemental' },
  { id: 'zephyr-gale', name: 'Zephyr', category: 'Elemental' },
  { id: 'terra-monolith', name: 'Terra', category: 'Elemental' },
  { id: 'magma-core', name: 'Magma', category: 'Elemental' },
  { id: 'venom-acid', name: 'Venom', category: 'Elemental' },
  { id: 'blizzard-snow', name: 'Blizzard', category: 'Elemental' },

  // Bayangan (6)
  { id: 'umbra-void', name: 'Umbra', category: 'Bayangan' },
  { id: 'nightmare-thorn', name: 'Nightmare', category: 'Bayangan' },
  { id: 'phantom-wisp', name: 'Phantom', category: 'Bayangan' },
  { id: 'crimson-blood', name: 'Crimson', category: 'Bayangan' },
  { id: 'mirage-prism', name: 'Mirage', category: 'Bayangan' },
  { id: 'demon-abyss', name: 'Demon', category: 'Bayangan' },

  // Energi (6)
  { id: 'plasma-arc', name: 'Plasma', category: 'Energi' },
  { id: 'sonic-pulse', name: 'Pulse', category: 'Energi' },
  { id: 'nuclear-reactor', name: 'Reactor', category: 'Energi' },
  { id: 'vitalis-heal', name: 'Vitalis', category: 'Energi' },
  { id: 'gravity-well', name: 'Gravity', category: 'Energi' },
  { id: 'aether-levitate', name: 'Aether', category: 'Energi' },

  // Kristal (5)
  { id: 'crystal-crown', name: 'Monarch', category: 'Kristal' },
  { id: 'frost-aurora', name: 'Glacier', category: 'Kristal' },
  { id: 'royal-laurel', name: 'Champion', category: 'Kristal' },
  { id: 'cyber-prism', name: 'Vanguard', category: 'Kristal' },
  { id: 'amethyst-geode', name: 'Geode', category: 'Kristal' },

  // Kreatif (5)
  { id: 'neko-crystal', name: 'Neko', category: 'Kreatif' },
  { id: 'angelic-wings', name: 'Seraph', category: 'Kreatif' },
  { id: 'starlight-cloud', name: 'Nimbus', category: 'Kreatif' },
  { id: 'arcane-horns', name: 'Imp', category: 'Kreatif' },
  { id: 'pixel-arcade', name: 'Arcade', category: 'Kreatif' },
] as const;

export function getOriasAvatarFrame(
  id?: OriasAvatarFrameId | 'none' | null
): OriasAvatarFrameMeta | undefined {
  if (!id || id === 'none') return undefined;
  return ORIAS_AVATAR_FRAMES.find((frame) => frame.id === id);
}

export function filterOriasAvatarFrames(
  category: OriasAvatarFrameCategory | 'Semua' = 'Semua',
  query = ''
): readonly OriasAvatarFrameMeta[] {
  const normalized = query.trim().toLowerCase();
  return ORIAS_AVATAR_FRAMES.filter((frame) => {
    const matchCategory = category === 'Semua' || frame.category === category;
    if (!matchCategory) return false;
    if (!normalized) return true;
    return (
      frame.name.toLowerCase().includes(normalized) ||
      frame.category.toLowerCase().includes(normalized) ||
      frame.id.toLowerCase().includes(normalized)
    );
  });
}
