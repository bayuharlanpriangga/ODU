import {
  getZiWeiSiHuaById,
  getZiWeiStarById,
  type OriasZiWeiSiHuaId,
  type OriasZiWeiStarId,
} from '../../../../lib/catalogs/Metaphysics/ziWei';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasZiWeiArtwork } from '../OriasZiWeiArtwork';
import {
  ZIWEI_CARD_SHELL,
  ZiWeiSparkle,
  useZiWeiInspectProps,
} from './shared';

export interface OriasZiWeiRulingStarEntry {
  role: 'Ming Zhu' | 'Shen Zhu';
  hanziRole: string;
  starId: OriasZiWeiStarId;
  caption?: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasZiWeiSiHuaBindingEntry {
  siHuaId: OriasZiWeiSiHuaId;
  starId: OriasZiWeiStarId;
  palaceLabel: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasZiWeiSiHuaCardProps {
  title?: string;
  rulingStars: readonly [OriasZiWeiRulingStarEntry, OriasZiWeiRulingStarEntry];
  transformations: readonly OriasZiWeiSiHuaBindingEntry[];
  className?: string;
  testId?: string;
}

function RulingStarTile({ entry }: { entry: OriasZiWeiRulingStarEntry }) {
  const star = getZiWeiStarById(entry.starId);
  const item: OriasInterpretationItem = entry.interpretation ?? {
    id: `ziwei-ruling-${entry.role.toLowerCase().replace(/\s+/g, '-')}`,
    eyebrow: `Ruling Star · ${entry.role} (${entry.hanziRole})`,
    badge: star ? `${star.name} ${star.hanzi}` : entry.starId,
    title: star ? `${star.name} — ${star.titleId}` : entry.starId,
    subtitle: entry.caption ?? star?.title ?? '',
    tone: 'prism',
    icon: <OriasZiWeiArtwork id={entry.starId} size={56} showAura={false} showSparkles={false} />,
    keywords: star ? [...star.keywords] : [entry.role],
    summary: star?.description ?? '',
  };
  const { inspecting, props: inspectProps } = useZiWeiInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`ziwei-ruling-${entry.role.toLowerCase().replace(/\s+/g, '-')}`}
      className={`relative rounded-[20px] h-full transition-all duration-150 ${
        inspecting ? 'cursor-pointer bg-white' : 'p-[1.75px]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: ZIWEI_CARD_SHELL.softRim,
              boxShadow: ZIWEI_CARD_SHELL.innerShadow,
            }
      }
    >
      <div
        className="relative rounded-[18.25px] h-full p-4 flex items-center gap-3.5 text-[#1A1429]"
        style={{ background: 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)' }}
      >
        <OriasZiWeiArtwork id={entry.starId} size={58} showAura showSparkles={false} />
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              translate="no"
              className="notranslate font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6E678A]"
            >
              {entry.role}
            </span>
            <span
              translate="no"
              className="notranslate rounded-full border border-[#DFD4FC] bg-[#F5F1FF] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#5227CC]"
            >
              {entry.hanziRole}
            </span>
          </div>
          <h4 translate="no" className="notranslate font-display text-base font-extrabold text-[#1A1429]">
            {star?.name} {star?.hanzi}
          </h4>
          <p className="text-xs font-medium text-[#646B82]">
            {entry.caption ?? star?.titleId}
          </p>
        </div>
      </div>
    </div>
  );
}

function SiHuaBindingTile({ entry }: { entry: OriasZiWeiSiHuaBindingEntry }) {
  const siHua = getZiWeiSiHuaById(entry.siHuaId);
  const star = getZiWeiStarById(entry.starId);
  const p = siHua?.palette;

  const item: OriasInterpretationItem = entry.interpretation ?? {
    id: `ziwei-sihua-${entry.siHuaId}`,
    eyebrow: `Si Hua · ${siHua?.titleId ?? entry.siHuaId}`,
    badge: `${siHua?.name ?? ''} → ${star?.name ?? ''}`,
    title: `${siHua?.name} (${siHua?.hanzi}) di ${star?.name}`,
    subtitle: `Istana: ${entry.palaceLabel}`,
    tone: 'prism',
    icon: <OriasZiWeiArtwork id={entry.siHuaId} size={56} showAura={false} showSparkles={false} />,
    keywords: siHua ? [...siHua.keywords, entry.palaceLabel] : [entry.palaceLabel],
    summary: siHua?.description ?? '',
  };
  const { inspecting, props: inspectProps } = useZiWeiInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`ziwei-sihua-${entry.siHuaId}`}
      className={`relative rounded-[20px] h-full transition-all duration-150 ${
        inspecting ? 'cursor-pointer bg-white' : 'p-[1.75px]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: ZIWEI_CARD_SHELL.softRim,
              boxShadow: ZIWEI_CARD_SHELL.innerShadow,
            }
      }
    >
      <div
        className="relative rounded-[18.25px] h-full p-4 flex flex-col items-center text-center justify-between gap-2.5 text-[#1A1429]"
        style={{ background: 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)' }}
      >
        <OriasZiWeiArtwork id={entry.siHuaId} size={56} showAura showSparkles={false} />

        <div className="space-y-0.5">
          <span
            translate="no"
            className="notranslate block font-mono text-[10.5px] font-extrabold uppercase tracking-wider"
            style={{ color: p?.rich ?? '#5227CC' }}
          >
            {siHua?.name} · {siHua?.hanzi}
          </span>
          <h4 translate="no" className="notranslate font-display text-base font-extrabold text-[#1A1429]">
            {star?.name} {star?.hanzi}
          </h4>
          <p className="text-[11px] font-medium text-[#646B82]">{siHua?.titleId}</p>
        </div>

        <span
          className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-extrabold"
          style={{
            backgroundColor: p?.softBg ?? '#F5F1FF',
            borderColor: p?.border ?? '#DFD4FC',
            color: p?.rich ?? '#5227CC',
          }}
        >
          {entry.palaceLabel}
        </span>
      </div>
    </div>
  );
}

/**
 * OriasZiWeiSiHuaCard — Ruling Stars (Ming Zhu · Shen Zhu) & Four Transformations (Si Hua) Board
 */
export function OriasZiWeiSiHuaCard({
  title = 'Si Hua (四化) & Bintang Penguasa',
  rulingStars,
  transformations,
  className = '',
  testId = 'orias-ziwei-sihua-card',
}: OriasZiWeiSiHuaCardProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ZIWEI_CARD_SHELL.rim,
        boxShadow: ZIWEI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-5 text-[#1A1429]"
        style={{ background: ZIWEI_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: 4-Quadrant Transformation Seal Crest */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 90"
            fill="none"
            className="absolute top-0 right-0 h-[84px] w-[280px] opacity-80"
            preserveAspectRatio="xMaxYMin slice"
          >
            <rect x="572" y="16" width="52" height="52" rx="14" stroke="#DFD4FC" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="598" cy="42" r="14" fill="#FFF7D6" stroke="#D97706" strokeWidth="1.2" />
            <ZiWeiSparkle cx={544} cy={28} r={4} />
            <ZiWeiSparkle cx={644} cy={58} r={3.6} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        <div className="relative z-10">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
        </div>

        {/* 1. Ruling Stars (Ming Zhu & Shen Zhu) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
          {rulingStars.map((entry) => (
            <RulingStarTile key={entry.role} entry={entry} />
          ))}
        </div>

        {/* 2. Four Transformations (Hua Lu · Quan · Ke · Ji) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
          {transformations.map((entry) => (
            <SiHuaBindingTile key={entry.siHuaId} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
