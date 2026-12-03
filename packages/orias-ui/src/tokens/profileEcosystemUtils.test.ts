import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeUnifiedProfileLevel,
  filterActiveQuests,
  formatQuestCountdown,
} from './profileEcosystemUtils';

describe('profileEcosystemUtils', () => {
  it('sums EXP across all connected ecosystems into a single unified account level', () => {
    const start = computeUnifiedProfileLevel([0, 0, 0]);
    assert.equal(start.level, 1);
    assert.equal(start.totalExp, 0);
    assert.equal(start.progressPercent, 0);

    const combined = computeUnifiedProfileLevel([6420, 5180, 3890]);
    assert.equal(combined.totalExp, 15490);
    assert.ok(combined.level > 10, `Expected level > 10, got ${combined.level}`);
    assert.ok(combined.progressPercent >= 0 && combined.progressPercent <= 100);
    assert.ok(combined.expIntoLevel < combined.expForNextLevel);
  });

  it('automatically removes expired quests while preserving active and undated quests', () => {
    const now = Date.UTC(2026, 11, 3, 12, 0, 0);
    const quests = [
      { id: 'expired', expiresAt: now - 1_000 },
      { id: 'exact-deadline', expiresAt: now },
      { id: 'active', expiresAt: now + 3_600_000 },
      { id: 'timeless' },
    ];

    const active = filterActiveQuests(quests, now);
    assert.deepEqual(
      active.map((q) => q.id),
      ['active', 'timeless']
    );
    assert.deepEqual(filterActiveQuests([], now), []);
  });

  it('formats quest countdown cleanly and returns null once expired', () => {
    const now = Date.UTC(2026, 11, 3, 12, 0, 0);
    assert.equal(formatQuestCountdown(now - 60_000, now), null);
    assert.equal(formatQuestCountdown(now + 18 * 60_000, now), 'Sisa 18m');
    assert.equal(formatQuestCountdown(now + (4 * 60 + 25) * 60_000, now), 'Sisa 4j 25m');
    assert.equal(formatQuestCountdown(now + (2 * 24 + 5) * 3_600_000, now), 'Sisa 2h 5j');
  });
});
