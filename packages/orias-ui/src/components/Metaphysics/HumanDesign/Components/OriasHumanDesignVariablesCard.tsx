import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import {
  HD_CARD_SHELL,
  HdSparkle,
  useHdInspectProps,
  type OriasHumanDesignStream,
} from './shared';

export interface OriasHumanDesignVariableEntry {
  id: string;
  /** Variable dimension label (e.g. `'Lingkungan'`, `'Motivasi'`, `'Pencernaan'`) */
  label: string;
  /** Primary value (e.g. `'Internal Markets'`, `'Innocence'`) */
  value: string;
  /** Color / Tone / Transference caption (e.g. `'Color 2 · Observed (Left)'`) */
  meta?: string;
  /** Optional PHS arrow direction (`'left'` = Strategic/Active, `'right'` = Receptive/Passive) */
  direction?: 'left' | 'right';
  /** Optional stream color highlight (`'design'` rose vs `'personality'` amethyst) */
  stream?: OriasHumanDesignStream;
  interpretation?: OriasInterpretationItem;
}

export interface OriasHumanDesignVariablesCardProps {
  title?: string;
  /** Compact 4-arrow variable code (e.g. `'PLR · DLL'`) */
  variableCode?: string;
  entries: readonly OriasHumanDesignVariableEntry[];
  className?: string;
  testId?: string;
}

function buildFallbackVariableItem(entry: OriasHumanDesignVariableEntry): OriasInterpretationItem {
  return {
    id: `hd-var-${entry.id}`,
    eyebrow: `Human Design · ${entry.label}`,
    badge: entry.direction ? (entry.direction === 'left' ? '← Left' : '→ Right') : entry.label,
    title: `${entry.label}: ${entry.value}`,
    subtitle: entry.meta ?? entry.label,
    tone: 'prism',
    keywords: [entry.label, entry.value],
    summary: `Variabel ${entry.label} (${entry.value})${entry.meta ? ` — ${entry.meta}` : ''} menunjukkan cara alami tubuh dan kognisimu memproses energi serta lingkungan.`,
  };
}

function VariableTile({ entry }: { entry: OriasHumanDesignVariableEntry }) {
  const item = entry.interpretation ?? buildFallbackVariableItem(entry);
  const { inspecting, props: inspectProps } = useHdInspectProps(item);

  const isDesign = entry.stream === 'design';
  const dotBg = isDesign ? '#E11D48' : '#5227CC';
  const badgeStyle = isDesign
    ? { background: '#FFF2F6', borderColor: '#F7C2D2', color: '#BE123C' }
    : { background: '#F5F0FF', borderColor: '#D7C9FA', color: '#5227CC' };

  return (
    <div
      {...inspectProps}
      data-testid={`hd-variable-tile-${entry.id}`}
      className={`relative rounded-[18px] border-[1.5px] bg-white px-4 py-3.5 transition-all duration-150 space-y-1.5 ${
        inspecting ? 'cursor-pointer' : 'border-[#E6DFFA]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: isDesign
                ? 'linear-gradient(155deg, #FFFFFF 0%, #FFF7FA 100%)'
                : 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 100%)',
              boxShadow: HD_CARD_SHELL.subCardShadow,
            }
      }
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E678A]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full shrink-0"
            style={{ background: dotBg }}
          />
          <span>{entry.label}</span>
        </span>

        {entry.direction && (
          <span
            translate="no"
            className="notranslate inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-extrabold"
            style={badgeStyle}
          >
            <span>{entry.direction === 'left' ? '←' : '→'}</span>
            <span>{entry.direction === 'left' ? 'Left' : 'Right'}</span>
          </span>
        )}
      </div>

      <p className="font-display text-sm sm:text-[15px] font-extrabold text-[#1A1429] leading-snug">
        {entry.value}
      </p>

      {entry.meta && (
        <p className="text-[11px] font-medium text-[#646B82] leading-relaxed">{entry.meta}</p>
      )}
    </div>
  );
}

/**
 * OriasHumanDesignVariablesCard — Playful 4-Arrows PHS & Cognition Board
 * Transforms Human Design Cognition / Variables lists into tactile 3D tiles crowned
 * by the signature 4-arrow Design (rose) & Personality (amethyst) directional crest.
 */
export function OriasHumanDesignVariablesCard({
  title = 'Cognition & Variables',
  variableCode,
  entries,
  className = '',
  testId = 'orias-hd-variables-card',
}: OriasHumanDesignVariablesCardProps) {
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
        {/* Unique Thematic Backdrop: Playful 3D Plump 4-Arrow PHS Crest · Head/Ajna Twin Triangles · Cognition Eye */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 660 110"
            fill="none"
            className="absolute top-0 right-0 h-[96px] w-full opacity-90"
            preserveAspectRatio="xMaxYMin slice"
          >
            {/* Soft Radar Wave behind PHS Arrows */}
            <path
              d="M 270 18 Q 430 76 620 22"
              stroke="#D8CBFA"
              strokeWidth="1.6"
              strokeDasharray="5 6"
            />

            {/* Left Pair — Plump 3D Rose Design Arrows (Digestion & Environment) */}
            <g transform="translate(362 12)">
              {/* Top Rose Pill Arrow ← */}
              <g transform="translate(0 0)">
                <path d="M 46 8 H 14 L 20 2 L 4 12 L 20 22 L 14 16 H 46 A 4 4 0 0 0 46 8 Z" transform="translate(0 2.5)" fill="#F3A7BF" opacity="0.65" />
                <path d="M 46 8 H 14 L 20 2 L 4 12 L 20 22 L 14 16 H 46 A 4 4 0 0 0 46 8 Z" fill="#FFE6EE" stroke="#E11D48" strokeWidth="1.6" strokeLinejoin="round" />
              </g>
              {/* Bottom Rose Pill Arrow ← */}
              <g transform="translate(8 28)">
                <path d="M 42 7 H 13 L 18 2 L 4 10.5 L 18 19 L 13 14 H 42 A 3.5 3.5 0 0 0 42 7 Z" transform="translate(0 2)" fill="#F3A7BF" opacity="0.6" />
                <path d="M 42 7 H 13 L 18 2 L 4 10.5 L 18 19 L 13 14 H 42 A 3.5 3.5 0 0 0 42 7 Z" fill="#FFF0F5" stroke="#F43F5E" strokeWidth="1.5" strokeLinejoin="round" />
              </g>
            </g>

            {/* Center 3D Head & Ajna Twin-Triangle PHS Emblem */}
            <g transform="translate(432 8)">
              <path d="M 24 2 L 44 30 H 4 Z" transform="translate(0 2.5)" fill="#E7C865" opacity="0.6" />
              <path d="M 24 2 L 44 30 H 4 Z" fill="#FFF7D6" stroke="#D99B00" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M 8 36 H 40 L 24 58 Z" transform="translate(0 2.5)" fill="#8FE0BE" opacity="0.6" />
              <path d="M 8 36 H 40 L 24 58 Z" fill="#E6FDF4" stroke="#059669" strokeWidth="1.7" strokeLinejoin="round" />
              <HdSparkle cx={24} cy={20} r={4.2} />
            </g>

            {/* Right Pair — Plump 3D Amethyst Personality Arrows (Perspective & Motivation) */}
            <g transform="translate(492 12)">
              {/* Top Amethyst Pill Arrow → */}
              <g transform="translate(0 0)">
                <path d="M 4 8 H 36 L 30 2 L 46 12 L 30 22 L 36 16 H 4 A 4 4 0 0 1 4 8 Z" transform="translate(0 2.5)" fill="#C0AEF8" opacity="0.65" />
                <path d="M 4 8 H 36 L 30 2 L 46 12 L 30 22 L 36 16 H 4 A 4 4 0 0 1 4 8 Z" fill="#F2ECFF" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
              </g>
              {/* Bottom Sky-Amethyst Pill Arrow → */}
              <g transform="translate(0 28)">
                <path d="M 4 7 H 33 L 28 2 L 42 10.5 L 28 19 L 33 14 H 4 A 3.5 3.5 0 0 1 4 7 Z" transform="translate(0 2)" fill="#9ECDFC" opacity="0.6" />
                <path d="M 4 7 H 33 L 28 2 L 42 10.5 L 28 19 L 33 14 H 4 A 3.5 3.5 0 0 1 4 7 Z" fill="#EDF7FF" stroke="#2563EB" strokeWidth="1.5" strokeLinejoin="round" />
              </g>
            </g>

            {/* Playful Outer-Vision Eye Charm on Far Right */}
            <g transform="translate(572 18)">
              <path
                d="M 2 18 C 12 4 32 4 42 18 C 32 32 12 32 2 18 Z"
                transform="translate(0 2.5)"
                fill="#C5B4FA"
                opacity="0.55"
              />
              <path
                d="M 2 18 C 12 4 32 4 42 18 C 32 32 12 32 2 18 Z"
                fill="#FFFFFF"
                stroke="#7C5AF0"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <circle cx="22" cy="18" r="6.5" fill="#93D2FF" stroke="#2563EB" strokeWidth="1.4" />
              <circle cx="22" cy="18" r="2.8" fill="#5227CC" />
              <circle cx="20" cy="16" r="1.4" fill="#FFFFFF" />
            </g>

            <HdSparkle cx={344} cy={22} r={4.6} />
            <HdSparkle cx={558} cy={52} r={4.4} fill="#F43F5E" stroke="#BE123C" />
            <HdSparkle cx={626} cy={20} r={4} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
            {variableCode && (
              <span
                translate="no"
                className="notranslate rounded-full border border-[#E5DCFA] bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-[#5227CC]"
              >
                {variableCode}
              </span>
            )}
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {entries.map((entry) => (
            <VariableTile key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
