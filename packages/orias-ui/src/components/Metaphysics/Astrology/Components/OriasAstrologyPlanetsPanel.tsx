import { useMemo, useState } from 'react';
import {
  getAstrologyIconById,
  type OriasAstrologyPlanetId,
  type OriasAstrologySignId,
} from '../../../../lib/catalogs/Metaphysics/astrology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { OriasSearchBar } from '../../../Navigations/OriasSearchBar';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import { OriasAstrologyIcon } from '../Icons/OriasAstrologyIcon';
import {
  ASTROLOGY_CARD_SHELL,
  AstrologyClayIconBox,
  AstrologySaturnCharm,
  AstrologySparkle,
  useAstrologyInspectProps,
} from './shared';

export type OriasAstrologyElementLabel = 'Fire' | 'Earth' | 'Air' | 'Water';
export type OriasAstrologyModalityLabel = 'Cardinal' | 'Fixed' | 'Mutable';

export interface OriasAstrologyPlanetRow {
  id: string;
  planetId: OriasAstrologyPlanetId;
  name?: string;
  signId: OriasAstrologySignId;
  signName?: string;
  /** Formatted zodiac degree (e.g. `"28° 11′"`) */
  degree: string;
  /** House placement 1–12 */
  house: number;
  element: OriasAstrologyElementLabel;
  modality: OriasAstrologyModalityLabel;
  retrograde?: boolean;
  /** Optional Magic Inspection payload for OriasInterpretationProvider */
  interpretation?: OriasInterpretationItem;
}

export interface OriasAstrologyPlanetsPanelProps {
  title?: string;
  planets: readonly OriasAstrologyPlanetRow[];
  searchable?: boolean;
  filterable?: boolean;
  className?: string;
  testId?: string;
}

type MotionFilter = 'all' | 'direct' | 'retrograde';

const ELEMENT_CHIP: Record<
  OriasAstrologyElementLabel,
  { bg: string; border: string; text: string }
> = {
  Fire: { bg: '#FFF3F6', border: '#F7C6D4', text: '#BE123C' },
  Earth: { bg: '#F1FDF8', border: '#B4ECD6', text: '#047857' },
  Air: { bg: '#F1F8FF', border: '#BFE0FD', text: '#0A549E' },
  Water: { bg: '#F6F2FF', border: '#D7C9FA', text: '#5227CC' },
};

function buildFallbackPlanetItem(row: OriasAstrologyPlanetRow): OriasInterpretationItem {
  const planetName = row.name ?? getAstrologyIconById(row.planetId)?.name ?? row.planetId;
  const signName = row.signName ?? getAstrologyIconById(row.signId)?.name ?? row.signId;
  const motion = row.retrograde ? 'Retrograde (Rx)' : 'Direct';
  return {
    id: `planet-${row.id}`,
    eyebrow: `Planetary Position · House ${row.house}`,
    badge: `${row.degree} ${signName}${row.retrograde ? ' Rx' : ''}`,
    title: `${planetName} in ${signName}`,
    subtitle: `${row.element} · ${row.modality} · ${motion}`,
    tone: 'prism',
    icon: <OriasAstrologyIcon id={row.planetId} size={24} active showSpark={false} />,
    keywords: [signName, row.element, row.modality],
    summary: `${planetName} berada di ${signName} ${row.degree} (House ${row.house}) dengan gerak ${motion}, membawa karakter ${row.element} ${row.modality}.`,
  };
}

function PlanetOrbitTile({ row }: { row: OriasAstrologyPlanetRow }) {
  const planetMeta = getAstrologyIconById(row.planetId);
  const signMeta = getAstrologyIconById(row.signId);
  const resolvedItem = row.interpretation ?? buildFallbackPlanetItem(row);
  const { inspecting, props: inspectProps } = useAstrologyInspectProps(resolvedItem);
  const elemTone = ELEMENT_CHIP[row.element];

  return (
    <div
      {...inspectProps}
      data-testid={`astrology-planet-row-${row.id}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white px-3.5 py-3 transition-all duration-150 ${
        inspecting ? 'cursor-pointer' : 'border-[#E6DFFA]'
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
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Planet 3D Medallion + Name + Element/Modality */}
        <div className="flex items-center gap-3 min-w-0">
          <AstrologyClayIconBox sizeClass="w-10 h-10 rounded-[13px]">
            <OriasAstrologyIcon id={row.planetId} size={20} active />
          </AstrologyClayIconBox>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                translate="no"
                className="notranslate font-display text-sm font-extrabold text-[#1A1429] truncate"
              >
                {row.name ?? planetMeta?.name ?? row.planetId}
              </span>
              <span
                translate="no"
                className="notranslate rounded-full border border-[#E5DCFA] bg-[#F6F2FF] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#5227CC]"
              >
                H{row.house}
              </span>
            </div>

            <div className="mt-1 flex items-center gap-1.5 flex-wrap">
              <span
                translate="no"
                className="notranslate rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-bold"
                style={{
                  background: elemTone.bg,
                  borderColor: elemTone.border,
                  color: elemTone.text,
                }}
              >
                {row.element}
              </span>
              <span
                translate="no"
                className="notranslate font-mono text-[10px] font-semibold text-[#6E678A]"
              >
                · {row.modality}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Zodiac Sign + Degree Pill + Motion State */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <div
            translate="no"
            className="notranslate inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#E3DAFA] bg-white px-2.5 py-1 shadow-[0_2px_0_rgba(218,208,246,0.68)]"
          >
            <OriasAstrologyIcon id={row.signId} size={15} active showSpark={false} />
            <span className="font-display text-xs font-extrabold text-[#1A1429]">
              {row.signName ?? signMeta?.name ?? row.signId}
            </span>
            <span className="font-mono text-[10.5px] font-extrabold tabular-nums text-[#5227CC]">
              {row.degree}
            </span>
          </div>

          {row.retrograde ? (
            <OriasBadge tone="rose" size="sm">
              <span translate="no" className="notranslate">
                Rx
              </span>
            </OriasBadge>
          ) : (
            <span
              translate="no"
              className="notranslate hidden sm:inline-flex items-center rounded-full border border-[#E7E2F7] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6E678A]"
            >
              Direct
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * OriasAstrologyPlanetsPanel — Playful Celestial Orbit Board for Planetary Positions
 * Transforms flat planetary tables into scannable tactile 3D planet cards with OriasSearchBar,
 * Direct/Retrograde filtering, house pills, and full Magic Inspection support.
 */
export function OriasAstrologyPlanetsPanel({
  title = 'Planetary Positions',
  planets,
  searchable = true,
  filterable = true,
  className = '',
  testId = 'orias-astrology-planets-panel',
}: OriasAstrologyPlanetsPanelProps) {
  const [query, setQuery] = useState('');
  const [motion, setMotion] = useState<MotionFilter>('all');

  const retrogradeCount = useMemo(
    () => planets.filter((p) => p.retrograde).length,
    [planets],
  );

  const visiblePlanets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return planets.filter((row) => {
      if (motion === 'direct' && row.retrograde) return false;
      if (motion === 'retrograde' && !row.retrograde) return false;
      if (!q) return true;
      const pName = (
        row.name ??
        getAstrologyIconById(row.planetId)?.name ??
        row.planetId
      ).toLowerCase();
      const sName = (
        row.signName ??
        getAstrologyIconById(row.signId)?.name ??
        row.signId
      ).toLowerCase();
      return (
        pName.includes(q) ||
        sName.includes(q) ||
        row.element.toLowerCase().includes(q) ||
        row.modality.toLowerCase().includes(q) ||
        `house ${row.house}`.includes(q) ||
        `h${row.house}`.includes(q)
      );
    });
  }, [planets, query, motion]);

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
        {/* Unique Thematic Backdrop: Solar Orrery Elliptical Orbits & Playful Retrograde Loop Ribbon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 720 120"
            fill="none"
            className="absolute top-0 left-0 h-[110px] w-full opacity-75"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Sweeping Orrery Orbit Rings */}
            <ellipse
              cx="310"
              cy="18"
              rx="190"
              ry="34"
              transform="rotate(-4 310 18)"
              stroke="#D8CBFA"
              strokeWidth="1.35"
              strokeDasharray="4 6"
            />
            <ellipse
              cx="310"
              cy="18"
              rx="125"
              ry="20"
              transform="rotate(5 310 18)"
              stroke="#AED9FB"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            {/* Playful Retrograde U-turn Loop Ribbon */}
            <path
              d="M 224 44 C 248 44 260 22 246 22 C 234 22 242 46 272 42"
              stroke="#F4729B"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.72"
            />
            {/* Orbiting Miniature Saturn & Pastel Moons */}
            <AstrologySaturnCharm x={312} y={10} scale={0.76} />
            <circle cx="174" cy="36" r="4.5" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.2" />
            <circle cx="412" cy="32" r="3.8" fill="#DDF0FF" stroke="#49A6F2" strokeWidth="1.2" />
            <AstrologySparkle cx={292} cy={38} r={3.6} />
          </svg>
        </div>

        {/* Header + Controls */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span className="rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#5227CC]">
              {visiblePlanets.length} / {planets.length}
            </span>
          </div>

          {(searchable || filterable) && (
            <div className="flex flex-wrap items-center gap-2">
              {filterable && (
                <div translate="no" className="notranslate">
                  <OriasTabs<MotionFilter>
                    ariaLabel="Filter gerak planet"
                    value={motion}
                    onChange={(next) => setMotion(next)}
                    track="none"
                    size="xs"
                    tabs={[
                      { id: 'all', label: 'All' },
                      { id: 'direct', label: 'Direct' },
                      { id: 'retrograde', label: `Rx (${retrogradeCount})` },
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
                  placeholder="Cari planet / zodiak..."
                  ariaLabel="Filter planetary positions"
                  openAriaLabel="Buka pencarian planet"
                  clearAriaLabel="Tutup pencarian planet"
                  testId={`${testId}-search`}
                />
              )}
            </div>
          )}
        </div>

        {/* Planet Orbit Cards Grid */}
        {visiblePlanets.length === 0 ? (
          <div className="relative z-10 rounded-[18px] border border-dashed border-[#D8CEFA] bg-white/80 py-8 px-4 text-center">
            <p className="text-xs font-semibold text-[#646B82]">
              Tidak ada planet yang cocok dengan filter saat ini.
            </p>
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visiblePlanets.map((row) => (
              <PlanetOrbitTile key={row.id} row={row} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
