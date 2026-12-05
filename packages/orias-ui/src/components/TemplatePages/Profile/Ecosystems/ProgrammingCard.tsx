import {
  selectTopInProgressModules,
  type OriasProfileProgrammingStats,
} from '../../../../lib/utils/TemplatePages/profileEcosystem';
import {
  Star4Svg,
  type OriasProfileEcosystemMetric,
} from '../ecosystemShared';

export interface ProgrammingCardProps {
  programming?: OriasProfileProgrammingStats;
  /** Optional fallback metrics if `programming` structured payload is omitted */
  metrics?: readonly OriasProfileEcosystemMetric[];
  /** Maximum number of highest in-progress modules displayed (default 3) */
  maxVisibleModules?: number;
  testId?: string;
}

/**
 * ProgrammingCard — Bespoke Ice-Cobalt IDE & Engineering Progress Card
 * Automatically curates up to Top 3 highest in-progress modules (1%..99%),
 * while excluding 100% completed modules (counted in Modul Selesai) and 0% untouched modules.
 */
export function ProgrammingCard({
  programming,
  metrics,
  maxVisibleModules = 3,
  testId = 'orias-profile-programming',
}: ProgrammingCardProps) {
  const rawModules = programming?.modules ?? programming?.tracks;
  const { items: topModules, totalInProgress, completedCount } =
    selectTopInProgressModules(rawModules, maxVisibleModules);

  const topicsValue =
    programming !== undefined
      ? String(programming.topicsCompleted)
      : metrics?.find((m) => /topik/i.test(m.label))?.value ?? metrics?.[0]?.value ?? '0';
  const modulesValue =
    programming?.modulesCompleted !== undefined
      ? String(programming.modulesCompleted)
      : rawModules
        ? String(completedCount)
        : metrics?.find((m) => /modul/i.test(m.label))?.value ?? metrics?.[1]?.value ?? '0';
  const questsValue =
    programming !== undefined
      ? String(programming.questsCompleted)
      : metrics?.find((m) => /quest/i.test(m.label))?.value ?? metrics?.[2]?.value ?? '0';
  const currentStreak =
    programming?.currentStreak ??
    metrics?.find((m) => /streak.*(saat ini|kini)/i.test(m.label))?.value ??
    '0 Hari';
  const bestStreak =
    programming?.bestStreak ??
    metrics?.find((m) => /streak.*(terpanjang|rekor|best)/i.test(m.label))?.value ??
    '0 Hari';

  const coreColumns = [
    { idx: '01', label: 'Topik Selesai', value: topicsValue, highlight: true },
    { idx: '02', label: 'Modul Selesai', value: modulesValue, highlight: false },
    { idx: '03', label: 'Quest Selesai', value: questsValue, highlight: false },
  ];

  return (
    <div className="space-y-4" data-testid={testId}>
      {/* Row 1: IDE Stat Terminal + Midnight Coding Streak Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        <div className="lg:col-span-7 relative rounded-[18px] bg-white/95 border border-[#D4E6FA] overflow-hidden flex flex-col justify-between shadow-[0_12px_28px_-22px_rgba(30,136,229,0.35)]">
          {/* Sleek IDE Window Header Bar */}
          <div className="px-4 py-2 bg-[#F2F8FF] border-b border-[#E1EEFC] flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
              <span className="w-2 h-2 rounded-full bg-[#818CF8]" />
              <span className="w-2 h-2 rounded-full bg-[#FFD426]" />
            </div>
            <span className="font-mono text-[9.5px] font-bold text-[#0B63B8] tracking-wide">
              dev://roadmap.progress
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6F0FB] flex-1">
            {coreColumns.map((col) => (
              <div key={col.label} className="px-4 py-3.5 flex flex-col justify-center">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[9px] font-bold text-[#7AA6D8]">
                    {col.idx}
                  </span>
                  {col.highlight && <Star4Svg size={9} color="#FFD426" />}
                </div>
                <p
                  className="font-display text-2xl font-extrabold tabular-nums leading-tight mt-0.5"
                  style={{ color: col.highlight ? '#0B63B8' : '#1A1429' }}
                >
                  {col.value}
                </p>
                <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] mt-1">
                  {col.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Midnight Cobalt Coding Streak Terminal */}
        <div
          className="lg:col-span-5 relative rounded-[18px] px-5 py-4 overflow-hidden text-white flex flex-col justify-between gap-3"
          style={{
            background: 'linear-gradient(135deg, #0B132B 0%, #10254F 58%, #1C1B54 100%)',
            boxShadow: '0 16px 32px -22px rgba(11,19,43,0.9)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 w-28 h-28 rounded-full blur-2xl opacity-35 bg-[#38BDF8]"
          />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#93D2FF]">
              &gt;_ Commit Streak
            </span>
            <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-[#6EE7B7] border border-white/15">
              ACTIVE
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 divide-x divide-white/15">
            <div>
              <div className="inline-flex items-center gap-1.5">
                <span className="relative inline-flex w-2 h-2">
                  <span className="orias-badge-sonar absolute inset-0 rounded-full bg-[#38BDF8]" />
                  <span className="relative w-2 h-2 rounded-full bg-[#38BDF8]" />
                </span>
                <p className="font-display text-2xl font-extrabold tabular-nums leading-tight text-white">
                  {currentStreak}
                </p>
              </div>
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-white/65 mt-1">
                Streak Saat Ini
              </p>
            </div>

            <div className="pl-4">
              <div className="inline-flex items-center gap-1.5">
                <p className="font-display text-2xl font-extrabold tabular-nums leading-tight text-[#FFD426]">
                  {bestStreak}
                </p>
                <Star4Svg size={11} color="#FFD426" />
              </div>
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-white/65 mt-1">
                Streak Terpanjang
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Auto-Curated Top 3 Highest In-Progress Modules (1%..99%) */}
      {topModules.length > 0 && (
        <div className="space-y-2.5" data-testid={`${testId}-modules`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Star4Svg size={10} color="#1E88E5" />
              <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#545A6E]">
                Progres Modul · Top {topModules.length}
              </p>
            </div>
            <span className="font-mono text-[10px] font-bold text-[#64748B]">
              {totalInProgress > topModules.length
                ? `Menampilkan ${topModules.length} tertinggi dari ${totalInProgress} modul berjalan`
                : `${totalInProgress} modul berjalan`}
            </span>
          </div>

          <div
            className={`grid grid-cols-1 gap-3 ${
              topModules.length === 1
                ? 'sm:grid-cols-1'
                : topModules.length === 2
                  ? 'sm:grid-cols-2'
                  : 'sm:grid-cols-3'
            }`}
          >
            {topModules.map((mod) => (
              <div
                key={mod.name}
                className="rounded-[15px] bg-white/95 border border-[#DCEBFA] px-3.5 py-3 space-y-2 shadow-[0_8px_20px_-18px_rgba(11,99,184,0.35)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                    {mod.name}
                  </span>
                  <span className="font-mono text-[10.5px] font-extrabold text-[#0B63B8] tabular-nums shrink-0">
                    {mod.progress}%
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-[#E8F2FC] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${mod.progress}%`,
                      background: 'linear-gradient(90deg, #0B63B8 0%, #38BDF8 65%, #7C5CFF 100%)',
                    }}
                  />
                </div>

                {mod.meta && (
                  <p className="font-mono text-[9.5px] font-bold text-[#64748B]">
                    {mod.meta}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
