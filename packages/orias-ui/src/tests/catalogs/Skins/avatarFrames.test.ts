import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ORIAS_AVATAR_FRAMES,
  ORIAS_AVATAR_FRAME_CATEGORIES,
  filterOriasAvatarFrames,
  getOriasAvatarFrame,
} from '../../../lib/catalogs/Skins/avatarFrames';

describe('avatarFrames catalog', () => {
  it('defines 40 unique Orias skin themes across 6 categories with 1-word names', () => {
    assert.equal(ORIAS_AVATAR_FRAMES.length, 40);
    const uniqueIds = new Set(ORIAS_AVATAR_FRAMES.map((f) => f.id));
    assert.equal(uniqueIds.size, 40);

    for (const frame of ORIAS_AVATAR_FRAMES) {
      assert.equal(
        /\s/.test(frame.name),
        false,
        `Expected 1-word name for ${frame.id}, got "${frame.name}"`
      );
    }

    const expectedCounts: Record<string, number> = {
      Astral: 8,
      Elemental: 10,
      Bayangan: 6,
      Energi: 6,
      Kristal: 5,
      Kreatif: 5,
    };

    assert.equal(ORIAS_AVATAR_FRAME_CATEGORIES.length, 6);
    for (const category of ORIAS_AVATAR_FRAME_CATEGORIES) {
      const items = filterOriasAvatarFrames(category);
      assert.equal(
        items.length,
        expectedCounts[category],
        `Expected ${expectedCounts[category]} frames in category ${category}`
      );
    }
  });

  it('resolves frames by ID and ignores none/empty values cleanly', () => {
    assert.equal(getOriasAvatarFrame('crystal-crown')?.name, 'Monarch');
    assert.equal(getOriasAvatarFrame('sakura-bloom')?.category, 'Elemental');
    assert.equal(getOriasAvatarFrame('yin-yang')?.category, 'Astral');
    assert.equal(getOriasAvatarFrame('umbra-void')?.category, 'Bayangan');
    assert.equal(getOriasAvatarFrame('plasma-arc')?.category, 'Energi');
    assert.equal(getOriasAvatarFrame('magma-core')?.name, 'Magma');
    assert.equal(getOriasAvatarFrame('none'), undefined);
    assert.equal(getOriasAvatarFrame(undefined), undefined);
  });

  it('filters frames by category and search query case-insensitively', () => {
    assert.equal(filterOriasAvatarFrames('Semua').length, 40);
    assert.equal(filterOriasAvatarFrames('Kreatif', 'neko').length, 1);
    assert.equal(filterOriasAvatarFrames('Elemental', 'IGNIS')[0]?.id, 'inferno-blaze');
    assert.equal(filterOriasAvatarFrames('Bayangan', 'phantom')[0]?.id, 'phantom-wisp');
    assert.equal(filterOriasAvatarFrames('Energi', 'REACTOR')[0]?.id, 'nuclear-reactor');
    assert.equal(filterOriasAvatarFrames('Astral', 'sakura').length, 0);
  });
});
