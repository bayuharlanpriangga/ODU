import type { OriasNumerologyId } from '../../../../lib/catalogs/Metaphysics/numerology';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasNumerologyArtwork } from '../OriasNumerologyArtwork';
import {
  NUMEROLOGY_CARD_SHELL,
  NumerologySparkle,
  resolveNumerologyArtworkId,
  useNumerologyInspectProps,
} from './shared';

export interface OriasNumerologyCoreItem {
  id: string;
  /** Role label (e.g. `'Life Path'`, `'Expression'`, `'Soul Urge'`, `'Personality'`, `'Birthday'`, `'Maturity'`) */
  role: string;
  /** Full compound or reduced notation (e.g. `'20/2'`, `'14/5'`, `'17/8'`, `'7'`) */
  notation: string;
  /** Explicit artwork number override (auto-parsed from `notation` when omitted) */
  artworkNumber?: OriasNumerologyId;
  /** Archetype title (e.g. `'The Harmonious Diplomat'`) */
  archetype: string;
  /** Optional italic motto quote (shown in Tier 1 Hero) */
  motto?: string;
  /** Core keywords / traits */
  keywords: readonly string[];
  /** Optional custom Magic Inspection modal payload */
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyPersonalYear {
  year: number | string;
  number: string | number;
  label?: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyCoreBoardProps {
  /** Tier 1 Full-Width Crown Hero: Life Path */
  lifePath: OriasNumerologyCoreItem;
  /** Optional active Personal Year pedestal inside Tier 1 Hero */
  personalYear?: OriasNumerologyPersonalYear;
  /** Tier 2 (3 Columns): Name Triad — Expression, Soul Urge, Personality */
  nameTriad: readonly [
    OriasNumerologyCoreItem,
    OriasNumerologyCoreItem,
    OriasNumerologyCoreItem,
  ];
  /** Tier 3 (2 Wide Columns): Birth & Maturity Anchors — Birthday, Maturity */
  birthAnchors: readonly [OriasNumerologyCoreItem, OriasNumerologyCoreItem];
  /** Optional section labels */
  tier2Label?: string;
  tier3Label?: string;
  className?: string;
  testId?: string;
}

function buildCoreInterpretation(entry: OriasNumerologyCoreItem, tierLabel: string): OriasInterpretationItem {
  const artworkId = entry.artworkNumber ?? resolveNumerologyArtworkId(entry.notation) ?? '1';
  return (
    entry.interpretation ?? {
      id: `numerology-core-${entry.id}`,
      eyebrow: `Numerology · ${tierLabel}`,
      badge: `${entry.role} ${entry.notation}`,
      title: entry.archetype,
      subtitle: entry.motto ?? entry.keywords.join(' · '),
      tone: 'prism',
      icon: (
        <OriasNumerologyArtwork
          number={artworkId}
          size={58}
          showAura={false}
          showSparkles={false}
          animated={false}
        />
      ),
      keywords: [...entry.keywords],
      summary: `${entry.role} (${entry.notation}) — ${entry.archetype} memancarkan getaran ${entry.keywords.join(', ').toLowerCase()}.`,
    }
  );
}

function CoreTierCard({
  entry,
  tierLabel,
  wide = false,
}: {
  entry: OriasNumerologyCoreItem;
  tierLabel: string;
  wide?: boolean;
}) {
  const artworkId = entry.artworkNumber ?? resolveNumerologyArtworkId(entry.notation) ?? '1';
  const item = buildCoreInterpretation(entry, tierLabel);
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-core-card-${entry.id}`}
      className={`relative rounded-[22px] h-full transition-all duration-150 ${
        inspecting ? 'cursor-pointer bg-white' : 'p-[1.75px]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: NUMEROLOGY_CARD_SHELL.softRim,
              boxShadow: NUMEROLOGY_CARD_SHELL.innerShadow,
            }
      }
    >
      <div
        className={`relative rounded-[20.25px] h-full flex items-center gap-3.5 text-[#1A1429] ${
          wide ? 'p-4 sm:px-5 sm:py-4' : 'p-4'
        }`}
        style={{
          background: 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 56%, #FFFFFF 100%)',
        }}
      >
        {/* Subtle Corner Sacred Dot Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20.25px]"
        >
          <svg
            viewBox="0 0 80 80"
            fill="none"
            className="absolute -top-2 -right-2 h-16 w-16 opacity-60"
          >
            <circle cx="62" cy="18" r="24" stroke="#E7DFFA" strokeWidth="1.2" strokeDasharray="3 4" />
            <NumerologySparkle cx={62} cy={18} r={3.4} />
          </svg>
        </div>

        {/* Sculpted 3D Numeral Artwork */}
        <div className="relative z-10 shrink-0">
          <OriasNumerologyArtwork
            number={artworkId}
            size={wide ? 62 : 56}
            showAura
            showSparkles={false}
            animated={false}
          />
        </div>

        {/* Text Content — Generous Width, Zero Ellipsis Truncation */}
        <div className="relative z-10 min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              translate="no"
              className="notranslate font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#6E678A]"
            >
              {entry.role}
            </span>
            <span
              translate="no"
              className="notranslate rounded-full border border-[#DFD4FC] bg-[#F5F1FF] px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-[#5227CC]"
            >
              {entry.notation}
            </span>
          </div>

          <h4 className="font-display text-[15px] sm:text-base font-extrabold text-[#1A1429] leading-snug">
            {entry.archetype}
          </h4>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {entry.keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full border border-[#EAE4FA] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#5A627A]"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * OriasNumerologyCoreBoard — Option B: Pythagorean 3-Tier Sanctuary
 * Organizes the 6 Core Numbers cleanly with zero empty grid holes and zero text truncation:
 * - Tier 1 (Full-width Hero): Life Path + Personal Year Pedestal
 * - Tier 2 (3 Columns): Name Triad (Expression · Soul Urge · Personality)
 * - Tier 3 (2 Wide Columns): Birth & Maturity Anchors (Birthday · Maturity)
 */
export function OriasNumerologyCoreBoard({
  lifePath,
  personalYear,
  nameTriad,
  birthAnchors,
  tier2Label = 'Getaran Nama · Name Triad',
  tier3Label = 'Bakat Lahir & Puncak Kematangan · Birth & Maturity',
  className = '',
  testId = 'orias-numerology-core-board',
}: OriasNumerologyCoreBoardProps) {
  const lpArtworkId =
    lifePath.artworkNumber ?? resolveNumerologyArtworkId(lifePath.notation) ?? '2';
  const lpItem = buildCoreInterpretation(lifePath, 'Poros Takdir Utama');
  const { inspecting: lpInspecting, props: lpInspectProps } = useNumerologyInspectProps(lpItem);

  const pyArtworkId = personalYear
    ? resolveNumerologyArtworkId(personalYear.number) ?? '1'
    : null;
  const pyItem: OriasInterpretationItem | undefined = personalYear
    ? personalYear.interpretation ?? {
        id: `numerology-personal-year-${personalYear.year}`,
        eyebrow: `Numerology · Siklus Tahunan`,
        badge: `Personal Year ${personalYear.number}`,
        title: `Personal Year ${personalYear.number} (${personalYear.year})`,
        subtitle: personalYear.label ?? 'Tema energi utama sepanjang tahun berjalan',
        tone: 'prism',
        icon: pyArtworkId ? (
          <OriasNumerologyArtwork
            number={pyArtworkId}
            size={56}
            showAura={false}
            showSparkles={false}
            animated={false}
          />
        ) : undefined,
        keywords: ['Personal Year', String(personalYear.year), `Angka ${personalYear.number}`],
        summary: `Tahun ${personalYear.year} berada dalam getaran Personal Year ${personalYear.number}, menandai fokus pelajaran dan ritme ekspansi tahunan.`,
      }
    : undefined;
  const { inspecting: pyInspecting, props: pyInspectProps } = useNumerologyInspectProps(pyItem);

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
        className="relative rounded-[24px] p-5 sm:p-6 space-y-6 text-[#1A1429]"
        style={{ background: NUMEROLOGY_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Sacred Pythagorean Triangle & Vesica Piscis Crown */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 760 110"
            fill="none"
            className="absolute top-0 left-0 h-[104px] w-full opacity-75"
            preserveAspectRatio="xMidYMin slice"
          >
            <circle cx="350" cy="18" r="46" stroke="#DFD4FC" strokeWidth="1.3" />
            <circle cx="410" cy="18" r="46" stroke="#B6DEFC" strokeWidth="1.3" />
            <polygon
              points="380,4 424,62 336,62"
              fill="#FAF7FF"
              fillOpacity="0.6"
              stroke="#E9C968"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <NumerologySparkle cx={278} cy={22} r={4.2} />
            <NumerologySparkle cx={482} cy={22} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* TIER 1 — FULL-WIDTH HERO: LIFE PATH + PERSONAL YEAR PEDESTAL */}
        <div className="relative z-10">
          <div
            {...lpInspectProps}
            data-testid={`numerology-core-card-${lifePath.id}`}
            className={`relative rounded-[22px] transition-all duration-150 ${
              lpInspecting ? 'cursor-pointer bg-white' : 'p-[2px]'
            }`}
            style={
              lpInspecting
                ? undefined
                : {
                    background: NUMEROLOGY_CARD_SHELL.rim,
                    boxShadow: NUMEROLOGY_CARD_SHELL.heroShadow,
                  }
            }
          >
            {!lpInspecting && (
              <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 right-4 z-20">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <NumerologySparkle cx={8} cy={8} r={6.5} />
                </svg>
              </span>
            )}

            <div
              className="relative rounded-[20px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              style={{
                background:
                  'linear-gradient(132deg, #FBF8FF 0%, #F4EEFF 38%, #F4FAFF 78%, #FFFDF4 100%)',
              }}
            >
              {/* Left + Center: Large Artwork + Archetype + Quote + Keywords */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0 flex-1">
                <div className="shrink-0 flex items-center justify-center">
                  <OriasNumerologyArtwork
                    number={lpArtworkId}
                    size={98}
                    showAura
                    showSparkles
                    animated={false}
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      translate="no"
                      className="notranslate font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5227CC]"
                    >
                      {lifePath.role}
                    </span>
                    <span
                      translate="no"
                      className="notranslate rounded-full bg-[#5227CC] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white shadow-[0_2px_0_rgba(59,24,153,0.45)]"
                    >
                      {lifePath.notation}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[26px] font-extrabold text-[#1A1429] leading-tight">
                    {lifePath.archetype}
                  </h3>

                  {lifePath.motto && (
                    <p className="text-sm italic font-medium text-[#5A627A]">
                      &ldquo;{lifePath.motto}&rdquo;
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {lifePath.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full border border-[#DFD5FA] bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#4C1D95]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Personal Year Pedestal */}
              {personalYear && (
                <div
                  {...pyInspectProps}
                  data-testid="numerology-personal-year-pedestal"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (pyInspectProps.onClick) {
                      (pyInspectProps.onClick as (ev: React.MouseEvent) => void)(e);
                    }
                  }}
                  className={`relative shrink-0 rounded-[18px] transition-all duration-150 lg:min-w-[196px] ${
                    pyInspecting
                      ? 'cursor-pointer bg-white'
                      : 'border-[1.75px] border-[#DFD5FA] bg-white/95 shadow-[0_4px_0_rgba(202,190,240,0.65)]'
                  }`}
                >
                  <div className="px-4 py-3.5 flex items-center gap-3">
                    {pyArtworkId && (
                      <OriasNumerologyArtwork
                        number={pyArtworkId}
                        size={48}
                        showAura
                        showSparkles={false}
                        animated={false}
                      />
                    )}
                    <div className="min-w-0">
                      <span
                        translate="no"
                        className="notranslate block font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#6E678A]"
                      >
                        Personal Year
                      </span>
                      <p
                        translate="no"
                        className="notranslate font-display text-base font-extrabold text-[#1A1429]"
                      >
                        Angka {personalYear.number}
                      </p>
                      <span
                        translate="no"
                        className="notranslate inline-block mt-0.5 rounded-full bg-[#F5F1FF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]"
                      >
                        {personalYear.label ?? String(personalYear.year)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TIER 2 — 3 EQUAL COLUMNS: NAME TRIAD */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#5227CC]">
              {tier2Label}
            </span>
            <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-[#DFD5FA] via-[#CBE4FC] to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
            {nameTriad.map((entry) => (
              <CoreTierCard key={entry.id} entry={entry} tierLabel="Name Triad" />
            ))}
          </div>
        </div>

        {/* TIER 3 — 2 WIDE COLUMNS: BIRTH & MATURITY ANCHORS */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#5227CC]">
              {tier3Label}
            </span>
            <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-[#DFD5FA] via-[#F6DC84] to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
            {birthAnchors.map((entry) => (
              <CoreTierCard
                key={entry.id}
                entry={entry}
                tierLabel="Birth & Maturity"
                wide
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
