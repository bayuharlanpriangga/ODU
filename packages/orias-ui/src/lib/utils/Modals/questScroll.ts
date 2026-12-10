// ============================================================================
// Orias Quest Scroll Modal — Isolated Project Quest State & Trigger Helpers
// Each project hosts its own isolated quest list and awards +EXP directly to
// the user's unified Global Profile via onClaimQuest.
// Enforces explicit quest acceptance: unaccepted quests never gain progress.
// ============================================================================

export type OriasQuestCadence = 'daily' | 'weekly' | 'epic';

export type OriasQuestStatus = 'available' | 'active' | 'claimed';

/** Visual aura state of the Enchanted Quest Scroll trigger button */
export type OriasQuestScrollTriggerState = 'sealed' | 'active' | 'ready';

export interface OriasQuestItem {
  id: string;
  /** Real-time activity event key listened to when this quest is `'active'` (e.g. `'habit.complete'`, `'focus.session'`) */
  eventKey?: string;
  cadence: OriasQuestCadence;
  title: string;
  description: string;
  difficulty: 1 | 2 | 3;
  currentSteps: number;
  targetSteps: number;
  stepUnit: string;
  rewardExp: number;
  /** Unified Orias currency reward (`bloop_reward` -> `user_profiles.bloop_balance`) */
  rewardBloop?: number;
  status: OriasQuestStatus;
  expiresAt?: string | number | Date;
}

export const ORIAS_QUEST_CADENCE_LABELS: Record<OriasQuestCadence, string> = {
  daily: 'Harian',
  weekly: 'Mingguan',
  epic: 'Misi Utama',
};

export function getQuestProgressPercent(
  quest: Pick<OriasQuestItem, 'currentSteps' | 'targetSteps'>
): number {
  if (!Number.isFinite(quest.targetSteps) || quest.targetSteps <= 0) return 0;
  const clamped = Math.max(0, Math.min(quest.targetSteps, quest.currentSteps));
  return Math.round((clamped / quest.targetSteps) * 100);
}

export function isQuestReadyToClaim(quest: OriasQuestItem): boolean {
  return (
    quest.status === 'active' &&
    quest.targetSteps > 0 &&
    quest.currentSteps >= quest.targetSteps
  );
}

export interface OriasQuestCounts {
  active: number;
  readyToClaim: number;
  available: number;
  claimed: number;
}

export function getQuestCounts(quests: readonly OriasQuestItem[]): OriasQuestCounts {
  let active = 0;
  let readyToClaim = 0;
  let available = 0;
  let claimed = 0;

  for (const q of quests) {
    if (q.status === 'active') {
      active += 1;
      if (isQuestReadyToClaim(q)) readyToClaim += 1;
    } else if (q.status === 'available') {
      available += 1;
    } else if (q.status === 'claimed') {
      claimed += 1;
    }
  }

  return { active, readyToClaim, available, claimed };
}

/**
 * Resolves the visual state of the Enchanted Quest Scroll button:
 * - `'ready'`: at least 1 active quest reached 100% and awaits EXP claim
 * - `'active'`: at least 1 quest is accepted and currently tracking progress
 * - `'sealed'`: 0 active quests — scroll rests neatly rolled & wax-sealed
 */
export function resolveQuestScrollTriggerState(
  quests: readonly OriasQuestItem[]
): OriasQuestScrollTriggerState {
  const counts = getQuestCounts(quests);
  if (counts.readyToClaim > 0) return 'ready';
  if (counts.active > 0) return 'active';
  return 'sealed';
}

/**
 * Computes average completion percentage (0..100) across all currently active quests.
 */
export function computeActiveQuestAverageProgress(
  quests: readonly OriasQuestItem[]
): number {
  const active = quests.filter((q) => q.status === 'active');
  if (active.length === 0) return 0;
  const sum = active.reduce((acc, q) => acc + getQuestProgressPercent(q), 0);
  return Math.round(sum / active.length);
}

/**
 * Accepts an available quest so its progress can begin tracking.
 * Enforces an optional active slot cap (`maxActive`, default 4).
 */
export function acceptQuest(
  quests: readonly OriasQuestItem[],
  questId: string,
  maxActive = 4
): {
  quests: OriasQuestItem[];
  accepted: boolean;
  reason?: 'limit-reached' | 'not-available';
} {
  const target = quests.find((q) => q.id === questId);
  if (!target || target.status !== 'available') {
    return { quests: [...quests], accepted: false, reason: 'not-available' };
  }

  const activeCount = quests.filter((q) => q.status === 'active').length;
  if (activeCount >= maxActive) {
    return { quests: [...quests], accepted: false, reason: 'limit-reached' };
  }

  return {
    accepted: true,
    quests: quests.map((q) =>
      q.id === questId ? { ...q, status: 'active' as const, currentSteps: 0 } : q
    ),
  };
}

/**
 * Releases an active quest back to `'available'` and resets its progress to 0.
 */
export function abandonQuest(
  quests: readonly OriasQuestItem[],
  questId: string
): OriasQuestItem[] {
  return quests.map((q) =>
    q.id === questId && q.status === 'active'
      ? { ...q, status: 'available' as const, currentSteps: 0 }
      : q
  );
}

/**
 * Advances progress ONLY when the quest has already been accepted (`status === 'active'`).
 * Unaccepted (`'available'`) or `'claimed'` quests never gain progress.
 */
export function advanceQuestProgress(
  quests: readonly OriasQuestItem[],
  questId: string,
  delta = 1
): OriasQuestItem[] {
  if (!Number.isFinite(delta) || delta <= 0) return [...quests];
  return quests.map((q) => {
    if (q.id !== questId || q.status !== 'active') return q;
    const nextSteps = Math.min(q.targetSteps, q.currentSteps + Math.trunc(delta));
    return nextSteps === q.currentSteps ? q : { ...q, currentSteps: nextSteps };
  });
}

export interface OriasQuestActivityResult {
  quests: OriasQuestItem[];
  /** IDs of active quests whose progress actually increased */
  updatedIds: string[];
  /** Active quests that just crossed 100% and became ready to claim */
  newlyCompleted: OriasQuestItem[];
}

/**
 * Real-time activity detector: whenever the user performs a real action in the host app
 * (e.g. `recordQuestActivity(quests, 'habit.complete')`), automatically increments ONLY
 * accepted (`status === 'active'`) quests matching `eventKey`.
 * Unaccepted (`'available'`) quests strictly remain at 0 progress.
 */
export function recordQuestActivity(
  quests: readonly OriasQuestItem[],
  eventKey: string,
  delta = 1
): OriasQuestActivityResult {
  if (!eventKey || !Number.isFinite(delta) || delta <= 0) {
    return { quests: [...quests], updatedIds: [], newlyCompleted: [] };
  }

  const stepInc = Math.trunc(delta);
  const updatedIds: string[] = [];
  const newlyCompleted: OriasQuestItem[] = [];

  const nextQuests = quests.map((q) => {
    if (q.status !== 'active' || q.eventKey !== eventKey) return q;
    const wasReady = isQuestReadyToClaim(q);
    const nextSteps = Math.min(q.targetSteps, q.currentSteps + stepInc);
    if (nextSteps === q.currentSteps) return q;

    const updated: OriasQuestItem = { ...q, currentSteps: nextSteps };
    updatedIds.push(q.id);
    if (!wasReady && isQuestReadyToClaim(updated)) {
      newlyCompleted.push(updated);
    }
    return updated;
  });

  return { quests: nextQuests, updatedIds, newlyCompleted };
}

/**
 * Claims an active quest whose progress reached 100%, marking it `'claimed'`.
 */
export function claimQuestReward(
  quests: readonly OriasQuestItem[],
  questId: string
): { quests: OriasQuestItem[]; claimed: OriasQuestItem | null } {
  const target = quests.find((q) => q.id === questId);
  if (!target || !isQuestReadyToClaim(target)) {
    return { quests: [...quests], claimed: null };
  }

  const claimedQuest: OriasQuestItem = { ...target, status: 'claimed' };
  return {
    claimed: claimedQuest,
    quests: quests.map((q) => (q.id === questId ? claimedQuest : q)),
  };
}

export function filterQuestsByCadence(
  quests: readonly OriasQuestItem[],
  cadence: OriasQuestCadence | 'all'
): OriasQuestItem[] {
  if (cadence === 'all') return [...quests];
  return quests.filter((q) => q.cadence === cadence);
}

const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;

/**
 * Creates a clean isolated single-project sample quest list (all starting `'available'`
 * so progress remains locked until the user accepts a quest inside the scroll).
 */
export function createSampleProjectQuests(
  nowMs: number = Date.now()
): OriasQuestItem[] {
  return [
    {
      id: 'quest-daily-focus',
      eventKey: 'habit.complete',
      cadence: 'daily',
      title: 'Tuntaskan 3 Target Harian',
      description: 'Selesaikan tiga aktivitas inti hari ini untuk memicu bonus EXP global.',
      difficulty: 1,
      currentSteps: 0,
      targetSteps: 3,
      stepUnit: 'target',
      rewardExp: 140,
      rewardBloop: 45,
      status: 'available',
      expiresAt: nowMs + 11 * HOUR_MS,
    },
    {
      id: 'quest-daily-sprint',
      eventKey: 'focus.session',
      cadence: 'daily',
      title: 'Sesi Fokus 2 Putaran',
      description: 'Jalankan dua sesi fokus tanpa jeda hingga lonceng selesai berbunyi.',
      difficulty: 1,
      currentSteps: 0,
      targetSteps: 2,
      stepUnit: 'sesi',
      rewardExp: 110,
      rewardBloop: 35,
      status: 'available',
      expiresAt: nowMs + 15 * HOUR_MS,
    },
    {
      id: 'quest-weekly-streak',
      eventKey: 'streak.day',
      cadence: 'weekly',
      title: 'Rantai Konsistensi 5 Hari',
      description: 'Pertahankan progres tercatat selama lima hari beruntun di proyek ini.',
      difficulty: 2,
      currentSteps: 0,
      targetSteps: 5,
      stepUnit: 'hari',
      rewardExp: 320,
      rewardBloop: 110,
      status: 'available',
      expiresAt: nowMs + 4 * DAY_MS,
    },
    {
      id: 'quest-weekly-review',
      eventKey: 'review.save',
      cadence: 'weekly',
      title: 'Evaluasi & Catatan Mingguan',
      description: 'Periksa kembali tiga pencapaian utama dan rapikan daftar rencana pekan depan.',
      difficulty: 2,
      currentSteps: 0,
      targetSteps: 3,
      stepUnit: 'catatan',
      rewardExp: 260,
      rewardBloop: 85,
      status: 'available',
      expiresAt: nowMs + 5 * DAY_MS,
    },
    {
      id: 'quest-epic-mastery',
      eventKey: 'milestone.unlock',
      cadence: 'epic',
      title: 'Lencana Penguasaan Babak Utama',
      description: 'Raih empat tonggak besar dalam satu siklus untuk lonjakan EXP profil global.',
      difficulty: 3,
      currentSteps: 0,
      targetSteps: 4,
      stepUnit: 'tonggak',
      rewardExp: 520,
      rewardBloop: 200,
      status: 'available',
      expiresAt: nowMs + 12 * DAY_MS,
    },
  ];
}
