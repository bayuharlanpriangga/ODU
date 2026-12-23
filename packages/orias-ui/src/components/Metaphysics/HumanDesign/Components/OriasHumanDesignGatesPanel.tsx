import { useMemo, useState } from 'react';
import type { OriasAstrologyPlanetId } from '../../../../lib/catalogs/Metaphysics/astrology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasAstrologyIcon } from '../../Astrology/Icons/OriasAstrologyIcon';
import { OriasSearchBar } from '../../../Navigations/OriasSearchBar';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import {
  HD_CARD_SHELL,
  HdCenterShapeGlyph,
  HdClayMedallion,
  HdSparkle,
  useHdInspectProps,
} from './shared';

export interface OriasHumanDesignGateActivation {
  planetLabel: string;
  planetId?: OriasAstrologyPlanetId;
  /** Gate.Line code (e.g. `'3.2'`, `'11.1'`) */
  code: string;
  stream: 'design' | 'personality';
}

export interface OriasHumanDesignGateRow {
  gate: number;
  center: string;
  /** Gate name & I-Ching title (e.g. `'Ordering (Difficulty at the Beginning)'`) */
  theme: string;
  /** Channel badge when part of a complete channel (e.g. `'Ch 3-60'`), omit for `'Hanging'` */
  channelBadge?: string;
  activations: readonly OriasHumanDesignGateActivation[];
  interpretation?: OriasInterpretationItem;
}

export interface OriasHumanDesignGatesPanelProps {
  title?: string;
  gates: readonly OriasHumanDesignGateRow[];
  searchable?: boolean;
  filterable?: boolean;
  className?: string;
  testId?: string;
}

type GateFilter = 'all' | 'channel' | 'hanging';

function buildFallbackGateItem(row: OriasHumanDesignGateRow): OriasInterpretationItem {
  const status = row.channelBadge ?? 'Hanging Gate';
  return {
    id: `hd-gate-${row.gate}`,
    eyebrow: `Human Design · ${row.center}`,
    badge: status,
    title: `Gate ${row.gate} — ${row.theme}`,
    subtitle: `${row.center} · ${row.activations.map((a) => `${a.planetLabel} ${a.code}`).join(' · ')}`,
    tone: 'prism',
    icon: <HdCenterShapeGlyph center={row.center} size={24} />,
    keywords: [`Gate ${row.gate}`, row.center, status],
    summary: `Gate ${row.gate} di ${row.center} membawa arketipe ${row.theme} dan aktif melalui ${row.activations.map((a) => `${a.planetLabel} ${a.code}`).join(', ')}.`,
  };
}

function GateCard({ row }: { row: OriasHumanDesignGateRow }) {
  const isChannel = Boolean(row.channelBadge);
  const item = row.interpretation ?? buildFallbackGateItem(row);
  const { inspecting, props: inspectProps } = useHdInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`hd-gate-card-${row.gate}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white p-3.5 transition-all duration-150 space-y-2.5 ${
        inspecting ? 'cursor-pointer' : isChannel ? 'border-[#D5C3FA]' : 'border-[#E7E0FA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: isChannel
                ? 'linear-gradient(155deg, #FFFFFF 0%, #F7F3FF 100%)'
                : 'linear-gradient(155deg, #FFFFFF 0%, #FAF9FF 100%)',
              boxShadow: HD_CARD_SHELL.subCardShadow,
            }
      }
    >
      {/* Top Row: 3D Gate Number Medallion + Title/Center + Channel/Hanging Pill */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <HdClayMedallion sizeClass="w-10 h-10 rounded-[13px]">
            <span
              translate="no"
              className="notranslate font-mono text-sm font-black tabular-nums text-[#4A1FD1]"
            >
              {row.gate}
            </span>
          </HdClayMedallion>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                translate="no"
                className="notranslate font-display text-sm font-extrabold text-[#1A1429]"
              >
                Gate {row.gate}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#ECE6FA] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#6E678A]">
                <HdCenterShapeGlyph center={row.center} size={12} />
                <span translate="no" className="notranslate">
                  {row.center}
                </span>
              </span>
            </div>
            <p className="text-[11.5px] text-[#545A6E] truncate mt-0.5">{row.theme}</p>
          </div>
        </div>

        <span
          translate="no"
          className={`notranslate shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
            isChannel
              ? 'border-[#C9B6FA] bg-[#F2ECFF] text-[#5227CC] shadow-[0_2px_0_rgba(202,190,240,0.65)]'
              : 'border-[#E6E2F5] bg-[#FAFBFD] text-[#7A819A]'
          }`}
        >
          {row.channelBadge ?? 'Hanging'}
        </span>
      </div>

      {/* Bottom Row: Planet Activation Chips (Personality Amethyst vs Design Rose) */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        {row.activations.map((act, idx) => {
          const isDesign = act.stream === 'design';
          return (
            <span
              key={`${act.planetLabel}-${act.code}-${idx}`}
              translate="no"
              className={`notranslate inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
                isDesign
                  ? 'border-[#F7C2D2] bg-[#FFF2F6] text-[#BE123C]'
                  : 'border-[#D7C9FA] bg-[#F5F0FF] text-[#4A1FD1]'
              }`}
            >
              {act.planetId ? (
                <OriasAstrologyIcon id={act.planetId} size={13} showSpark={false} />
              ) : (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ background: isDesign ? '#E11D48' : '#5227CC' }}
                />
              )}
              <span>
                {act.planetLabel} {act.code}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * OriasHumanDesignGatesPanel — Playful I-Ching Hexagram 64-Gates Board
 * Displays active Human Design Gates with OriasTabs (`track="none"`), expandable OriasSearchBar,
 * authentic center shape emblems, rose/amethyst planet chips, and full Magic Inspection.
 */
export function OriasHumanDesignGatesPanel({
  title = 'Active Gates',
  gates,
  searchable = true,
  filterable = true,
  className = '',
  testId = 'orias-hd-gates-panel',
}: OriasHumanDesignGatesPanelProps) {
  const [filter, setFilter] = useState<GateFilter>('all');
  const [query, setQuery] = useState('');

  const channelCount = useMemo(
    () => gates.filter((g) => Boolean(g.channelBadge)).length,
    [gates],
  );
  const hangingCount = gates.length - channelCount;

  const visibleGates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return gates.filter((row) => {
      const isChannel = Boolean(row.channelBadge);
      if (filter === 'channel' && !isChannel) return false;
      if (filter === 'hanging' && isChannel) return false;
      if (!q) return true;
      return (
        `gate ${row.gate}`.includes(q) ||
        String(row.gate) === q ||
        row.center.toLowerCase().includes(q) ||
        row.theme.toLowerCase().includes(q) ||
        (row.channelBadge?.toLowerCase().includes(q) ?? false) ||
        row.activations.some((a) => a.planetLabel.toLowerCase().includes(q))
      );
    });
  }, [gates, filter, query]);

  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: HD_CARD_SHELL.rim,
        boxShadow: HD_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-4 text-[#1A1429]"
        style={{ background: HD_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Playful 3D I-Ching Hexagram Stacks & Starry Portal Archways */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 100"
            fill="none"
            className="absolute top-0 left-0 h-[92px] w-full opacity-85 hidden md:block"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Hexagram 3D Candy-Bar Stack #1 (6 Yang/Yin Bars with drop-lip) */}
            <g transform="translate(184 10)">
              <rect x="0" y="2" width="48" height="6" rx="3" fill="#B69EF7" opacity="0.55" />
              <rect x="0" y="0" width="48" height="6" rx="3" fill="#EDE6FF" stroke="#6D3AE6" strokeWidth="1.3" />

              <rect x="0" y="12" width="20" height="6" rx="3" fill="#89C9FA" opacity="0.55" />
              <rect x="0" y="10" width="20" height="6" rx="3" fill="#E8F6FF" stroke="#2563EB" strokeWidth="1.3" />
              <rect x="28" y="12" width="20" height="6" rx="3" fill="#89C9FA" opacity="0.55" />
              <rect x="28" y="10" width="20" height="6" rx="3" fill="#E8F6FF" stroke="#2563EB" strokeWidth="1.3" />

              <rect x="0" y="22" width="48" height="6" rx="3" fill="#F4A7C0" opacity="0.55" />
              <rect x="0" y="20" width="48" height="6" rx="3" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.3" />

              <rect x="0" y="32" width="20" height="6" rx="3" fill="#E8CA67" opacity="0.55" />
              <rect x="0" y="30" width="20" height="6" rx="3" fill="#FFF8DC" stroke="#D99B00" strokeWidth="1.3" />
              <rect x="28" y="32" width="20" height="6" rx="3" fill="#E8CA67" opacity="0.55" />
              <rect x="28" y="30" width="20" height="6" rx="3" fill="#FFF8DC" stroke="#D99B00" strokeWidth="1.3" />

              <rect x="0" y="42" width="48" height="6" rx="3" fill="#B69EF7" opacity="0.55" />
              <rect x="0" y="40" width="48" height="6" rx="3" fill="#EDE6FF" stroke="#6D3AE6" strokeWidth="1.3" />

              <rect x="0" y="52" width="20" height="6" rx="3" fill="#8FE0BE" opacity="0.55" />
              <rect x="0" y="50" width="20" height="6" rx="3" fill="#E6FDF4" stroke="#059669" strokeWidth="1.3" />
              <rect x="28" y="52" width="20" height="6" rx="3" fill="#8FE0BE" opacity="0.55" />
              <rect x="28" y="50" width="20" height="6" rx="3" fill="#E6FDF4" stroke="#059669" strokeWidth="1.3" />
            </g>

            {/* Cute 3D Storybook I-Ching Portal Archway with Golden Keyhole */}
            <g transform="translate(254 12)">
              <path
                d="M 4 48 V 20 A 18 18 0 0 1 40 20 V 48 Z"
                transform="translate(0 3)"
                fill="#C9B8FA"
                opacity="0.6"
              />
              <path
                d="M 4 48 V 20 A 18 18 0 0 1 40 20 V 48 Z"
                fill="#FFFFFF"
                stroke="#6D3AE6"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M 11 48 V 22 A 11 11 0 0 1 33 22 V 48 Z"
                fill="#F5F0FF"
                stroke="#A78BFA"
                strokeWidth="1.3"
              />
              {/* Golden Keyhole */}
              <circle cx="22" cy="26" r="4.2" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.4" />
              <path d="M 20 29.5 L 18.5 38 H 25.5 L 24 29.5 Z" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.3" strokeLinejoin="round" />
              <HdSparkle cx={22} cy={6} r={4.4} />
            </g>

            {/* Second Mini Trigram Stack + Floating Gate Key */}
            <g transform="translate(314 18)">
              <rect x="0" y="0" width="32" height="5" rx="2.5" fill="#FFE6EE" stroke="#E11D48" strokeWidth="1.25" />
              <rect x="0" y="9" width="32" height="5" rx="2.5" fill="#EDF7FF" stroke="#2563EB" strokeWidth="1.25" />
              <rect x="0" y="18" width="13" height="5" rx="2.5" fill="#F2ECFF" stroke="#5227CC" strokeWidth="1.25" />
              <rect x="19" y="18" width="13" height="5" rx="2.5" fill="#F2ECFF" stroke="#5227CC" strokeWidth="1.25" />
            </g>

            <HdSparkle cx={168} cy={22} r={4.4} fill="#F43F5E" stroke="#BE123C" />
            <HdSparkle cx={356} cy={46} r={4.6} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* Header + Controls */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span className="rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#5227CC]">
              {visibleGates.length} / {gates.length}
            </span>
          </div>

          {(filterable || searchable) && (
            <div className="flex flex-wrap items-center gap-2">
              {filterable && (
                <div translate="no" className="notranslate">
                  <OriasTabs<GateFilter>
                    ariaLabel="Filter status gate"
                    value={filter}
                    onChange={(next) => setFilter(next)}
                    track="none"
                    size="xs"
                    tabs={[
                      { id: 'all', label: 'All' },
                      { id: 'channel', label: `Channel (${channelCount})` },
                      { id: 'hanging', label: `Hanging (${hangingCount})` },
                    ]}
                  />
                </div>
              )}

              {searchable && (
                <OriasSearchBar
                  value={query}
                  onChange={setQuery}
                  size="sm"
                  expandDirection="left"
                  expandedWidthClass="w-[196px] sm:w-[228px]"
                  placeholder="Cari gate / center..."
                  ariaLabel="Filter active gates"
                  openAriaLabel="Buka pencarian gate"
                  clearAriaLabel="Tutup pencarian gate"
                  testId={`${testId}-search`}
                />
              )}
            </div>
          )}
        </div>

        {visibleGates.length === 0 ? (
          <div className="relative z-10 rounded-[18px] border border-dashed border-[#D8CEFA] bg-white/80 py-8 px-4 text-center">
            <p className="text-xs font-semibold text-[#646B82]">
              Tidak ada gate yang cocok dengan filter saat ini.
            </p>
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visibleGates.map((row) => (
              <GateCard key={row.gate} row={row} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
