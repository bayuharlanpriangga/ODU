import {
  getAstrologyIconById,
  type OriasAstrologyPlanetId,
  type OriasAstrologySignId,
} from '../../../../lib/catalogs/Metaphysics/astrology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasAstrologyIcon } from '../Icons/OriasAstrologyIcon';
import {
  ASTROLOGY_CARD_SHELL,
  AstrologyClayIconBox,
  AstrologySparkle,
  useAstrologyInspectProps,
} from './shared';

export interface OriasAstrologyHouseRow {
  house: number;
  signId: OriasAstrologySignId;
  signName?: string;
  /** Formatted cusp degree (e.g. `"2° 02′"`) */
  degree: string;
  rulerId: OriasAstrologyPlanetId;
  rulerName?: string;
  /** Optional short life domain label (e.g. `"Self & Identity"`) */
  theme?: string;
  /** Optional Magic Inspection payload for OriasInterpretationProvider */
  interpretation?: OriasInterpretationItem;
}

export interface OriasAstrologyHousesGridProps {
  title?: string;
  houses: readonly OriasAstrologyHouseRow[];
  className?: string;
  testId?: string;
}

const ANGULAR_LABELS: Record<number, { tag: string; caption: string }> = {
  1: { tag: 'ASC', caption: 'Ascendant' },
  4: { tag: 'IC', caption: 'Imum Coeli' },
  7: { tag: 'DSC', caption: 'Descendant' },
  10: { tag: 'MC', caption: 'Midheaven' },
};

const DEFAULT_HOUSE_THEMES: Record<number, string> = {
  1: 'Self & Identity',
  2: 'Values & Resources',
  3: 'Mind & Voice',
  4: 'Home & Roots',
  5: 'Joy & Creativity',
  6: 'Craft & Ritual',
  7: 'Partners & Mirrors',
  8: 'Depth & Alchemy',
  9: 'Horizon & Wisdom',
  10: 'Calling & Legacy',
  11: 'Tribe & Vision',
  12: 'Dreams & Unseen',
};

function buildFallbackHouseItem(row: OriasAstrologyHouseRow): OriasInterpretationItem {
  const signName = row.signName ?? getAstrologyIconById(row.signId)?.name ?? row.signId;
  const rulerName = row.rulerName ?? getAstrologyIconById(row.rulerId)?.name ?? row.rulerId;
  const angular = ANGULAR_LABELS[row.house];
  const theme = row.theme ?? DEFAULT_HOUSE_THEMES[row.house] ?? `House ${row.house}`;

  return {
    id: `house-${row.house}`,
    eyebrow: angular
      ? `Angular House · ${angular.caption} (${angular.tag})`
      : `House Cusp · House ${row.house}`,
    badge: `${row.degree} ${signName}`,
    title: `House ${row.house} in ${signName}`,
    subtitle: `Ruled by ${rulerName} · ${theme}`,
    tone: 'prism',
    icon: <OriasAstrologyIcon id={row.signId} size={24} active showSpark={false} />,
    keywords: [signName, rulerName, theme],
    summary: `Pintu House ${row.house} (${theme}) dibuka oleh zodiak ${signName} di ${row.degree} dan diarahkan oleh planet penguasa ${rulerName}.`,
  };
}

function HouseCuspTile({ row }: { row: OriasAstrologyHouseRow }) {
  const signMeta = getAstrologyIconById(row.signId);
  const rulerMeta = getAstrologyIconById(row.rulerId);
  const angular = ANGULAR_LABELS[row.house];
  const theme = row.theme ?? DEFAULT_HOUSE_THEMES[row.house];
  const resolvedItem = row.interpretation ?? buildFallbackHouseItem(row);
  const { inspecting, props: inspectProps } = useAstrologyInspectProps(resolvedItem);

  return (
    <div
      {...inspectProps}
      data-testid={`astrology-house-tile-${row.house}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white p-3.5 transition-all duration-150 flex flex-col justify-between gap-3 ${
        inspecting
          ? 'cursor-pointer'
          : angular
            ? 'border-[#D5C3FA]'
            : 'border-[#E7E0FA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: angular
                ? 'linear-gradient(155deg, #FFFFFF 0%, #F7F2FF 62%, #FFFDF2 100%)'
                : 'linear-gradient(160deg, #FFFFFF 0%, #FAF9FF 100%)',
              boxShadow: angular
                ? '0 4px 0 rgba(196, 180, 244, 0.78)'
                : ASTROLOGY_CARD_SHELL.subCardShadow,
            }
      }
    >
      {angular && !inspecting && (
        <span aria-hidden="true" className="pointer-events-none absolute -top-2 right-2.5">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <AstrologySparkle cx={8} cy={8} r={6} />
          </svg>
        </span>
      )}

      {/* Top Row: House Number + Angular Pill + Degree */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5">
          <span
            translate="no"
            className={`notranslate inline-flex items-center justify-center rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold ${
              angular
                ? 'bg-[#5227CC] text-white shadow-[0_2px_0_#3A1898]'
                : 'bg-[#F3EEFF] text-[#5227CC] border border-[#E2D8FA]'
            }`}
          >
            House {row.house}
          </span>
          {angular && (
            <span
              translate="no"
              className="notranslate rounded-full border border-[#F2D57E] bg-[#FFF8DB] px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-[#9A6700]"
            >
              {angular.tag}
            </span>
          )}
        </div>

        <span
          translate="no"
          className="notranslate font-mono text-[11px] font-extrabold tabular-nums text-[#5227CC]"
        >
          {row.degree}
        </span>
      </div>

      {/* Middle Row: Sign Clay Medallion + Sign Name + Life Domain */}
      <div className="flex items-center gap-3 min-w-0">
        <AstrologyClayIconBox sizeClass="w-10 h-10 rounded-[13px]">
          <OriasAstrologyIcon id={row.signId} size={20} active />
        </AstrologyClayIconBox>
        <div className="min-w-0">
          <p
            translate="no"
            className="notranslate font-display text-sm font-extrabold text-[#1A1429] truncate"
          >
            {row.signName ?? signMeta?.name ?? row.signId}
          </p>
          {theme && (
            <p className="text-[11px] text-[#646B82] truncate mt-0.5">{theme}</p>
          )}
        </div>
      </div>

      {/* Bottom Row: Ruling Planet Pill */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFEAF9]">
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#7A819A]">
          Ruler
        </span>
        <span
          translate="no"
          className="notranslate inline-flex items-center gap-1.5 rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#3B1D96]"
        >
          <OriasAstrologyIcon id={row.rulerId} size={14} active showSpark={false} />
          <span>{row.rulerName ?? rulerMeta?.name ?? row.rulerId}</span>
        </span>
      </div>
    </div>
  );
}

/**
 * OriasAstrologyHousesGrid — Playful 12-House Celestial Tile Grid
 * Highlights Angular Houses (1 ASC · 4 IC · 7 DSC · 10 MC) with warm Citrine starlight,
 * pairs each sign cusp with its ruling planet medallion, and supports full Magic Inspection.
 */
export function OriasAstrologyHousesGrid({
  title = 'House Cusps (1–12)',
  houses,
  className = '',
  testId = 'orias-astrology-houses-grid',
}: OriasAstrologyHousesGridProps) {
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
        {/* Unique Thematic Backdrop: 12-Sector Zodiac Dial Wedges & Pastel Storybook Star-House Key */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 340 84"
            fill="none"
            className="absolute top-0 right-0 h-[84px] w-[320px] opacity-85"
          >
            {/* 12-House Fan Spokes radiating from top-right corner */}
            <g opacity="0.45">
              <circle cx="320" cy="14" r="62" stroke="#D4C5FA" strokeWidth="1.2" strokeDasharray="3 5" />
              <circle cx="320" cy="14" r="38" stroke="#AED9FB" strokeWidth="1.1" />
              <line x1="320" y1="14" x2="262" y2="34" stroke="#D4C5FA" strokeWidth="1" />
              <line x1="320" y1="14" x2="278" y2="62" stroke="#D4C5FA" strokeWidth="1" />
              <line x1="320" y1="14" x2="306" y2="76" stroke="#D4C5FA" strokeWidth="1" />
            </g>

            {/* Cute 3D Miniature Pastel Star-House */}
            <g transform="translate(220 14)">
              {/* Shadow lip */}
              <path
                d="M 4 19 L 17 8 L 30 19 V 33 C 30 34.5 28.8 35.5 27.2 35.5 H 6.8 C 5.2 35.5 4 34.5 4 33 Z"
                transform="translate(0 2)"
                fill="#DDD2FA"
              />
              {/* House body */}
              <path
                d="M 4 19 L 17 8 L 30 19 V 33 C 30 34.5 28.8 35.5 27.2 35.5 H 6.8 C 5.2 35.5 4 34.5 4 33 Z"
                fill="#FFFFFF"
                stroke="#8B6BF2"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {/* Pitched roof */}
              <path
                d="M 1.5 20 L 17 6.5 L 32.5 20"
                stroke="#5227CC"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Golden arched keyhole door */}
              <path
                d="M 13.5 35 V 26.5 A 3.5 3.5 0 0 1 20.5 26.5 V 35 Z"
                fill="#FFF3BF"
                stroke="#D99B00"
                strokeWidth="1.2"
              />
              {/* Star window */}
              <AstrologySparkle cx={17} cy={17} r={3.2} />
            </g>

            {/* Tiny Floating Golden Celestial Key */}
            <g transform="translate(172 24) rotate(-18)">
              <circle cx="8" cy="8" r="5" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.4" />
              <circle cx="8" cy="8" r="1.8" fill="#FFFFFF" />
              <path d="M 13 8 H 27 M 22 8 V 12 M 26 8 V 11" stroke="#D99B00" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            <AstrologySparkle cx={268} cy={22} r={3.8} fill="#7DC5FA" stroke="#2D8CE0" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span
              translate="no"
              className="notranslate rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]"
            >
              ASC · IC · DSC · MC
            </span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {houses.map((row) => (
            <HouseCuspTile key={row.house} row={row} />
          ))}
        </div>
      </div>
    </section>
  );
}
