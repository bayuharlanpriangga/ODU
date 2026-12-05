import { OriasProgress } from '../../../Loading/OriasProgress';
import { OriasTooltip } from '../../../Modals/OriasTooltip';
import {
  formatQuestCountdown,
  type OriasProfileQuest,
} from '../../../../lib/utils/TemplatePages/profileEcosystem';
import { Star4Svg, type AuraPalette } from '../ecosystemShared';

export interface QuestListSectionProps {
  quests: readonly OriasProfileQuest[];
  heading?: string;
  nowMs: number;
  aura: AuraPalette;
  testId: string;
}

/**
 * QuestListSection — Active ecosystem quests with progress bars,
 * live countdown badges, and +EXP reward chips.
 */
export function QuestListSection({
  quests,
  heading = 'Quest Aktif',
  nowMs,
  aura,
  testId,
}: QuestListSectionProps) {
  if (quests.length === 0) return null;

  return (
    <div className="space-y-2.5" data-testid={`${testId}-active-quests`}>
      <div className="flex items-center gap-2">
        <Star4Svg size={10} color={aura.primary} />
        <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#545A6E]">
          {heading}
        </p>
      </div>

      <div className={`grid gap-3 ${quests.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {quests.map((quest) => {
          const countdown = formatQuestCountdown(quest.expiresAt, nowMs);
          return (
            <div
              key={quest.id}
              className="relative rounded-[16px] bg-white/95 border border-[#E2EAF7] pl-5 pr-4 py-3.5 space-y-2.5 overflow-hidden shadow-[0_10px_24px_-22px_rgba(26,20,41,0.4)]"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-2.5 bottom-2.5 w-[3.5px] rounded-r-full"
                style={{ background: aura.barGradient }}
              />
              <div className="flex items-start justify-between gap-2">
                <p className="font-display text-xs font-extrabold text-[#1A1429] leading-snug">
                  {quest.title}
                </p>
                {quest.meta && (
                  <span
                    className="font-mono text-[10.5px] font-extrabold shrink-0"
                    style={{ color: aura.leadText }}
                  >
                    {quest.meta}
                  </span>
                )}
              </div>
              <OriasTooltip placement="top" fullWidth content={`${quest.progress}%`}>
                <OriasProgress value={quest.progress} size="sm" tone="prism" showValue={false} />
              </OriasTooltip>
              {(countdown || quest.rewardExp) && (
                <div className="flex items-center justify-between gap-2 pt-0.5 font-mono text-[10px] font-bold">
                  {countdown ? <span className="text-[#64748B]">{countdown}</span> : <span />}
                  {quest.rewardExp ? (
                    <span
                      className="px-2 py-0.5 rounded-full bg-[#F5F2FF] border border-[#E3DCFA]"
                      style={{ color: aura.leadText }}
                    >
                      +{quest.rewardExp} EXP
                    </span>
                  ) : null}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
