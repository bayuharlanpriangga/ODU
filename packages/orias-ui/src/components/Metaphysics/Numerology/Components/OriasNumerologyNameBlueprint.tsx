import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasNumerologyArtwork } from '../OriasNumerologyArtwork';
import {
  NUMEROLOGY_CARD_SHELL,
  NumerologySparkle,
  resolveNumerologyArtworkId,
  useNumerologyInspectProps,
} from './shared';

export interface OriasNumerologyNamePair {
  id: string;
  primaryLabel: string;
  primaryValue: string | number;
  secondaryLabel: string;
  secondaryValue: string | number;
  note?: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyNameSigil {
  id: string;
  label: string;
  value: string | number;
  /** Render mode: `'number'` uses OriasNumerologyArtwork, `'letter'` renders a 3D monogram tile, `'chips'` renders number pills */
  kind: 'number' | 'letter' | 'chips';
  chips?: readonly (string | number)[];
  caption?: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyNameBlueprintProps {
  title?: string;
  /** 3 paired Major ↔ Minor Name pillars (Expression, Heart's Desire, Personality + Bridge) */
  pairs: readonly OriasNumerologyNamePair[];
  /** 4 special Name Sigils (Balance, Cornerstone, Subconscious Self, Karmic Lessons) */
  sigils: readonly OriasNumerologyNameSigil[];
  /** Optional Karmic Debt note banner (e.g. `'Expression 14/5'`) */
  karmicDebtNote?: string;
  className?: string;
  testId?: string;
}

function NamePairCard({ pair }: { pair: OriasNumerologyNamePair }) {
  const artworkId = resolveNumerologyArtworkId(pair.primaryValue);
  const item: OriasInterpretationItem = pair.interpretation ?? {
    id: `numerology-name-pair-${pair.id}`,
    eyebrow: 'Name Alchemy · Pilar Nama',
    badge: `${pair.primaryLabel} ${pair.primaryValue}`,
    title: pair.primaryLabel,
    subtitle: `${pair.secondaryLabel}: ${pair.secondaryValue}`,
    tone: 'prism',
    icon: artworkId ? (
      <OriasNumerologyArtwork
        number={artworkId}
        size={56}
        showAura={false}
        showSparkles={false}
        animated={false}
      />
    ) : undefined,
    keywords: [pair.primaryLabel, String(pair.primaryValue), pair.secondaryLabel],
    summary: `${pair.primaryLabel} bernilai ${pair.primaryValue}, diselaraskan oleh ${pair.secondaryLabel} bernilai ${pair.secondaryValue}.`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-name-pair-${pair.id}`}
      className={`relative rounded-[20px] h-full transition-all duration-150 ${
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
        className="relative rounded-[18.25px] h-full p-4 flex flex-col justify-between gap-3 text-[#1A1429]"
        style={{ background: 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)' }}
      >
        <div className="flex items-center gap-3">
          {artworkId ? (
            <OriasNumerologyArtwork
              number={artworkId}
              size={52}
              showAura
              showSparkles={false}
              animated={false}
            />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFD5FA] bg-[#F5F1FF] font-display text-lg font-extrabold text-[#5227CC]">
              {pair.primaryValue}
            </span>
          )}
          <div className="min-w-0">
            <span className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6E678A]">
              {pair.primaryLabel}
            </span>
            <p
              translate="no"
              className="notranslate font-display text-xl font-extrabold text-[#5227CC] leading-tight mt-0.5"
            >
              {pair.primaryValue}
            </p>
            {pair.note && (
              <p className="text-[11px] font-medium text-[#6F7894] mt-0.5">{pair.note}</p>
            )}
          </div>
        </div>

        {/* Paired Minor / Bridge Strip */}
        <div className="pt-2.5 border-t border-[#EFEAF9] flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#5A627A] truncate">
            {pair.secondaryLabel}
          </span>
          <span
            translate="no"
            className="notranslate shrink-0 rounded-full border border-[#DFD4FC] bg-[#F5F1FF] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#5227CC]"
          >
            {pair.secondaryValue}
          </span>
        </div>
      </div>
    </div>
  );
}

function NameSigilTile({ sigil }: { sigil: OriasNumerologyNameSigil }) {
  const artworkId = sigil.kind === 'number' ? resolveNumerologyArtworkId(sigil.value) : null;
  const item: OriasInterpretationItem = sigil.interpretation ?? {
    id: `numerology-name-sigil-${sigil.id}`,
    eyebrow: 'Name Alchemy · Segel Khusus',
    badge: String(sigil.value),
    title: sigil.label,
    subtitle: sigil.caption ?? `Resonansi nama: ${sigil.value}`,
    tone: 'prism',
    icon: artworkId ? (
      <OriasNumerologyArtwork
        number={artworkId}
        size={56}
        showAura={false}
        showSparkles={false}
        animated={false}
      />
    ) : undefined,
    keywords: [sigil.label, String(sigil.value)],
    summary: `${sigil.label} menampilkan tanda ${sigil.value}${sigil.caption ? ` — ${sigil.caption}` : ''}.`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-name-sigil-${sigil.id}`}
      className={`relative rounded-[18px] h-full transition-all duration-150 ${
        inspecting
          ? 'cursor-pointer bg-white'
          : 'border-[1.5px] border-[#DFD5FA] bg-white shadow-[0_3px_0_rgba(212,202,244,0.68)]'
      }`}
    >
      <div className="p-3.5 h-full flex flex-col justify-between gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6E678A]">
              {sigil.label}
            </span>
            {sigil.caption && (
              <p className="text-[11px] font-medium text-[#7A819A] mt-0.5 leading-snug">
                {sigil.caption}
              </p>
            )}
          </div>

          {sigil.kind === 'number' && artworkId && (
            <OriasNumerologyArtwork
              number={artworkId}
              size={38}
              showAura={false}
              showSparkles={false}
              animated={false}
            />
          )}

          {sigil.kind === 'letter' && (
            <span
              translate="no"
              className="notranslate flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border-[1.75px] border-[#C9B8FA] bg-gradient-to-br from-[#F4EEFF] via-[#EBF5FF] to-[#FFF9DE] font-display text-lg font-extrabold text-[#5227CC] shadow-[0_3px_0_rgba(186,170,242,0.55)]"
            >
              {sigil.value}
            </span>
          )}
        </div>

        {sigil.kind === 'chips' && sigil.chips && sigil.chips.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {sigil.chips.map((chip, idx) => (
              <span
                key={`${chip}-${idx}`}
                translate="no"
                className="notranslate inline-flex h-7 min-w-[28px] items-center justify-center rounded-[10px] border border-[#F6DC84] bg-[#FFFBEB] px-2 font-mono text-xs font-extrabold text-[#B45309]"
              >
                {chip}
              </span>
            ))}
          </div>
        ) : (
          <p
            translate="no"
            className="notranslate font-display text-base font-extrabold text-[#1A1429]"
          >
            {sigil.value}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * OriasNumerologyNameBlueprint — Name Alchemy Blueprint Card
 * Pairs Major ↔ Minor Name Vibrations alongside 4 sculpted Name Sigils & Karmic Debt ribbon.
 */
export function OriasNumerologyNameBlueprint({
  title = 'Name Blueprint · Alkimia Nama',
  pairs,
  sigils,
  karmicDebtNote,
  className = '',
  testId = 'orias-numerology-name-blueprint',
}: OriasNumerologyNameBlueprintProps) {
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
        {/* Unique Thematic Backdrop: Engraved Pythagorean Letter-Number Cypher Seal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 88"
            fill="none"
            className="absolute top-0 right-0 h-[84px] w-[360px] opacity-80"
            preserveAspectRatio="xMaxYMin slice"
          >
            <rect x="468" y="14" width="186" height="44" rx="14" fill="#F8F5FF" stroke="#E2D9FA" strokeWidth="1.2" />
            <text
              x="484"
              y="40"
              fill="#A999D9"
              fontSize="11"
              fontWeight="800"
              fontFamily="monospace"
              letterSpacing="3"
            >
              A·1 B·2 C·3 D·4 E·5
            </text>
            <NumerologySparkle cx={444} cy={28} r={4.2} />
            <NumerologySparkle cx={664} cy={56} r={3.6} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        <div className="relative z-10">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
        </div>

        {/* 1. Three Major <-> Minor Name Pairs */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
          {pairs.map((pair) => (
            <NamePairCard key={pair.id} pair={pair} />
          ))}
        </div>

        {/* 2. Four Special Name Sigils */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
          {sigils.map((sigil) => (
            <NameSigilTile key={sigil.id} sigil={sigil} />
          ))}
        </div>

        {/* 3. Optional Karmic Debt Ribbon */}
        {karmicDebtNote && (
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 rounded-[16px] border-[1.5px] border-[#F6DC84] bg-[#FFFDF2] px-4 py-2.5 shadow-[0_3px_0_rgba(246,220,132,0.5)]">
            <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#B45309]">
              Karmic Debt Terdeteksi
            </span>
            <span
              translate="no"
              className="notranslate font-display text-xs sm:text-sm font-extrabold text-[#92400E]"
            >
              {karmicDebtNote}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
