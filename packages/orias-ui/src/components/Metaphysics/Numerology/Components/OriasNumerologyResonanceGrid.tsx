import { useMemo, useState } from 'react';
import {
  getNumerologyById,
  type OriasNumerologyId,
} from '../../../../lib/catalogs/Metaphysics/numerology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import { OriasNumerologyArtwork } from '../OriasNumerologyArtwork';
import {
  NUMEROLOGY_CARD_SHELL,
  NumerologySparkle,
  useNumerologyInspectProps,
} from './shared';

export interface OriasNumerologyResonanceEntry {
  number: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
  /** Exact percentage (0–100, e.g. `32.5`) */
  percentage: number;
  /** Number of appearances across the chart (e.g. `7`) */
  count: number;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyResonanceGridProps {
  title?: string;
  /** 9 Core Numbers (1–9) frequency & percentage distribution */
  entries: readonly OriasNumerologyResonanceEntry[];
  /** Explicit dominant number override (defaults to highest percentage entry) */
  dominantNumber?: OriasNumerologyId;
  className?: string;
  testId?: string;
}

type ResonanceFilter = 'all' | 'active' | 'missing';

function ResonanceCell({
  entry,
  isDominant,
}: {
  entry: OriasNumerologyResonanceEntry;
  isDominant: boolean;
}) {
  const meta = getNumerologyById(entry.number);
  const isMissing = entry.count === 0;
  const clamped = Math.max(0, Math.min(100, entry.percentage));
  const r = 30;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - clamped / 100);
  const ringStroke = isDominant
    ? '#5227CC'
    : meta?.palette.primary ?? '#6A3EE6';

  const item: OriasInterpretationItem = entry.interpretation ?? {
    id: `numerology-resonance-${entry.number}`,
    eyebrow: isDominant
      ? 'Resonance Matrix · Frekuensi Dominan'
      : isMissing
        ? 'Resonance Matrix · Karmic Lesson (0×)'
        : `Resonance Matrix · Angka ${entry.number}`,
    badge: `${entry.percentage.toFixed(1)}% · ${entry.count}×`,
    title: `Angka ${entry.number} — ${meta?.archetypeId ?? meta?.archetype ?? ''}`,
    subtitle: meta?.archetype ?? '',
    tone: 'prism',
    icon: (
      <OriasNumerologyArtwork
        number={entry.number}
        size={56}
        showAura={false}
        showSparkles={false}
        animated={false}
      />
    ),
    keywords: meta ? [...meta.keywords] : [`Angka ${entry.number}`],
    summary: isMissing
      ? `Angka ${entry.number} tidak muncul (0×) pada peta numerologi — menandakan Karmic Lesson yang perlu dilatih secara sadar.`
      : `Angka ${entry.number} muncul sebanyak ${entry.count} kali (${entry.percentage.toFixed(1)}%) dalam distribusi getaran numerologi.`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-resonance-cell-${entry.number}`}
      className={`relative rounded-[20px] h-full transition-all duration-150 ${
        inspecting
          ? 'cursor-pointer bg-white'
          : isMissing
            ? 'border-[1.5px] border-dashed border-[#D8CEFA] bg-[#FAF8FF]/80'
            : 'p-[1.75px]'
      }`}
      style={
        inspecting || isMissing
          ? undefined
          : {
              background: isDominant
                ? NUMEROLOGY_CARD_SHELL.rim
                : NUMEROLOGY_CARD_SHELL.softRim,
              boxShadow: isDominant
                ? NUMEROLOGY_CARD_SHELL.heroShadow
                : NUMEROLOGY_CARD_SHELL.innerShadow,
            }
      }
    >
      {isDominant && !inspecting && (
        <div className="absolute -top-3.5 right-3 z-20">
          <OriasBadge tone="citrine" size="sm" sparkle>
            Dominan
          </OriasBadge>
        </div>
      )}

      <div
        className={`relative rounded-[18.25px] h-full p-3.5 flex items-center gap-3.5 text-[#1A1429] ${
          isMissing ? 'opacity-80' : ''
        }`}
        style={
          isMissing
            ? undefined
            : {
                background: isDominant
                  ? 'linear-gradient(155deg, #FBF8FF 0%, #F4EEFF 48%, #FFFDF4 100%)'
                  : 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)',
              }
        }
      >
        {/* Radial SVG Resonance Ring wrapping the real OriasNumerologyArtwork */}
        <div className="relative h-[72px] w-[72px] shrink-0 flex items-center justify-center">
          <svg
            viewBox="0 0 72 72"
            className="absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="36"
              cy="36"
              r={r}
              fill="none"
              stroke="#ECE6FA"
              strokeWidth="5"
            />
            {clamped > 0 && (
              <circle
                cx="36"
                cy="36"
                r={r}
                fill="none"
                stroke={ringStroke}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
              />
            )}
          </svg>
          <OriasNumerologyArtwork
            number={entry.number}
            size={44}
            showAura={false}
            showSparkles={false}
            animated={false}
          />
        </div>

        {/* Metrics & Archetype */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span
              translate="no"
              className="notranslate font-display text-sm font-extrabold text-[#1A1429]"
            >
              Angka {entry.number}
            </span>
            <span
              translate="no"
              className={`notranslate rounded-full px-2 py-0.5 font-mono text-[10.5px] font-extrabold ${
                isDominant
                  ? 'bg-[#5227CC] text-white'
                  : isMissing
                    ? 'border border-[#E5DCFA] bg-white text-[#8A82A8]'
                    : 'border border-[#E5DCFA] bg-[#F5F1FF] text-[#5227CC]'
              }`}
            >
              {Math.round(entry.percentage)}%
            </span>
          </div>

          <p className="text-[11px] font-semibold text-[#646B82] truncate">
            {meta?.archetypeId ?? meta?.archetype}
          </p>

          <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold">
            <span translate="no" className="notranslate text-[#5227CC]">
              {entry.percentage.toFixed(1)}%
            </span>
            <span className="text-[#C7B4FA]">·</span>
            <span
              translate="no"
              className={`notranslate ${isMissing ? 'text-[#B45309]' : 'text-[#6E678A]'}`}
            >
              {isMissing ? 'Karmic · 0×' : `${entry.count}× muncul`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * OriasNumerologyResonanceGrid — Pythagorean 3×3 Number Resonance Matrix (1–9)
 * Replaces long monotonous vertical progress bars with radial percentage rings,
 * real OriasNumerologyArtwork numerals, dominant prism highlight, and 0× Karmic detection.
 */
export function OriasNumerologyResonanceGrid({
  title = 'Distribusi Getaran · 3×3 Resonance Matrix',
  entries,
  dominantNumber,
  className = '',
  testId = 'orias-numerology-resonance-grid',
}: OriasNumerologyResonanceGridProps) {
  const [filter, setFilter] = useState<ResonanceFilter>('all');

  const resolvedDominant = useMemo(() => {
    if (dominantNumber) return dominantNumber;
    const sorted = [...entries].sort((a, b) => b.percentage - a.percentage);
    return sorted[0]?.number ?? '1';
  }, [dominantNumber, entries]);

  const dominantEntry = entries.find((e) => e.number === resolvedDominant);
  const activeCount = entries.filter((e) => e.count > 0).length;
  const missingCount = entries.filter((e) => e.count === 0).length;

  const visibleEntries = useMemo(() => {
    if (filter === 'active') return entries.filter((e) => e.count > 0);
    if (filter === 'missing') return entries.filter((e) => e.count === 0);
    return entries;
  }, [entries, filter]);

  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: NUMEROLOGY_CARD_SHELL.rim,
        boxShadow: NUMEROLOGY_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-5 text-[#1A1429]"
        style={{ background: NUMEROLOGY_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Lo Shu 3×3 Sacred Lattice Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 92"
            fill="none"
            className="absolute top-0 right-0 h-[88px] w-[260px] opacity-75"
            preserveAspectRatio="xMaxYMin slice"
          >
            {/* 3x3 Sacred Lo Shu Lattice Grid */}
            <g stroke="#DDD3FA" strokeWidth="1.3">
              <line x1="590" y1="14" x2="590" y2="74" />
              <line x1="610" y1="14" x2="610" y2="74" />
              <line x1="570" y1="34" x2="630" y2="34" />
              <line x1="570" y1="54" x2="630" y2="54" />
            </g>
            <NumerologySparkle cx={600} cy={44} r={4.2} />
            <NumerologySparkle cx={556} cy={22} r={3.4} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* Header Row: Title + Dominant Pill + Native OriasTabs Filter */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            {dominantEntry && (
              <span
                translate="no"
                className="notranslate inline-flex items-center gap-1.5 rounded-full border border-[#DFD4FC] bg-white px-3 py-0.5 font-mono text-[11px] font-extrabold text-[#5227CC] shadow-[0_2px_0_rgba(212,202,244,0.65)]"
              >
                <span>Dominan: {dominantEntry.number}</span>
                <span className="text-[#C7B4FA]">·</span>
                <span>{dominantEntry.percentage.toFixed(1)}%</span>
              </span>
            )}
          </div>

          <div className="overflow-x-auto orias-scroll-hidden">
            <OriasTabs<ResonanceFilter>
              ariaLabel="Filter distribusi angka numerologi"
              value={filter}
              onChange={(next) => setFilter(next)}
              track="none"
              size="xs"
              tabs={[
                { id: 'all', label: `Semua (${entries.length})` },
                { id: 'active', label: `Aktif (${activeCount})` },
                { id: 'missing', label: `Kosong (${missingCount})` },
              ]}
            />
          </div>
        </div>

        {/* 3×3 Pythagorean Resonance Grid */}
        {visibleEntries.length > 0 ? (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1 items-stretch">
            {visibleEntries.map((entry) => (
              <ResonanceCell
                key={entry.number}
                entry={entry}
                isDominant={entry.number === resolvedDominant}
              />
            ))}
          </div>
        ) : (
          <div className="relative z-10 rounded-[18px] border border-dashed border-[#DFD5FA] bg-white/80 py-8 text-center text-xs font-semibold text-[#7A819A]">
            Tidak ada angka pada kategori filter ini.
          </div>
        )}
      </div>
    </section>
  );
}
