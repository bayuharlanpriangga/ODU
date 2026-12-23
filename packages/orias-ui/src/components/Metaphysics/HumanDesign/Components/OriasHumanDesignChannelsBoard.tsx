import { useMemo, useState } from 'react';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasTabs } from '../../../Tabs/OriasTabs';
import {
  HD_CARD_SHELL,
  HdCenterShapeGlyph,
  HdSparkle,
  useHdInspectProps,
  type OriasHumanDesignStream,
} from './shared';

export interface OriasHumanDesignChannelRow {
  id: string;
  /** First gate number (e.g. `11`) */
  gateA: number;
  /** Second gate number (e.g. `56`) */
  gateB: number;
  /** Channel display name (e.g. `'Curiosity'`) */
  name: string;
  /** Archetype subtitle (e.g. `'A Searcher'`) */
  archetype?: string;
  /** Connected center names (e.g. `'Ajna ↔ Throat'`) */
  centers?: string;
  /** Circuit group (e.g. `'Collective'`, `'Individual'`, `'Tribal'`) */
  circuit?: string;
  /** Energy activation stream determining pipe color */
  stream?: OriasHumanDesignStream;
  interpretation?: OriasInterpretationItem;
}

export interface OriasHumanDesignChannelsBoardProps {
  title?: string;
  channels: readonly OriasHumanDesignChannelRow[];
  filterable?: boolean;
  className?: string;
  testId?: string;
}

type StreamFilter = 'all' | OriasHumanDesignStream;

function buildFallbackChannelItem(row: OriasHumanDesignChannelRow): OriasInterpretationItem {
  const code = `${row.gateA}–${row.gateB}`;
  return {
    id: `hd-ch-${row.id}`,
    eyebrow: `Active Channel · ${row.circuit ?? 'BodyGraph Circuit'}`,
    badge: `Channel ${code}`,
    title: `Channel ${code} — ${row.name}`,
    subtitle: [row.archetype, row.centers].filter(Boolean).join(' · ') || `Gate ${row.gateA} ↔ Gate ${row.gateB}`,
    tone: 'prism',
    keywords: [code, row.name, row.circuit ?? 'Channel'],
    summary: `Channel ${code} (${row.name}) menghubungkan Gate ${row.gateA} dan Gate ${row.gateB} secara penuh sehingga menciptakan aliran bakat konsisten yang bisa diandalkan.`,
  };
}

function GateCircleNode({
  gate,
  stream,
}: {
  gate: number;
  stream: OriasHumanDesignStream;
}) {
  const border =
    stream === 'design' ? '#F4729B' : stream === 'personality' ? '#9F86F5' : '#8B6BF2';
  const bg =
    stream === 'design'
      ? 'linear-gradient(155deg, #FFFFFF 0%, #FFEAF1 100%)'
      : 'linear-gradient(155deg, #FFFFFF 0%, #F1EBFF 100%)';
  const text = stream === 'design' ? '#BE123C' : '#4A1FD1';

  return (
    <span
      translate="no"
      className="notranslate relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[2px] font-mono text-xs font-black tabular-nums shadow-[0_3.5px_0_rgba(202,190,240,0.75)]"
      style={{ background: bg, borderColor: border, color: text }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-2.5 h-1.5 w-3 rounded-full bg-white/90"
      />
      {gate}
    </span>
  );
}

function ChannelConduitCard({ row }: { row: OriasHumanDesignChannelRow }) {
  const stream: OriasHumanDesignStream = row.stream ?? 'both';
  const item = row.interpretation ?? buildFallbackChannelItem(row);
  const { inspecting, props: inspectProps } = useHdInspectProps(item);

  const pipeBg =
    stream === 'design'
      ? HD_CARD_SHELL.designFill
      : stream === 'personality'
        ? HD_CARD_SHELL.personalityFill
        : HD_CARD_SHELL.dualStripe;

  const firstCenter = row.centers?.split('↔')[0]?.trim();

  return (
    <div
      {...inspectProps}
      data-testid={`hd-channel-card-${row.id}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white p-4 transition-all duration-150 space-y-3 ${
        inspecting ? 'cursor-pointer' : 'border-[#E6DFFA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 100%)',
              boxShadow: HD_CARD_SHELL.subCardShadow,
            }
      }
    >
      {/* Top Dual-Gate Energy Conduit Pipe */}
      <div className="flex items-center gap-2">
        <GateCircleNode gate={row.gateA} stream={stream === 'both' ? 'design' : stream} />

        <div className="relative flex-1 flex items-center justify-center">
          {/* Tactile 3D Energy Pipe */}
          <div className="h-3 w-full rounded-full bg-[#F1ECFC] p-[2px] shadow-[inset_0_1px_2px_rgba(82,39,204,0.16)]">
            <div className="h-full w-full rounded-full" style={{ background: pipeBg }} />
          </div>

          {/* Centered Channel Number Pill */}
          <span
            translate="no"
            className="notranslate absolute rounded-full border-[1.5px] border-[#DFD5FA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-black tabular-nums text-[#4A1FD1] shadow-[0_2px_0_rgba(218,208,246,0.75)]"
          >
            {row.gateA}–{row.gateB}
          </span>
        </div>

        <GateCircleNode gate={row.gateB} stream={stream === 'both' ? 'personality' : stream} />
      </div>

      {/* Channel Name + Archetype + Circuit Metadata */}
      <div className="flex items-start justify-between gap-2.5 pt-1">
        <div className="min-w-0">
          <p className="font-display text-sm sm:text-[15px] font-extrabold text-[#1A1429] truncate">
            {row.name}
          </p>
          {row.archetype && (
            <p className="text-xs text-[#646B82] truncate mt-0.5">{row.archetype}</p>
          )}
        </div>

        {row.circuit && (
          <span
            translate="no"
            className="notranslate shrink-0 rounded-full border border-[#E5DCFA] bg-[#F6F2FF] px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#5227CC]"
          >
            {row.circuit}
          </span>
        )}
      </div>

      {row.centers && (
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFEAF9]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#545A6E]">
            {firstCenter && <HdCenterShapeGlyph center={firstCenter} size={15} />}
            <span translate="no" className="notranslate">
              {row.centers}
            </span>
          </span>
          <span
            translate="no"
            className="notranslate font-mono text-[9.5px] font-bold text-[#7A819A]"
          >
            {stream === 'design'
              ? 'Design'
              : stream === 'personality'
                ? 'Personality'
                : 'Dual Stream'}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * OriasHumanDesignChannelsBoard — Playful Dual-Gate Circuit Conduit Board
 * Visualizes active Human Design Channels as chunky 3D gate-to-gate energy pipes
 * (Design rose, Personality amethyst, or Dual candy-striped) with Magic Inspection.
 */
export function OriasHumanDesignChannelsBoard({
  title = 'Active Channels',
  channels,
  filterable = true,
  className = '',
  testId = 'orias-hd-channels-board',
}: OriasHumanDesignChannelsBoardProps) {
  const [filter, setFilter] = useState<StreamFilter>('all');

  const visible = useMemo(() => {
    if (filter === 'all') return channels;
    return channels.filter((ch) => (ch.stream ?? 'both') === filter);
  }, [channels, filter]);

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
        {/* Unique Thematic Backdrop: Lively 3D BodyGraph Circuit Conduit Park & Glowing Gate Plugs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 110"
            fill="none"
            className="absolute top-0 left-0 h-[96px] w-full opacity-85 hidden md:block"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Chunky Dual-Track Circuit Pipes */}
            <path
              d="M 190 36 H 256 L 284 16 H 364 L 392 42 H 442"
              stroke="#CFC0FA"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 190 36 H 256 L 284 16 H 364 L 392 42 H 442"
              stroke="#7C5AF0"
              strokeWidth="2.4"
              strokeDasharray="8 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 218 58 H 286 L 314 36 H 352"
              stroke="#FAD0DE"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 218 58 H 286 L 314 36 H 352"
              stroke="#F43F5E"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Chunky 3D Gate Junction Nodes */}
            <g transform="translate(190 36)">
              <circle cx="0" cy="2" r="9" fill="#C4B2FA" opacity="0.6" />
              <circle cx="0" cy="0" r="9" fill="#FFFFFF" stroke="#5227CC" strokeWidth="2" />
              <circle cx="0" cy="0" r="3.6" fill="#7C5AF0" />
            </g>
            <g transform="translate(284 16)">
              <circle cx="0" cy="2" r="7.5" fill="#F4A8C0" opacity="0.6" />
              <circle cx="0" cy="0" r="7.5" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.9" />
              <circle cx="0" cy="0" r="3" fill="#F43F5E" />
            </g>
            {/* Center Socket Diamond */}
            <g transform="translate(352 4)">
              <path d="M12 0 L24 12 L12 24 L0 12 Z" transform="translate(0 2.5)" fill="#E9CA68" opacity="0.6" />
              <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="#FFF9DC" stroke="#D99B00" strokeWidth="1.7" strokeLinejoin="round" />
            </g>
            {/* End Socket Square */}
            <g transform="translate(432 30)">
              <rect x="0" y="2.5" width="20" height="20" rx="5.5" fill="#9ECDFC" opacity="0.6" />
              <rect x="0" y="0" width="20" height="20" rx="5.5" fill="#EDF7FF" stroke="#2563EB" strokeWidth="1.7" />
              <circle cx="10" cy="10" r="3.2" fill="#49A6F2" />
            </g>

            {/* Pulse Chevrons + Sparkles */}
            <path d="M 314 12 L 320 16 L 314 20 M 324 12 L 330 16 L 324 20" stroke="#5227CC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <HdSparkle cx={246} cy={20} r={4.6} />
            <HdSparkle cx={332} cy={54} r={4.2} fill="#F43F5E" stroke="#BE123C" />
            <HdSparkle cx={408} cy={22} r={4.4} fill="#7DC5FA" stroke="#2563EB" />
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
            <div translate="no" className="notranslate self-start sm:self-auto">
              <OriasTabs<StreamFilter>
                ariaLabel="Filter aliran channel"
                value={filter}
                onChange={(next) => setFilter(next)}
                track="none"
                size="xs"
                tabs={[
                  { id: 'all', label: 'All' },
                  { id: 'both', label: 'Dual' },
                  { id: 'design', label: 'Design' },
                  { id: 'personality', label: 'Personality' },
                ]}
              />
            </div>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visible.map((row) => (
            <ChannelConduitCard key={row.id} row={row} />
          ))}
        </div>
      </div>
    </section>
  );
}
