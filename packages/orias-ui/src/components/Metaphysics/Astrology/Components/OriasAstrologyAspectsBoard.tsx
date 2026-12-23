import { useMemo, useState } from 'react';
import {
  getAstrologyIconById,
  type OriasAstrologyPlanetId,
} from '../../../../lib/catalogs/Metaphysics/astrology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import { OriasAstrologyIcon } from '../Icons/OriasAstrologyIcon';
import {
  ASTROLOGY_CARD_SHELL,
  AstrologyClayIconBox,
  AstrologySparkle,
  useAstrologyInspectProps,
} from './shared';

export type OriasAstrologyAspectKind =
  | 'conjunction'
  | 'sextile'
  | 'square'
  | 'trine'
  | 'opposition';

export type OriasAstrologyAspectPhase = 'Applying' | 'Separating';

export interface OriasAstrologyAspectRow {
  id: string;
  bodyA: OriasAstrologyPlanetId | 'ascendant' | 'midheaven';
  bodyALabel?: string;
  bodyB: OriasAstrologyPlanetId | 'ascendant' | 'midheaven';
  bodyBLabel?: string;
  aspect: OriasAstrologyAspectKind;
  /** Exact angular separation (e.g. `"60.14°"`) */
  angle: string;
  /** Orb in degrees (lower = tighter/stronger aspect, e.g. `0.14`) */
  orb: number;
  phase?: OriasAstrologyAspectPhase;
  /** Optional Magic Inspection payload for OriasInterpretationProvider */
  interpretation?: OriasInterpretationItem;
}

export interface OriasAstrologyAspectsBoardProps {
  title?: string;
  aspects: readonly OriasAstrologyAspectRow[];
  /** Max orb reference used to compute tightness bar fill (default `6`) */
  maxOrb?: number;
  filterable?: boolean;
  className?: string;
  testId?: string;
}

type AspectFilter = 'all' | 'harmonious' | 'challenging';

const ASPECT_META: Record<
  OriasAstrologyAspectKind,
  {
    label: string;
    symbol: string;
    nature: 'harmonious' | 'challenging';
    pillBg: string;
    pillBorder: string;
    pillText: string;
    barGrad: string;
    lineStroke: string;
  }
> = {
  conjunction: {
    label: 'Conjunction',
    symbol: '☌',
    nature: 'harmonious',
    pillBg: '#F6F2FF',
    pillBorder: '#D4C4FA',
    pillText: '#5227CC',
    barGrad: 'linear-gradient(90deg, #5227CC 0%, #8B5CF6 100%)',
    lineStroke: '#A78BFA',
  },
  sextile: {
    label: 'Sextile',
    symbol: '⚹',
    nature: 'harmonious',
    pillBg: '#EFF8FF',
    pillBorder: '#B7DDFC',
    pillText: '#0A549E',
    barGrad: 'linear-gradient(90deg, #2563EB 0%, #49A6F2 100%)',
    lineStroke: '#60B8FA',
  },
  trine: {
    label: 'Trine',
    symbol: '△',
    nature: 'harmonious',
    pillBg: '#EFFDF7',
    pillBorder: '#AEEAD2',
    pillText: '#047857',
    barGrad: 'linear-gradient(90deg, #059669 0%, #34D399 100%)',
    lineStroke: '#34D399',
  },
  square: {
    label: 'Square',
    symbol: '□',
    nature: 'challenging',
    pillBg: '#FFF2F6',
    pillBorder: '#F7C2D2',
    pillText: '#BE123C',
    barGrad: 'linear-gradient(90deg, #E11D48 0%, #FB7185 100%)',
    lineStroke: '#FB7185',
  },
  opposition: {
    label: 'Opposition',
    symbol: '☍',
    nature: 'challenging',
    pillBg: '#FFF7ED',
    pillBorder: '#F7CFA1',
    pillText: '#B45309',
    barGrad: 'linear-gradient(90deg, #D97706 0%, #FBBF24 100%)',
    lineStroke: '#F59E0B',
  },
};

function renderBodyVisual(body: OriasAstrologyAspectRow['bodyA']) {
  if (body === 'ascendant') {
    return (
      <span
        translate="no"
        className="notranslate font-mono text-[10.5px] font-black tracking-tight text-[#5227CC]"
      >
        ASC
      </span>
    );
  }
  if (body === 'midheaven') {
    return (
      <span
        translate="no"
        className="notranslate font-mono text-[10.5px] font-black tracking-tight text-[#5227CC]"
      >
        MC
      </span>
    );
  }
  return <OriasAstrologyIcon id={body} size={18} active showSpark={false} />;
}

function resolveBodyName(
  body: OriasAstrologyAspectRow['bodyA'],
  override?: string,
): string {
  if (override) return override;
  if (body === 'ascendant') return 'Ascendant';
  if (body === 'midheaven') return 'Midheaven';
  return getAstrologyIconById(body)?.name ?? body;
}

function buildFallbackAspectItem(row: OriasAstrologyAspectRow): OriasInterpretationItem {
  const meta = ASPECT_META[row.aspect];
  const nameA = resolveBodyName(row.bodyA, row.bodyALabel);
  const nameB = resolveBodyName(row.bodyB, row.bodyBLabel);
  return {
    id: `aspect-${row.id}`,
    eyebrow: `Major Aspect · ${meta.label}`,
    badge: `Orb ${row.orb}°`,
    title: `${nameA} ${meta.label} ${nameB}`,
    subtitle: `${row.angle}${row.phase ? ` · ${row.phase}` : ''} · ${meta.nature === 'harmonious' ? 'Harmonis' : 'Dinamis'}`,
    tone: 'prism',
    icon: (
      <span className="inline-flex items-center gap-0.5">
        {renderBodyVisual(row.bodyA)}
        <span className="font-mono text-xs font-extrabold" style={{ color: meta.pillText }}>
          {meta.symbol}
        </span>
        {renderBodyVisual(row.bodyB)}
      </span>
    ),
    keywords: [nameA, meta.label, nameB],
    summary: `Aspek ${meta.label} (${row.angle}, Orb ${row.orb}°) menghubungkan energi ${nameA} dan ${nameB} secara ${meta.nature === 'harmonious' ? 'selaras dan saling mendukung' : 'dinamis untuk memicu pertumbuhan'}.`,
  };
}

function AspectBridgeCard({
  row,
  maxOrb,
}: {
  row: OriasAstrologyAspectRow;
  maxOrb: number;
}) {
  const meta = ASPECT_META[row.aspect];
  const resolvedItem = row.interpretation ?? buildFallbackAspectItem(row);
  const { inspecting, props: inspectProps } = useAstrologyInspectProps(resolvedItem);
  const tightnessPct = Math.round(
    Math.max(12, Math.min(100, (1 - row.orb / Math.max(1, maxOrb)) * 100)),
  );
  const nameA = resolveBodyName(row.bodyA, row.bodyALabel);
  const nameB = resolveBodyName(row.bodyB, row.bodyBLabel);

  return (
    <div
      {...inspectProps}
      data-testid={`astrology-aspect-card-${row.id}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white p-3.5 transition-all duration-150 space-y-3 ${
        inspecting ? 'cursor-pointer' : 'border-[#E7E0FA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 100%)',
              boxShadow: ASTROLOGY_CARD_SHELL.subCardShadow,
            }
      }
    >
      {/* Top Bridge: Body A ── Aspect Pill ── Body B */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        {/* Body A */}
        <div className="flex items-center gap-2 min-w-0">
          <AstrologyClayIconBox sizeClass="w-9 h-9 rounded-[12px]">
            {renderBodyVisual(row.bodyA)}
          </AstrologyClayIconBox>
          <span
            translate="no"
            className="notranslate font-display text-xs sm:text-[13px] font-extrabold text-[#1A1429] truncate"
          >
            {nameA}
          </span>
        </div>

        {/* Center Tactile Aspect Medallion */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            aria-hidden="true"
            className="hidden sm:block w-4 border-t-2 border-dashed"
            style={{ borderColor: meta.lineStroke }}
          />
          <span
            translate="no"
            className="notranslate inline-flex items-center gap-1 rounded-full border-[1.5px] px-2.5 py-1 font-mono text-[10.5px] font-extrabold shadow-[0_2px_0_rgba(218,208,246,0.65)]"
            style={{
              background: meta.pillBg,
              borderColor: meta.pillBorder,
              color: meta.pillText,
            }}
          >
            <span className="text-xs leading-none">{meta.symbol}</span>
            <span>{meta.label}</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block w-4 border-t-2 border-dashed"
            style={{ borderColor: meta.lineStroke }}
          />
        </div>

        {/* Body B */}
        <div className="flex items-center justify-end gap-2 min-w-0">
          <span
            translate="no"
            className="notranslate font-display text-xs sm:text-[13px] font-extrabold text-[#1A1429] truncate text-right"
          >
            {nameB}
          </span>
          <AstrologyClayIconBox sizeClass="w-9 h-9 rounded-[12px]">
            {renderBodyVisual(row.bodyB)}
          </AstrologyClayIconBox>
        </div>
      </div>

      {/* Bottom Telemetry: Orb Tightness Candy Bar + Angle + Phase */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFEAF9]">
        <div className="flex items-center gap-2 flex-1 min-w-[140px]">
          <span
            translate="no"
            className="notranslate font-mono text-[10px] font-bold text-[#6E678A] shrink-0"
          >
            Orb {row.orb}°
          </span>
          <div className="h-2 flex-1 max-w-[130px] rounded-full bg-[#F2EEFC] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${tightnessPct}%`,
                background: meta.barGrad,
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            translate="no"
            className="notranslate rounded-full border border-[#E7E2F7] bg-white px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[#4E546B]"
          >
            {row.angle}
          </span>
          {row.phase && (
            <span
              translate="no"
              className={`notranslate rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${
                row.phase === 'Applying'
                  ? 'border-[#D7C9FA] bg-[#F5F0FF] text-[#5227CC]'
                  : 'border-[#E7E2F7] bg-[#FAFBFD] text-[#6E678A]'
              }`}
            >
              {row.phase}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * OriasAstrologyAspectsBoard — Playful Planet-to-Planet Celestial Energy Bridge Board
 * Replaces dense aspect tables with tactile bridge cards featuring aspect emblems,
 * orb-tightness candy meters, Harmonious/Challenging filters, and full Magic Inspection support.
 */
export function OriasAstrologyAspectsBoard({
  title = 'Major Aspects',
  aspects,
  maxOrb = 6,
  filterable = true,
  className = '',
  testId = 'orias-astrology-aspects-board',
}: OriasAstrologyAspectsBoardProps) {
  const [filter, setFilter] = useState<AspectFilter>('all');

  const visibleAspects = useMemo(() => {
    if (filter === 'all') return aspects;
    return aspects.filter((a) => ASPECT_META[a.aspect].nature === filter);
  }, [aspects, filter]);

  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ASTROLOGY_CARD_SHELL.rim,
        boxShadow: ASTROLOGY_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-4 text-[#1A1429]"
        style={{ background: ASTROLOGY_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Sacred Aspect Geometry Constellation (Trine △ · Sextile ⚹ · Square □) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 540 84"
            fill="none"
            className="absolute top-0 left-0 h-[84px] w-full opacity-80 hidden md:block"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Pastel Trine Triangle (△) */}
            <polygon
              points="214,12 240,56 188,56"
              fill="#EFFDF7"
              fillOpacity="0.65"
              stroke="#34C08A"
              strokeWidth="1.35"
              strokeDasharray="3.5 4"
              strokeLinejoin="round"
            />
            <circle cx="214" cy="12" r="3.2" fill="#34D399" />
            <circle cx="240" cy="56" r="2.8" fill="#60B8FA" />
            <circle cx="188" cy="56" r="2.8" fill="#A78BFA" />

            {/* Soft Square Diamond (□) connected to Trine */}
            <line x1="240" y1="56" x2="282" y2="34" stroke="#D4C5FA" strokeWidth="1.2" strokeDasharray="3 4" />
            <rect
              x="282"
              y="18"
              width="28"
              height="28"
              rx="4"
              transform="rotate(45 296 32)"
              fill="#FFF2F6"
              fillOpacity="0.68"
              stroke="#F4729B"
              strokeWidth="1.35"
              strokeDasharray="3 4"
            />
            <AstrologySparkle cx={296} cy={32} r={4.2} />

            {/* Sky-Blue Sextile Star (⚹) */}
            <line x1="316" y1="32" x2="348" y2="26" stroke="#B7DDFC" strokeWidth="1.2" strokeDasharray="3 4" />
            <g transform="translate(348 12)">
              <line x1="14" y1="2" x2="14" y2="26" stroke="#49A6F2" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="3.6" y1="8" x2="24.4" y2="20" stroke="#49A6F2" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="24.4" y1="8" x2="3.6" y2="20" stroke="#49A6F2" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="14" cy="14" r="3.4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.25" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span className="rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#5227CC]">
              {visibleAspects.length}
            </span>
          </div>

          {filterable && (
            <div translate="no" className="notranslate self-start sm:self-auto">
              <OriasTabs<AspectFilter>
                ariaLabel="Filter jenis aspek"
                value={filter}
                onChange={(next) => setFilter(next)}
                track="none"
                size="xs"
                tabs={[
                  { id: 'all', label: 'All' },
                  { id: 'harmonious', label: 'Harmonious' },
                  { id: 'challenging', label: 'Challenging' },
                ]}
              />
            </div>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {visibleAspects.map((row) => (
            <AspectBridgeCard key={row.id} row={row} maxOrb={maxOrb} />
          ))}
        </div>
      </div>
    </section>
  );
}
