import {
  formatAccountingPeriodSummary,
  type OriasProfileAccountingStats,
} from '../../../../lib/utils/TemplatePages/profileEcosystem';
import {
  Star4Svg,
  type OriasProfileEcosystemMetric,
} from '../ecosystemShared';

export interface AkuntansiCardProps {
  accounting?: OriasProfileAccountingStats;
  /** Optional fallback metrics if `accounting` structured payload is omitted */
  metrics?: readonly OriasProfileEcosystemMetric[];
  testId?: string;
}

const LEDGER_BAR_STYLE = {
  citrine: {
    bar: 'linear-gradient(90deg, #D97706 0%, #FFD426 100%)',
    text: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
  emerald: {
    bar: 'linear-gradient(90deg, #059669 0%, #34D399 100%)',
    text: '#047857',
    bg: '#ECFDF5',
    border: '#A7F3D0',
  },
  ice: {
    bar: 'linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)',
    text: '#0369A1',
    bg: '#F0F9FF',
    border: '#BAE6FD',
  },
} as const;

/**
 * AkuntansiCard — Bespoke Citrine-Gold Accurate-Style Double-Entry Ledger Card
 * Auto-adapts closed period labels to the account's configured period cycle
 * (monthly / quarterly / semiannual / annual / custom) while staying 100% privacy-safe.
 */
export function AkuntansiCard({
  accounting,
  metrics,
  testId = 'orias-profile-akuntansi',
}: AkuntansiCardProps) {
  const periodInfo = formatAccountingPeriodSummary(
    accounting?.closedPeriodsCount ?? 0,
    accounting?.periodCycle ?? 'monthly',
    accounting?.customPeriodUnit
  );

  const closedPeriodsValue =
    accounting?.closedPeriodsLabel ??
    (accounting?.closedPeriodsCount !== undefined
      ? periodInfo.value
      : accounting?.monthsLogged ??
        metrics?.find((m) => /periode|tutup|bulan/i.test(m.label))?.value ??
        metrics?.[0]?.value ??
        '0 Periode');

  const journalsValue =
    accounting?.journalsPosted !== undefined
      ? accounting.journalsPosted.toLocaleString('id-ID')
      : accounting?.disciplineRate ??
        metrics?.find((m) => /jurnal|disiplin/i.test(m.label))?.value ??
        metrics?.[1]?.value ??
        '0';

  const journalsLabel =
    accounting?.journalsPosted !== undefined || !accounting?.disciplineRate
      ? 'Jurnal Diposting'
      : 'Disiplin Catat';

  const questsCompleted =
    accounting !== undefined
      ? String(accounting.questsCompleted)
      : metrics?.find((m) => /quest/i.test(m.label))?.value ?? metrics?.[2]?.value ?? '0';

  const currentStreak =
    accounting?.currentStreak ??
    metrics?.find((m) => /streak.*(saat ini|kini)/i.test(m.label))?.value ??
    '0 Hari';

  const bestStreak =
    accounting?.bestStreak ??
    metrics?.find((m) => /streak.*(terpanjang|rekor|best)/i.test(m.label))?.value ??
    '0 Hari';

  const entitiesCount = accounting?.entitiesCount;
  const highlights = accounting?.highlights ?? [];

  return (
    <div className="space-y-4" data-testid={testId}>
      {/* Row 1: Accurate Double-Entry Ledger Strip + Obsidian Gold Vault Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        <div
          className="lg:col-span-7 relative rounded-[18px] border border-[#F3DFA8] overflow-hidden flex flex-col justify-between shadow-[0_12px_28px_-22px_rgba(217,119,6,0.35)]"
          style={{
            background: 'linear-gradient(155deg, #FFFFFF 0%, #FFFDF5 65%, #FFF8E1 100%)',
          }}
        >
          {/* Ledger Header Bar showing Detected Period Cycle & Managed Entities */}
          <div className="px-4 py-2 bg-[#FFF9E6] border-b border-[#F4E7C1] flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-[#D97706] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#92400E] truncate">
                Ledger · {periodInfo.cycleLabel}
              </span>
            </div>
            {typeof entitiesCount === 'number' && entitiesCount > 0 && (
              <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded-full bg-white border border-[#F3DFA8] text-[#B45309] shrink-0">
                {entitiesCount} Entitas
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#F4E7C1] flex-1">
            <div className="px-4 py-3.5 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5">
                <p className="font-display text-2xl font-extrabold text-[#B45309] tabular-nums leading-tight">
                  {closedPeriodsValue}
                </p>
                <Star4Svg size={10} color="#FFD426" />
              </div>
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#8C6A2B] mt-1">
                Periode Ditutup
              </p>
            </div>

            <div className="px-4 py-3.5 flex flex-col justify-center">
              <p className="font-display text-2xl font-extrabold text-[#047857] tabular-nums leading-tight">
                {journalsValue}
              </p>
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] mt-1">
                {journalsLabel}
              </p>
            </div>

            <div className="px-4 py-3.5 flex flex-col justify-center">
              <p className="font-display text-2xl font-extrabold text-[#1A1429] tabular-nums leading-tight">
                {questsCompleted}
              </p>
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] mt-1">
                Quest Selesai
              </p>
            </div>
          </div>
        </div>

        {/* Obsidian-Gold Vault Streak Block */}
        <div
          className="lg:col-span-5 relative rounded-[18px] px-5 py-4 overflow-hidden text-white flex flex-col justify-between gap-3"
          style={{
            background: 'linear-gradient(135deg, #1B132A 0%, #2B1D42 54%, #3D2814 100%)',
            boxShadow: '0 16px 32px -22px rgba(27,19,42,0.88)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 w-28 h-28 rounded-full blur-2xl opacity-35 bg-[#FFD426]"
          />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#FDE68A]">
              ✦ Streak Pembukuan
            </span>
            <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-[#6EE7B7] border border-white/15">
              BALANCED
            </span>
          </div>

          <div className="relative z-10 w-full grid grid-cols-2 gap-4 divide-x divide-white/15">
            <div>
              <div className="inline-flex items-center gap-1.5">
                <span className="relative inline-flex w-2 h-2">
                  <span className="orias-badge-sonar absolute inset-0 rounded-full bg-[#34D399]" />
                  <span className="relative w-2 h-2 rounded-full bg-[#34D399]" />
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

      {/* Row 2: Double-Entry Bookkeeping Integrity Indicators (100% Privacy-Safe) */}
      {highlights.length > 0 && (
        <div className="space-y-2.5" data-testid={`${testId}-integrity`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Star4Svg size={10} color="#D97706" />
              <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#545A6E]">
                Integritas Pembukuan
              </p>
            </div>
            <span className="font-mono text-[10px] font-bold text-[#64748B]">
              Double-Entry · Tanpa Nominal Publik
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {highlights.map((item) => {
              const style = LEDGER_BAR_STYLE[item.tone ?? 'citrine'];
              const pct = Math.max(0, Math.min(100, Math.round(item.ratio)));
              return (
                <div
                  key={item.label}
                  className="rounded-[15px] bg-white/95 border border-[#EFE3C2] px-3.5 py-3 space-y-2 shadow-[0_8px_20px_-18px_rgba(217,119,6,0.3)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] truncate">
                      {item.label}
                    </span>
                    <span
                      className="font-display text-xs font-extrabold px-2 py-0.5 rounded-full border tabular-nums shrink-0"
                      style={{
                        backgroundColor: style.bg,
                        borderColor: style.border,
                        color: style.text,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F5EFE0] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, background: style.bar }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
