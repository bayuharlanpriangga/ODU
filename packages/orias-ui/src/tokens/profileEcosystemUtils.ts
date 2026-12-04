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

export interface OriasProfileProgrammingModule {
  /** Module name, e.g. 'TypeScript Lanjutan', 'React & SVG', 'Arsitektur UI' */
  name: string;
  /** Completion progress 0..100 (auto-computed from completedTopics/totalTopics when omitted) */
  progress?: number;
  /** Optional completed topics count inside this module */
  completedTopics?: number;
  /** Optional total topics count inside this module */
  totalTopics?: number;
  /** Optional short counter label override, e.g. '12 / 13 Topik' */
  meta?: string;
  /** Optional timestamp when last studied (used to break ties between equal percentages) */
  lastStudiedAt?: string | number | Date;
}

/** Backwards-compatible alias for `OriasProfileProgrammingModule` */
export type OriasProfileProgrammingTrack = OriasProfileProgrammingModule;

export interface OriasProfileProgrammingStats {
  /** Completed topics count */
  topicsCompleted: number;
  /** Completed modules count (auto-counted from 100% modules when omitted) */
  modulesCompleted?: number;
  /** Completed quests count */
  questsCompleted: number;
  /** Active coding/learning streak label, e.g. '14 Hari' */
  currentStreak: string;
  /** All-time longest streak label, e.g. '39 Hari' */
  bestStreak: string;
  /**
   * Full user module list. Completed (100%) and untouched (0%) modules are automatically
   * excluded from the in-progress cards; top 3 highest in-progress modules are displayed.
   */
  modules?: readonly OriasProfileProgrammingModule[];
  /** Legacy alias for `modules` */
  tracks?: readonly OriasProfileProgrammingTrack[];
}

export interface OriasResolvedProgrammingModule {
  name: string;
  progress: number;
  meta?: string;
  lastStudiedMs: number;
}

export interface OriasTopInProgressModulesResult {
  /** Top N in-progress modules (1..99%) sorted by highest progress descending */
  items: OriasResolvedProgrammingModule[];
  /** Total number of in-progress modules (1..99%) before applying the display limit */
  totalInProgress: number;
  /** Number of 100% completed modules detected in the input list */
  completedCount: number;
}

export type OriasAccountingPeriodCycle =
  | 'monthly'
  | 'quarterly'
  | 'semiannual'
  | 'annual'
  | 'custom';

export interface OriasProfileAccountingHighlight {
  /** Short accounting integrity label, e.g. 'Neraca Seimbang', 'Rekonsiliasi Bank', 'Closing Tepat Waktu' */
  label: string;
  /** Privacy-safe formatted value (never expose raw currency amounts on public profile), e.g. '100%', '98%' */
  value: string;
  /** Visual fill ratio 0..100 */
  ratio: number;
  /** Accent tone for ledger bar */
  tone?: 'citrine' | 'emerald' | 'ice';
}

export interface OriasProfileAccountingStats {
  /** Period closing cycle detected from the user's accounting account settings */
  periodCycle?: OriasAccountingPeriodCycle;
  /** Optional unit label when `periodCycle` is `'custom'` (default `'Periode'`) */
  customPeriodUnit?: string;
  /** Number of closed accounting periods (auto-formatted using `periodCycle`) */
  closedPeriodsCount?: number;
  /** Optional explicit formatted override for closed periods */
  closedPeriodsLabel?: string;
  /** Total double-entry journal entries posted (privacy-safe volume metric) */
  journalsPosted?: number;
  /** Optional count of managed books/entities (e.g. 2 -> '2 Entitas') */
  entitiesCount?: number;
  /** Completed quests count */
  questsCompleted: number;
  /** Active bookkeeping streak label, e.g. '42 Hari' */
  currentStreak: string;
  /** All-time longest streak label, e.g. '85 Hari' */
  bestStreak: string;
  /** Ledger integrity & closing compliance indicators */
  highlights?: readonly OriasProfileAccountingHighlight[];
  /** @deprecated Legacy alias kept for backwards compatibility */
  monthsLogged?: string;
  /** @deprecated Legacy alias kept for backwards compatibility */
  disciplineRate?: string;
}

export interface OriasFormattedAccountingPeriod {
  /** Formatted period count, e.g. '14 Bln', '6 Kuartal', '3 Thn Buku', '8 Periode' */
  value: string;
  /** Human-readable Indonesian cycle badge, e.g. 'Periode Bulanan' */
  cycleLabel: string;
}

export interface OriasUnifiedLevelSummary {
  totalExp: number;
  level: number;
  expIntoLevel: number;
  expForNextLevel: number;
  progressPercent: number;
}

// ============================================================================
// Orias Profile Metaphysics Blueprint Types (6 Connected Systems)
// Astrology · Human Design · Numerology · BaZi · Zi Wei Dou Shu · Tzolkin
// ============================================================================

export type OriasMetaInnerPlanetId =
  | 'sun'
  | 'moon'
  | 'ascendant'
  | 'mercury'
  | 'venus'
  | 'mars';

export type OriasMetaZodiacId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export interface OriasMetaAstrologyPlacement {
  /** Inner planet or Ascendant */
  body: OriasMetaInnerPlanetId;
  /** Zodiac sign ID */
  sign: OriasMetaZodiacId;
  /** Optional display degree, e.g. "14°" */
  degree?: string;
}

export type OriasMetaHdChannelSide = 'personality' | 'design' | 'both';

export interface OriasMetaHdChannel {
  /** Gate pair code, e.g. "20-34" */
  code: string;
  /** Optional short channel name, e.g. "Charisma" */
  name?: string;
  /**
   * Activation color source:
   * - `'personality'` -> Black (Conscious)
   * - `'design'` -> Red (Unconscious)
   * - `'both'` -> Black & Red (Dual Personality + Design)
   */
  side: OriasMetaHdChannelSide;
}

export interface OriasMetaHumanDesign {
  /** Human Design Type, e.g. "Manifesting Generator", "Projector" */
  type: string;
  /** Profile lines, e.g. "6/2", "4/6" */
  profile: string;
  /** Active channels with Personality (black), Design (red), or Both (black-red) */
  channels: readonly OriasMetaHdChannel[];
}

export interface OriasMetaNumerology {
  /** Core Self / Life Path number derived from Day + Month + Year, e.g. 7 or "11/2" */
  selfNumber: number | string;
  /** Optional short date reduction formula, e.g. "14 · 08 · 1998" */
  birthFormula?: string;
  /** Optional short archetype label, e.g. "Sang Pencari" */
  archetype?: string;
}

export type OriasMetaFiveElement = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export interface OriasMetaBaziPillar {
  /** Pillar slot: Tahun, Bulan, Hari, or Jam */
  pillar: 'Tahun' | 'Bulan' | 'Hari' | 'Jam';
  /** Heavenly Stem (Batang Langit), e.g. "戊 Wu" or "Tanah Yang" */
  stem: string;
  /** Earthly Branch (Cabang Bumi), e.g. "寅 Yin" or "Macan" */
  branch: string;
  /** Dominant element for stem badge tint */
  stemElement?: OriasMetaFiveElement;
  /** Dominant element for branch badge tint */
  branchElement?: OriasMetaFiveElement;
  /** Mark Day Pillar as Day Master */
  isDayMaster?: boolean;
}

export interface OriasMetaBaziTenGod {
  /** Canonical name / Indonesian label, e.g. "Zheng Guan" or "Direct Officer" */
  name: string;
  /** Optional short code, e.g. "DO", "7K", "IW", "EG" */
  code?: string;
  /** Optional Chinese hanzi, e.g. "正官" */
  hanzi?: string;
  /** Optional count or pillar reference, e.g. "×2" or "Tahun" */
  meta?: string;
}

export interface OriasMetaBazi {
  /** Four Pillars: Tahun, Bulan, Hari, Jam */
  pillars: readonly OriasMetaBaziPillar[];
  /** Active Ten Gods (Shi Shen) list */
  tenGods: readonly OriasMetaBaziTenGod[];
}

export interface OriasMetaZiWeiPalace {
  /** Palace name, e.g. "Ming (Diri)", "Cai Bo (Harta)" */
  palace: string;
  /** Short Indonesian meaning / subtitle if separated, e.g. "Diri" */
  meaning?: string;
  /** Main star(s) occupying this palace, e.g. "Zi Wei · Tian Fu" */
  stars: string;
  /** Optional earthly branch tag, e.g. "寅" or "Yin" */
  branch?: string;
  /** Highlight Life Palace (Ming Gong) */
  isLifePalace?: boolean;
}

export interface OriasMetaTzolkin {
  /** Kin number 1..260 */
  kin: number;
}

export interface OriasProfileMetaphysicsStats {
  /** Inner planets (Sun, Moon, Mercury, Venus, Mars) + Ascendant */
  astrology?: readonly OriasMetaAstrologyPlacement[];
  /** Human Design Type, Profile, and active Black/Red/Dual channels */
  humanDesign?: OriasMetaHumanDesign;
  /** Numerology Self Number (combination of Day + Month + Year) */
  numerology?: OriasMetaNumerology;
  /** BaZi Four Pillars (Tahun, Bulan, Hari, Jam) & Ten Gods list */
  bazi?: OriasMetaBazi;
  /** Zi Wei Dou Shu 12 Palaces */
  ziWeiPalaces?: readonly OriasMetaZiWeiPalace[];
  /** Tzolkin Kin number (1..260) */
  tzolkin?: OriasMetaTzolkin;
}

/**
 * Computes the Numerology Self Number (Angka Diri / Life Path) from Day, Month, Year.
 * Preserves Master Numbers (11, 22, 33) unless `preserveMaster` is set to `false`.
 */
export function computeNumerologySelfNumber(
  day: number,
  month: number,
  year: number,
  preserveMaster = true
): number {
  const digits = `${Math.abs(Math.trunc(day))}${Math.abs(Math.trunc(month))}${Math.abs(Math.trunc(year))}`;
  let sum = 0;
  for (const ch of digits) {
    const n = Number(ch);
    if (Number.isFinite(n)) sum += n;
  }
  while (sum > 9) {
    if (preserveMaster && (sum === 11 || sum === 22 || sum === 33)) {
      return sum;
    }
    let next = 0;
    for (const ch of String(sum)) {
      next += Number(ch);
    }
    sum = next;
  }
  return sum;
}

/** Clamps a Tzolkin Kin number safely into the canonical 1..260 range. */
export function clampTzolkinKin(kin: number): number {
  if (!Number.isFinite(kin)) return 1;
  return Math.max(1, Math.min(260, Math.round(kin)));
}

/**
 * Resolves a programming module's completion percentage (0..100).
 * Prefers explicit `completedTopics / totalTopics` when valid, otherwise clamps `progress`.
 */
export function resolveProgrammingModuleProgress(
  mod: OriasProfileProgrammingModule
): number {
  if (
    typeof mod.completedTopics === 'number' &&
    typeof mod.totalTopics === 'number' &&
    Number.isFinite(mod.completedTopics) &&
    Number.isFinite(mod.totalTopics) &&
    mod.totalTopics > 0
  ) {
    const ratio = (mod.completedTopics / mod.totalTopics) * 100;
    return Math.max(0, Math.min(100, Math.round(ratio)));
  }
  if (typeof mod.progress === 'number' && Number.isFinite(mod.progress)) {
    return Math.max(0, Math.min(100, Math.round(mod.progress)));
  }
  return 0;
}

/**
 * Automatically selects up to `limit` (default 3) highest-progress in-progress modules (1%..99%).
 * - Completed modules (100%) are excluded from cards (counted in `completedCount` for Modul Selesai).
 * - Untouched modules (0%) are ignored.
 * - Ties in percentage are broken by most recent `lastStudiedAt`.
 */
export function selectTopInProgressModules(
  modules: readonly OriasProfileProgrammingModule[] | undefined,
  limit = 3
): OriasTopInProgressModulesResult {
  if (!modules || modules.length === 0) {
    return { items: [], totalInProgress: 0, completedCount: 0 };
  }

  let completedCount = 0;
  const inProgress: OriasResolvedProgrammingModule[] = [];

  for (const mod of modules) {
    const progress = resolveProgrammingModuleProgress(mod);
    if (progress >= 100) {
      completedCount += 1;
      continue;
    }
    if (progress <= 0) {
      continue;
    }

    const meta =
      mod.meta ??
      (typeof mod.completedTopics === 'number' && typeof mod.totalTopics === 'number'
        ? `${mod.completedTopics} / ${mod.totalTopics} Topik`
        : undefined);

    inProgress.push({
      name: mod.name,
      progress,
      meta,
      lastStudiedMs: parseQuestDeadlineMs(mod.lastStudiedAt) ?? 0,
    });
  }

  inProgress.sort((a, b) => {
    if (b.progress !== a.progress) return b.progress - a.progress;
    return b.lastStudiedMs - a.lastStudiedMs;
  });

  const safeLimit = Math.max(0, Math.floor(limit));
  return {
    items: inProgress.slice(0, safeLimit),
    totalInProgress: inProgress.length,
    completedCount,
  };
}

/**
 * Formats closed accounting periods dynamically based on the account's configured
 * period cycle (monthly, quarterly, semiannual, annual, or custom).
 */
export function formatAccountingPeriodSummary(
  closedPeriodsCount: number,
  cycle: OriasAccountingPeriodCycle = 'monthly',
  customUnit?: string
): OriasFormattedAccountingPeriod {
  const safeCount = Number.isFinite(closedPeriodsCount)
    ? Math.max(0, Math.trunc(closedPeriodsCount))
    : 0;

  switch (cycle) {
    case 'monthly':
      return { value: `${safeCount} Bln`, cycleLabel: 'Periode Bulanan' };
    case 'quarterly':
      return { value: `${safeCount} Kuartal`, cycleLabel: 'Periode Kuartalan' };
    case 'semiannual':
      return { value: `${safeCount} Semester`, cycleLabel: 'Periode Semesteran' };
    case 'annual':
      return { value: `${safeCount} Thn Buku`, cycleLabel: 'Periode Tahunan' };
    case 'custom': {
      const unit = customUnit?.trim() || 'Periode';
      return { value: `${safeCount} ${unit}`, cycleLabel: 'Periode Kustom' };
    }
  }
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
