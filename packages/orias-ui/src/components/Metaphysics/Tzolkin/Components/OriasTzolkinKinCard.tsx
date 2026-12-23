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

export interface OriasTzolkinKinCardProps {
  /** Kin number 1–260 (e.g. `5`) */
  kin: number;
  /** Galactic Tone 1–13 (e.g. `5`) */
  tone: number;
  /** Solar Seal / Nawal ID (e.g. `'red-serpent'`) */
  nawalId: OriasTzolkinNawalId;
  /** Full signature title (optional; auto-built from Color + Tone + Seal if omitted) */
  title?: string;
  /** Galactic affirmation quote */
  affirmation?: string;
  /** Override Action / Power / Essence triad */
  actionLabel?: string;
  powerLabel?: string;
  essenceLabel?: string;
  /** Optional custom Magic Inspection payload */
  interpretation?: OriasInterpretationItem;
  className?: string;
  testId?: string;
}

/**
 * OriasTzolkinKinCard — Playful Mayan Galactic Signature Hero Card
 * Showcases the 3D static Nawal medallion, tactile Mayan Dot-and-Bar Tone tablet,
 * carved affirmation scroll, and Action · Power · Essence triad blocks.
 */
export function OriasTzolkinKinCard({
  kin,
  tone,
  nawalId,
  title,
  affirmation,
  actionLabel,
  powerLabel,
  essenceLabel,
  interpretation,
  className = '',
  testId = 'orias-tzolkin-kin-card',
}: OriasTzolkinKinCardProps) {
  const nawal = getTzolkinNawalById(nawalId);
  const toneName = TZOLKIN_TONE_NAMES[tone] ?? `Tone ${tone}`;
  const resolvedTitle =
    title ??
    (nawal
      ? `${nawal.name.split(' ')[0]} ${toneName} ${nawal.name.split(' ').slice(1).join(' ')}`
      : `Kin ${kin}`);

  const action = actionLabel ?? nawal?.action ?? 'Initiating';
  const power = powerLabel ?? nawal?.power ?? 'Life Force';
  const essence = essenceLabel ?? nawal?.essence ?? 'Instinct';

  const resolvedItem: OriasInterpretationItem = interpretation ?? {
    id: `tz-kin-${kin}`,
    eyebrow: `Galactic Signature · Kin ${kin}`,
    badge: `Tone ${tone} · ${toneName}`,
    title: resolvedTitle,
    subtitle: `${nawal?.mayanName ?? ''} · ${action} · ${power} · ${essence}`,
    tone: 'prism',
    icon: <OriasTzolkinNawalArtwork nawalId={nawalId} size={56} showAura={false} />,
    keywords: [action, power, essence],
    summary:
      affirmation ??
      nawal?.description ??
      `Kin ${kin} (${resolvedTitle}) memadukan frekuensi Tone ${tone} (${toneName}) dengan arketipe ${nawal?.name ?? nawalId}.`,
  };

  const { inspecting, props: inspectProps } = useTzolkinInspectProps(resolvedItem);

  const pillars = [
    { label: 'Action', value: action, accent: '#D93829', bg: '#FFF5F5', border: '#F6C8C4' },
    { label: 'Power', value: power, accent: '#5227CC', bg: '#F6F2FF', border: '#D8C9FA' },
    { label: 'Essence', value: essence, accent: '#0A549E', bg: '#F2F9FF', border: '#BFE0FD' },
  ] as const;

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
        {/* Unique Thematic Backdrop: Carved Mayan Sun-Stone Dial Arcs & Stepped Temple Corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 540 320"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-80"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Sun-Stone Carved Calendar Arcs behind Left Nawal Medallion */}
            <circle cx="108" cy="148" r="98" stroke="#F0D484" strokeWidth="1.5" strokeDasharray="5 6" />
            <circle cx="108" cy="148" r="122" stroke="#D8CBFA" strokeWidth="1.2" strokeDasharray="3 7" />

            {/* Carved Stepped Maya Corner Fretwork Top-Right & Bottom-Right */}
            <path
              d="M 466 16 H 522 V 72 M 484 16 V 32 H 504 V 50 H 522"
              stroke="#E9CA68"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
            <path
              d="M 476 304 H 524 V 256 M 496 304 V 286 H 510 V 272 H 524"
              stroke="#C9B8FA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
            <TzolkinSparkle cx={444} cy={34} r={4.6} />
            <TzolkinSparkle cx={496} cy={246} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        {/* Header: Signature Title + 3D Mayan Dot-and-Bar Kin/Tone Tablet */}
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span
              translate="no"
              className="notranslate font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E678A]"
            >
              Galactic Signature{nawal?.mayanName ? ` · ${nawal.mayanName}` : ''}
            </span>
            <h3
              translate="no"
              className="notranslate font-display text-xl sm:text-2xl font-extrabold text-[#1A1429] leading-tight mt-0.5"
            >
              {resolvedTitle}
            </h3>
          </div>

          {/* 3D Mayan Tone Tablet */}
          <div
            translate="no"
            className="notranslate inline-flex items-center gap-3 rounded-[16px] border-[1.5px] border-[#DFD4FA] bg-white px-3.5 py-2 shadow-[0_3.5px_0_rgba(218,208,246,0.72)]"
          >
            <MayanToneGlyph tone={tone} size="md" />
            <div className="border-l border-[#EAE3FA] pl-3 text-left leading-tight">
              <p className="font-mono text-xs font-black text-[#5227CC]">Kin {kin}</p>
              <p className="font-mono text-[10px] font-bold text-[#6E678A]">Tone {tone}</p>
            </div>
          </div>
        </div>

        {/* Center Hero: Sculpted 3D Nawal Medallion + Affirmation Tablet */}
        <div
          {...inspectProps}
          className={`relative z-10 flex flex-col sm:flex-row items-center gap-5 rounded-[20px] border-[1.5px] bg-white p-4 transition-all duration-150 ${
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
            <OriasTzolkinNawalArtwork nawalId={nawalId} size={132} />
          </div>

          <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
            {affirmation ? (
              <blockquote className="rounded-[16px] border border-[#ECE6FA] bg-[#FBF9FF] px-4 py-3 text-xs sm:text-[13px] italic leading-relaxed text-[#403857]">
                &ldquo;{affirmation}&rdquo;
              </blockquote>
            ) : (
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#403857]">
                {nawal?.description}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-0.5">
              <span
                translate="no"
                className="notranslate rounded-full border border-[#F3DC86] bg-[#FFFBEB] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#9A6700]"
              >
                {toneName} Tone
              </span>
              {nawal?.direction && (
                <span className="rounded-full border border-[#E5DCFA] bg-[#F5F0FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]">
                  Arah {nawal.direction}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 3 Tactile Triad Pillars: Action · Power · Essence */}
        <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.label}
              className="rounded-[16px] border-[1.5px] px-3 py-3 text-center shadow-[0_3px_0_rgba(218,208,246,0.65)]"
              style={{ background: pillar.bg, borderColor: pillar.border }}
            >
              <p
                translate="no"
                className="notranslate font-mono text-[9.5px] font-extrabold uppercase tracking-wider"
                style={{ color: pillar.accent }}
              >
                {pillar.label}
              </p>
              <p className="mt-1 font-display text-xs sm:text-sm font-extrabold text-[#1A1429] truncate">
                {pillar.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
