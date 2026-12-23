import {
  ORIAS_TZOLKIN_CASTLES,
  TZOLKIN_COLOR_META,
  getTzolkinCastleById,
  type OriasTzolkinCastleId,
} from '../../../../lib/catalogs/Metaphysics/tzolkin';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasTzolkinCastleArtwork } from '../Artwork/Castle/Castle';
import {
  TZOLKIN_CARD_SHELL,
  TzolkinSparkle,
  useTzolkinInspectProps,
} from './shared';

export interface OriasTzolkinCastleCardProps {
  /** Active Castle ID (`'red-castle' | 'white-castle' | 'blue-castle' | 'yellow-castle' | 'green-castle'`) */
  castleId: OriasTzolkinCastleId;
  /** Optional interactive callback when user selects another Castle pill */
  onSelectCastle?: (id: OriasTzolkinCastleId) => void;
  interpretation?: OriasInterpretationItem;
  className?: string;
  testId?: string;
}

/**
 * OriasTzolkinCastleCard — Playful 52-Day Galactic Castle Card
 * Features the redesigned static 3D Mayan Step-Pyramid Citadel artwork, court/direction
 * badges, and the 5-Castle Journey Bar (Red · White · Blue · Yellow · Green).
 */
export function OriasTzolkinCastleCard({
  castleId,
  onSelectCastle,
  interpretation,
  className = '',
  testId = 'orias-tzolkin-castle-card',
}: OriasTzolkinCastleCardProps) {
  const castle = getTzolkinCastleById(castleId) ?? ORIAS_TZOLKIN_CASTLES[0];
  const colorMeta = TZOLKIN_COLOR_META[castle.color];

  const resolvedItem: OriasInterpretationItem = interpretation ?? {
    id: `tz-castle-${castle.id}`,
    eyebrow: `Galactic Castle · ${castle.kinRange}`,
    badge: `${colorMeta.label} · ${castle.direction}`,
    title: castle.name,
    subtitle: `${castle.court} · ${castle.theme}`,
    tone: 'prism',
    icon: <OriasTzolkinCastleArtwork castleId={castle.id} size={74} showAura={false} />,
    keywords: [...castle.keywords],
    summary: castle.description,
  };

  const { inspecting, props: inspectProps } = useTzolkinInspectProps(resolvedItem);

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
        className="relative rounded-[24px] h-full p-5 sm:p-6 space-y-5 text-[#1A1429]"
        style={{ background: TZOLKIN_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: 5-Citadel Mayan Horizon Silhouette & Corner Fretwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 460 120"
            fill="none"
            className="absolute top-0 right-0 h-[106px] w-[340px] opacity-75"
          >
            {/* Distant Stepped Pyramid Horizon Outline */}
            <path
              d="M 160 88 H 196 V 72 H 214 V 56 H 238 V 72 H 256 V 88 H 294 V 66 H 314 V 44 H 344 V 66 H 364 V 88 H 430"
              stroke="#DFD5FA"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <TzolkinSparkle cx={329} cy={28} r={4.6} />
            <TzolkinSparkle cx={226} cy={40} r={3.8} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* Hero Castle Stage */}
        <div
          {...inspectProps}
          className={`relative z-10 flex flex-col sm:flex-row items-center gap-4 rounded-[20px] border-[1.5px] bg-white p-4 transition-all duration-150 ${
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
            <OriasTzolkinCastleArtwork castleId={castle.id} size={136} />
          </div>

          <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
              <span
                translate="no"
                className="notranslate rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-extrabold"
                style={{
                  background: colorMeta.palette.softBg,
                  borderColor: colorMeta.palette.border,
                  color: colorMeta.palette.ink,
                }}
              >
                {castle.kinRange}
              </span>
              <span className="rounded-full border border-[#E5DCFA] bg-[#F6F2FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]">
                {castle.direction}
              </span>
            </div>

            <h3
              translate="no"
              className="notranslate font-display text-lg font-extrabold text-[#1A1429] leading-tight"
            >
              {castle.name}
            </h3>

            <p className="text-xs leading-relaxed text-[#545A6E]">
              {castle.court} · {castle.theme}
            </p>
          </div>
        </div>

        {/* 5-Castle Chromatic Journey Bar (Red · White · Blue · Yellow · Green) */}
        <div className="relative z-10 grid grid-cols-5 gap-2">
          {ORIAS_TZOLKIN_CASTLES.map((c) => {
            const cMeta = TZOLKIN_COLOR_META[c.color];
            const isSelected = c.id === castle.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCastle?.(c.id)}
                data-testid={`tzolkin-castle-pill-${c.color}`}
                aria-pressed={isSelected}
                className={`rounded-[14px] border-[1.5px] px-2 py-2 flex flex-col items-center justify-center gap-1 transition-all duration-150 ${
                  onSelectCastle ? 'cursor-pointer' : 'cursor-default'
                } ${
                  isSelected
                    ? '-translate-y-0.5 shadow-[0_3.5px_0_rgba(202,190,240,0.78)]'
                    : 'bg-white border-[#E7E2F7] hover:border-[#C9B8FA]'
                }`}
                style={
                  isSelected
                    ? {
                        background: cMeta.palette.softBg,
                        borderColor: cMeta.palette.primary,
                      }
                    : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: cMeta.palette.primary }}
                />
                <span
                  translate="no"
                  className="notranslate font-mono text-[10.5px] font-extrabold"
                  style={{ color: isSelected ? cMeta.palette.ink : '#545A6E' }}
                >
                  {cMeta.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
