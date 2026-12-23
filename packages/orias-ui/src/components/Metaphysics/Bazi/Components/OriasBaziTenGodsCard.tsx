import { useMemo, useState } from 'react';
import type { OriasBaziElement } from '../../../../lib/catalogs/Metaphysics/bazi';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import {
  BAZI_CARD_SHELL,
  BAZI_WU_XING_TONES,
  BaziHankoSeal,
  BaziSparkle,
  BaziTaijiCharm,
  useBaziInspectProps,
} from './shared';

export type OriasBaziTenGodGroupKey =
  | 'resource'
  | 'output'
  | 'power'
  | 'wealth'
  | 'companion';

export interface OriasBaziTenGodEntry {
  id: string;
  /** 2-character Chinese seal (e.g. `'偏印'`, `'伤官'`, `'七杀'`) */
  hanzi: string;
  /** English/display name (e.g. `'Indirect Resource'`, `'Hurting Officer'`) */
  name: string;
  /** Short archetype motto (e.g. `'Intuisi & Pengetahuan Unik'`) */
  motto: string;
  /** One of the 5 Ten God Houses */
  group: OriasBaziTenGodGroupKey;
  /** Mapped Wu Xing element for Color Bridge sync */
  element: OriasBaziElement;
  /** Yin/Yang polarity relative to Day Master */
  polarity: 'Direct' | 'Indirect';
  /** Strength percentage 0–100 */
  percent: number;
  /** Pillars where this Ten God appears (e.g. `['Bulan', 'Hari', 'Jam']`) */
  pillars?: readonly string[];
  interpretation?: OriasInterpretationItem;
}

export interface OriasBaziTenGodsCardProps {
  title?: string;
  gods: readonly OriasBaziTenGodEntry[];
  /** Default view mode (`'groups'` = 5-House Yin/Yang Seal Matrix, `'top'` = Ranked Seals) */
  defaultView?: 'groups' | 'top';
  className?: string;
  testId?: string;
}

type TenGodView = 'groups' | 'top';

const GROUP_META: Record<
  OriasBaziTenGodGroupKey,
  { label: string; hanzi: string; subtitle: string }
> = {
  resource: { label: 'Resource', hanzi: '印星', subtitle: 'Ilmu · Dukungan · Intuisi' },
  output: { label: 'Output', hanzi: '食伤', subtitle: 'Ekspresi · Karya · Inovasi' },
  power: { label: 'Power', hanzi: '官杀', subtitle: 'Otoritas · Disiplin · Ambisi' },
  wealth: { label: 'Wealth', hanzi: '财星', subtitle: 'Nilai · Aset · Hasil Nyata' },
  companion: { label: 'Companion', hanzi: '比劫', subtitle: 'Rekan · Kemandirian · Jaringan' },
};

const GROUP_ORDER: readonly OriasBaziTenGodGroupKey[] = [
  'resource',
  'output',
  'power',
  'wealth',
  'companion',
];

function RadialScoreBadge({ percent, color }: { percent: number; color: string }) {
  const circ = 113.1;
  const dash = ((Math.min(100, Math.max(0, percent)) / 100) * circ).toFixed(1);
  return (
    <div className="relative shrink-0 flex items-center justify-center w-11 h-11">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="18" fill="none" stroke="#EFEAF9" strokeWidth="4" />
        <circle
          cx="22"
          cy="22"
          r="18"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          transform="rotate(-90 22 22)"
        />
      </svg>
      <span
        translate="no"
        className="notranslate absolute font-mono text-[10.5px] font-black tabular-nums text-[#1A1429]"
      >
        {percent}%
      </span>
    </div>
  );
}

function TenGodSealTile({
  entry,
  compact = false,
}: {
  entry: OriasBaziTenGodEntry;
  compact?: boolean;
}) {
  const tone = BAZI_WU_XING_TONES[entry.element];
  const isZero = entry.percent <= 0;

  const item: OriasInterpretationItem = entry.interpretation ?? {
    id: `bazi-tengod-${entry.id}`,
    eyebrow: `Ten Gods · ${GROUP_META[entry.group].label} (${entry.polarity})`,
    badge: `${entry.hanzi} · ${entry.percent}%`,
    title: `${entry.hanzi} ${entry.name}`,
    subtitle: `${entry.motto}${entry.pillars?.length ? ` · ${entry.pillars.join(', ')}` : ''}`,
    tone: 'prism',
    icon: <BaziHankoSeal hanzi={entry.hanzi} element={entry.element} sizeClass="w-12 h-12 rounded-[12px] text-sm" />,
    keywords: [entry.name, GROUP_META[entry.group].label, `${entry.percent}%`],
    summary: `${entry.hanzi} (${entry.name}) membawa karakter ${entry.motto.toLowerCase()} dengan bobot ${entry.percent}% di dalam peta BaZi ini.`,
  };

  const { inspecting, props: inspectProps } = useBaziInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`bazi-tengod-${entry.id}`}
      className={`relative rounded-[16px] border-[1.5px] bg-white ${
        compact ? 'p-3' : 'p-3.5'
      } flex items-center justify-between gap-3 transition-all duration-150 ${
        inspecting ? 'cursor-pointer' : isZero ? 'opacity-65 border-[#EDE8FA]' : 'border-[#E6DFFA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: isZero
                ? '#FAF9FE'
                : `linear-gradient(155deg, #FFFFFF 0%, ${tone.softBg} 100%)`,
              boxShadow: isZero ? undefined : BAZI_CARD_SHELL.subCardShadow,
            }
      }
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <BaziHankoSeal
          hanzi={entry.hanzi}
          element={entry.element}
          sizeClass={compact ? 'w-10 h-10 rounded-[11px] text-xs' : 'w-11 h-11 rounded-[12px] text-xs'}
        />
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              translate="no"
              className="notranslate font-display text-xs sm:text-[13px] font-extrabold text-[#1A1429] truncate"
            >
              {entry.name}
            </span>
            <span
              translate="no"
              className="notranslate rounded-full border border-[#E5DCFA] bg-white px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-[#6E678A]"
            >
              {entry.polarity}
            </span>
          </div>
          <p className="text-[11px] text-[#545A6E] line-clamp-1">{entry.motto}</p>
          {entry.pillars && entry.pillars.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {entry.pillars.map((pl) => (
                <span
                  key={pl}
                  className="rounded-full border border-[#E6DFFA] bg-white px-2 py-0.5 font-mono text-[9px] font-bold text-[#5227CC]"
                >
                  {pl}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <RadialScoreBadge percent={entry.percent} color={tone.stroke} />
    </div>
  );
}

/**
 * OriasBaziTenGodsCard — Reinvented Imperial 5-House Yin/Yang Seal Matrix & Ranked Hanko Seals
 * Replaces flat horizontal bars with 5 element-bridged House Pavilions pairing Direct & Indirect
 * Ten Gods side-by-side with carved 3D Hanzi Hanko seals and circular radial score rings.
 */
export function OriasBaziTenGodsCard({
  title = 'Ten Gods (十神)',
  gods,
  defaultView = 'groups',
  className = '',
  testId = 'orias-bazi-ten-gods-card',
}: OriasBaziTenGodsCardProps) {
  const [view, setView] = useState<TenGodView>(defaultView);

  const groupedHouses = useMemo(() => {
    return GROUP_ORDER.map((groupKey) => {
      const members = gods.filter((g) => g.group === groupKey);
      const total = members.reduce((sum, g) => sum + g.percent, 0);
      const element: OriasBaziElement = members[0]?.element ?? 'metal';
      return {
        groupKey,
        meta: GROUP_META[groupKey],
        element,
        total,
        members,
      };
    })
      .filter((h) => h.members.length > 0)
      .sort((a, b) => b.total - a.total);
  }, [gods]);

  const rankedGods = useMemo(
    () => [...gods].filter((g) => g.percent > 0).sort((a, b) => b.percent - a.percent),
    [gods],
  );

  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: BAZI_CARD_SHELL.rim,
        boxShadow: BAZI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-4 text-[#1A1429]"
        style={{ background: BAZI_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Imperial Golden Folding Fan Ribs & Yin-Yang Taiji Gem */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 560 90"
            fill="none"
            className="absolute top-0 left-0 h-[84px] w-full opacity-75 hidden md:block"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Pastel Folding Fan Ribs */}
            <g transform="translate(230 8)">
              <path d="M 10 58 A 62 62 0 0 1 114 58 L 62 72 Z" fill="#FFF8E1" stroke="#E9CA68" strokeWidth="1.4" opacity="0.7" />
              <line x1="62" y1="72" x2="28" y2="24" stroke="#E9CA68" strokeWidth="1.1" />
              <line x1="62" y1="72" x2="62" y2="10" stroke="#E9CA68" strokeWidth="1.1" />
              <line x1="62" y1="72" x2="96" y2="24" stroke="#E9CA68" strokeWidth="1.1" />
            </g>
            <BaziTaijiCharm x={362} y={14} scale={0.85} />
            <BaziSparkle cx={216} cy={22} r={4.2} />
          </svg>
        </div>

        {/* Header + OriasTabs Switch (5 Grup | Tertinggi) */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span
              translate="no"
              className="notranslate rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]"
            >
              5 Houses · 10 Seals
            </span>
          </div>

          <div className="self-start sm:self-auto">
            <OriasTabs<TenGodView>
              ariaLabel="Mode tampilan Ten Gods"
              value={view}
              onChange={(next) => setView(next)}
              track="none"
              size="xs"
              tabs={[
                { id: 'groups', label: '5 Grup' },
                { id: 'top', label: 'Tertinggi' },
              ]}
            />
          </div>
        </div>

        {view === 'groups' ? (
          /* 5 Imperial House Pavilions (Yin/Yang Direct vs Indirect Pairs) */
          <div className="relative z-10 space-y-3.5">
            {groupedHouses.map((house) => {
              const tone = BAZI_WU_XING_TONES[house.element];
              return (
                <div
                  key={house.groupKey}
                  className="rounded-[20px] border-[1.5px] bg-white/95 p-3.5 sm:p-4 space-y-3"
                  style={{
                    borderColor: tone.border,
                    boxShadow: BAZI_CARD_SHELL.subCardShadow,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        translate="no"
                        className="notranslate rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold"
                        style={{
                          background: tone.softBg,
                          borderColor: tone.border,
                          color: tone.deep,
                        }}
                      >
                        {tone.hanzi} {house.meta.label} · {house.meta.hanzi}
                      </span>
                      <span className="text-[11px] font-medium text-[#646B82]">
                        {house.meta.subtitle}
                      </span>
                    </div>

                    <span
                      translate="no"
                      className="notranslate rounded-full bg-[#F6F2FF] border border-[#E2D8FA] px-2.5 py-0.5 font-mono text-xs font-black tabular-nums text-[#5227CC]"
                    >
                      {house.total}%
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {house.members.map((g) => (
                      <TenGodSealTile key={g.id} entry={g} compact />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Ranked Top Imperial Seal Cards */
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3">
            {rankedGods.map((g) => (
              <TenGodSealTile key={g.id} entry={g} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
