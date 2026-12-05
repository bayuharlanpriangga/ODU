import type { OriasProfileCadenceStat } from '../../../../lib/utils/TemplatePages/profileEcosystem';
import {
  Star4Svg,
  type OriasProfileEcosystemMetric,
} from '../ecosystemShared';

const CADENCE_ACCENTS = [
  {
    beam: 'linear-gradient(90deg, #5227CC, #8B5CF6)',
    label: '#5227CC',
    chipBg: '#F4F0FF',
    chipBorder: '#DFD6FA',
    chipText: '#5227CC',
  },
  {
    beam: 'linear-gradient(90deg, #0B63B8, #49A6F2)',
    label: '#0B63B8',
    chipBg: '#EDF7FF',
    chipBorder: '#C7E6FF',
    chipText: '#0B63B8',
  },
  {
    beam: 'linear-gradient(90deg, #D97706, #FFD426)',
    label: '#B45309',
    chipBg: '#FFFBEB',
    chipBorder: '#FDE68A',
    chipText: '#B45309',
  },
] as const;

export interface HabitTrackerCardProps {
  cadenceStats: readonly OriasProfileCadenceStat[];
  metrics?: readonly OriasProfileEcosystemMetric[];
}

/**
 * HabitTrackerCard — Daily / Weekly / Monthly cadence streak cards
 * paired with a dark summary metrics strip.
 */
export function HabitTrackerCard({ cadenceStats, metrics }: HabitTrackerCardProps) {
  if (cadenceStats.length === 0) return null;

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {cadenceStats.map((cadence, idx) => {
          const ca = CADENCE_ACCENTS[idx % CADENCE_ACCENTS.length];
          return (
            <div
              key={cadence.period}
              className="relative rounded-[18px] bg-white/90 border border-[#E4ECF8] overflow-hidden p-4 space-y-3 shadow-[0_12px_28px_-22px_rgba(26,20,41,0.35)]"
            >
              <span
                aria-hidden="true"
                className="block absolute top-0 left-0 right-0 h-[3px]"
                style={{ background: ca.beam }}
              />
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span
                  className="font-mono text-[11px] font-extrabold uppercase tracking-wider"
                  style={{ color: ca.label }}
                >
                  {cadence.period}
                </span>
                <span
                  className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border"
                  style={{
                    backgroundColor: ca.chipBg,
                    borderColor: ca.chipBorder,
                    color: ca.chipText,
                  }}
                >
                  {cadence.totalList} Habit
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#EFF3FA]">
                <div>
                  <p className="font-display text-xl font-extrabold text-[#1A1429] tabular-nums leading-none">
                    {cadence.currentStreak}
                  </p>
                  <p className="font-mono text-[9.5px] font-bold uppercase text-[#64748B] mt-1.5">
                    Streak Kini
                  </p>
                </div>
                <div className="pl-2 border-l border-[#EFF3FA]">
                  <div className="inline-flex items-center gap-1">
                    <p className="font-display text-xl font-extrabold text-[#D97706] tabular-nums leading-none">
                      {cadence.bestStreak}
                    </p>
                    <Star4Svg size={10} color="#FFD426" />
                  </div>
                  <p className="font-mono text-[9.5px] font-bold uppercase text-[#64748B] mt-1.5">
                    Rekor Tertinggi
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {metrics && metrics.length > 0 && (
        <div
          className="relative rounded-[18px] px-5 py-3.5 overflow-hidden text-white flex flex-wrap items-center justify-between gap-4"
          style={{
            background: 'linear-gradient(125deg, #16102E 0%, #241852 60%, #17274D 100%)',
            boxShadow: '0 14px 30px -20px rgba(22,16,46,0.75)',
          }}
        >
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={idx > 0 ? 'sm:pl-8 sm:border-l sm:border-white/15' : ''}
              >
                <p className="font-display text-xl font-extrabold tabular-nums leading-tight text-white">
                  {metric.value}
                </p>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/65 mt-0.5">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
          <Star4Svg size={14} color="#FFD426" className="opacity-85 shrink-0" />
        </div>
      )}
    </div>
  );
}
