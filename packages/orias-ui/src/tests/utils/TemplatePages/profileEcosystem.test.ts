import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  clampTzolkinKin,
  computeNumerologySelfNumber,
  computeUnifiedProfileLevel,
  filterActiveQuests,
  formatAccountingPeriodSummary,
  formatQuestCountdown,
  selectTopInProgressModules,
} from '../../../lib/utils/TemplatePages/profileEcosystem';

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

  it('computes Numerology Self Number from day, month, and year with optional Master preservation', () => {
    // 14 + 08 + 1998 => 1+4+0+8+1+9+9+8 = 40 => 4
    assert.equal(computeNumerologySelfNumber(14, 8, 1998), 4);
    // 29 + 02 + 1996 => 2+9+0+2+1+9+9+6 = 38 => 11 (Master Number preserved by default)
    assert.equal(computeNumerologySelfNumber(29, 2, 1996), 11);
    assert.equal(computeNumerologySelfNumber(29, 2, 1996, false), 2);
  });

  it('clamps Tzolkin Kin safely into canonical 1..260 range', () => {
    assert.equal(clampTzolkinKin(147), 147);
    assert.equal(clampTzolkinKin(0), 1);
    assert.equal(clampTzolkinKin(-12), 1);
    assert.equal(clampTzolkinKin(310), 260);
    assert.equal(clampTzolkinKin(Number.NaN), 1);
  });

  it('selects top 3 highest in-progress modules while excluding 100% completed and 0% untouched modules', () => {
    const result = selectTopInProgressModules([
      { name: 'HTML Dasar', completedTopics: 10, totalTopics: 10 }, // 100% -> excluded, counted
      { name: 'Rust Dasar', completedTopics: 0, totalTopics: 12 }, // 0% -> excluded
      { name: 'Node.js API', completedTopics: 3, totalTopics: 10, lastStudiedAt: '2026-12-01T10:00:00Z' }, // 30%
      { name: 'React & SVG', completedTopics: 18, totalTopics: 21, lastStudiedAt: '2026-12-02T10:00:00Z' }, // 86%
      { name: 'TypeScript', completedTopics: 12, totalTopics: 13, lastStudiedAt: '2026-12-01T10:00:00Z' }, // 92%
      { name: 'Arsitektur UI', completedTopics: 15, totalTopics: 20, lastStudiedAt: '2026-12-04T10:00:00Z' }, // 75% (newer)
      { name: 'SQL Query', completedTopics: 9, totalTopics: 12, lastStudiedAt: '2026-12-01T10:00:00Z' }, // 75% (older)
    ]);

    assert.equal(result.completedCount, 1);
    assert.equal(result.totalInProgress, 5);
    assert.deepEqual(
      result.items.map((m) => [m.name, m.progress, m.meta]),
      [
        ['TypeScript', 92, '12 / 13 Topik'],
        ['React & SVG', 86, '18 / 21 Topik'],
        ['Arsitektur UI', 75, '15 / 20 Topik'],
      ]
    );

    const allDone = selectTopInProgressModules([
      { name: 'CSS Grid', progress: 100 },
      { name: 'Git', progress: 100 },
    ]);
    assert.equal(allDone.completedCount, 2);
    assert.equal(allDone.totalInProgress, 0);
    assert.deepEqual(allDone.items, []);
  });

  it('formats Accounting closed periods dynamically according to detected period cycle', () => {
    assert.deepEqual(formatAccountingPeriodSummary(14, 'monthly'), {
      value: '14 Bln',
      cycleLabel: 'Periode Bulanan',
    });
    assert.deepEqual(formatAccountingPeriodSummary(6, 'quarterly'), {
      value: '6 Kuartal',
      cycleLabel: 'Periode Kuartalan',
    });
    assert.deepEqual(formatAccountingPeriodSummary(4, 'semiannual'), {
      value: '4 Semester',
      cycleLabel: 'Periode Semesteran',
    });
    assert.deepEqual(formatAccountingPeriodSummary(3, 'annual'), {
      value: '3 Thn Buku',
      cycleLabel: 'Periode Tahunan',
    });
    assert.deepEqual(formatAccountingPeriodSummary(9, 'custom', 'Siklus'), {
      value: '9 Siklus',
      cycleLabel: 'Periode Kustom',
    });
  });
});
