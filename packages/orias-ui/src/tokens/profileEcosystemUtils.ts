// ============================================================================
// Orias Cross-Ecosystem Profile Level, Unified EXP & Live Expiring Quest Utils
// ============================================================================

export interface OriasProfileQuest {
  id: string;
  title: string;
  /** Completion progress 0..100 */
  progress: number;
  /** Optional short counter label, e.g. '2 / 3 selesai' */
  meta?: string;
  /** Optional EXP granted upon completing this quest */
  rewardExp?: number;
  /**
   * Optional expiration deadline (ISO string, epoch ms, or Date).
   * Once `nowMs >= expiresAt`, the quest automatically disappears from the profile view.
   */
  expiresAt?: string | number | Date;
}

export interface OriasProfileCadenceStat {
  /** Period label, e.g. 'Daily', 'Weekly', 'Monthly' */
  period: string;
  /** Total habits/entries created by the user in this cadence */
  totalList: number;
  /** Active streak label, e.g. '21 Hari', '9 Minggu', '6 Bulan' */
  currentStreak: string;
  /** All-time highest record streak label, e.g. '68 Hari' */
  bestStreak: string;
}

export interface OriasUnifiedLevelSummary {
  totalExp: number;
  level: number;
  expIntoLevel: number;
  expForNextLevel: number;
  progressPercent: number;
}

/**
 * Parses an optional quest deadline into epoch milliseconds.
 * Returns `null` if no valid deadline is provided.
 */
export function parseQuestDeadlineMs(
  expiresAt?: string | number | Date | null
): number | null {
  if (expiresAt === undefined || expiresAt === null) return null;
  if (typeof expiresAt === 'number') {
    return Number.isFinite(expiresAt) ? expiresAt : null;
  }
  const ms = expiresAt instanceof Date ? expiresAt.getTime() : Date.parse(expiresAt);
  return Number.isFinite(ms) ? ms : null;
}

/**
 * Returns only quests whose deadline has not passed yet (or quests without a deadline).
 * Expired quests vanish automatically so they never linger on a user's profile.
 */
export function filterActiveQuests<T extends Pick<OriasProfileQuest, 'expiresAt'>>(
  quests: readonly T[] | undefined,
  nowMs: number = Date.now()
): T[] {
  if (!quests || quests.length === 0) return [];
  return quests.filter((quest) => {
    const deadlineMs = parseQuestDeadlineMs(quest.expiresAt);
    if (deadlineMs === null) return true;
    return deadlineMs > nowMs;
  });
}

/**
 * Formats remaining time until a quest's deadline into a crisp Indonesian countdown badge.
 * Returns `null` if no deadline exists or if already expired.
 */
export function formatQuestCountdown(
  expiresAt?: string | number | Date | null,
  nowMs: number = Date.now()
): string | null {
  const deadlineMs = parseQuestDeadlineMs(expiresAt);
  if (deadlineMs === null) return null;
  const remainingMs = deadlineMs - nowMs;
  if (remainingMs <= 0) return null;

  const totalMinutes = Math.ceil(remainingMs / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return hours > 0 ? `Sisa ${days}h ${hours}j` : `Sisa ${days}h`;
  }
  if (hours > 0) {
    return minutes > 0 ? `Sisa ${hours}j ${minutes}m` : `Sisa ${hours}j`;
  }
  return `Sisa ${Math.max(1, minutes)}m`;
}

/**
 * Computes a single unified Account Level & EXP bar from all connected ecosystem web apps.
 * Curve: Level N requires `250 + (N - 1) * 75` EXP to advance (smooth RPG progression).
 */
export function computeUnifiedProfileLevel(
  ecosystemExps: readonly (number | undefined)[],
  bonusExp = 0
): OriasUnifiedLevelSummary {
  const sum = ecosystemExps.reduce<number>(
    (acc, val) => acc + (typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : 0),
    0
  );
  const totalExp = Math.max(0, Math.floor(sum + (Number.isFinite(bonusExp) && bonusExp > 0 ? bonusExp : 0)));

  let level = 1;
  let remaining = totalExp;
  let cost = 250;

  while (remaining >= cost) {
    remaining -= cost;
    level += 1;
    cost = 250 + (level - 1) * 75;
  }

  const progressPercent = Math.min(100, Math.round((remaining / cost) * 100));

  return {
    totalExp,
    level,
    expIntoLevel: remaining,
    expForNextLevel: cost,
    progressPercent,
  };
}
