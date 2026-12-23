import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasNumerologyArtwork } from '../OriasNumerologyArtwork';
import {
  NUMEROLOGY_CARD_SHELL,
  NumerologySparkle,
  resolveNumerologyArtworkId,
  useNumerologyInspectProps,
} from './shared';

export interface OriasNumerologyHybridEntry {
  id: string;
  title: string;
  /** Compound or reduced value (e.g. `'7'`, `'3'`, `'13/4'`) */
  notation: string;
  /** Visual formula equation (e.g. `'Life Path + Expression'`) */
  formula: string;
  /** Short explanation of what this bridge/synthesis means */
  description: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyHybridCardProps {
  title?: string;
  items: readonly OriasNumerologyHybridEntry[];
  className?: string;
  testId?: string;
}

function HybridSynthesisTile({ entry }: { entry: OriasNumerologyHybridEntry }) {
  const artworkId = resolveNumerologyArtworkId(entry.notation);
  const item: OriasInterpretationItem = entry.interpretation ?? {
    id: `numerology-hybrid-${entry.id}`,
    eyebrow: 'Hybrid Synthesis · Jembatan Lahir & Nama',
    badge: entry.notation,
    title: entry.title,
    subtitle: entry.formula,
    tone: 'prism',
    icon: artworkId ? (
      <OriasNumerologyArtwork
        number={artworkId}
        size={58}
        showAura={false}
        showSparkles={false}
        animated={false}
      />
    ) : undefined,
    keywords: [entry.title, entry.notation, entry.formula],
    summary: `${entry.title} (${entry.notation}) lahir dari rumus ${entry.formula} — ${entry.description}`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-hybrid-${entry.id}`}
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
        className="relative rounded-[20.25px] h-full p-5 flex flex-col items-center text-center justify-between gap-3.5 text-[#1A1429]"
        style={{ background: 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 60%, #FFFDF6 100%)' }}
      >
        {/* Formula Pill */}
        <span
          translate="no"
          className="notranslate inline-flex items-center rounded-full border border-[#E5DCFA] bg-[#F6F3FF] px-3 py-1 font-mono text-[10px] font-extrabold text-[#5227CC]"
        >
          {entry.formula}
        </span>

        {/* Center Sculpted Artwork + Value Pill */}
        <div className="flex flex-col items-center gap-2">
          {artworkId ? (
            <OriasNumerologyArtwork
              number={artworkId}
              size={76}
              showAura
              showSparkles
              animated={false}
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFD5FA] bg-[#F5F1FF] font-display text-2xl font-extrabold text-[#5227CC]">
              {entry.notation}
            </span>
          )}

          <span
            translate="no"
            className="notranslate rounded-full bg-[#5227CC] px-3 py-0.5 font-mono text-xs font-extrabold text-white shadow-[0_2px_0_rgba(59,24,153,0.45)]"
          >
            {entry.notation}
          </span>
        </div>

        {/* Title & Concise Explanation */}
        <div className="space-y-1">
          <h4 className="font-display text-base font-extrabold text-[#1A1429] leading-snug">
            {entry.title}
          </h4>
          <p className="text-xs font-medium text-[#646B82] leading-relaxed">
            {entry.description}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * OriasNumerologyHybridCard — 3-Column Alchemical Synthesis Triptych
 * Visualizes Maturity, Life Path/Expression Bridge, and Rational Thought with equation badges.
 */
export function OriasNumerologyHybridCard({
  title = 'Hybrid Synthesis · Jembatan Takdir',
  items,
  className = '',
  testId = 'orias-numerology-hybrid-card',
}: OriasNumerologyHybridCardProps) {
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
        {/* Unique Thematic Backdrop: Twin Converging Alchemical Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 720 84"
            fill="none"
            className="absolute top-0 left-0 h-[80px] w-full opacity-80"
            preserveAspectRatio="xMidYMin slice"
          >
            <path d="M 220 12 Q 360 56 500 12" stroke="#DFD4FC" strokeWidth="1.6" strokeDasharray="5 5" />
            <path d="M 260 52 Q 360 8 460 52" stroke="#B6DEFC" strokeWidth="1.4" />
            <circle cx="360" cy="32" r="5" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
            <NumerologySparkle cx={242} cy={22} r={3.8} />
            <NumerologySparkle cx={478} cy={22} r={3.8} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        <div className="relative z-10">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {items.map((entry) => (
            <HybridSynthesisTile key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
