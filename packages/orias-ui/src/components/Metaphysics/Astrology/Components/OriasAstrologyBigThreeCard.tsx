import {
  getAstrologyIconById,
  type OriasAstrologySignId,
} from '../../../../lib/catalogs/Metaphysics/astrology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasAstrologyIcon } from '../Icons/OriasAstrologyIcon';
import {
  ASTROLOGY_CARD_SHELL,
  AstrologyClayIconBox,
  AstrologyMoonCharm,
  AstrologySparkle,
  AstrologySunCharm,
  useAstrologyInspectProps,
} from './shared';

export interface OriasAstrologyBigThreeEntry {
  signId: OriasAstrologySignId;
  /** Formatted degree string (e.g. `'28°'`, `'28° 11′'`) */
  degree: string;
  /** Optional short archetype/role hint */
  caption?: string;
  /** Optional Magic Inspection payload for OriasInterpretationProvider */
  interpretation?: OriasInterpretationItem;
}

export interface OriasAstrologyBigThreeCardProps {
  title?: string;
  /** House/zodiac system note (e.g. `'Placidus · Tropical · True Node'`) */
  systemNote?: string;
  sun: OriasAstrologyBigThreeEntry;
  moon: OriasAstrologyBigThreeEntry;
  ascendant: OriasAstrologyBigThreeEntry;
  className?: string;
  testId?: string;
}

function buildFallbackBigThreeItem(
  roleLabel: string,
  roleTag: string,
  planetId: 'sun' | 'moon' | undefined,
  entry: OriasAstrologyBigThreeEntry,
): OriasInterpretationItem {
  const signMeta = getAstrologyIconById(entry.signId);
  const signName = signMeta?.name ?? entry.signId;
  return {
    id: `big-three-${roleLabel.toLowerCase()}-${entry.signId}`,
    eyebrow: `Big Three · ${roleLabel}`,
    badge: `${entry.degree} ${signName}`,
    title: `${roleLabel} in ${signName}`,
    subtitle: entry.caption ?? `${roleTag} · ${signName} ${entry.degree}`,
    tone: 'prism',
    icon: (
      <OriasAstrologyIcon
        id={planetId ?? entry.signId}
        size={24}
        active
        showSpark={false}
      />
    ),
    keywords: [roleLabel, signName, roleTag],
    summary: `Penempatan ${roleLabel} pada ${signName} ${entry.degree} membentuk karakter utama dalam lapisan ${roleTag.toLowerCase()} pada natal chart ini.`,
  };
}

function BigThreeRow({
  roleLabel,
  roleTag,
  planetId,
  entry,
  accentGrad,
  accentBorder,
  charm,
}: {
  roleLabel: string;
  roleTag: string;
  planetId?: 'sun' | 'moon';
  entry: OriasAstrologyBigThreeEntry;
  accentGrad: string;
  accentBorder: string;
  charm: 'sun' | 'moon' | 'ac';
}) {
  const signMeta = getAstrologyIconById(entry.signId);
  const resolvedItem =
    entry.interpretation ?? buildFallbackBigThreeItem(roleLabel, roleTag, planetId, entry);
  const { inspecting, props: inspectProps } = useAstrologyInspectProps(resolvedItem);

  return (
    <div
      {...inspectProps}
      className={`group relative rounded-[18px] border-[1.5px] bg-white px-4 py-3 transition-all duration-150 ${
        inspecting ? 'cursor-pointer' : ''
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: accentGrad,
              borderColor: accentBorder,
              boxShadow: ASTROLOGY_CARD_SHELL.subCardShadow,
            }
      }
    >
      {/* Clipped inner layer ONLY for the right-side storybook charm (so inspection ::after beacon is never clipped) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px]"
      >
        <svg
          viewBox="0 0 64 48"
          fill="none"
          className="absolute right-1 top-0 h-full w-16 opacity-35"
        >
          {charm === 'sun' ? (
            <AstrologySunCharm x={26} y={6} scale={0.78} />
          ) : charm === 'moon' ? (
            <AstrologyMoonCharm x={28} y={8} scale={0.82} />
          ) : (
            <g transform="translate(26 10)">
              <circle
                cx="14"
                cy="14"
                r="11"
                stroke="#7C5AF0"
                strokeWidth="1.3"
                strokeDasharray="3 3"
              />
              <AstrologySparkle cx={14} cy={14} r={5} fill="#FFD426" stroke="#D99B00" />
            </g>
          )}
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <AstrologyClayIconBox sizeClass="w-10 h-10 rounded-[13px]">
            {planetId ? (
              <OriasAstrologyIcon id={planetId} size={20} active />
            ) : (
              <span
                translate="no"
                className="notranslate font-mono text-[11px] font-black tracking-tight text-[#5227CC] leading-none"
              >
                ASC
              </span>
            )}
          </AstrologyClayIconBox>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                translate="no"
                className="notranslate font-display text-sm font-extrabold text-[#1A1429]"
              >
                {roleLabel}
              </span>
              <span className="rounded-full bg-white/90 border border-[#E5DCFA] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#6E678A]">
                {roleTag}
              </span>
            </div>
            {entry.caption && (
              <p className="text-[11px] text-[#646B82] truncate mt-0.5">{entry.caption}</p>
            )}
          </div>
        </div>

        {/* Sign + Degree Pill */}
        <div
          translate="no"
          className="notranslate shrink-0 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#E3DAFA] bg-white px-3 py-1.5 shadow-[0_2px_0_rgba(218,208,246,0.72)]"
        >
          <OriasAstrologyIcon id={entry.signId} size={16} active showSpark={false} />
          <span className="font-display text-xs sm:text-[13px] font-extrabold text-[#1A1429]">
            {signMeta?.name ?? entry.signId}
          </span>
          <span className="font-mono text-[11px] font-extrabold tabular-nums text-[#5227CC]">
            {entry.degree}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * OriasAstrologyBigThreeCard — Playful Sun · Moon · Ascendant Medallion Card
 * Displays the core Natal Big Three in 3 glossy tactile celestial strips,
 * each individually inspectable when inside OriasInterpretationProvider.
 */
export function OriasAstrologyBigThreeCard({
  title = 'Big Three',
  systemNote = 'Placidus · Tropical · True Node',
  sun,
  moon,
  ascendant,
  className = '',
  testId = 'orias-astrology-big-three-card',
}: OriasAstrologyBigThreeCardProps) {
  return (
    <article
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ASTROLOGY_CARD_SHELL.rim,
        boxShadow: ASTROLOGY_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] h-full p-5 sm:p-6 space-y-4 text-[#1A1429]"
        style={{ background: ASTROLOGY_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Sunburst Rays · Lunar Phase Pearls · Rising Dawn Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 420 260"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-75"
            preserveAspectRatio="none"
          >
            {/* Golden Sunburst fan rays tucked at top-left */}
            <g opacity="0.55">
              <circle cx="18" cy="18" r="24" fill="#FFF6D6" />
              <line x1="42" y1="12" x2="60" y2="8" stroke="#E8B931" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="39" y1="26" x2="55" y2="33" stroke="#E8B931" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="29" y1="38" x2="38" y2="52" stroke="#E8B931" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* 5 Playful Lunar Phase Pearls arching subtly at top-center */}
            <g transform="translate(154 10)" opacity="0.72">
              <circle cx="8" cy="10" r="4" fill="#E8E1FC" stroke="#9F86F5" strokeWidth="1.1" />
              <circle cx="26" cy="7" r="4.5" fill="#DDF0FF" stroke="#60B2F5" strokeWidth="1.1" />
              <circle cx="46" cy="6" r="5.5" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.2" />
              <circle cx="66" cy="7" r="4.5" fill="#DDF0FF" stroke="#60B2F5" strokeWidth="1.1" />
              <circle cx="84" cy="10" r="4" fill="#E8E1FC" stroke="#9F86F5" strokeWidth="1.1" />
            </g>

            {/* Rising Dawn Horizon Arc hugging the bottom edge (symbolizing Ascendant) */}
            <path
              d="M -10 258 Q 210 212 430 258"
              fill="#F3EEFF"
              opacity="0.55"
            />
            <path
              d="M 24 246 Q 210 206 396 246"
              stroke="#CFC0F8"
              strokeWidth="1.3"
              strokeDasharray="4 6"
            />
            <AstrologySparkle cx={210} cy={225} r={4} />
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
          {systemNote && (
            <span
              translate="no"
              className="notranslate rounded-full border border-[#E5DCFA] bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#6E678A]"
            >
              {systemNote}
            </span>
          )}
        </div>

        <div className="relative z-10 space-y-3">
          <BigThreeRow
            roleLabel="Sun"
            roleTag="Inti Diri"
            planetId="sun"
            entry={sun}
            accentGrad="linear-gradient(125deg, #FFFFFF 0%, #FFFDF3 100%)"
            accentBorder="#EFE1B2"
            charm="sun"
          />
          <BigThreeRow
            roleLabel="Moon"
            roleTag="Emosi"
            planetId="moon"
            entry={moon}
            accentGrad="linear-gradient(125deg, #FFFFFF 0%, #F4F9FF 100%)"
            accentBorder="#D0E5FC"
            charm="moon"
          />
          <BigThreeRow
            roleLabel="Ascendant"
            roleTag="Rising"
            entry={ascendant}
            accentGrad="linear-gradient(125deg, #FFFFFF 0%, #F7F4FF 100%)"
            accentBorder="#DFD4FA"
            charm="ac"
          />
        </div>
      </div>
    </article>
  );
}
