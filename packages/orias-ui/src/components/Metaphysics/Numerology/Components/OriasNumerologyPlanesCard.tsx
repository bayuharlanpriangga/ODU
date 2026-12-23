import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasNumerologyArtwork } from '../OriasNumerologyArtwork';
import {
  NUMEROLOGY_CARD_SHELL,
  NUMEROLOGY_PLANE_TONES,
  NumerologySparkle,
  resolveNumerologyArtworkId,
  useNumerologyInspectProps,
  type NumerologyPlaneKind,
} from './shared';

export interface OriasNumerologyPlaneEntry {
  plane: NumerologyPlaneKind;
  label?: string;
  /** Compound reduction string (e.g. `'47/11/2'`, `'29/11/2'`, `'10/1'`, `'0'`) */
  notation: string;
  /** Individual letters from the name contributing to this plane */
  letters: readonly string[];
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyPlanesCardProps {
  title?: string;
  planes: readonly OriasNumerologyPlaneEntry[];
  className?: string;
  testId?: string;
}

function PlaneQuadrantCard({ entry }: { entry: OriasNumerologyPlaneEntry }) {
  const tone = NUMEROLOGY_PLANE_TONES[entry.plane];
  const label = entry.label ?? tone.label;
  const artworkId = resolveNumerologyArtworkId(entry.notation);
  const steps = entry.notation
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  const item: OriasInterpretationItem = entry.interpretation ?? {
    id: `numerology-plane-${entry.plane}`,
    eyebrow: `Planes of Expression · ${label}`,
    badge: entry.notation,
    title: `${label} Plane (${entry.letters.length} huruf)`,
    subtitle: tone.subtitle,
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
    keywords: [label, `${entry.letters.length} huruf`, entry.notation],
    summary: `Bidang ${label} (${tone.subtitle.toLowerCase()}) memuat ${entry.letters.length} huruf dengan reduksi ${entry.notation}.`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-plane-${entry.plane}`}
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
        className="relative rounded-[18.25px] h-full p-4 flex flex-col justify-between gap-3.5 text-[#1A1429]"
        style={{ background: 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)' }}
      >
        {/* Top Row: Plane Title + Reduction Steps + Artwork */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h4
                translate="no"
                className="notranslate font-display text-base font-extrabold text-[#1A1429]"
              >
                {label}
              </h4>
              <span
                className="rounded-full border px-2 py-0.5 font-mono text-[10px] font-extrabold"
                style={{
                  backgroundColor: tone.chipBg,
                  borderColor: tone.chipBorder,
                  color: tone.deep,
                }}
              >
                {entry.letters.length} huruf
              </span>
            </div>
            <p className="text-xs font-medium text-[#6F7894]">{tone.subtitle}</p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            {artworkId ? (
              <OriasNumerologyArtwork
                number={artworkId}
                size={46}
                showAura
                showSparkles={false}
                animated={false}
              />
            ) : (
              <span
                translate="no"
                className="notranslate flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#D8CEFA] bg-[#FAF8FF] font-display text-lg font-extrabold text-[#9A91B8]"
              >
                0
              </span>
            )}
          </div>
        </div>

        {/* Compound Reduction Chain (e.g. 47 → 11 → 2) */}
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((step, idx) => {
            const isFinal = idx === steps.length - 1;
            return (
              <span key={`${step}-${idx}`} className="inline-flex items-center gap-1.5">
                <span
                  translate="no"
                  className={`notranslate rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                    isFinal
                      ? 'bg-[#5227CC] text-white'
                      : 'border border-[#E5DCFA] bg-[#F6F3FF] text-[#5227CC]'
                  }`}
                >
                  {step}
                </span>
                {!isFinal && (
                  <span className="font-mono text-[10px] font-bold text-[#B0A5D4]">→</span>
                )}
              </span>
            );
          })}
        </div>

        {/* Tactile Letter Tile Chips */}
        <div className="pt-2.5 border-t border-[#EFEAF9]">
          {entry.letters.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {entry.letters.map((letter, idx) => (
                <span
                  key={`${letter}-${idx}`}
                  translate="no"
                  className="notranslate inline-flex h-7 w-7 items-center justify-center rounded-[9px] border font-display text-xs font-extrabold shadow-[0_2px_0_rgba(202,190,240,0.45)]"
                  style={{
                    backgroundColor: tone.bg,
                    borderColor: tone.border,
                    color: tone.deep,
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
          ) : (
            <span className="inline-block rounded-full border border-dashed border-[#E2D9FA] bg-[#FAF8FF] px-3 py-1 text-[11px] font-semibold text-[#8A82A8]">
              Tidak ada huruf pada bidang ini
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * OriasNumerologyPlanesCard — 4-Quadrant Planes of Expression Matrix
 * Displays Physical · Mental · Emotional · Intuitive quadrants with letter chips & compound reductions.
 */
export function OriasNumerologyPlanesCard({
  title = 'Planes of Expression · 4 Bidang Ekspresi',
  planes,
  className = '',
  testId = 'orias-numerology-planes-card',
}: OriasNumerologyPlanesCardProps) {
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
        {/* Unique Thematic Backdrop: 4-Point Sacred Expression Compass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 90"
            fill="none"
            className="absolute top-0 right-0 h-[86px] w-[300px] opacity-80"
            preserveAspectRatio="xMaxYMin slice"
          >
            <circle cx="620" cy="42" r="28" stroke="#DFD4FC" strokeWidth="1.4" strokeDasharray="4 4" />
            <line x1="620" y1="8" x2="620" y2="76" stroke="#C4B5FD" strokeWidth="1.4" />
            <line x1="586" y1="42" x2="654" y2="42" stroke="#C4B5FD" strokeWidth="1.4" />
            <polygon points="620,26 626,42 620,58 614,42" fill="#FFF7D6" stroke="#D97706" strokeWidth="1.2" />
            <NumerologySparkle cx={566} cy={24} r={3.8} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        <div className="relative z-10">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
          {planes.map((entry) => (
            <PlaneQuadrantCard key={entry.plane} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
