import { OriasAstrologyIcon } from '../../../Metaphysics/Astrology/Icons/OriasAstrologyIcon';
import { OriasBaziArtwork } from '../../../Metaphysics/Bazi/OriasBaziArtwork';
import { OriasTooltip } from '../../../Modals/OriasTooltip';
import {
  getAstrologyIconById,
  type OriasAstrologyPlanetId,
} from '../../../../lib/catalogs/Metaphysics/astrology';
import { resolveBaziSymbolFromText } from '../../../../lib/catalogs/Metaphysics/bazi';
import {
  clampTzolkinKin,
  type OriasMetaFiveElement,
  type OriasMetaHdChannelSide,
  type OriasMetaInnerPlanetId,
  type OriasProfileMetaphysicsStats,
} from '../../../../lib/utils/TemplatePages/profileEcosystem';
import {
  Star4Svg,
  type OriasProfileEcosystemMetric,
} from '../ecosystemShared';

export interface OriasProfileMetaphysicsCardProps {
  stats: OriasProfileMetaphysicsStats;
  /** Optional summary & streak metrics rendered in the celestial top header strip */
  metrics?: readonly OriasProfileEcosystemMetric[];
  testId?: string;
}

const INNER_BODY_META: Record<
  OriasMetaInnerPlanetId,
  { label: string; short: string; iconId?: OriasAstrologyPlanetId }
> = {
  sun: { label: 'Sun', short: '☉', iconId: 'sun' },
  moon: { label: 'Moon', short: '☽', iconId: 'moon' },
  ascendant: { label: 'Ascendant', short: 'AC' },
  mercury: { label: 'Mercury', short: '☿', iconId: 'mercury' },
  venus: { label: 'Venus', short: '♀', iconId: 'venus' },
  mars: { label: 'Mars', short: '♂', iconId: 'mars' },
};

const FIVE_ELEMENT_STYLE: Record<
  OriasMetaFiveElement,
  { bg: string; border: string; text: string; dot: string }
> = {
  wood: {
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#065F46',
    dot: '#10B981',
  },
  fire: {
    bg: '#FFF1F2',
    border: '#FECDD3',
    text: '#9F1239',
    dot: '#E11D48',
  },
  earth: {
    bg: '#FFFBEB',
    border: '#FDE68A',
    text: '#92400E',
    dot: '#D97706',
  },
  metal: {
    bg: '#F8FAFC',
    border: '#CBD5E1',
    text: '#334155',
    dot: '#64748B',
  },
  water: {
    bg: '#F0F9FF',
    border: '#BAE6FD',
    text: '#075985',
    dot: '#0284C7',
  },
};

const HD_CHANNEL_SIDE_LABEL: Record<OriasMetaHdChannelSide, string> = {
  personality: 'Personality (Hitam · Sadar)',
  design: 'Design (Merah · Bawah Sadar)',
  both: 'Personality & Design (Hitam + Merah)',
};

/**
 * OriasProfileMetaphysicsCard — Unified 6-System Metaphysics Blueprint Grid
 * Renders Astrology (Inner Planets + Ascendant), Human Design (Type, Profile & Black/Red/Dual Channels),
 * Numerology (Self Number), Tzolkin (Kin Number), BaZi (Four Pillars + Ten Gods),
 * and Zi Wei Dou Shu (12 Palaces) cleanly inside a single Profile Ecosystem board.
 */
export function OriasProfileMetaphysicsCard({
  stats,
  metrics,
  testId = 'orias-profile-metaphysics',
}: OriasProfileMetaphysicsCardProps) {
  const hasAstrology = Boolean(stats.astrology && stats.astrology.length > 0);
  const hasHumanDesign = Boolean(stats.humanDesign);
  const hasNumerology = Boolean(stats.numerology);
  const hasTzolkin = Boolean(stats.tzolkin);
  const hasBazi = Boolean(stats.bazi);
  const hasZiWei = Boolean(stats.ziWeiPalaces && stats.ziWeiPalaces.length > 0);

  const hasTopRow = hasAstrology || hasHumanDesign || hasNumerology || hasTzolkin;
  const hasBottomRow = hasBazi || hasZiWei;

  const coreMetrics = (metrics ?? []).filter((m) => !/streak/i.test(m.label));
  const streakMetrics = (metrics ?? []).filter((m) => /streak/i.test(m.label));
  const hasSummaryStrip = coreMetrics.length > 0 || streakMetrics.length > 0;

  if (!hasSummaryStrip && !hasTopRow && !hasBottomRow) return null;

  return (
    <div className="space-y-4" data-testid={testId}>
      {/* Bespoke Celestial Observatory Summary & Cosmic Streak Strip */}
      {hasSummaryStrip && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          {coreMetrics.length > 0 && (
            <div
              className={`${
                streakMetrics.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
              } relative rounded-[18px] border border-[#DDD4FA] overflow-hidden flex flex-col justify-center shadow-[0_12px_28px_-22px_rgba(82,39,204,0.35)]`}
              style={{
                background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF7FF 65%, #F2F7FF 100%)',
              }}
            >
              <span
                aria-hidden="true"
                className="block absolute top-0 left-0 right-0 h-[3px]"
                style={{ background: 'linear-gradient(90deg, #5227CC 0%, #7C5CFF 52%, #FFD426 100%)' }}
              />
              <div
                className={`grid divide-y sm:divide-y-0 sm:divide-x divide-[#EAE3FB] ${
                  coreMetrics.length === 1
                    ? 'grid-cols-1'
                    : coreMetrics.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {coreMetrics.map((metric, idx) => (
                  <div key={metric.label} className="px-4 py-4 flex flex-col justify-center">
                    <div className="inline-flex items-center gap-1.5">
                      <p
                        className="font-display text-2xl font-extrabold tabular-nums leading-tight"
                        style={{ color: idx === 0 ? '#5227CC' : '#1A1429' }}
                      >
                        {metric.value}
                      </p>
                      {idx === 0 && <Star4Svg size={10} color="#FFD426" />}
                    </div>
                    <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] mt-1">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {streakMetrics.length > 0 && (
            <div
              className={`${
                coreMetrics.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
              } relative rounded-[18px] px-5 py-4 overflow-hidden text-white flex items-center`}
              style={{
                background: 'linear-gradient(135deg, #16102E 0%, #2C1861 58%, #162B52 100%)',
                boxShadow: '0 16px 32px -22px rgba(22,16,46,0.9)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -right-6 w-28 h-28 rounded-full blur-2xl opacity-40 bg-[#7C5CFF]"
              />
              <div className="relative z-10 w-full grid grid-cols-2 gap-4 divide-x divide-white/15">
                {streakMetrics.map((metric, idx) => {
                  const isBest = /terpanjang|rekor|best|maks/i.test(metric.label) || idx === 1;
                  return (
                    <div key={metric.label} className={idx > 0 ? 'pl-4' : ''}>
                      <div className="inline-flex items-center gap-1.5">
                        {!isBest && (
                          <span className="relative inline-flex w-2 h-2">
                            <span className="orias-badge-sonar absolute inset-0 rounded-full bg-[#34D399]" />
                            <span className="relative w-2 h-2 rounded-full bg-[#34D399]" />
                          </span>
                        )}
                        <p
                          className="font-display text-2xl font-extrabold tabular-nums leading-tight"
                          style={{ color: isBest ? '#FFD426' : '#FFFFFF' }}
                        >
                          {metric.value}
                        </p>
                        {isBest && <Star4Svg size={11} color="#FFD426" />}
                      </div>
                      <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-white/65 mt-1">
                        {metric.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Peta Metafisika 6 Sistem */}
      {(hasTopRow || hasBottomRow) && (
        <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Star4Svg size={10} color="#6F44EB" className="shrink-0" />
          <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#545A6E]">
            Peta Metafisika
          </p>
        </div>
        <span className="font-mono text-[10px] font-bold text-[#64748B]">
          Astrologi · Human Design · Numerologi · BaZi · Zi Wei · Tzolkin
        </span>
      </div>

      {hasTopRow && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          {hasAstrology && stats.astrology && (
            <section
              aria-label="Astrology Inner Planets dan Ascendant"
              data-testid={`${testId}-astrology`}
              className="lg:col-span-5 relative rounded-[18px] bg-white/95 border border-[#E2EAF7] overflow-hidden p-4 flex flex-col justify-between gap-3 shadow-[0_10px_24px_-22px_rgba(26,20,41,0.38)]"
            >
              <span
                aria-hidden="true"
                className="block absolute top-0 left-0 right-0 h-[3px]"
                style={{ background: 'linear-gradient(90deg, #5227CC 0%, #49A6F2 68%, #FFD426 100%)' }}
              />

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#5227CC]">
                  Astrology
                </p>
                <span className="font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#F4F0FF] border border-[#E2D9FB] text-[#5227CC]">
                  Inner + AC
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {stats.astrology.map((item) => {
                  const bodyMeta = INNER_BODY_META[item.body];
                  const signMeta = getAstrologyIconById(item.sign);
                  const signBg = signMeta?.palette.badgeBg ?? '#F8FAFC';
                  const signBorder = signMeta?.palette.badgeBorder ?? '#E2E8F0';
                  const signText = signMeta?.palette.badgeText ?? '#1A1429';

                  return (
                    <div
                      key={item.body}
                      className="rounded-[12px] bg-[#FAFBFD] border border-[#E8EEF8] px-2.5 py-2 flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          {bodyMeta.iconId ? (
                            <OriasAstrologyIcon id={bodyMeta.iconId} size={16} />
                          ) : (
                            <span
                              className="inline-flex items-center justify-center w-4 h-4 rounded-[5px] bg-[#5227CC] text-[#FFD426] font-mono text-[8.5px] font-extrabold shrink-0"
                              aria-hidden="true"
                            >
                              AC
                            </span>
                          )}
                          <span className="font-mono text-[9.5px] font-bold uppercase text-[#64748B] truncate">
                            {bodyMeta.label}
                          </span>
                        </span>
                        {item.degree && (
                          <span className="font-mono text-[9px] font-bold text-[#94A3B8] tabular-nums shrink-0">
                            {item.degree}
                          </span>
                        )}
                      </div>

                      <div
                        className="inline-flex items-center justify-between gap-1 rounded-[8px] px-2 py-0.5 border"
                        style={{
                          backgroundColor: signBg,
                          borderColor: signBorder,
                          color: signText,
                        }}
                      >
                        <span className="font-display text-[11px] font-extrabold truncate">
                          {signMeta?.label ?? item.sign}
                        </span>
                        {signMeta?.symbol && (
                          <span className="text-[11px] leading-none shrink-0" aria-hidden="true">
                            {signMeta.symbol}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {hasHumanDesign && stats.humanDesign && (
            <section
              aria-label="Human Design Tipe, Profile, dan Channel Aktif"
              data-testid={`${testId}-human-design`}
              className="lg:col-span-4 relative rounded-[18px] bg-white/95 border border-[#E2EAF7] overflow-hidden p-4 flex flex-col justify-between gap-3 shadow-[0_10px_24px_-22px_rgba(26,20,41,0.38)]"
            >
              <span
                aria-hidden="true"
                className="block absolute top-0 left-0 right-0 h-[3px]"
                style={{
                  background:
                    'linear-gradient(90deg, #1A1429 0%, #1A1429 50%, #DC2626 50%, #DC2626 100%)',
                }}
              />

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#1A1429]">
                  Human Design
                </p>

                <div className="inline-flex items-center gap-2 font-mono text-[9px] font-bold text-[#64748B]">
                  <OriasTooltip placement="top" content="Personality (Hitam · Sadar)">
                    <span className="inline-flex items-center gap-1 cursor-default">
                      <span className="w-2 h-2 rounded-full bg-[#1A1429]" />
                      <span>P</span>
                    </span>
                  </OriasTooltip>
                  <OriasTooltip placement="top" content="Design (Merah · Bawah Sadar)">
                    <span className="inline-flex items-center gap-1 cursor-default">
                      <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                      <span>D</span>
                    </span>
                  </OriasTooltip>
                  <OriasTooltip placement="top" content="Keduanya (Hitam & Merah)">
                    <span className="inline-flex items-center gap-1 cursor-default">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          background:
                            'linear-gradient(135deg, #1A1429 0%, #1A1429 50%, #DC2626 50%, #DC2626 100%)',
                        }}
                      />
                      <span>P+D</span>
                    </span>
                  </OriasTooltip>
                </div>
              </div>

              <div className="rounded-[12px] bg-[#FAFBFD] border border-[#E8EEF8] px-3 py-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-bold uppercase text-[#64748B]">
                    Tipe
                  </p>
                  <p className="font-display text-sm font-extrabold text-[#1A1429] truncate leading-snug">
                    {stats.humanDesign.type}
                  </p>
                </div>
                <div className="shrink-0 text-right pl-2.5 border-l border-[#E4ECF8]">
                  <p className="font-mono text-[9px] font-bold uppercase text-[#64748B]">
                    Profile
                  </p>
                  <p className="font-display text-sm font-extrabold text-[#5227CC] tabular-nums leading-snug">
                    {stats.humanDesign.profile}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B]">
                  Channel Aktif ({stats.humanDesign.channels.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {stats.humanDesign.channels.map((ch) => {
                    const isPersonality = ch.side === 'personality';
                    const isDesign = ch.side === 'design';
                    const isBoth = ch.side === 'both';

                    const badgeBg = isPersonality
                      ? '#1A1429'
                      : isDesign
                        ? '#DC2626'
                        : 'linear-gradient(135deg, #1A1429 0%, #1A1429 50%, #DC2626 50%, #DC2626 100%)';

                    const chipStyle = isPersonality
                      ? { backgroundColor: '#F8FAFC', borderColor: '#CBD5E1' }
                      : isDesign
                        ? { backgroundColor: '#FEF2F2', borderColor: '#FECACA' }
                        : {
                            background: 'linear-gradient(135deg, #F8FAFC 0%, #FFF1F2 100%)',
                            borderColor: '#D8B4FE',
                          };

                    return (
                      <OriasTooltip
                        key={`${ch.code}-${ch.side}`}
                        placement="top"
                        content={`${ch.code}${ch.name ? ` · ${ch.name}` : ''} — ${HD_CHANNEL_SIDE_LABEL[ch.side]}`}
                      >
                        <span
                          data-hd-side={ch.side}
                          className="relative inline-flex items-center gap-1.5 rounded-[9px] border pl-2 pr-2 py-1 overflow-hidden cursor-default"
                          style={chipStyle}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-0 bottom-0 w-[3px]"
                            style={{
                              background: isBoth
                                ? 'repeating-linear-gradient(180deg, #1A1429 0 4px, #DC2626 4px 8px)'
                                : isDesign
                                  ? '#DC2626'
                                  : '#1A1429',
                            }}
                          />
                          <span
                            className="font-mono text-[10px] font-extrabold text-white px-1.5 py-0.5 rounded-[5px] tabular-nums leading-none"
                            style={{ background: badgeBg }}
                          >
                            {ch.code}
                          </span>
                          {ch.name && (
                            <span className="font-display text-[10.5px] font-bold text-[#1A1429] leading-none">
                              {ch.name}
                            </span>
                          )}
                        </span>
                      </OriasTooltip>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {(hasNumerology || hasTzolkin) && (
            <div className="lg:col-span-3 flex flex-col gap-3.5">
              {hasNumerology && stats.numerology && (
                <section
                  aria-label="Numerology Angka Diri"
                  data-testid={`${testId}-numerology`}
                  className="flex-1 relative rounded-[18px] bg-white/95 border border-[#E2EAF7] overflow-hidden px-4 py-3.5 flex flex-col justify-between gap-2 shadow-[0_10px_24px_-22px_rgba(26,20,41,0.38)]"
                >
                  <span
                    aria-hidden="true"
                    className="block absolute top-0 left-0 right-0 h-[3px]"
                    style={{ background: 'linear-gradient(90deg, #D97706 0%, #FFD426 100%)' }}
                  />
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
                      Numerology
                    </p>
                    <span className="font-mono text-[9px] font-bold text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] px-1.5 py-0.5 rounded-full">
                      Angka Diri
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 font-display text-2xl font-extrabold text-[#1A1429] tabular-nums"
                      style={{
                        background:
                          'linear-gradient(145deg, #FEF9C3 0%, #FDE68A 55%, #F59E0B 100%)',
                        border: '1.5px solid rgba(217, 119, 6, 0.45)',
                        boxShadow: '0 8px 18px -12px rgba(217, 119, 6, 0.6)',
                      }}
                    >
                      {stats.numerology.selfNumber}
                    </div>
                    <div className="min-w-0">
                      {stats.numerology.archetype && (
                        <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                          {stats.numerology.archetype}
                        </p>
                      )}
                      {stats.numerology.birthFormula && (
                        <p className="font-mono text-[10px] font-bold text-[#64748B] tabular-nums mt-0.5 truncate">
                          {stats.numerology.birthFormula}
                        </p>
                      )}
                    </div>
                  </div>
                </section>
              )}

              {hasTzolkin && stats.tzolkin && (
                <section
                  aria-label="Tzolkin Angka Kin"
                  data-testid={`${testId}-tzolkin`}
                  className="flex-1 relative rounded-[18px] px-4 py-3.5 overflow-hidden text-white flex flex-col justify-between gap-2"
                  style={{
                    background:
                      'linear-gradient(135deg, #16102E 0%, #261856 58%, #132C4E 100%)',
                    boxShadow: '0 14px 28px -20px rgba(22,16,46,0.8)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-35 bg-[#FFD426]"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-white/75">
                      Tzolkin
                    </p>
                    <Star4Svg size={11} color="#FFD426" className="shrink-0" />
                  </div>

                  <div className="relative z-10 flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-[11px] font-bold uppercase text-[#93D2FF]">
                        Kin
                      </span>
                      <span className="font-display text-3xl font-extrabold text-[#FFD426] tabular-nums leading-none">
                        {clampTzolkinKin(stats.tzolkin.kin)}
                      </span>
                    </div>
                    <span className="font-mono text-[9.5px] font-bold text-white/50 tabular-nums">
                      / 260
                    </span>
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      )}

      {hasBottomRow && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          {hasBazi && stats.bazi && (
            <section
              aria-label="BaZi Empat Pilar dan Daftar Ten Gods"
              data-testid={`${testId}-bazi`}
              className="lg:col-span-5 relative rounded-[18px] bg-white/95 border border-[#E2EAF7] overflow-hidden p-4 flex flex-col justify-between gap-3.5 shadow-[0_10px_24px_-22px_rgba(26,20,41,0.38)]"
            >
              <span
                aria-hidden="true"
                className="block absolute top-0 left-0 right-0 h-[3px]"
                style={{
                  background:
                    'linear-gradient(90deg, #10B981 0%, #E11D48 25%, #D97706 50%, #64748B 75%, #0284C7 100%)',
                }}
              />

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#1A1429]">
                  BaZi · Empat Pilar
                </p>
                <span className="font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E]">
                  Tahun · Bulan · Hari · Jam
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {stats.bazi.pillars.map((p) => {
                  const stemTheme = FIVE_ELEMENT_STYLE[p.stemElement ?? 'earth'];
                  const branchTheme = FIVE_ELEMENT_STYLE[p.branchElement ?? 'wood'];
                  const stemSymbol = resolveBaziSymbolFromText(p.stem, 'stem');
                  const branchSymbol = resolveBaziSymbolFromText(p.branch, 'branch');

                  return (
                    <div
                      key={p.pillar}
                      className={`rounded-[12px] p-2 border flex flex-col gap-1.5 text-center ${
                        p.isDayMaster
                          ? 'bg-gradient-to-b from-[#FAF5FF] to-[#FFFBEB] border-[#C9B8FA]'
                          : 'bg-[#FAFBFD] border-[#E8EEF8]'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <span className="font-mono text-[9.5px] font-extrabold uppercase text-[#545A6E]">
                          {p.pillar}
                        </span>
                        {p.isDayMaster && (
                          <span className="font-mono text-[8px] font-extrabold px-1 py-0.2 rounded bg-[#5227CC] text-[#FFD426]">
                            DM
                          </span>
                        )}
                      </div>

                      <div
                        className="rounded-[8px] px-1.5 py-1.5 border flex flex-col items-center gap-0.5"
                        style={{
                          backgroundColor: stemTheme.bg,
                          borderColor: stemTheme.border,
                          color: stemTheme.text,
                        }}
                      >
                        {stemSymbol && (
                          <OriasBaziArtwork
                            data={stemSymbol}
                            elementOverride={p.stemElement}
                            size={34}
                            showAura={false}
                            showSparkles={false}
                            animated={false}
                          />
                        )}
                        <p className="font-display text-[11px] font-extrabold leading-tight truncate max-w-full">
                          {p.stem}
                        </p>
                      </div>

                      <div
                        className="rounded-[8px] px-1.5 py-1.5 border flex flex-col items-center gap-0.5"
                        style={{
                          backgroundColor: branchTheme.bg,
                          borderColor: branchTheme.border,
                          color: branchTheme.text,
                        }}
                      >
                        {branchSymbol && (
                          <OriasBaziArtwork
                            data={branchSymbol}
                            elementOverride={p.branchElement}
                            size={34}
                            showAura={false}
                            showSparkles={false}
                            animated={false}
                          />
                        )}
                        <p className="font-display text-[11px] font-extrabold leading-tight truncate max-w-full">
                          {p.branch}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {stats.bazi.tenGods.length > 0 && (
                <div className="pt-2.5 border-t border-[#EFF3FA] space-y-1.5">
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B]">
                    Daftar Ten Gods ({stats.bazi.tenGods.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stats.bazi.tenGods.map((god) => (
                      <span
                        key={`${god.name}-${god.code ?? ''}`}
                        className="inline-flex items-center gap-1 rounded-[8px] bg-[#FAFBFD] border border-[#E2EAF7] px-2 py-1 text-[10.5px]"
                      >
                        {god.hanzi && (
                          <span className="font-bold text-[#5227CC] leading-none">
                            {god.hanzi}
                          </span>
                        )}
                        <span className="font-display font-bold text-[#1A1429] leading-none">
                          {god.name}
                        </span>
                        {god.code && (
                          <span className="font-mono text-[9px] font-extrabold text-[#64748B] bg-white border border-[#E4ECF8] px-1 py-0.2 rounded">
                            {god.code}
                          </span>
                        )}
                        {god.meta && (
                          <span className="font-mono text-[9px] font-bold text-[#D97706]">
                            {god.meta}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {hasZiWei && stats.ziWeiPalaces && (
            <section
              aria-label="Zi Wei Dou Shu 12 Palace"
              data-testid={`${testId}-ziwei`}
              className="lg:col-span-7 relative rounded-[18px] bg-white/95 border border-[#E2EAF7] overflow-hidden p-4 flex flex-col justify-between gap-3 shadow-[0_10px_24px_-22px_rgba(26,20,41,0.38)]"
            >
              <span
                aria-hidden="true"
                className="block absolute top-0 left-0 right-0 h-[3px]"
                style={{
                  background: 'linear-gradient(90deg, #6F44EB 0%, #93D2FF 62%, #FFD426 100%)',
                }}
              />

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#5227CC]">
                  Zi Wei Dou Shu
                </p>
                <span className="font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#F4F0FF] border border-[#E2D9FB] text-[#5227CC]">
                  {stats.ziWeiPalaces.length} Palace
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2">
                {stats.ziWeiPalaces.map((item) => (
                  <div
                    key={item.palace}
                    className={`rounded-[11px] px-2.5 py-2 border flex flex-col justify-between gap-1 ${
                      item.isLifePalace
                        ? 'bg-gradient-to-br from-[#F5F0FF] via-[#FAF8FF] to-[#FFFBEB] border-[#C4B5FD]'
                        : 'bg-[#FAFBFD] border-[#E8EEF8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`font-mono text-[9.5px] font-extrabold uppercase truncate ${
                          item.isLifePalace ? 'text-[#5227CC]' : 'text-[#545A6E]'
                        }`}
                      >
                        {item.palace}
                      </span>
                      {item.isLifePalace ? (
                        <Star4Svg size={9} color="#FFD426" className="shrink-0" />
                      ) : item.branch ? (
                        <span className="font-mono text-[9px] font-bold text-[#94A3B8] shrink-0">
                          {item.branch}
                        </span>
                      ) : null}
                    </div>

                    {item.meaning && (
                      <p className="font-mono text-[8.5px] font-semibold text-[#94A3B8] leading-none truncate">
                        {item.meaning}
                      </p>
                    )}

                    <p className="font-display text-[11px] font-extrabold text-[#1A1429] leading-snug truncate pt-0.5">
                      {item.stars}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
        </div>
      )}
    </div>
  );
}

export { OriasProfileMetaphysicsCard as MetafisikaCard };
