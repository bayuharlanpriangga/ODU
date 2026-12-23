import { useMemo, useState } from 'react';
import {
  getBaziSymbolById,
  type OriasBaziElement,
  type OriasBaziId,
} from '../../../../lib/catalogs/Metaphysics/bazi';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBaziArtwork } from '../OriasBaziArtwork';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import {
  BAZI_CARD_SHELL,
  BAZI_WU_XING_TONES,
  BaziSparkle,
  useBaziInspectProps,
} from './shared';

export type OriasBaziInteractionNature = 'harmonious' | 'challenging';

export interface OriasBaziInteractionRow {
  id: string;
  symbolA: OriasBaziId;
  pillarA: string;
  symbolB: OriasBaziId;
  pillarB: string;
  /** Interaction type label (e.g. `'Six Harmony'`, `'Clash'`, `'Three Harmony'`, `'Punishment'`) */
  typeLabel: string;
  /** Chinese interaction term (e.g. `'六合'`, `'相冲'`, `'相刑'`) */
  hanzi: string;
  nature: OriasBaziInteractionNature;
  /** Optional transformed element result */
  resultElement?: OriasBaziElement;
  /** Short readable explanation */
  summary: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasBaziInteractionsBoardProps {
  title?: string;
  interactions: readonly OriasBaziInteractionRow[];
  filterable?: boolean;
  className?: string;
  testId?: string;
}

type InteractionFilter = 'all' | OriasBaziInteractionNature;

function InteractionBridgeCard({ row }: { row: OriasBaziInteractionRow }) {
  const symA = getBaziSymbolById(row.symbolA);
  const symB = getBaziSymbolById(row.symbolB);
  const isHarm = row.nature === 'harmonious';
  const resultTone = row.resultElement ? BAZI_WU_XING_TONES[row.resultElement] : null;

  const item: OriasInterpretationItem = row.interpretation ?? {
    id: `bazi-inter-${row.id}`,
    eyebrow: `Interaksi Pilar · ${row.hanzi} ${row.typeLabel}`,
    badge: `${row.pillarA} ↔ ${row.pillarB}`,
    title: `${symA?.pinyin ?? row.symbolA} (${symA?.hanzi ?? ''}) ${row.hanzi} ${symB?.pinyin ?? row.symbolB} (${symB?.hanzi ?? ''})`,
    subtitle: `${row.typeLabel}${resultTone ? ` → ${resultTone.label} ${resultTone.hanzi}` : ''}`,
    tone: 'prism',
    icon: <OriasBaziArtwork symbol={row.symbolA} size={48} showAura={false} animated={false} />,
    keywords: [row.typeLabel, row.pillarA, row.pillarB],
    summary: row.summary,
  };

  const { inspecting, props: inspectProps } = useBaziInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`bazi-interaction-${row.id}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white p-4 transition-all duration-150 space-y-3 ${
        inspecting ? 'cursor-pointer' : 'border-[#E6DFFA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: isHarm
                ? 'linear-gradient(155deg, #FFFFFF 0%, #F4FDF9 100%)'
                : 'linear-gradient(155deg, #FFFFFF 0%, #FFF6F9 100%)',
              boxShadow: BAZI_CARD_SHELL.subCardShadow,
            }
      }
    >
      {/* Top Bridge: Symbol A ── Interaction Knot Pill ── Symbol B */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <OriasBaziArtwork
            symbol={row.symbolA}
            size={40}
            showAura={false}
            showSparkles={false}
            animated={false}
          />
          <div className="min-w-0">
            <p
              translate="no"
              className="notranslate font-display text-xs sm:text-[13px] font-extrabold text-[#1A1429] truncate"
            >
              {symA?.pinyin} {symA?.hanzi}
            </p>
            <p className="font-mono text-[9.5px] font-bold text-[#6E678A] truncate">
              {row.pillarA}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            aria-hidden="true"
            className="hidden sm:block w-3.5 border-t-2 border-dashed"
            style={{ borderColor: isHarm ? '#34D399' : '#FB7185' }}
          />
          <span
            translate="no"
            className={`notranslate inline-flex items-center gap-1 rounded-full border-[1.5px] px-2.5 py-1 font-mono text-[10px] font-extrabold shadow-[0_2px_0_rgba(218,208,246,0.65)] ${
              isHarm
                ? 'border-[#A7E6CE] bg-[#EFFDF7] text-[#047857]'
                : 'border-[#F7C2D2] bg-[#FFF2F6] text-[#BE123C]'
            }`}
          >
            <span>{row.hanzi}</span>
            <span>{row.typeLabel}</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block w-3.5 border-t-2 border-dashed"
            style={{ borderColor: isHarm ? '#34D399' : '#FB7185' }}
          />
        </div>

        <div className="flex items-center justify-end gap-2 min-w-0">
          <div className="min-w-0 text-right">
            <p
              translate="no"
              className="notranslate font-display text-xs sm:text-[13px] font-extrabold text-[#1A1429] truncate"
            >
              {symB?.pinyin} {symB?.hanzi}
            </p>
            <p className="font-mono text-[9.5px] font-bold text-[#6E678A] truncate">
              {row.pillarB}
            </p>
          </div>
          <OriasBaziArtwork
            symbol={row.symbolB}
            size={40}
            showAura={false}
            showSparkles={false}
            animated={false}
          />
        </div>
      </div>

      {/* Bottom Explanation & Resulting Element */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFEAF9]">
        <p className="text-[11.5px] text-[#4C5268] flex-1 min-w-[160px] leading-relaxed">
          {row.summary}
        </p>
        {resultTone && (
          <span
            translate="no"
            className="notranslate shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-extrabold"
            style={{
              background: resultTone.softBg,
              borderColor: resultTone.border,
              color: resultTone.deep,
            }}
          >
            → {resultTone.hanzi} {resultTone.label}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * OriasBaziInteractionsBoard — Playful Silk-Knot & Pillar Interaction Bridge Board
 * Visualizes BaZi Combines, Clashes, Harms, and Punishments as tactile dual-symbol bridges
 * with Chinese endless-knot decorations and Magic Inspection support.
 */
export function OriasBaziInteractionsBoard({
  title = 'Interaksi Pilar (合冲刑害)',
  interactions,
  filterable = true,
  className = '',
  testId = 'orias-bazi-interactions-board',
}: OriasBaziInteractionsBoardProps) {
  const [filter, setFilter] = useState<InteractionFilter>('all');

  const visible = useMemo(() => {
    if (filter === 'all') return interactions;
    return interactions.filter((row) => row.nature === filter);
  }, [interactions, filter]);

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
        {/* Unique Thematic Backdrop: Traditional Chinese Silk Endless-Knot (盘长结) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 560 88"
            fill="none"
            className="absolute top-0 left-0 h-[82px] w-full opacity-80 hidden md:block"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Playful Geometric Endless Silk Knot Charm */}
            <g transform="translate(274 14)">
              <rect
                x="6"
                y="6"
                width="26"
                height="26"
                rx="6"
                transform="rotate(45 19 19)"
                fill="#FFF0F5"
                stroke="#E11D48"
                strokeWidth="2"
              />
              <rect
                x="11"
                y="11"
                width="16"
                height="16"
                rx="3"
                transform="rotate(45 19 19)"
                fill="none"
                stroke="#F4729B"
                strokeWidth="1.6"
              />
              <line x1="19" y1="38" x2="19" y2="54" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="19" cy="40" r="3" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
            </g>
            <BaziSparkle cx={250} cy={28} r={4.2} />
            <BaziSparkle cx={326} cy={26} r={4} fill="#34D399" stroke="#059669" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span className="rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#5227CC]">
              {visible.length}
            </span>
          </div>

          {filterable && (
            <div className="self-start sm:self-auto">
              <OriasTabs<InteractionFilter>
                ariaLabel="Filter jenis interaksi BaZi"
                value={filter}
                onChange={(next) => setFilter(next)}
                track="none"
                size="xs"
                tabs={[
                  { id: 'all', label: 'All' },
                  { id: 'harmonious', label: 'Harmonis' },
                  { id: 'challenging', label: 'Dinamis' },
                ]}
              />
            </div>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {visible.map((row) => (
            <InteractionBridgeCard key={row.id} row={row} />
          ))}
        </div>
      </div>
    </section>
  );
}
