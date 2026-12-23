import {
  getBaziSymbolById,
  type OriasBaziBranchId,
  type OriasBaziElement,
  type OriasBaziStemId,
} from '../../../../lib/catalogs/Metaphysics/bazi';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBaziArtwork } from '../OriasBaziArtwork';
import {
  BAZI_CARD_SHELL,
  BAZI_WU_XING_TONES,
  BaziSparkle,
  useBaziInspectProps,
} from './shared';

export interface OriasBaziHiddenStemEntry {
  stemId: OriasBaziStemId;
  tenGodHanzi: string;
  tenGodLabel?: string;
}

export interface OriasBaziPillarEntry {
  id: 'year' | 'month' | 'day' | 'hour';
  /** Pillar label (e.g. `'Tahun'`, `'Bulan'`, `'Hari · Diri'`, `'Jam'`) */
  label: string;
  /** Hanzi pillar title (e.g. `'年柱'`, `'月柱'`, `'日柱'`, `'时柱'`) */
  hanziLabel: string;
  /** Ten God header or `'Day Master · 日主'` */
  tenGodHeader: string;
  stemId: OriasBaziStemId;
  branchId: OriasBaziBranchId;
  hiddenStems: readonly OriasBaziHiddenStemEntry[];
  /** Na Yin sound element (e.g. `'Sword Edge Metal 剑锋金'`) */
  naYin?: string;
  /** 12 Life Stage (e.g. `'Birth · 长生'`) */
  lifeStage?: string;
  /** Highlights this pillar as Day Master */
  isDayMaster?: boolean;
  interpretation?: OriasInterpretationItem;
}

export interface OriasBaziConstitutionSummary {
  dayMasterLabel: string;
  strengthLabel: string;
  dominantTenGod: string;
  favorableElements: readonly OriasBaziElement[];
  unfavorableElements: readonly OriasBaziElement[];
}

export interface OriasBaziFourPillarsBoardProps {
  title?: string;
  /** Optional Solar Term caption (e.g. `'Qing Ming · 清明'`) */
  solarTerm?: string;
  pillars: readonly OriasBaziPillarEntry[];
  constitution?: OriasBaziConstitutionSummary;
  className?: string;
  testId?: string;
}

const PILLAR_PRISM_RIM =
  'linear-gradient(150deg, #CBB9FA 0%, #8FD1FC 52%, #F6DC84 100%)';
const DAY_MASTER_PRISM_RIM =
  'linear-gradient(145deg, #6A3EE6 0%, #49A6F2 52%, #FFD426 100%)';

function PillarScrollColumn({ pillar }: { pillar: OriasBaziPillarEntry }) {
  const stem = getBaziSymbolById(pillar.stemId);
  const branch = getBaziSymbolById(pillar.branchId);
  const stemTone = stem ? BAZI_WU_XING_TONES[stem.element] : BAZI_WU_XING_TONES.water;
  const branchTone = branch ? BAZI_WU_XING_TONES[branch.element] : BAZI_WU_XING_TONES.metal;

  const item: OriasInterpretationItem = pillar.interpretation ?? {
    id: `bazi-pillar-${pillar.id}`,
    eyebrow: `Four Pillars · ${pillar.label} (${pillar.hanziLabel})`,
    badge: pillar.isDayMaster ? 'Day Master · 日主' : pillar.tenGodHeader,
    title: `${stem?.pinyin ?? pillar.stemId} ${stem?.hanzi ?? ''} / ${branch?.pinyin ?? pillar.branchId} ${branch?.hanzi ?? ''}`,
    subtitle: [pillar.naYin, pillar.lifeStage].filter(Boolean).join(' · '),
    tone: 'prism',
    icon: <OriasBaziArtwork symbol={pillar.stemId} size={56} showAura={false} animated={false} />,
    keywords: [pillar.label, stem?.element ?? 'bazi', branch?.zodiacAnimal ?? 'pillar'],
    summary: `Pilar ${pillar.label} (${pillar.hanziLabel}) memadukan Heavenly Stem ${stem?.pinyin ?? ''} (${stem?.hanzi ?? ''}) dengan Earthly Branch ${branch?.pinyin ?? ''} (${branch?.hanzi ?? ''}).`,
  };

  const { inspecting, props: inspectProps } = useBaziInspectProps(item);

  return (
    <div
      {...inspectProps}
      data-testid={`bazi-pillar-${pillar.id}`}
      className={`relative rounded-[22px] h-full transition-all duration-150 ${
        inspecting ? 'cursor-pointer bg-white' : 'p-[1.75px]'
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: pillar.isDayMaster ? DAY_MASTER_PRISM_RIM : PILLAR_PRISM_RIM,
              boxShadow: pillar.isDayMaster
                ? '0 5px 0 rgba(124, 90, 240, 0.48), 0 14px 28px -16px rgba(82, 39, 204, 0.34)'
                : '0 4px 0 rgba(202, 190, 240, 0.68), 0 12px 24px -18px rgba(64, 34, 152, 0.2)',
            }
      }
    >
      {pillar.isDayMaster && !inspecting && (
        <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 right-3 z-20">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <BaziSparkle cx={8} cy={8} r={6.5} />
          </svg>
        </span>
      )}

      {/* Inner Surface — Flex-Col Top-Aligned so Stem, Branch, and Hidden Stems stay 100% level across all 4 pillars */}
      <div
        className="relative rounded-[20.25px] h-full p-4 flex flex-col text-[#1A1429]"
        style={{
          background: pillar.isDayMaster
            ? 'linear-gradient(172deg, #FBF8FF 0%, #F4EEFF 42%, #FFFFFF 86%)'
            : 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 55%, #FFFFFF 100%)',
        }}
      >
        {/* 1. Pillar Header (Fixed Height Band) */}
        <div className="space-y-1 pb-3">
          <div className="flex items-center justify-between gap-2">
            <span
              translate="no"
              className={`notranslate font-display text-sm font-extrabold ${
                pillar.isDayMaster ? 'text-[#5227CC]' : 'text-[#1A1429]'
              }`}
            >
              {pillar.label}
            </span>
            <span
              translate="no"
              className={`notranslate rounded-full border px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                pillar.isDayMaster
                  ? 'border-[#C7B4FA] bg-[#5227CC] text-white'
                  : 'border-[#E6DFFA] bg-[#F6F3FF] text-[#6E678A]'
              }`}
            >
              {pillar.hanziLabel}
            </span>
          </div>

          <p
            translate="no"
            className={`notranslate font-mono text-[10.5px] font-bold truncate ${
              pillar.isDayMaster ? 'text-[#5227CC]' : 'text-[#646B82]'
            }`}
          >
            {pillar.tenGodHeader}
          </p>
        </div>

        {/* 2. Heavenly Stem & Earthly Branch — Clean Borderless Placement (Fixed Vertical Position) */}
        <div className="space-y-3 py-1">
          {/* Heavenly Stem */}
          <div className="flex items-center gap-3">
            <OriasBaziArtwork
              symbol={pillar.stemId}
              size={48}
              showAura={false}
              showSparkles={false}
              animated={false}
            />
            <div className="min-w-0">
              <p
                translate="no"
                className="notranslate font-display text-[15px] font-extrabold text-[#1A1429] leading-tight"
              >
                {stem?.pinyin} {stem?.hanzi}
              </p>
              <p
                translate="no"
                className="notranslate font-mono text-[10.5px] font-bold mt-0.5"
                style={{ color: stemTone.deep }}
              >
                {stem ? `${stem.polarity === 'yang' ? 'Yang' : 'Yin'} ${stemTone.label}` : ''}
              </p>
            </div>
          </div>

          {/* Earthly Branch */}
          <div className="flex items-center gap-3">
            <OriasBaziArtwork
              symbol={pillar.branchId}
              size={48}
              showAura={false}
              showSparkles={false}
              animated={false}
            />
            <div className="min-w-0">
              <p
                translate="no"
                className="notranslate font-display text-[15px] font-extrabold text-[#1A1429] leading-tight"
              >
                {branch?.pinyin} {branch?.hanzi}
              </p>
              <p
                translate="no"
                className="notranslate font-mono text-[10.5px] font-bold mt-0.5 truncate"
                style={{ color: branchTone.deep }}
              >
                {branch?.zodiacAnimal
                  ? `${branch.zodiacAnimal} · ${branchTone.label}`
                  : branchTone.label}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Hidden Stems (藏干) — Real OriasBaziArtwork Symbols, Borderless, flex-1 keeps all columns top-aligned */}
        <div className="mt-3.5 pt-3 border-t border-[#EFEAF9] flex-1 space-y-1.5">
          <div className="space-y-1.5">
            {pillar.hiddenStems.map((hs, i) => {
              const meta = getBaziSymbolById(hs.stemId);
              return (
                <div
                  key={`${hs.stemId}-${i}`}
                  translate="no"
                  className="notranslate flex items-center justify-between gap-2 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5 min-w-0 font-bold text-[#1A1429]">
                    <OriasBaziArtwork
                      symbol={hs.stemId}
                      size={22}
                      showAura={false}
                      showSparkles={false}
                      animated={false}
                    />
                    <span className="truncate">
                      {meta?.pinyin} {meta?.hanzi}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-[#6E678A]">
                    {hs.tenGodHanzi}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Na Yin & 12 Life Stage Footer — Pinned Uniformly to Bottom */}
        {(pillar.naYin || pillar.lifeStage) && (
          <div className="mt-3.5 pt-2.5 border-t border-[#EFEAF9] space-y-0.5">
            {pillar.naYin && (
              <p
                translate="no"
                className="notranslate text-[11px] font-bold text-[#3B3354] truncate"
              >
                {pillar.naYin}
              </p>
            )}
            {pillar.lifeStage && (
              <p
                translate="no"
                className="notranslate font-mono text-[10px] font-semibold text-[#7A819A] truncate"
              >
                {pillar.lifeStage}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * OriasBaziFourPillarsBoard — Playful Imperial Four Pillars of Destiny Board
 * Displays Year · Month · Day (Day Master) · Hour prism-rimmed scroll pillars with
 * aligned borderless Stems/Branches, real symbol Hidden Stems, Na Yin, Life Stages,
 * and optional Constitution summary strip.
 */
export function OriasBaziFourPillarsBoard({
  title = 'Empat Pilar (四柱)',
  solarTerm,
  pillars,
  constitution,
  className = '',
  testId = 'orias-bazi-four-pillars',
}: OriasBaziFourPillarsBoardProps) {
  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: BAZI_CARD_SHELL.rim,
        boxShadow: BAZI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-5 text-[#1A1429]"
        style={{ background: BAZI_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Imperial Chinese Pavilion Eaves & Antique Golden Coin */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 720 96"
            fill="none"
            className="absolute top-0 left-0 h-[86px] w-full opacity-80"
            preserveAspectRatio="xMidYMin slice"
          >
            <path
              d="M 190 30 Q 360 4 530 30"
              stroke="#E6C55C"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 176 24 Q 186 30 196 30 M 544 24 Q 534 30 524 30"
              stroke="#D97706"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="360" cy="18" r="7" fill="#FFF7D6" stroke="#D97706" strokeWidth="1.6" />
            <rect x="357.5" y="15.5" width="5" height="5" rx="1" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
            <BaziSparkle cx={246} cy={22} r={4.2} />
            <BaziSparkle cx={474} cy={22} r={4.2} fill="#7DC5FA" stroke="#2563EB" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold text-[#1A1429]">{title}</h3>
          {solarTerm && (
            <span
              translate="no"
              className="notranslate rounded-full border border-[#E5DCFA] bg-white px-3 py-0.5 font-mono text-[10.5px] font-bold text-[#5227CC]"
            >
              {solarTerm}
            </span>
          )}
        </div>

        {/* 4 Vertical Prism-Rimmed Scroll Pillars (Laser-Aligned Rows) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
          {pillars.map((pillar) => (
            <PillarScrollColumn key={pillar.id} pillar={pillar} />
          ))}
        </div>

        {/* Optional Constitution & Element Balance Strip */}
        {constitution && (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="rounded-[16px] border-[1.5px] border-[#DFD5FA] bg-white px-3.5 py-2.5 shadow-[0_3px_0_rgba(218,208,246,0.65)]">
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#6E678A]">
                Konstitusi {constitution.dayMasterLabel}
              </p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-[#5227CC]">
                {constitution.strengthLabel}
              </p>
            </div>

            <div className="rounded-[16px] border-[1.5px] border-[#DFD5FA] bg-white px-3.5 py-2.5 shadow-[0_3px_0_rgba(218,208,246,0.65)]">
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#6E678A]">
                Ten God Dominan
              </p>
              <p className="mt-0.5 font-display text-[13px] font-extrabold text-[#1A1429] leading-snug">
                {constitution.dominantTenGod}
              </p>
            </div>

            <div className="rounded-[16px] border-[1.5px] border-[#B2EBD4] bg-[#F4FDF9] px-3.5 py-2.5 shadow-[0_3px_0_rgba(167,243,208,0.65)]">
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#047857]">
                Mendukung (Useful)
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {constitution.favorableElements.map((el) => {
                  const t = BAZI_WU_XING_TONES[el];
                  return (
                    <span
                      key={el}
                      translate="no"
                      className="notranslate inline-flex items-center gap-1 rounded-full border bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold"
                      style={{ borderColor: t.border, color: t.deep }}
                    >
                      <span>{t.hanzi}</span>
                      <span>{t.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[16px] border-[1.5px] border-[#F7C2D2] bg-[#FFF5F8] px-3.5 py-2.5 shadow-[0_3px_0_rgba(247,194,210,0.6)]">
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#BE123C]">
                Kurang Cocok
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {constitution.unfavorableElements.map((el) => {
                  const t = BAZI_WU_XING_TONES[el];
                  return (
                    <span
                      key={el}
                      translate="no"
                      className="notranslate inline-flex items-center gap-1 rounded-full border bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold"
                      style={{ borderColor: t.border, color: t.deep }}
                    >
                      <span>{t.hanzi}</span>
                      <span>{t.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
