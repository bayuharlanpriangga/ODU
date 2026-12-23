import {
  getTzolkinNawalById,
  type OriasTzolkinNawalId,
} from '../../../../lib/catalogs/Metaphysics/tzolkin';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasTzolkinNawalArtwork } from '../Artwork/Nawal/Nawal';
import {
  MayanToneGlyph,
  TZOLKIN_CARD_SHELL,
  TZOLKIN_TONE_NAMES,
  TzolkinSparkle,
  useTzolkinInspectProps,
} from './shared';

export interface OriasTzolkinWavespellCardProps {
  /** Wavespell initiating Nawal ID (e.g. `'red-dragon'`) */
  nawalId: OriasTzolkinNawalId;
  /** Current day/tone 1–13 within the Wavespell (e.g. `5`) */
  currentTone: number;
  /** Optional custom heading (defaults to `<Nawal Name> Wavespell`) */
  title?: string;
  /** Optional click callback when a day stone 1–13 is clicked (outside inspect mode) */
  onSelectTone?: (tone: number) => void;
  interpretation?: OriasInterpretationItem;
  className?: string;
  testId?: string;
}

const WAVESPELL_TONES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] as const;

function ToneSteppingStone({
  tone,
  isActive,
  isPassed,
  wavespellName,
  onSelectTone,
}: {
  tone: number;
  isActive: boolean;
  isPassed: boolean;
  wavespellName: string;
  onSelectTone?: (tone: number) => void;
}) {
  const toneName = TZOLKIN_TONE_NAMES[tone] ?? `Tone ${tone}`;
  const item: OriasInterpretationItem = {
    id: `tz-wavespell-tone-${tone}`,
    eyebrow: `${wavespellName} · Hari ke-${tone}`,
    badge: `Tone ${tone} · ${toneName}`,
    title: `Tone ${tone}: ${toneName}`,
    subtitle: `${wavespellName} · Siklus 13 Hari`,
    tone: 'prism',
    keywords: [toneName, `Tone ${tone}`, wavespellName],
    summary: `Hari ke-${tone} (${toneName}) di dalam ${wavespellName} menandai tahapan khusus perkembangan energi dalam siklus 13 hari Tzolk'in.`,
  };
  const { inspecting, props: inspectProps } = useTzolkinInspectProps(item);

  return (
    <button
      type="button"
      {...inspectProps}
      onClick={(e) => {
        if (inspecting) {
          (inspectProps.onClick as ((ev: typeof e) => void) | undefined)?.(e);
          return;
        }
        onSelectTone?.(tone);
      }}
      data-testid={`tzolkin-wavespell-day-${tone}`}
      aria-pressed={isActive}
      className={`relative rounded-[14px] border-[1.5px] px-1.5 py-2 flex flex-col items-center justify-between gap-1.5 transition-all duration-150 cursor-pointer ${
        inspecting
          ? 'bg-white'
          : isActive
            ? 'bg-[#5227CC] border-[#3C17A6] text-white -translate-y-0.5 shadow-[0_4px_0_#3A1898]'
            : isPassed
              ? 'bg-[#F4F0FF] border-[#D6C7FA] text-[#4A1FD1] shadow-[0_2.5px_0_rgba(202,190,240,0.7)] hover:-translate-y-0.5'
              : 'bg-white border-[#E7E2F7] text-[#6E678A] shadow-[0_2px_0_rgba(224,218,244,0.65)] hover:border-[#C5B4FA]'
      }`}
    >
      <div className="h-5 flex items-center justify-center">
        <MayanToneGlyph tone={tone} size="sm" inverted={isActive && !inspecting} />
      </div>
      <span
        translate="no"
        className={`notranslate font-mono text-[10.5px] font-black tabular-nums leading-none ${
          isActive && !inspecting ? 'text-white' : isPassed ? 'text-[#5227CC]' : 'text-[#6E678A]'
        }`}
      >
        {tone}
      </span>
    </button>
  );
}

/**
 * OriasTzolkinWavespellCard — Playful 13-Tone Galactic Wavespell Stepper
 * Showcases the Wavespell Nawal medallion and 13 authentic Mayan Dot-and-Bar
 * stepping stones with interactive selection and Magic Inspection support.
 */
export function OriasTzolkinWavespellCard({
  nawalId,
  currentTone,
  title,
  onSelectTone,
  interpretation,
  className = '',
  testId = 'orias-tzolkin-wavespell-card',
}: OriasTzolkinWavespellCardProps) {
  const nawal = getTzolkinNawalById(nawalId);
  const clampedTone = Math.max(1, Math.min(13, Math.round(currentTone)));
  const resolvedTitle = title ?? `${nawal?.name ?? nawalId} Wavespell`;
  const activeToneName = TZOLKIN_TONE_NAMES[clampedTone] ?? `Tone ${clampedTone}`;

  const headerItem: OriasInterpretationItem = interpretation ?? {
    id: `tz-wavespell-${nawalId}`,
    eyebrow: 'Galactic Wavespell · 13-Day Cycle',
    badge: `Hari ${clampedTone} / 13`,
    title: resolvedTitle,
    subtitle: `${nawal?.mayanName ?? ''} · ${nawal?.power ?? ''} · Tone ${clampedTone} (${activeToneName})`,
    tone: 'prism',
    icon: <OriasTzolkinNawalArtwork nawalId={nawalId} size={54} showAura={false} />,
    keywords: [nawal?.name ?? nawalId, activeToneName, '13 Hari'],
    summary: `Wavespell ${nawal?.name ?? nawalId} adalah siklus pertumbuhan 13 hari; posisi hari ke-${clampedTone} (${activeToneName}) menunjukkan fase kematangan tujuanmu.`,
  };
  const { inspecting: headerInspecting, props: headerInspectProps } =
    useTzolkinInspectProps(headerItem);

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
        {/* Unique Thematic Backdrop: 13-Step Mayan Pyramid Ascent Wave Silhouette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 600 100"
            fill="none"
            className="absolute top-0 right-0 h-[92px] w-[420px] opacity-80"
          >
            {/* Ascending Stepped Wavespell Staircase */}
            <path
              d="M 180 76 H 222 V 62 H 264 V 48 H 306 V 34 H 348 V 20 H 398 V 34 H 442 V 48 H 486 V 62 H 540"
              stroke="#D8CBFA"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="373" cy="20" r="6" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.6" />
            <TzolkinSparkle cx={373} cy={8} r={4.4} />
            <TzolkinSparkle cx={484} cy={46} r={3.8} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div
            {...headerInspectProps}
            className={`inline-flex items-center gap-3.5 rounded-[18px] px-2 py-1 -mx-2 transition-all ${
              headerInspecting ? 'cursor-pointer' : ''
            }`}
          >
            <OriasTzolkinNawalArtwork nawalId={nawalId} size={60} />
            <div className="min-w-0">
              <h3
                translate="no"
                className="notranslate font-display text-base sm:text-lg font-extrabold text-[#1A1429] leading-tight"
              >
                {resolvedTitle}
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-[#545A6E]">
                Hari ke-<strong className="font-extrabold text-[#5227CC]">{clampedTone}</strong> dari 13 ·{' '}
                <span translate="no" className="notranslate font-mono text-[11px] font-bold text-[#9A6700]">
                  {activeToneName}
                </span>
              </p>
            </div>
          </div>

          <span
            translate="no"
            className="notranslate rounded-full border border-[#DFD5FA] bg-white px-3 py-1 font-mono text-[10.5px] font-extrabold text-[#5227CC] shadow-[0_2px_0_rgba(218,208,246,0.65)]"
          >
            Tone {clampedTone} / 13
          </span>
        </div>

        {/* 13 Tactile Mayan Dot-and-Bar Stepping Stones */}
        <div className="relative z-10 grid grid-cols-5 sm:grid-cols-7 lg:grid-cols-13 gap-2">
          {WAVESPELL_TONES.map((t) => (
            <ToneSteppingStone
              key={t}
              tone={t}
              isActive={t === clampedTone}
              isPassed={t < clampedTone}
              wavespellName={resolvedTitle}
              onSelectTone={onSelectTone}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
