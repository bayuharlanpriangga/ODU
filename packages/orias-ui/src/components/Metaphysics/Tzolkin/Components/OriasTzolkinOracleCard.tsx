import {
  getTzolkinNawalById,
  type OriasTzolkinNawalId,
} from '../../../../lib/catalogs/Metaphysics/tzolkin';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasTzolkinNawalArtwork } from '../Artwork/Nawal/Nawal';
import {
  TZOLKIN_CARD_SHELL,
  TzolkinSparkle,
  useTzolkinInspectProps,
} from './shared';

export type OriasTzolkinOracleRole = 'Guide' | 'Analog' | 'Antipode' | 'Occult';

export interface OriasTzolkinOracleEntry {
  role: OriasTzolkinOracleRole;
  direction: string;
  nawalId: OriasTzolkinNawalId;
  interpretation?: OriasInterpretationItem;
}

export interface OriasTzolkinOracleCardProps {
  title?: string;
  entries: readonly OriasTzolkinOracleEntry[];
  className?: string;
  testId?: string;
}

const ROLE_CHIP: Record<
  OriasTzolkinOracleRole,
  { bg: string; border: string; text: string; hint: string }
> = {
  Guide: {
    bg: '#F4F0FF',
    border: '#D5C4FA',
    text: '#5227CC',
    hint: 'Penuntun arah & puncak potensi',
  },
  Analog: {
    bg: '#EFFDF7',
    border: '#B0EBD3',
    text: '#047857',
    hint: 'Energi pendukung & sekutu alami',
  },
  Antipode: {
    bg: '#FFF2F6',
    border: '#F7C2D2',
    text: '#BE123C',
    hint: 'Penyeimbang & penguat daya tahan',
  },
  Occult: {
    bg: '#FFFBEB',
    border: '#F3D67B',
    text: '#9A6700',
    hint: 'Bakat tersembunyi & kejutan ajaib',
  },
};

function OracleTile({ entry }: { entry: OriasTzolkinOracleEntry }) {
  const nawal = getTzolkinNawalById(entry.nawalId);
  const chip = ROLE_CHIP[entry.role];

  const resolvedItem: OriasInterpretationItem = entry.interpretation ?? {
    id: `tz-oracle-${entry.role.toLowerCase()}-${entry.nawalId}`,
    eyebrow: `Destiny Oracle · ${entry.role} (${entry.direction})`,
    badge: nawal?.mayanName ?? entry.role,
    title: `${entry.role}: ${nawal?.name ?? entry.nawalId}`,
    subtitle: `${entry.direction} · ${chip.hint}`,
    tone: 'prism',
    icon: <OriasTzolkinNawalArtwork nawalId={entry.nawalId} size={52} showAura={false} />,
    keywords: [entry.role, entry.direction, nawal?.mayanName ?? 'Oracle'],
    summary: `${nawal?.name ?? entry.nawalId} (${nawal?.mayanName ?? ''}) berperan sebagai ${entry.role} di sisi ${entry.direction}: ${chip.hint}.`,
  };

  const { inspecting, props: inspectProps } = useTzolkinInspectProps(resolvedItem);

  return (
    <div
      {...inspectProps}
      data-testid={`tzolkin-oracle-${entry.role.toLowerCase()}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white p-3.5 transition-all duration-150 flex items-center gap-3.5 ${
        inspecting ? 'cursor-pointer' : 'border-[#E6DFFA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 100%)',
              boxShadow: TZOLKIN_CARD_SHELL.subCardShadow,
            }
      }
    >
      <div className="shrink-0">
        <OriasTzolkinNawalArtwork nawalId={entry.nawalId} size={58} />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            translate="no"
            className="notranslate rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-extrabold"
            style={{ background: chip.bg, borderColor: chip.border, color: chip.text }}
          >
            {entry.role}
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#7A819A]">
            {entry.direction}
          </span>
        </div>

        <p
          translate="no"
          className="notranslate font-display text-sm font-extrabold text-[#1A1429] truncate"
        >
          {nawal?.name ?? entry.nawalId}
        </p>

        {nawal?.mayanName && (
          <p
            translate="no"
            className="notranslate font-mono text-[10.5px] font-semibold text-[#6E678A]"
          >
            {nawal.mayanName}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * OriasTzolkinOracleCard — Playful 4-Direction Mayan Destiny Oracle Board
 * Displays Guide (Utara), Analog (Timur), Antipode (Barat), and Occult (Selatan)
 * with upgraded static 3D Nawal medallions and full Magic Inspection.
 */
export function OriasTzolkinOracleCard({
  title = 'Oracle',
  entries,
  className = '',
  testId = 'orias-tzolkin-oracle-card',
}: OriasTzolkinOracleCardProps) {
  return (
    <article
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: TZOLKIN_CARD_SHELL.rim,
        boxShadow: TZOLKIN_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] h-full p-5 sm:p-6 space-y-4 text-[#1A1429]"
        style={{ background: TZOLKIN_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: 4-Direction Mayan Oracle Cross & Chromatic Cardinal Diamonds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 480 280"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-80"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Central Crosshair Linking the 4 Oracle Positions */}
            <line x1="240" y1="74" x2="240" y2="254" stroke="#DFD5FA" strokeWidth="1.6" strokeDasharray="4 6" />
            <line x1="60" y1="164" x2="420" y2="164" stroke="#DFD5FA" strokeWidth="1.6" strokeDasharray="4 6" />
            <circle cx="240" cy="164" r="18" fill="#FFF9E0" stroke="#E9CA68" strokeWidth="1.5" />
            <TzolkinSparkle cx={240} cy={164} r={5.4} />

            {/* Top-Right Mini 4-Direction Compass Charm */}
            <g transform="translate(396 14)">
              <circle cx="22" cy="22" r="18" fill="#FFFFFF" stroke="#D5C4FA" strokeWidth="1.4" strokeDasharray="3 4" />
              <path d="M 22 4 L 26 18 L 40 22 L 26 26 L 22 40 L 18 26 L 4 22 L 18 18 Z" fill="#FFF6CC" stroke="#D99B00" strokeWidth="1.3" strokeLinejoin="round" />
              <circle cx="22" cy="22" r="3.2" fill="#5227CC" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            <span className="rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]">
              5th Force
            </span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {entries.map((entry) => (
            <OracleTile key={`${entry.role}-${entry.nawalId}`} entry={entry} />
          ))}
        </div>
      </div>
    </article>
  );
}
