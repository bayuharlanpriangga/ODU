import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { OriasNumerologyArtwork } from '../OriasNumerologyArtwork';
import {
  NUMEROLOGY_CARD_SHELL,
  NumerologySparkle,
  resolveNumerologyArtworkId,
  useNumerologyInspectProps,
} from './shared';

export interface OriasNumerologyBirthCoreStat {
  id: string;
  label: string;
  value: string | number;
  caption?: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyLifeCycle {
  id: string;
  label: string;
  ageRange: string;
  number: string | number;
  isCurrent?: boolean;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyPinnacleChallengePair {
  id: string;
  stageLabel: string;
  ageRange: string;
  pinnacle: string | number;
  challenge: string | number;
  isCurrent?: boolean;
  interpretation?: OriasInterpretationItem;
}

export interface OriasNumerologyCyclesTimelineProps {
  title?: string;
  coreStats: readonly OriasNumerologyBirthCoreStat[];
  lifeCycles: readonly OriasNumerologyLifeCycle[];
  pinnacleChallenges: readonly OriasNumerologyPinnacleChallengePair[];
  className?: string;
  testId?: string;
}

function BirthCoreTile({ stat }: { stat: OriasNumerologyBirthCoreStat }) {
  const artworkId = resolveNumerologyArtworkId(stat.value);
  const item: OriasInterpretationItem = stat.interpretation ?? {
    id: `numerology-birth-stat-${stat.id}`,
    eyebrow: 'Date of Birth · Fondasi Lahir',
    badge: String(stat.value),
    title: stat.label,
    subtitle: stat.caption ?? `Getaran tanggal lahir: ${stat.value}`,
    tone: 'prism',
    icon: artworkId ? (
      <OriasNumerologyArtwork
        number={artworkId}
        size={54}
        showAura={false}
        showSparkles={false}
        animated={false}
      />
    ) : undefined,
    keywords: [stat.label, String(stat.value)],
    summary: `${stat.label} bernilai ${stat.value}${stat.caption ? ` (${stat.caption})` : ''}.`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-birth-stat-${stat.id}`}
      className={`relative rounded-[18px] transition-all duration-150 ${
        inspecting
          ? 'cursor-pointer bg-white'
          : 'border-[1.5px] border-[#DFD5FA] bg-white shadow-[0_3px_0_rgba(212,202,244,0.68)]'
      }`}
    >
      <div className="px-3.5 py-3 flex items-center justify-between gap-2.5">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6E678A] truncate">
            {stat.label}
          </p>
          {stat.caption && (
            <p className="text-[10.5px] font-medium text-[#7A819A] mt-0.5 truncate">
              {stat.caption}
            </p>
          )}
        </div>
        <span
          translate="no"
          className="notranslate shrink-0 rounded-full border border-[#DFD4FC] bg-[#F5F1FF] px-2.5 py-0.5 font-display text-sm font-extrabold text-[#5227CC]"
        >
          {stat.value}
        </span>
      </div>
    </div>
  );
}

function LifeCycleCard({ cycle, index }: { cycle: OriasNumerologyLifeCycle; index: number }) {
  const artworkId = resolveNumerologyArtworkId(cycle.number);
  const item: OriasInterpretationItem = cycle.interpretation ?? {
    id: `numerology-cycle-${cycle.id}`,
    eyebrow: `Life Cycle · Fase ${index + 1}`,
    badge: cycle.ageRange,
    title: `${cycle.label} — Angka ${cycle.number}`,
    subtitle: cycle.isCurrent ? 'Siklus kehidupan yang sedang aktif sekarang' : cycle.ageRange,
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
    keywords: [cycle.label, cycle.ageRange, `Angka ${cycle.number}`],
    summary: `${cycle.label} berlangsung pada ${cycle.ageRange} dengan getaran angka ${cycle.number}.`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-cycle-${cycle.id}`}
      className={`relative rounded-[20px] transition-all duration-150 ${
        inspecting ? 'cursor-pointer bg-white' : 'p-[1.75px]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: cycle.isCurrent
                ? NUMEROLOGY_CARD_SHELL.rim
                : NUMEROLOGY_CARD_SHELL.softRim,
              boxShadow: cycle.isCurrent
                ? NUMEROLOGY_CARD_SHELL.heroShadow
                : NUMEROLOGY_CARD_SHELL.innerShadow,
            }
      }
    >
      {cycle.isCurrent && !inspecting && (
        <div className="absolute -top-3.5 right-3 z-20">
          <OriasBadge tone="citrine" size="sm" sparkle>
            Now
          </OriasBadge>
        </div>
      )}

      <div
        className="relative rounded-[18.25px] p-4 flex items-center gap-3.5 text-[#1A1429]"
        style={{
          background: cycle.isCurrent
            ? 'linear-gradient(160deg, #FBF8FF 0%, #F4EEFF 52%, #FFFDF4 100%)'
            : 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)',
        }}
      >
        {artworkId ? (
          <OriasNumerologyArtwork
            number={artworkId}
            size={48}
            showAura
            showSparkles={false}
            animated={false}
          />
        ) : (
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFD5FA] bg-[#F5F1FF] font-display text-lg font-extrabold text-[#5227CC]">
            {cycle.number}
          </span>
        )}
        <div className="min-w-0">
          <span
            translate="no"
            className="notranslate font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E678A]"
          >
            {cycle.ageRange}
          </span>
          <h4 className="font-display text-sm sm:text-[15px] font-extrabold text-[#1A1429]">
            {cycle.label}
          </h4>
          <p className="font-mono text-[11px] font-bold text-[#5227CC]">
            Getaran {cycle.number}
          </p>
        </div>
      </div>
    </div>
  );
}

function PinnacleChallengeCard({ pair }: { pair: OriasNumerologyPinnacleChallengePair }) {
  const pinnacleArt = resolveNumerologyArtworkId(pair.pinnacle);
  const challengeArt = resolveNumerologyArtworkId(pair.challenge);
  const item: OriasInterpretationItem = pair.interpretation ?? {
    id: `numerology-pinnacle-${pair.id}`,
    eyebrow: `Pinnacle & Challenge · ${pair.ageRange}`,
    badge: `Puncak ${pair.pinnacle} · Tantangan ${pair.challenge}`,
    title: `${pair.stageLabel} (${pair.ageRange})`,
    subtitle: pair.isCurrent ? 'Babak Pinnacle & Challenge yang sedang berlangsung' : 'Babak perkembangan takdir',
    tone: 'prism',
    icon: pinnacleArt ? (
      <OriasNumerologyArtwork
        number={pinnacleArt}
        size={56}
        showAura={false}
        showSparkles={false}
        animated={false}
      />
    ) : undefined,
    keywords: [pair.stageLabel, pair.ageRange, `Pinnacle ${pair.pinnacle}`, `Challenge ${pair.challenge}`],
    summary: `Pada ${pair.ageRange}, peluang puncak (Pinnacle) bergetar pada angka ${pair.pinnacle} sedangkan pelajaran utama (Challenge) bergetar pada angka ${pair.challenge}.`,
  };
  const { inspecting, props: inspectProps } = useNumerologyInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`numerology-pinnacle-${pair.id}`}
      className={`relative rounded-[20px] h-full transition-all duration-150 ${
        inspecting ? 'cursor-pointer bg-white' : 'p-[1.75px]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: pair.isCurrent
                ? NUMEROLOGY_CARD_SHELL.rim
                : NUMEROLOGY_CARD_SHELL.softRim,
              boxShadow: pair.isCurrent
                ? NUMEROLOGY_CARD_SHELL.heroShadow
                : NUMEROLOGY_CARD_SHELL.innerShadow,
            }
      }
    >
      {pair.isCurrent && !inspecting && (
        <div className="absolute -top-3.5 right-3 z-20">
          <OriasBadge tone="citrine" size="sm" sparkle>
            Now
          </OriasBadge>
        </div>
      )}

      <div
        className="relative rounded-[18.25px] h-full p-4 flex flex-col justify-between gap-3 text-[#1A1429]"
        style={{
          background: pair.isCurrent
            ? 'linear-gradient(165deg, #FBF8FF 0%, #F4EEFF 48%, #FFFDF4 100%)'
            : 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)',
        }}
      >
        <div>
          <span
            translate="no"
            className="notranslate inline-block rounded-full border border-[#E5DCFA] bg-[#F6F3FF] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5227CC]"
          >
            {pair.ageRange}
          </span>
          <h4 className="mt-1.5 font-display text-sm font-extrabold text-[#1A1429]">
            {pair.stageLabel}
          </h4>
        </div>

        {/* Paired Pinnacle (Peak) vs Challenge (Lesson) */}
        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#EFEAF9]">
          <div className="pt-2 flex flex-col items-center text-center gap-1">
            <span className="font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#5227CC]">
              Pinnacle
            </span>
            {pinnacleArt ? (
              <OriasNumerologyArtwork
                number={pinnacleArt}
                size={40}
                showAura={false}
                showSparkles={false}
                animated={false}
              />
            ) : (
              <span className="font-display text-xl font-extrabold text-[#5227CC]">
                {pair.pinnacle}
              </span>
            )}
            <span translate="no" className="notranslate font-mono text-[10.5px] font-bold text-[#1A1429]">
              {pair.pinnacle}
            </span>
          </div>

          <div className="pt-2 border-l border-[#EFEAF9] flex flex-col items-center text-center gap-1">
            <span className="font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#B45309]">
              Challenge
            </span>
            {challengeArt ? (
              <OriasNumerologyArtwork
                number={challengeArt}
                size={40}
                showAura={false}
                showSparkles={false}
                animated={false}
              />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6DC84] bg-[#FFFBEB] font-display text-lg font-extrabold text-[#B45309]">
                {pair.challenge}
              </span>
            )}
            <span translate="no" className="notranslate font-mono text-[10.5px] font-bold text-[#1A1429]">
              {pair.challenge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * OriasNumerologyCyclesTimeline — Date of Birth Life Cycles, Pinnacles & Challenges Board
 * Transforms flat two-column lists into a playful structured timeline with OriasBadge "Now" clouds.
 */
export function OriasNumerologyCyclesTimeline({
  title = 'Date of Birth · Siklus & Pinnacle',
  coreStats,
  lifeCycles,
  pinnacleChallenges,
  className = '',
  testId = 'orias-numerology-cycles-timeline',
}: OriasNumerologyCyclesTimelineProps) {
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
        {/* Unique Thematic Backdrop: Celestial Hourglass & Milestone Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 720 96"
            fill="none"
            className="absolute top-0 right-0 h-[86px] w-[360px] opacity-80"
            preserveAspectRatio="xMaxYMin slice"
          >
            {/* Geometric Hourglass Silhouette */}
            <path
              d="M 628 14 H 676 L 652 46 L 676 78 H 628 L 652 46 Z"
              fill="#F5F1FF"
              fillOpacity="0.65"
              stroke="#C4B5FD"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <line x1="480" y1="46" x2="622" y2="46" stroke="#DFD5FA" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="520" cy="46" r="4" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
            <circle cx="570" cy="46" r="4" fill="#8FD1FC" stroke="#2563EB" strokeWidth="1.2" />
            <NumerologySparkle cx={686} cy={22} r={4} />
          </svg>
        </div>

        <div className="relative z-10">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
        </div>

        {/* 1. Core Birth Stats Strip */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {coreStats.map((stat) => (
            <BirthCoreTile key={stat.id} stat={stat} />
          ))}
        </div>

        {/* 2. Three Life Cycles Track */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#5227CC]">
              3 Siklus Kehidupan · Life Cycles
            </span>
            <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-[#DFD5FA] via-[#CBE4FC] to-transparent" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
            {lifeCycles.map((cycle, idx) => (
              <LifeCycleCard key={cycle.id} cycle={cycle} index={idx} />
            ))}
          </div>
        </div>

        {/* 3. Four Paired Pinnacle & Challenge Stages */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#5227CC]">
              4 Babak Pinnacle &amp; Challenge
            </span>
            <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-[#DFD5FA] via-[#F6DC84] to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1 items-stretch">
            {pinnacleChallenges.map((pair) => (
              <PinnacleChallengeCard key={pair.id} pair={pair} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
